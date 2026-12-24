import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, Play, X } from 'lucide-react';
import type {
  BilingualText,
  Lang,
  Pillar,
  TraditionLens,
} from '../../types/parenting';
import type { SpecialNeedsSubpage } from '../../data/specialNeeds/types';
import {
  SPECIAL_NEEDS_SHORTS,
  type SpecialNeedsShort,
} from '../../data/videos/specialNeedsShorts';
import {
  getShortsEmbedUrl,
  getYouTubeShortsUrl,
} from '../../data/videos/atlasShorts';
import { getYouTubeThumbUrl } from '../../data/videoCatalog';
import { EDITORIAL_PHOTOS } from '../../data/mediaCatalog';
import { PILLAR_LABELS, UI_COPY, t } from '../../data/uiCopy';
import { getPillarColorVar } from '../pillarMeta';

export interface SpecialNeedsShortsRailProps {
  lang: Lang;
  traditionLens?: TraditionLens;
  onOpenSubpage: (subpage: SpecialNeedsSubpage) => void;
  heading?: BilingualText;
  subtitle?: BilingualText;
  compact?: boolean;
}

const DEFAULT_HEADING: BilingualText = {
  en: 'Sixty-second compassionate clips',
  bm: 'Klip tenang 60 saat',
};

const DEFAULT_SUBTITLE: BilingualText = {
  en: 'Six short verified clips across neurodiversity, daily home calm, and rahmah reminders. Watch one, then open its guide.',
  bm: 'Enam klip pendek sahih merangkumi neurodiversiti, ketenangan rumah harian, dan pesanan rahmah. Tonton satu, kemudian buka panduannya.',
};

export function SpecialNeedsShortsRail({
  lang,
  traditionLens = 'integrated',
  onOpenSubpage,
  heading = DEFAULT_HEADING,
  subtitle = DEFAULT_SUBTITLE,
  compact = false,
}: SpecialNeedsShortsRailProps) {
  const [activeShortId, setActiveShortId] = useState<string | null>(null);
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lastTriggerIdRef = useRef<string | null>(null);

  const pillarOrder = useMemo<Pillar[]>(() => {
    return traditionLens === 'devotional'
      ? ['islamic', 'science', 'practice']
      : ['science', 'practice', 'islamic'];
  }, [traditionLens]);

  const orderedShorts = useMemo<SpecialNeedsShort[]>(() => {
    const rank = new Map<Pillar, number>(
      pillarOrder.map((pillar, idx) => [pillar, idx])
    );
    return [...SPECIAL_NEEDS_SHORTS].sort(
      (a, b) => (rank.get(a.pillar) ?? 99) - (rank.get(b.pillar) ?? 99)
    );
  }, [pillarOrder]);

  const activeShort = useMemo(
    () => orderedShorts.find((item) => item.id === activeShortId) ?? null,
    [orderedShorts, activeShortId]
  );

  const handleClose = () => {
    const restoreId = lastTriggerIdRef.current;
    setActiveShortId(null);
    if (restoreId) {
      window.setTimeout(() => {
        triggerRefs.current[restoreId]?.focus();
      }, 0);
    }
  };

  useEffect(() => {
    if (!activeShortId) return;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeShortId]);

  if (orderedShorts.length === 0) return null;

  const handlePlay = (shortId: string) => {
    lastTriggerIdRef.current = shortId;
    setActiveShortId(shortId);
  };

  return (
    <section
      aria-labelledby="sn-shorts-heading"
      data-special-needs-shorts="true"
      className={`border-b border-[var(--border-hairline)] ${compact ? 'pb-6' : 'pb-8'}`}
    >
      <div className="max-w-3xl">
        <h2
          id="sn-shorts-heading"
          className={`font-display font-semibold text-[var(--ink-primary)] ${
            compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-3xl'
          }`}
        >
          {t(heading, lang)}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          {t(subtitle, lang)}
        </p>
      </div>

      {activeShort && (
        <div
          className="mt-5 grid grid-cols-1 gap-5 rounded-lg border border-[var(--border-hairline)] border-t-[3px] bg-[var(--bg-recess)] p-4 sm:p-5 md:grid-cols-[320px_minmax(0,1fr)]"
          style={{ borderTopColor: getPillarColorVar(activeShort.pillar) }}
        >
          <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-lg bg-[var(--bg-canvas)]">
            <div className="aspect-[9/16] w-full">
              <iframe
                key={activeShort.id}
                src={getShortsEmbedUrl(activeShort.youtubeId)}
                title={activeShort.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between gap-4">
            <div className="min-w-0">
              <p
                className="text-[13px] font-semibold"
                style={{ color: getPillarColorVar(activeShort.pillar) }}
              >
                {t(UI_COPY.shorts.nowPlaying, lang)} ·{' '}
                {t(PILLAR_LABELS[activeShort.pillar].name, lang)} ·{' '}
                <span className="tabular-nums">{activeShort.durationLabel}</span>
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-[var(--ink-primary)] sm:text-2xl">
                {activeShort.title}
              </h3>
              <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                {activeShort.channel} ·{' '}
                {activeShort.videoLang === 'bm'
                  ? t(UI_COPY.videos.langNoteBm, lang)
                  : t(UI_COPY.videos.langNoteEn, lang)}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-primary)]">
                {t(activeShort.hook, lang)}
              </p>
              <p className="mt-3 text-[13px] text-[var(--ink-secondary)]">
                {t(UI_COPY.videos.embedFallbackHint, lang)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-2">
              <button
                type="button"
                onClick={() => onOpenSubpage(activeShort.targetSubpage)}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] transition-opacity hover:opacity-90 motion-reduce:transition-none"
              >
                <span>{t(activeShort.exploreLabel, lang)}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href={getYouTubeShortsUrl(activeShort.youtubeId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
              >
                <ExternalLink
                  className="h-4 w-4 shrink-0 text-[var(--accent-primary)]"
                  aria-hidden="true"
                />
                <span>{t(UI_COPY.shorts.openYouTube, lang)}</span>
              </a>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={handleClose}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
              >
                <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t(UI_COPY.shorts.close, lang)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <ul className="mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible">
        {orderedShorts.map((item) => {
          const isPlaying = activeShortId === item.id;
          const thumbSrc = failedThumbIds[item.youtubeId]
            ? EDITORIAL_PHOTOS[item.pillar].src
            : getYouTubeThumbUrl(item.youtubeId);

          return (
            <li
              key={item.id}
              className={`flex min-w-0 shrink-0 snap-start flex-col justify-between rounded-lg border-t-[3px] bg-[var(--bg-elevated)] p-2.5 lg:w-auto ${
                compact ? 'w-[158px] sm:w-[176px]' : 'w-[168px] sm:w-[188px]'
              }`}
              style={{ borderTopColor: getPillarColorVar(item.pillar) }}
            >
              <div className="min-w-0">
                <button
                  ref={(el) => {
                    triggerRefs.current[item.id] = el;
                  }}
                  type="button"
                  onClick={() => handlePlay(item.id)}
                  aria-pressed={isPlaying}
                  aria-label={`${t(UI_COPY.shorts.play, lang)}: ${item.title}`}
                  className="group relative block min-h-[44px] w-full overflow-hidden rounded-md bg-[var(--bg-recess)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
                >
                  <img
                    src={thumbSrc}
                    alt={item.title}
                    loading="lazy"
                    onError={() =>
                      setFailedThumbIds((prev) =>
                        prev[item.youtubeId]
                          ? prev
                          : { ...prev, [item.youtubeId]: true }
                      )
                    }
                    className="aspect-[9/16] w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 right-2 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--hero-control-border)] bg-[var(--hero-control-bg)] text-[var(--hero-ink)] transition-transform group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  >
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                </button>

                <p className="mt-2.5 text-[13px] font-medium text-[var(--ink-secondary)] tabular-nums">
                  {item.durationLabel}
                </p>

                <p className="mt-1 line-clamp-3 text-sm font-semibold leading-snug text-[var(--ink-primary)]">
                  {t(item.hook, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenSubpage(item.targetSubpage)}
                className="mt-3 inline-flex min-h-[44px] w-full items-center justify-between gap-1.5 border-t border-[var(--border-hairline)] pt-2 text-left text-[13px] font-semibold text-[var(--accent-primary)] underline-offset-4 hover:underline"
              >
                <span className="min-w-0 leading-snug">
                  {t(item.exploreLabel, lang)}
                </span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
