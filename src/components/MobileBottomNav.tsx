import { BookOpen, Compass, Flame, Home, Sparkles } from 'lucide-react';
import type { Lang } from '../types/parenting';
import { UI_COPY, t, type AppView } from '../data/uiCopy';

export function MobileBottomNav({
  activeView,
  onNavigate,
  lang,
}: {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  lang: Lang;
}) {
  const items: { id: AppView; label: string; icon: typeof Home }[] = [
    { id: 'atlas', label: t(UI_COPY.nav.mobileAtlas, lang), icon: Home },
    { id: 'start', label: t(UI_COPY.nav.mobileStart, lang), icon: Compass },
    { id: 'playbooks', label: t(UI_COPY.nav.mobileCrisis, lang), icon: Flame },
    { id: 'studio', label: t(UI_COPY.nav.mobileStudio, lang), icon: Sparkles },
    { id: 'library', label: t(UI_COPY.nav.mobileBooks, lang), icon: BookOpen },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-sm pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="grid min-h-[58px] grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex min-h-[48px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[12px] font-medium ${
                active
                  ? 'text-[var(--accent-primary)] font-semibold'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span className="truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
