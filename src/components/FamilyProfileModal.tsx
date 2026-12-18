import { useEffect, useState } from 'react';
import { Check, Plus, Trash2, Users, X } from 'lucide-react';
import type {
  AgeStageId,
  BilingualText,
  ChallengeFocus,
  ChildProfile,
  FamilyProfile,
  Lang,
  LearningStyle,
  ParentRole,
  TraditionLens,
} from '../types/parenting';
import { AGE_STAGE_LABELS, t } from '../data/uiCopy';

const STAGE_IDS: AgeStageId[] = [
  'newborn',
  'toddler',
  'early',
  'middle',
  'teen',
  'adult',
];

const ROLE_OPTIONS: { id: ParentRole; label: BilingualText; sub: BilingualText }[] = [
  {
    id: 'abi',
    label: { en: 'Father', bm: 'Ayah' },
    sub: { en: 'Lead with fatherhood lens', bm: 'Utamakan lensa keayahan' },
  },
  {
    id: 'ummi',
    label: { en: 'Mother', bm: 'Ibu' },
    sub: { en: 'Lead with motherhood lens', bm: 'Utamakan lensa keibuan' },
  },
  {
    id: 'both',
    label: { en: 'Together (Parents)', bm: 'Bersama (Ibu & Ayah)' },
    sub: { en: 'Shared home alignment', bm: 'Kesepakatan bersama' },
  },
  {
    id: 'single-mother',
    label: { en: 'Single Mother', bm: 'Ibu Tunggal' },
    sub: {
      en: 'Solo motherhood & village guide',
      bm: 'Panduan ibu tunggal & sokongan',
    },
  },
  {
    id: 'single-father',
    label: { en: 'Single Father', bm: 'Ayah Tunggal' },
    sub: {
      en: 'Solo fatherhood & village guide',
      bm: 'Panduan ayah tunggal & sokongan',
    },
  },
];

const TRADITION_LENS_OPTIONS: {
  id: TraditionLens;
  label: BilingualText;
  sub: BilingualText;
}[] = [
  {
    id: 'integrated',
    label: {
      en: 'Science + Islamic Wisdom (Default)',
      bm: 'Sains + Hikmah Islam (Asal)',
    },
    sub: {
      en: 'Brain science, global craft, and timeless faith side by side',
      bm: 'Sains otak, praktik sejagat, dan hikmah iman seiring',
    },
  },
  {
    id: 'devotional',
    label: {
      en: 'Full Islamic Devotional',
      bm: 'Penghayatan Islam Penuh',
    },
    sub: {
      en: 'Center Qur’an, Sunnah, and Arabic tarbiyah concepts',
      bm: 'Utamakan al-Quran, Sunnah, dan konsep tarbiyah Arab',
    },
  },
  {
    id: 'universal',
    label: {
      en: 'Universal Humanist Lens',
      bm: 'Lensa Kemanusiaan Sejagat',
    },
    sub: {
      en: 'Lead with universal reflection and developmental science',
      bm: 'Utamakan refleksi sejagat dan sains perkembangan',
    },
  },
];

const STYLE_OPTIONS: { id: LearningStyle; label: BilingualText; sub: BilingualText }[] = [
  {
    id: 'visual',
    label: { en: 'Visual & Interactive', bm: 'Visual & Interaktif' },
    sub: { en: 'Diagrams, labs, and guided visuals', bm: 'Rajah, makmal, dan visual berpandu' },
  },
  {
    id: 'audio',
    label: { en: 'Listen First (Audio)', bm: 'Dengar Dahulu (Audio)' },
    sub: { en: 'Hands-free spoken briefs', bm: 'Ringkasan suara bebas tangan' },
  },
  {
    id: 'quick',
    label: { en: '2 AM Quick Cards', bm: 'Kad Pantas 2 Pagi' },
    sub: { en: 'Essence & scripts first, deep notes collapsed', bm: 'Intipati & skrip di atas, nota mendalam terlipat' },
  },
  {
    id: 'scholar',
    label: { en: 'Deep Scholar', bm: 'Pembaca Mendalam' },
    sub: { en: 'Full thesis, frameworks, and sources open', bm: 'Tesis penuh, kerangka, dan sumber terbuka' },
  },
];

const FOCUS_OPTIONS: { id: ChallengeFocus; label: BilingualText }[] = [
  { id: 'calm', label: { en: 'Staying Calm', bm: 'Ketenangan Diri' } },
  { id: 'emotions', label: { en: 'Big Emotions', bm: 'Emosi Mendalam' } },
  { id: 'sleep', label: { en: 'Sleep & Newborn', bm: 'Tidur & Bayi' } },
  { id: 'screens', label: { en: 'Screens & Focus', bm: 'Skrin & Fokus' } },
  { id: 'siblings', label: { en: 'Sibling Harmony', bm: 'Harmoni Adik-Beradik' } },
  { id: 'faith', label: { en: 'Faith & Adab', bm: 'Iman & Adab' } },
  { id: 'teens', label: { en: 'Guiding Teens', bm: 'Bimbingan Remaja' } },
  { id: 'healing', label: { en: 'Healing & Repair', bm: 'Pemulihan & Pembaikan' } },
];

export function FamilyProfileModal({
  open,
  onClose,
  lang,
  profile,
  onSave,
  onReset,
}: {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  profile: FamilyProfile;
  onSave: (next: FamilyProfile) => void;
  onReset: () => void;
}) {
  const [role, setRole] = useState<ParentRole>(profile.role);
  const [parentName, setParentName] = useState(profile.parentName);
  const [children, setChildren] = useState<ChildProfile[]>(profile.children);
  const [activeChildId, setActiveChildId] = useState<string | null>(profile.activeChildId);
  const [learningStyle, setLearningStyle] = useState<LearningStyle>(profile.learningStyle);
  const [traditionLens, setTraditionLens] = useState<TraditionLens>(
    profile.traditionLens ?? 'integrated'
  );
  const [focuses, setFocuses] = useState<ChallengeFocus[]>(profile.focuses);
  const [newChildName, setNewChildName] = useState('');
  const [newChildStage, setNewChildStage] = useState<AgeStageId>('early');

  useEffect(() => {
    if (!open) return;
    setRole(profile.role);
    setParentName(profile.parentName);
    setChildren(profile.children);
    setActiveChildId(profile.activeChildId);
    setLearningStyle(profile.learningStyle);
    setTraditionLens(profile.traditionLens ?? 'integrated');
    setFocuses(profile.focuses);
    setNewChildName('');
  }, [open, profile]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleAddChild = () => {
    const trimmed = newChildName.trim();
    if (!trimmed) return;
    const id = `child-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const nextChild: ChildProfile = {
      id,
      name: trimmed,
      stage: newChildStage,
    };
    const nextList = [...children, nextChild];
    setChildren(nextList);
    setActiveChildId((prev) => prev ?? id);
    setNewChildName('');
  };

  const handleRemoveChild = (id: string) => {
    const nextList = children.filter((c) => c.id !== id);
    setChildren(nextList);
    if (activeChildId === id) {
      setActiveChildId(nextList[0]?.id ?? null);
    }
  };

  const toggleFocus = (focus: ChallengeFocus) => {
    setFocuses((prev) => {
      if (prev.includes(focus)) {
        return prev.filter((item) => item !== focus);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), focus];
      }
      return [...prev, focus];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let finalChildren = children;
    let finalActive = activeChildId;

    // Include unsaved child draft if user typed a name and hit Save directly
    const pendingName = newChildName.trim();
    if (pendingName) {
      const id = `child-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const added: ChildProfile = { id, name: pendingName, stage: newChildStage };
      finalChildren = [...children, added];
      finalActive = finalActive ?? id;
    }

    onSave({
      configured: true,
      role,
      parentName: parentName.trim(),
      children: finalChildren,
      activeChildId: finalActive ?? finalChildren[0]?.id ?? null,
      learningStyle,
      traditionLens,
      focuses,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="family-profile-modal-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 text-[var(--ink-primary)] shadow-lg"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <Users className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="family-profile-modal-title"
                className="font-display text-2xl font-semibold text-[var(--ink-primary)]"
              >
                {lang === 'bm'
                  ? 'Suaikan Profil Keluarga Anda'
                  : 'Personalize Your Family Studio'}
              </h2>
              <p className="text-sm text-[var(--ink-secondary)]">
                {lang === 'bm'
                  ? 'Disimpan setempat pada peranti ini untuk menyusun bacaan, skrip, dan bimbingan mengikut cuaca rumah tangga anda.'
                  : 'Saved locally on this device to tailor books, scripts, and age guidance.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'bm' ? 'Tutup profil keluarga' : 'Close family profile'}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          <fieldset>
            <legend className="text-sm font-semibold text-[var(--ink-primary)]">
              {lang === 'bm' ? '1. Peranan Anda' : '1. Your Role'}
            </legend>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {ROLE_OPTIONS.map((opt) => {
                const selected = role === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRole(opt.id)}
                    aria-pressed={selected}
                    className={`rounded-lg border p-3 text-left ${
                      selected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {t(opt.label, lang)}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      {t(opt.sub, lang)}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="family-parent-name"
              className="block text-sm font-semibold text-[var(--ink-primary)]"
            >
              {lang === 'bm' ? 'Nama Panggilan (Pilihan)' : 'Your Name (Optional)'}
            </label>
            <input
              id="family-parent-name"
              type="text"
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              placeholder={lang === 'bm' ? 'Contoh: Ahmad atau Nurul' : 'e.g. Ahmad or Nurul'}
              className="mt-1.5 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] sm:text-sm"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-[var(--ink-primary)]">
              {lang === 'bm' ? '2. Anak-Anak di Rumah' : '2. Children at Home'}
            </p>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              {lang === 'bm'
                ? 'Tambah seorang atau lebih anak dan pilih anak aktif untuk panduan tersuai.'
                : 'Add one or more children and choose who you are focusing on right now.'}
            </p>

            {children.length > 0 && (
              <ul className="mt-3 space-y-2">
                {children.map((child) => {
                  const isActive = activeChildId === child.id;
                  return (
                    <li
                      key={child.id}
                      className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2 ${
                        isActive
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveChildId(child.id)}
                        className="flex flex-1 items-center gap-2 text-left"
                      >
                        <span
                          className={`inline-flex h-5 w-5 items-center justify-center rounded-full border ${
                            isActive
                              ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--on-accent)]'
                              : 'border-[var(--border-strong)] bg-[var(--bg-elevated)]'
                          }`}
                        >
                          {isActive && <Check className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <span className="text-sm font-semibold text-[var(--ink-primary)]">
                          {child.name}
                        </span>
                        <span className="text-xs text-[var(--ink-secondary)]">
                          {t(AGE_STAGE_LABELS[child.stage], lang)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleRemoveChild(child.id)}
                        aria-label={
                          lang === 'bm'
                            ? `Padam ${child.name}`
                            : `Remove ${child.name}`
                        }
                        className="inline-flex h-7 w-7 items-center justify-center rounded text-[var(--ink-muted)] hover:text-[var(--accent-primary)]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                aria-label={lang === 'bm' ? 'Nama panggilan anak' : 'Child nickname'}
                value={newChildName}
                onChange={(e) => setNewChildName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddChild();
                  }
                }}
                placeholder={
                  lang === 'bm'
                    ? 'Nama anak (cth: Umar, Aisyah)'
                    : 'Child nickname (e.g. Umar, Aisyah)'
                }
                className="flex-1 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] sm:text-sm"
              />
              <select
                aria-label={lang === 'bm' ? 'Tahap usia anak' : 'Child age stage'}
                value={newChildStage}
                onChange={(e) => setNewChildStage(e.target.value as AgeStageId)}
                className="min-h-[44px] rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-2 text-base text-[var(--ink-primary)] sm:text-sm"
              >
                {STAGE_IDS.map((id) => (
                  <option key={id} value={id}>
                    {t(AGE_STAGE_LABELS[id], lang)}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleAddChild}
                disabled={!newChildName.trim()}
                className="inline-flex items-center justify-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-recess)] px-3.5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)] disabled:opacity-45"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'bm' ? 'Tambah' : 'Add'}</span>
              </button>
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-[var(--ink-primary)]">
              {lang === 'bm' ? '3. Gaya Pembelajaran Pilihan' : '3. Preferred Learning Style'}
            </legend>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {STYLE_OPTIONS.map((opt) => {
                const selected = learningStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setLearningStyle(opt.id)}
                    aria-pressed={selected}
                    className={`rounded-lg border p-3 text-left ${
                      selected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {t(opt.label, lang)}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      {t(opt.sub, lang)}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-[var(--ink-primary)]">
              {lang === 'bm' ? '4. Lensa Panduan & Nilai' : '4. Wisdom & Tradition Lens'}
            </legend>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {TRADITION_LENS_OPTIONS.map((opt) => {
                const selected = traditionLens === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTraditionLens(opt.id)}
                    aria-pressed={selected}
                    className={`rounded-lg border p-3 text-left ${
                      selected
                        ? 'border-[var(--pillar-islamic)] bg-[var(--bg-recess)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[var(--ink-primary)]">
                      {t(opt.label, lang)}
                    </p>
                    <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                      {t(opt.sub, lang)}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-[var(--ink-primary)]">
              {lang === 'bm'
                ? '5. Fokus Utama Kini (Pilih sehingga 3)'
                : '5. Current Household Focuses (Choose up to 3)'}
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {FOCUS_OPTIONS.map((opt) => {
                const selected = focuses.includes(opt.id);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => toggleFocus(opt.id)}
                    aria-pressed={selected}
                    className={`rounded-md border px-3 py-1.5 text-sm font-medium ${
                      selected
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--on-accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {t(opt.label, lang)}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="text-xs font-medium text-[var(--ink-muted)] underline underline-offset-4 hover:text-[var(--accent-primary)]"
            >
              {lang === 'bm' ? 'Set semula profil' : 'Reset profile'}
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                {lang === 'bm' ? 'Batal' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="rounded-md bg-[var(--accent-primary)] px-5 py-2 text-sm font-semibold text-[var(--on-accent)]"
              >
                {lang === 'bm' ? 'Simpan Profil Keluarga' : 'Save Family Profile'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
