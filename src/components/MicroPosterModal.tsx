import { useEffect, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import type { Lang } from '../types/parenting';
import type { MicroHabitGuide } from '../data/microHabits';
import {
  renderMicroPosterToBlob,
  renderMicroPosterToDataUrl,
  type MicroPosterAspect,
  type MicroPosterLayout,
  type MicroPosterTheme,
} from '../utils/microPosterCanvas';

const THEME_OPTIONS: {
  id: MicroPosterTheme;
  label: { bm: string; en: string };
}[] = [
  {
    id: 'cream-editorial',
    label: { bm: 'Krim Editorial', en: 'Editorial Cream' },
  },
  {
    id: 'botanical-sage',
    label: { bm: 'Zaitun Lembut', en: 'Botanical Sage' },
  },
  {
    id: 'evening-ink',
    label: { bm: 'Lampu Malam', en: 'Evening Ink' },
  },
];

export function MicroPosterModal({
  habit,
  lang,
  onClose,
}: {
  habit: MicroHabitGuide | null;
  lang: Lang;
  onClose: () => void;
}) {
  const [posterLang, setPosterLang] = useState<Lang>(lang);
  const [aspect, setAspect] = useState<MicroPosterAspect>('feed-4x5');
  const [layout, setLayout] = useState<MicroPosterLayout>('editorial-infographic');
  const [theme, setTheme] = useState<MicroPosterTheme>('cream-editorial');
  const [caption, setCaption] = useState('');
  const [previewDataUrl, setPreviewDataUrl] = useState('');
  const [rendering, setRendering] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedCaption, setCopiedCaption] = useState(false);

  useEffect(() => {
    if (!habit) return;
    setPosterLang(lang);
    setAspect('feed-4x5');
    setLayout('editorial-infographic');
    setTheme('cream-editorial');
    setCaption(habit.shareCaption[lang]);
    setStatusMessage(null);
    setCopiedCaption(false);
  }, [habit, lang]);

  useEffect(() => {
    if (!habit) return;
    setCaption(habit.shareCaption[posterLang]);
  }, [habit, posterLang]);

  useEffect(() => {
    if (!habit) return;
    let cancelled = false;
    setRendering(true);

    void renderMicroPosterToDataUrl(habit, {
      lang: posterLang,
      aspect,
      layout,
      theme,
    })
      .then((url) => {
        if (!cancelled) {
          setPreviewDataUrl(url);
          setRendering(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setRendering(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [habit, posterLang, aspect, layout, theme]);

  useEffect(() => {
    if (!habit) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [habit, onClose]);

  if (!habit) return null;

  const uiLang = posterLang;
  const filename = `nurtura-atlas-${habit.id}-${layout}-${aspect}-${posterLang}.png`;

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  };

  const triggerDownload = (blob: Blob) => {
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1500);
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopiedCaption(true);
      window.setTimeout(() => setCopiedCaption(false), 2200);
    } catch {
      flashStatus(
        uiLang === 'bm'
          ? 'Kapsyen sedia untuk disalin daripada kotak teks.'
          : 'Select and copy the caption directly from the text box.'
      );
    }
  };

  const handleDownloadPng = async () => {
    try {
      const blob = await renderMicroPosterToBlob(habit, {
        lang: posterLang,
        aspect,
        layout,
        theme,
      });
      triggerDownload(blob);
      flashStatus(
        uiLang === 'bm'
          ? 'Poster PNG HD berjaya dimuat turun.'
          : 'HD PNG poster downloaded.'
      );
    } catch {
      flashStatus(
        uiLang === 'bm'
          ? 'Sila cuba muat turun semula sebentar lagi.'
          : 'Please try downloading again in a moment.'
      );
    }
  };

  const handleShareNow = async () => {
    try {
      const blob = await renderMicroPosterToBlob(habit, {
        lang: posterLang,
        aspect,
        layout,
        theme,
      });
      const file = new File([blob], filename, { type: 'image/png' });

      if (
        typeof navigator !== 'undefined' &&
        typeof navigator.share === 'function' &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [file] })
      ) {
        await navigator.share({
          files: [file],
          title: habit.posterHeadline[posterLang],
          text: caption,
        });
        return;
      }

      triggerDownload(blob);
      try {
        await navigator.clipboard.writeText(caption);
      } catch {
        // Clipboard optional
      }
      flashStatus(
        uiLang === 'bm'
          ? 'Poster PNG dimuat turun dan kapsyen disalin untuk WhatsApp atau IG.'
          : 'HD PNG downloaded and caption copied for WhatsApp or IG.'
      );
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 sm:p-5"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="micro-poster-modal-title"
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 text-[var(--ink-primary)] shadow-xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div className="min-w-0">
            <h2
              id="micro-poster-modal-title"
              className="font-display text-2xl font-semibold text-[var(--ink-primary)]"
            >
              {uiLang === 'bm'
                ? 'Studio Poster Infografik HD'
                : 'HD Infographic Poster Studio'}
            </h2>
            <p className="mt-1 truncate text-sm text-[var(--ink-secondary)]">
              {habit.title[uiLang]}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={
              uiLang === 'bm'
                ? 'Tutup studio poster'
                : 'Close poster studio'
            }
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex min-w-0 flex-col items-center justify-center rounded-lg bg-[var(--bg-recess)] p-4 lg:col-span-6">
            {previewDataUrl ? (
              <img
                src={previewDataUrl}
                alt={habit.posterHeadline[posterLang]}
                className={`h-auto w-full rounded-md border border-[var(--border-strong)] shadow-sm ${
                  aspect === 'story-9x16' ? 'max-w-[270px]' : 'max-w-[340px]'
                }`}
              />
            ) : (
              <div className="flex h-80 w-full items-center justify-center text-sm text-[var(--ink-muted)]">
                {uiLang === 'bm'
                  ? 'Menjana pratonton HD...'
                  : 'Rendering HD preview...'}
              </div>
            )}
            <p className="mt-2.5 text-xs font-medium tabular-nums text-[var(--ink-muted)]">
              {rendering
                ? uiLang === 'bm'
                  ? 'Mengemas kini imej...'
                  : 'Updating preview...'
                : aspect === 'story-9x16'
                  ? '1080 x 1920 px · Story 9:16'
                  : '1080 x 1350 px · Feed 4:5'}
            </p>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold text-[var(--ink-muted)]">
                {uiLang === 'bm'
                  ? '1. Saiz & Bahasa'
                  : '1. Format & Language'}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setAspect('feed-4x5')}
                  aria-pressed={aspect === 'feed-4x5'}
                  className={`min-h-[44px] rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    aspect === 'feed-4x5'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {uiLang === 'bm' ? 'Suapan 4:5' : 'Feed 4:5'}
                </button>
                <button
                  type="button"
                  onClick={() => setAspect('story-9x16')}
                  aria-pressed={aspect === 'story-9x16'}
                  className={`min-h-[44px] rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors ${
                    aspect === 'story-9x16'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {uiLang === 'bm' ? 'Cerita 9:16' : 'Story 9:16'}
                </button>

                <div className="ml-auto flex gap-1.5">
                  {(['bm', 'en'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setPosterLang(code)}
                      aria-pressed={posterLang === code}
                      className={`min-h-[44px] rounded-md border px-3 py-2 text-xs font-bold transition-colors ${
                        posterLang === code
                          ? 'border-[var(--pillar-science)] bg-[var(--pillar-science)] text-[var(--on-accent)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {code === 'bm' ? 'BM' : 'EN'}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[var(--ink-muted)]">
                {uiLang === 'bm'
                  ? '2. Susun Atur Poster'
                  : '2. Poster Layout'}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setLayout('editorial-infographic')}
                  aria-pressed={layout === 'editorial-infographic'}
                  className={`min-h-[44px] rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    layout === 'editorial-infographic'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {uiLang === 'bm'
                    ? 'Infografik Ringkas'
                    : 'Editorial Infographic'}
                </button>
                <button
                  type="button"
                  onClick={() => setLayout('script-swap')}
                  aria-pressed={layout === 'script-swap'}
                  className={`min-h-[44px] rounded-md border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    layout === 'script-swap'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {uiLang === 'bm' ? 'Tukar Ayat' : 'Script Swap'}
                </button>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-[var(--ink-muted)]">
                {uiLang === 'bm' ? '3. Tema Kertas' : '3. Paper Theme'}
              </p>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {THEME_OPTIONS.map((opt) => {
                  const active = theme === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTheme(opt.id)}
                      aria-pressed={active}
                      className={`min-h-[44px] rounded-md border px-2.5 py-2 text-center text-xs font-semibold transition-colors ${
                        active
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {opt.label[uiLang]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="micro-poster-caption"
                className="block text-xs font-semibold text-[var(--ink-muted)]"
              >
                {uiLang === 'bm'
                  ? '4. Kapsyen Sedia Kongsi (WhatsApp / IG / Threads)'
                  : '4. Ready-to-Share Caption (WhatsApp / IG / Threads)'}
              </label>
              <textarea
                id="micro-poster-caption"
                rows={4}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="mt-2 w-full rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-base leading-relaxed text-[var(--ink-primary)] sm:text-sm"
              />
            </div>

            {statusMessage && (
              <p
                role="status"
                className="border-l-2 border-[var(--pillar-islamic)] pl-3 text-xs font-semibold text-[var(--pillar-islamic)]"
              >
                {statusMessage}
              </p>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => void handleShareNow()}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] transition-opacity hover:opacity-90"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>{uiLang === 'bm' ? 'Kongsi Sekarang' : 'Share Now'}</span>
              </button>

              <button
                type="button"
                onClick={() => void handleDownloadPng()}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-primary)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {uiLang === 'bm'
                    ? 'Muat Turun PNG (HD)'
                    : 'Download PNG (HD)'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopyCaption()}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                {copiedCaption ? (
                  <Check
                    className="h-4 w-4 text-[var(--pillar-islamic)]"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
                <span>
                  {copiedCaption
                    ? uiLang === 'bm'
                      ? 'Kapsyen Disalin'
                      : 'Caption Copied'
                    : uiLang === 'bm'
                      ? 'Salin Kapsyen'
                      : 'Copy Caption'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
