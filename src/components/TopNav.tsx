import { useEffect, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  Menu,
  Moon,
  Search,
  SlidersHorizontal,
  Sun,
  X,
} from 'lucide-react';
import type { ChildProfile, FamilyProfile, Lang } from '../types/parenting';
import { AGE_STAGE_LABELS, ROLE_LABELS, UI_COPY, t, type AppView } from '../data/uiCopy';

export function TopNav({
  activeView,
  onNavigate,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenNotes,
  onOpenProfile,
  profile,
  activeChild,
  notesCount,
}: {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  lang: Lang;
  onToggleLang: () => void;
  theme: 'daylight' | 'evening';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenNotes: () => void;
  onOpenProfile: () => void;
  profile: FamilyProfile;
  activeChild: ChildProfile | null;
  notesCount: number;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moreOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMoreOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [moreOpen]);

  const primaryNavItems: { id: AppView; label: string }[] = [
    { id: 'atlas', label: t(UI_COPY.nav.atlas, lang) },
    { id: 'start', label: t(UI_COPY.nav.start, lang) },
    { id: 'playbooks', label: t(UI_COPY.nav.playbooks, lang) },
    { id: 'studio', label: t(UI_COPY.nav.studio, lang) },
    { id: 'library', label: t(UI_COPY.nav.library, lang) },
    { id: 'abi-ummi', label: t(UI_COPY.nav.abiUmmi, lang) },
  ];

  const secondaryNavItems: { id: AppView; label: string }[] = [
    { id: 'kitchen', label: t(UI_COPY.nav.kitchen, lang) },
    { id: 'quick-guide', label: t(UI_COPY.nav.quickGuide, lang) },
    { id: 'compass', label: t(UI_COPY.nav.compass, lang) },
    { id: 'convergence', label: t(UI_COPY.nav.convergence, lang) },
    { id: 'special-needs', label: t(UI_COPY.nav.specialNeeds, lang) },
  ];

  const allNavItems = [...primaryNavItems, ...secondaryNavItems];

  const handleSelect = (view: AppView) => {
    onNavigate(view);
    setMobileMenuOpen(false);
    setMoreOpen(false);
  };

  const roleText = t(ROLE_LABELS[profile.role], lang);
  const profileButtonLabel = profile.configured
    ? activeChild
      ? `${roleText} · ${activeChild.name}`
      : roleText
    : t(UI_COPY.controls.personalize, lang);
  const profileStageTitle = activeChild
    ? t(AGE_STAGE_LABELS[activeChild.stage], lang)
    : undefined;

  const isMoreActive =
    activeView === 'kitchen' ||
    activeView === 'quick-guide' ||
    activeView === 'compass' ||
    activeView === 'convergence' ||
    activeView === 'special-needs';

  return (
    <header className="sticky top-0 z-30 border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-1.5 px-2.5 py-2.5 sm:gap-3 sm:px-6">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => handleSelect('atlas')}
            className="flex min-h-[40px] shrink-0 items-center gap-1.5 text-left sm:gap-2.5"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 28 28"
              className="h-5 w-5 shrink-0 text-[var(--accent-primary)] sm:h-7 sm:w-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 5C11.5 3.8 7.5 3.8 4 5v17c3.5-1.2 7.5-1.2 10 0 2.5-1.2 6.5-1.2 10 0V5c-3.5-1.2-7.5-1.2-10 0Z" />
              <path d="M14 5v17" />
              <path d="M8.5 10.5c1.3-.3 2.5-.2 3.5.3" />
              <path d="M19.5 10.5c-1.3-.3-2.5-.2-3.5.3" />
            </svg>
            <span className="shrink-0">
              <span className="block font-display text-[15px] font-semibold leading-tight text-[var(--ink-primary)] sm:text-xl whitespace-nowrap">
                {t(UI_COPY.brand.title, lang)}
              </span>
              <span className="hidden text-[13px] text-[var(--ink-muted)] sm:block lg:hidden whitespace-nowrap">
                {t(UI_COPY.brand.subtitle, lang)}
              </span>
            </span>
          </button>
        </div>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {primaryNavItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`border-b-2 px-2 py-2 text-[13px] font-medium whitespace-nowrap xl:px-2.5 xl:text-sm ${
                  active
                    ? 'border-[var(--accent-primary)] text-[var(--ink-primary)]'
                    : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {secondaryNavItems.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`hidden border-b-2 px-2.5 py-2 text-sm font-medium whitespace-nowrap 2xl:inline-block ${
                  active
                    ? 'border-[var(--accent-primary)] text-[var(--ink-primary)]'
                    : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div ref={moreRef} className="relative 2xl:hidden">
            <button
              type="button"
              onClick={() => setMoreOpen((open) => !open)}
              aria-expanded={moreOpen}
              className={`inline-flex items-center gap-1 border-b-2 px-2 py-2 text-[13px] font-medium whitespace-nowrap xl:px-2.5 xl:text-sm ${
                isMoreActive
                  ? 'border-[var(--accent-primary)] text-[var(--ink-primary)]'
                  : 'border-transparent text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <span>{t(UI_COPY.nav.more, lang)}</span>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            {moreOpen && (
              <div className="absolute left-0 top-full mt-1 w-48 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-1 shadow-md">
                {secondaryNavItems.map((item) => {
                  const active = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      aria-current={active ? 'page' : undefined}
                      className={`block w-full px-3.5 py-2 text-left text-sm ${
                        active
                          ? 'bg-[var(--accent-soft)] font-semibold text-[var(--ink-primary)]'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
          <span
            aria-hidden="true"
            className="mr-1 hidden h-5 w-px bg-[var(--border-hairline)] lg:block"
          />

          <button
            type="button"
            onClick={onOpenProfile}
            title={profileStageTitle}
            className={`hidden sm:inline-flex min-h-[38px] items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-sm font-medium ${
              profile.configured
                ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            <SlidersHorizontal
              className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
              aria-hidden="true"
            />
            <span className="max-w-[100px] truncate xl:max-w-[125px]">
              {profileButtonLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-transparent p-1.5 text-sm text-[var(--ink-secondary)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)] sm:min-h-[38px] sm:p-2 xl:px-2.5"
          >
            <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">
              {t(UI_COPY.controls.searchShortcut, lang)}
            </span>
            <kbd
              aria-hidden="true"
              className="hidden rounded border border-[var(--border-hairline)] bg-[var(--bg-recess)] px-1.5 py-0.5 text-[13px] font-sans text-[var(--ink-muted)] xl:inline"
            >
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenNotes}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-transparent px-1.5 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)] sm:min-h-[38px] sm:px-2.5"
          >
            <Bookmark className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
            <span className="sr-only">
              {t(UI_COPY.controls.notesButton, lang)}
            </span>
            {notesCount > 0 && (
              <span className="text-[12px] text-[var(--accent-primary)] tabular-nums sm:text-[13px]">
                ({notesCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            aria-label={
              lang === 'en'
                ? 'BM: Switch language to Bahasa Melayu'
                : 'EN: Switch language to English'
            }
            className="inline-flex min-h-[36px] items-center rounded-md border border-transparent px-1.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)] sm:min-h-[38px] sm:px-2.5 sm:text-sm"
          >
            {lang === 'en' ? 'BM' : 'EN'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'daylight'
                ? t(UI_COPY.controls.themeEvening, lang)
                : t(UI_COPY.controls.themeDaylight, lang)
            }
            className="inline-flex min-h-[36px] items-center justify-center rounded-md border border-transparent p-1.5 text-[var(--ink-primary)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)] sm:min-h-[38px] sm:p-2"
          >
            {theme === 'daylight' ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? t(UI_COPY.controls.menuClose, lang)
                : t(UI_COPY.controls.menuOpen, lang)
            }
            className="inline-flex min-h-[36px] items-center justify-center rounded-md border border-transparent p-1.5 text-[var(--ink-primary)] hover:bg-[var(--bg-recess)] hover:text-[var(--ink-primary)] sm:min-h-[38px] sm:p-2 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-4 py-3 lg:hidden"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {allNavItems.map((item) => {
              const active = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-[44px] rounded-md border px-3 py-2 text-left text-sm font-medium ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProfile();
              }}
              className="col-span-2 min-h-[44px] rounded-md border border-[var(--accent-primary)] bg-[var(--accent-soft)] px-3 py-2 text-left text-sm font-medium text-[var(--ink-primary)] sm:col-span-4"
            >
              {profileButtonLabel}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
