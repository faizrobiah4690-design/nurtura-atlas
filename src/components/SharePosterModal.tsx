import { useEffect, useState } from 'react';
import { Check, Copy, Download, Share2, X } from 'lucide-react';
import type { Lang } from '../types/parenting';
import {
  POSTER_BACKDROPS,
  type PosterAspect,
  type PosterBackdropId,
  type SharePosterPayload,
} from '../data/sharePosterCopy';
import {
  renderPosterToBlob,
  renderPosterToDataUrl,
} from '../utils/posterCanvas';

export function SharePosterModal({
  payload,
  lang,
  onClose,
}: {
  payload: SharePosterPayload | null;
  lang: Lang;
  onClose: () => void;
}) {
  const [posterLang, setPosterLang] = useState<Lang>(lang);
  const [aspect, setAspect] = useState<PosterAspect>('feed-4x5');
  const [backdropId, setBackdropId] = useState<PosterBackdropId>('courtyard-linen');
  const [caption, setCaption] = useState('');
  const [previewDataUrl, setPreviewDataUrl] = useState<string>('');
  const [rendering, setRendering] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedCaption, setCopiedCaption] = useState(false);

  useEffect(() => {
    if (!payload) return;
    setPosterLang(lang);
    setAspect('feed-4x5');
    setBackdropId(payload.defaultBackdrop);
    setCaption(payload.shareCaption[lang]);
    setStatusMessage(null);
    setCopiedCaption(false);
  }, [payload, lang]);

  useEffect(() => {
    if (!payload) return;
    setCaption(payload.shareCaption[posterLang]);
  }, [payload, posterLang]);

  useEffect(() => {
    if (!payload) return;
    let cancelled = false;
    setRendering(true);

    void renderPosterToDataUrl(payload, {
      lang: posterLang,
      aspect,
      backdropId,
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
  }, [payload, posterLang, aspect, backdropId]);

  useEffect(() => {
    if (!payload) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [payload, onClose]);

  if (!payload) return null;

  const uiLang = posterLang;
  const filename = `nurtura-atlas-${payload.id}-${aspect}-${posterLang}.png`;

  const flashStatus = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
    }, 3000);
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
      const blob = await renderPosterToBlob(payload, {
        lang: posterLang,
        aspect,
        backdropId,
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
      const blob = await renderPosterToBlob(payload, {
        lang: posterLang,
        aspect,
        backdropId,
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
          title: payload.headline[posterLang],
          text: caption,
        });
        return;
      }

      // Clean desktop fallback: download PNG + copy caption
      triggerDownload(blob);
      try {
        await navigator.clipboard.writeText(caption);
      } catch {
        // Clipboard optional
      }
      flashStatus(
        uiLang === 'bm'
          ? 'Poster PNG dimuat turun dan kapsyen disalin untuk dikongsi ke WhatsApp atau IG.'
          : 'HD PNG downloaded and caption copied, ready to share on WhatsApp or IG.'
      );
    } catch {
      // User cancelled Web Share sheet cleanly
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
        aria-labelledby="share-poster-modal-title"
        className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 text-[var(--ink-primary)] shadow-xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--pillar-islamic)]">
              {uiLang === 'bm'
                ? 'Studio Kad Kongsi · Eksport PNG HD'
                : 'Share Poster Studio · HD PNG Export'}
            </p>
            <h2
              id="share-poster-modal-title"
              className="mt-0.5 font-display text-2xl font-semibold text-[var(--ink-primary)]"
            >
              {uiLang === 'bm'
                ? 'Sediakan Poster Untuk Dikongsi'
                : 'Craft a Calm Shareable Poster'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={uiLang === 'bm' ? 'Tutup studio kongsi' : 'Close share poster studio'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recess)] p-4 lg:col-span-6">
            {previewDataUrl ? (
              <img
                src={previewDataUrl}
                alt={payload.headline[posterLang]}
                className={`w-full rounded-lg border border-[var(--border-strong)] shadow-sm ${
                  aspect === 'story-9x16' ? 'max-w-[270px]' : 'max-w-[340px]'
                } h-auto`}
              />
            ) : (
              <div className="flex h-72 w-full items-center justify-center text-sm text-[var(--ink-muted)]">
                {uiLang === 'bm' ? 'Menjana pratonton HD...' : 'Rendering HD preview...'}
              </div>
            )}
            <p className="mt-2.5 text-xs font-medium tabular-nums text-[var(--ink-muted)]">
              {rendering
                ? uiLang === 'bm'
                  ? 'Mengemas kini imej...'
                  : 'Updating preview...'
                : aspect === 'story-9x16'
                  ? '1080 x 1920 px · Story (9:16)'
                  : '1080 x 1350 px · Feed (4:5)'}
            </p>
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                {uiLang === 'bm' ? '1. Saiz & Bahasa Poster' : '1. Format & Poster Language'}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setAspect('feed-4x5')}
                  aria-pressed={aspect === 'feed-4x5'}
                  className={`min-h-[44px] rounded-md border px-3.5 py-2 text-xs font-semibold ${
                    aspect === 'feed-4x5'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {uiLang === 'bm' ? 'Suapan (4:5)' : 'Feed (4:5)'}
                </button>
                <button
                  type="button"
                  onClick={() => setAspect('story-9x16')}
                  aria-pressed={aspect === 'story-9x16'}
                  className={`min-h-[44px] rounded-md border px-3.5 py-2 text-xs font-semibold ${
                    aspect === 'story-9x16'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {uiLang === 'bm' ? 'Cerita / Status (9:16)' : 'Story (9:16)'}
                </button>

                <div className="ml-auto flex gap-1.5">
                  {(['bm', 'en'] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setPosterLang(code)}
                      aria-pressed={posterLang === code}
                      className={`min-h-[44px] rounded-md border px-3 py-2 text-xs font-bold uppercase ${
                        posterLang === code
                          ? 'border-[var(--pillar-science)] bg-[var(--pillar-science)] text-[var(--on-accent)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]">
                {uiLang === 'bm' ? '2. Latar Belakang Tenang' : '2. Archival Backdrop'}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {POSTER_BACKDROPS.map((bg) => {
                  const active = backdropId === bg.id;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => setBackdropId(bg.id)}
                      aria-pressed={active}
                      className={`flex min-h-[44px] items-center gap-2.5 rounded-lg border p-2 text-left text-xs font-semibold ${
                        active
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <img
                        src={bg.src}
                        alt=""
                        aria-hidden="true"
                        className="h-7 w-7 shrink-0 rounded object-cover"
                      />
                      <span className="truncate">{bg.label[uiLang]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="share-poster-caption"
                className="block text-xs font-semibold uppercase tracking-wide text-[var(--ink-muted)]"
              >
                {uiLang === 'bm'
                  ? '3. Kapsyen Sedia Kongsi (WhatsApp / IG)'
                  : '3. Ready-to-Share Caption (WhatsApp / IG)'}
              </label>
              <textarea
                id="share-poster-caption"
                rows={4}
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3 text-base leading-relaxed text-[var(--ink-primary)] sm:text-sm"
              />
            </div>

            {statusMessage && (
              <p
                role="status"
                className="rounded-lg border border-[var(--pillar-islamic)] bg-[var(--bg-recess)] px-3.5 py-2 text-xs font-semibold text-[var(--pillar-islamic)]"
              >
                {statusMessage}
              </p>
            )}

            <div className="flex flex-wrap gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => void handleShareNow()}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)]"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>{uiLang === 'bm' ? 'Kongsi Sekarang' : 'Share Now'}</span>
              </button>

              <button
                type="button"
                onClick={() => void handleDownloadPng()}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {uiLang === 'bm' ? 'Muat Turun PNG (HD)' : 'Download PNG'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => void handleCopyCaption()}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                {copiedCaption ? (
                  <Check className="h-4 w-4 text-[var(--pillar-islamic)]" aria-hidden="true" />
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
