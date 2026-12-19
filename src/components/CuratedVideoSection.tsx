import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Play, X } from 'lucide-react';
import type {
  BilingualText,
  BookEntry,
  CuratedVideo,
  Lang,
  Pillar,
  TraditionLens,
} from '../types/parenting';
import { EDITORIAL_PHOTOS } from '../data/mediaCatalog';
import { PILLAR_LABELS, UI_COPY, t } from '../data/uiCopy';
import {
  getYouTubeEmbedUrl,
  getYouTubeThumbUrl,
  getYouTubeWatchUrl,
} from '../data/videoCatalog';
import { BookCitationLinks, getPillarColorVar } from './pillarMeta';

export interface CuratedVideoSectionProps {
  videos: CuratedVideo[];
  contextKey: string;
  lang: Lang;
  traditionLens?: TraditionLens;
  compact?: boolean;
  filterAsGroup?: boolean;
  booksByNumber?: Map<number, BookEntry>;
  onSelectBook?: (bookNumber: number) => void;
  onBeforePlay?: () => void;
  heading?: BilingualText;
  subtitle?: BilingualText;
}

export function CuratedVideoSection({
  videos,
  contextKey,
  lang,
  traditionLens = 'integrated',
  compact = false,
  filterAsGroup = false,
  booksByNumber,
  onSelectBook,
  onBeforePlay,
  heading,
  subtitle,
}: CuratedVideoSectionProps) {
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<Pillar | 'all'>('all');
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setActiveVideoId(null);
    setActiveFilter('all');
  }, [contextKey]);

  const pillarOrder = useMemo<Pillar[]>(() => {
    return traditionLens === 'devotional'
      ? ['islamic', 'science', 'practice']
      : ['science', 'practice', 'islamic'];
  }, [traditionLens]);

  const orderedVideos = useMemo(() => {
    const rank = new Map<Pillar, number>(
      pillarOrder.map((pillar, idx) => [pillar, idx])
    );
    return [...videos].sort(
      (a, b) => (rank.get(a.pillar) ?? 99) - (rank.get(b.pillar) ?? 99)
    );
  }, [videos, pillarOrder]);

  const distinctPillarCount = useMemo(
    () => new Set(videos.map((v) => v.pillar)).size,
    [videos]
  );

  const visibleVideos = useMemo(() => {
    if (distinctPillarCount < 2 || activeFilter === 'all') return orderedVideos;
    return orderedVideos.filter((v) => v.pillar === activeFilter);
  }, [orderedVideos, activeFilter, distinctPillarCount]);

  const gridClassName = compact
    ? 'grid-cols-1 gap-4'
    : visibleVideos.length === 1
      ? 'grid-cols-1 gap-4 max-w-xl'
      : visibleVideos.length === 2
        ? 'grid-cols-1 gap-4 md:grid-cols-2'
        : 'grid-cols-1 gap-4 md:grid-cols-3';

  const activeVideo = useMemo(
    () => videos.find((v) => v.id === activeVideoId) ?? null,
    [videos, activeVideoId]
  );

  if (videos.length === 0) return null;

  const handlePlay = (videoId: string) => {
    onBeforePlay?.();
    setActiveVideoId(videoId);
  };

  return (
    <div
      data-curated-videos={contextKey}
      className="mt-5 border-t border-[var(--border-hairline)] pt-5"
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="min-w-0 max-w-2xl">
          <h4 className="font-display text-xl font-semibold text-[var(--ink-primary)]">
            {t(heading ?? UI_COPY.videos.sectionHeading, lang)}
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {t(subtitle ?? UI_COPY.videos.sectionSubtitle, lang)}
          </p>
        </div>

        {distinctPillarCount >= 2 && (
          <div
            role={filterAsGroup ? 'group' : 'tablist'}
            aria-label={t(heading ?? UI_COPY.videos.sectionHeading, lang)}
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              role={filterAsGroup ? undefined : 'tab'}
              aria-selected={filterAsGroup ? undefined : activeFilter === 'all'}
              aria-pressed={filterAsGroup ? activeFilter === 'all' : undefined}
              onClick={() => setActiveFilter('all')}
              className={`min-h-[44px] rounded-md border px-3 py-2 text-sm font-medium ${
                activeFilter === 'all'
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)] font-semibold'
                  : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {t(UI_COPY.videos.filterAll, lang)}
            </button>
            {pillarOrder.map((pillar) => {
              const active = activeFilter === pillar;
              return (
                <button
                  key={pillar}
                  type="button"
                  role={filterAsGroup ? undefined : 'tab'}
                  aria-selected={filterAsGroup ? undefined : active}
                  aria-pressed={filterAsGroup ? active : undefined}
                  onClick={() => setActiveFilter(pillar)}
                  className={`inline-flex min-h-[44px] items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium ${
                    active
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)] font-semibold'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 shrink-0 rounded-xs"
                    style={{ backgroundColor: getPillarColorVar(pillar) }}
                  />
                  <span>{t(PILLAR_LABELS[pillar].name, lang)}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {activeVideo && (
        <div
          className="mt-4 rounded-lg border-t-[3px] bg-[var(--bg-recess)] p-4 sm:p-5"
          style={{ borderTopColor: getPillarColorVar(activeVideo.pillar) }}
        >
          <div className="aspect-video w-full overflow-hidden rounded-lg bg-[var(--bg-recess)]">
            <iframe
              key={activeVideo.id}
              src={getYouTubeEmbedUrl(activeVideo.youtubeId)}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p
                className="text-[13px] font-semibold"
                style={{ color: getPillarColorVar(activeVideo.pillar) }}
              >
                {t(UI_COPY.videos.nowPlaying, lang)} ·{' '}
                {t(PILLAR_LABELS[activeVideo.pillar].name, lang)}
              </p>
              <h5 className="mt-1 font-display text-lg font-semibold text-[var(--ink-primary)]">
                {activeVideo.title}
              </h5>
              <p className="mt-1 text-sm text-[var(--ink-secondary)] tabular-nums">
                {activeVideo.channel} · {activeVideo.durationLabel} ·{' '}
                {activeVideo.videoLang === 'bm'
                  ? t(UI_COPY.videos.langNoteBm, lang)
                  : t(UI_COPY.videos.langNoteEn, lang)}
              </p>
              <p className="mt-1.5 text-[13px] text-[var(--ink-secondary)]">
                {t(UI_COPY.videos.embedFallbackHint, lang)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <a
                href={getYouTubeWatchUrl(activeVideo.youtubeId)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
              >
                <ExternalLink className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                <span>{t(UI_COPY.videos.openYouTube, lang)}</span>
              </a>
              <button
                type="button"
                onClick={() => setActiveVideoId(null)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 py-2 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>{t(UI_COPY.videos.closePlayer, lang)}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={`mt-4 grid ${gridClassName}`}>
        {visibleVideos.map((video) => {
          const isPlaying = activeVideoId === video.id;
          const thumbSrc = failedThumbIds[video.youtubeId]
            ? EDITORIAL_PHOTOS[video.pillar].src
            : getYouTubeThumbUrl(video.youtubeId);

          return (
            <div
              key={video.id}
              className="flex min-w-0 flex-col justify-between rounded-lg border-t-[3px] bg-[var(--bg-canvas)] p-4"
              style={{ borderTopColor: getPillarColorVar(video.pillar) }}
            >
              <div className="min-w-0">
                <button
                  type="button"
                  onClick={() => handlePlay(video.id)}
                  aria-label={`${t(UI_COPY.videos.playHere, lang)}: ${video.title}`}
                  className="group relative block min-h-[44px] w-full overflow-hidden rounded-md bg-[var(--bg-canvas)] text-left"
                >
                  <img
                    src={thumbSrc}
                    alt={video.title}
                    loading="lazy"
                    onError={() =>
                      setFailedThumbIds((prev) =>
                        prev[video.youtubeId]
                          ? prev
                          : { ...prev, [video.youtubeId]: true }
                      )
                    }
                    className="aspect-video w-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2.5 right-2.5 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--hero-control-border)] bg-[var(--hero-control-bg)] text-[var(--hero-ink)] group-hover:scale-105"
                  >
                    <Play className="h-4 w-4 fill-current" />
                  </span>
                </button>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                  <span
                    className="font-semibold"
                    style={{ color: getPillarColorVar(video.pillar) }}
                  >
                    {t(PILLAR_LABELS[video.pillar].name, lang)}
                  </span>
                  <span className="font-medium text-[var(--ink-secondary)] tabular-nums">
                    {video.durationLabel}
                  </span>
                </div>

                <h5 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[var(--ink-primary)]">
                  {video.title}
                </h5>

                <p className="mt-1 text-[13px] text-[var(--ink-secondary)]">
                  {video.channel} ·{' '}
                  {video.videoLang === 'bm'
                    ? t(UI_COPY.videos.langNoteBm, lang)
                    : t(UI_COPY.videos.langNoteEn, lang)}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {t(video.whyItHelps, lang)}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--border-hairline)]">
                {booksByNumber &&
                  onSelectBook &&
                  video.relatedBookNumbers.length > 0 && (
                    <div className="mb-3">
                      <BookCitationLinks
                        bookNumbers={video.relatedBookNumbers}
                        booksByNumber={booksByNumber}
                        lang={lang}
                        onSelectBook={onSelectBook}
                      />
                    </div>
                  )}

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePlay(video.id)}
                    aria-pressed={isPlaying}
                    className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-semibold ${
                      isPlaying
                        ? 'border border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'bg-[var(--accent-primary)] text-[var(--on-accent)] hover:opacity-90'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>
                      {isPlaying
                        ? t(UI_COPY.videos.nowPlaying, lang)
                        : t(UI_COPY.videos.playHere, lang)}
                    </span>
                  </button>

                  <a
                    href={getYouTubeWatchUrl(video.youtubeId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--accent-primary)]"
                  >
                    <ExternalLink
                      className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                      aria-hidden="true"
                    />
                    <span>{t(UI_COPY.videos.openYouTube, lang)}</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
