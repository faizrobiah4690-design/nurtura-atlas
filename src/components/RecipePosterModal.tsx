import { useEffect, useState } from 'react';
import { Check, Copy, Download, MessageCircle, X } from 'lucide-react';
import type { Lang } from '../types/parenting';
import type { KitchenRecipe } from '../data/kitchen/types';
import {
  renderRecipePosterToBlob,
  renderRecipePosterToDataUrl,
  type RecipePosterAspect,
  type RecipePosterTheme,
} from '../utils/recipePosterCanvas';
import { buildRecipeWhatsAppText } from '../utils/kitchenFormat';

const THEMES: { id: RecipePosterTheme; label: { bm: string; en: string } }[] = [
  { id: 'cream-editorial', label: { bm: 'Krim Editorial', en: 'Editorial Cream' } },
  { id: 'botanical-sage', label: { bm: 'Zaitun Lembut', en: 'Botanical Sage' } },
  { id: 'evening-ink', label: { bm: 'Lampu Malam', en: 'Evening Ink' } },
];

export function RecipePosterModal({
  recipe,
  lang,
  onClose,
}: {
  recipe: KitchenRecipe | null;
  lang: Lang;
  onClose: () => void;
}) {
  const [posterLang, setPosterLang] = useState<Lang>(lang);
  const [aspect, setAspect] = useState<RecipePosterAspect>('feed-4x5');
  const [theme, setTheme] = useState<RecipePosterTheme>('cream-editorial');
  const [previewUrl, setPreviewUrl] = useState('');
  const [rendering, setRendering] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!recipe) return;
    setPosterLang(lang);
    setAspect('feed-4x5');
    setTheme('cream-editorial');
    setCopied(false);
  }, [recipe, lang]);

  useEffect(() => {
    if (!recipe) return;
    let cancelled = false;
    setRendering(true);
    void renderRecipePosterToDataUrl(recipe, {
      lang: posterLang,
      aspect,
      theme,
    })
      .then((url) => {
        if (!cancelled) {
          setPreviewUrl(url);
          setRendering(false);
        }
      })
      .catch(() => {
        if (!cancelled) setRendering(false);
      });
    return () => {
      cancelled = true;
    };
  }, [recipe, posterLang, aspect, theme]);

  useEffect(() => {
    if (!recipe) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [recipe, onClose]);

  if (!recipe) return null;

  const waText = buildRecipeWhatsAppText(recipe, 1, posterLang);
  const waUrl = `https://wa.me/?text=${encodeURIComponent(waText)}`;
  const filename = `nurtura-kitchen-${recipe.id}-${aspect}-${posterLang}.png`;

  const handleDownload = async () => {
    const blob = await renderRecipePosterToBlob(recipe, {
      lang: posterLang,
      aspect,
      theme,
    });
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(waText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore restricted clipboard
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--ink-primary)]/50 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={posterLang === 'bm' ? 'Kad Resepi' : 'Recipe Share Card'}
        className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-1 items-center justify-center bg-[var(--bg-recess)] p-4 overflow-auto">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={recipe.title[posterLang]}
              className={`max-h-[70vh] w-auto rounded-md shadow-md ${rendering ? 'opacity-60' : 'opacity-100'}`}
            />
          ) : (
            <p className="text-sm text-[var(--ink-muted)]">
              {posterLang === 'bm' ? 'Menyediakan kad...' : 'Rendering card...'}
            </p>
          )}
        </div>

        <div className="flex w-full shrink-0 flex-col justify-between gap-4 border-t border-[var(--border-hairline)] p-5 md:w-80 md:border-l md:border-t-0 overflow-y-auto">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
                {posterLang === 'bm' ? 'Kongsi Kad Resepi' : 'Share Recipe Card'}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={posterLang === 'bm' ? 'Tutup' : 'Close'}
                className="rounded-md p-1.5 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4">
              <p className="text-[13px] font-medium text-[var(--ink-secondary)]">
                {posterLang === 'bm' ? 'Bahasa kad' : 'Card language'}
              </p>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {(['bm', 'en'] as const).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setPosterLang(l)}
                    className={`min-h-[40px] rounded-md border text-sm font-semibold ${
                      posterLang === l
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {l === 'bm' ? 'Bahasa Melayu' : 'English'}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[13px] font-medium text-[var(--ink-secondary)]">
                {posterLang === 'bm' ? 'Saiz' : 'Format'}
              </p>
              <div className="mt-1.5 grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'feed-4x5', label: '4:5 Feed' },
                    { id: 'story-9x16', label: '9:16 Story' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setAspect(opt.id)}
                    className={`min-h-[40px] rounded-md border text-sm font-medium ${
                      aspect === opt.id
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)] font-semibold'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="text-[13px] font-medium text-[var(--ink-secondary)]">
                {posterLang === 'bm' ? 'Tema kertas' : 'Paper theme'}
              </p>
              <div className="mt-1.5 flex flex-col gap-1.5">
                {THEMES.map((th) => (
                  <button
                    key={th.id}
                    type="button"
                    onClick={() => setTheme(th.id)}
                    className={`min-h-[40px] rounded-md border px-3 text-left text-sm font-medium ${
                      theme === th.id
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)] font-semibold'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {th.label[posterLang]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-3 border-t border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{posterLang === 'bm' ? 'Muat Turun PNG' : 'Download PNG'}</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[var(--pillar-islamic)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {copied
                  ? posterLang === 'bm'
                    ? 'Resepi disalin!'
                    : 'Copied!'
                  : posterLang === 'bm'
                    ? 'Salin Teks Resepi'
                    : 'Copy Recipe Text'}
              </span>
            </button>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <MessageCircle className="h-4 w-4 text-[var(--pillar-islamic)]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
