import { useState } from 'react';
import { Clapperboard, ExternalLink, Play, Smartphone, X } from 'lucide-react';
import type { Lang } from '../types/parenting';
import type { KitchenVideoRef } from '../data/kitchen/types';
import {
  getYouTubeEmbedUrl,
  getYouTubeThumbUrl,
  getYouTubeWatchUrl,
} from '../data/videoCatalog';
import {
  getShortsEmbedUrl,
  getYouTubeShortsUrl,
} from '../data/videos/atlasShorts';
import {
  getTikTokSearchUrl,
  getYouTubeShortsSearchUrl,
} from '../utils/kitchenFormat';

export interface KitchenVideoBlockProps {
  videos: KitchenVideoRef[];
  lang: Lang;
  fallbackArtSrc: string;
  compact?: boolean;
  onBeforePlay?: () => void;
  heading?: { en: string; bm: string };
}

export function KitchenVideoBlock({
  videos,
  lang,
  fallbackArtSrc,
  compact = false,
  onBeforePlay,
  heading,
}: KitchenVideoBlockProps) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

  if (videos.length === 0) return null;

  const activeVideo = videos.find((v) => v.id === activeId) ?? null;

  const handlePlay = (id: string) => {
    onBeforePlay?.();
    setActiveId(id);
  };

  return (
    <div className="border-t border-[var(--border-hairline)] pt-4">
      {heading && (
        <h4 className="font-display text-lg font-semibold text-[var(--ink-primary)]">
          {heading[lang]}
        </h4>
      )}

      {activeVideo && (
        <div className="mt-3 rounded-lg bg-[var(--bg-recess)] p-3 sm:p-4">
          {activeVideo.format === 'short' ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-[280px_minmax(0,1fr)] md:items-start">
              <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-md bg-[var(--bg-canvas)]">
                <div className="aspect-[9/16] w-full">
                  <iframe
                    key={activeVideo.id}
                    src={getShortsEmbedUrl(activeVideo.youtubeId)}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
              <div className="flex min-w-0 flex-col justify-between gap-3">
                <div>
                  <p className="text-[13px] font-semibold tabular-nums">
                    <span
                      className={
                        activeVideo.origin === 'malaysia'
                          ? 'text-[var(--pillar-islamic)]'
                          : 'text-[var(--pillar-science)]'
                      }
                    >
                      {activeVideo.origin === 'malaysia'
                        ? lang === 'bm'
                          ? 'Kreator Malaysia'
                          : 'Malaysian Creator'
                        : lang === 'bm'
                          ? 'Kreator Luar Negara'
                          : 'International Creator'}
                    </span>
                    <span className="text-[var(--accent-primary)]">
                      {' · '}YouTube Shorts · {activeVideo.durationLabel} ·{' '}
                      {activeVideo.videoLang === 'bm' ? 'Bahasa Melayu' : 'English (CC)'}
                    </span>
                  </p>
                  <p className="mt-1 font-display text-lg font-semibold text-[var(--ink-primary)]">
                    {activeVideo.title}
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
                    {activeVideo.channel}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-primary)]">
                    {activeVideo.whyItHelps[lang]}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-hairline)]">
                  <a
                    href={getYouTubeShortsUrl(activeVideo.youtubeId)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    <Clapperboard className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span>YouTube Shorts</span>
                  </a>
                  <a
                    href={activeVideo.tiktokUrl ?? getTikTokSearchUrl(activeVideo.tiktokSearchQuery)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    <Smartphone className="h-4 w-4 text-[var(--pillar-islamic)]" aria-hidden="true" />
                    <span>{lang === 'bm' ? 'Klip TikTok' : 'TikTok Clips'}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveId(null)}
                    className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-1.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    <span>{lang === 'bm' ? 'Tutup pemain' : 'Close player'}</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <>
              <div className="aspect-video w-full overflow-hidden rounded-md bg-[var(--bg-canvas)]">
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
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[var(--ink-primary)]">
                    {activeVideo.title}
                  </p>
                  <p className="text-[13px] text-[var(--ink-secondary)] tabular-nums">
                    <span
                      className={
                        activeVideo.origin === 'malaysia'
                          ? 'font-semibold text-[var(--pillar-islamic)]'
                          : 'font-semibold text-[var(--pillar-science)]'
                      }
                    >
                      {activeVideo.origin === 'malaysia'
                        ? 'Malaysia'
                        : lang === 'bm'
                          ? 'Luar Negara'
                          : 'International'}
                    </span>
                    {' · '}
                    {activeVideo.channel} · {activeVideo.durationLabel} ·{' '}
                    {activeVideo.videoLang === 'bm' ? 'Bahasa Melayu' : 'English (CC)'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveId(null)}
                  className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3 py-1.5 text-sm font-semibold text-[var(--on-accent)] hover:opacity-90"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'bm' ? 'Tutup pemain' : 'Close player'}</span>
                </button>
              </div>
            </>
          )}
        </div>
      )}

      <div
        className={`mt-3 grid gap-4 ${
          compact || videos.length === 1
            ? 'grid-cols-1'
            : videos.length === 2
              ? 'grid-cols-1 md:grid-cols-2'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
        }`}
      >
        {videos.map((video) => {
          const isPlaying = activeId === video.id;
          const isShort = video.format === 'short';
          const thumbSrc = failedThumbs[video.youtubeId]
            ? fallbackArtSrc
            : getYouTubeThumbUrl(video.youtubeId);
          const ytHref = isShort
            ? getYouTubeShortsUrl(video.youtubeId)
            : getYouTubeWatchUrl(video.youtubeId);
          const shortsSearchHref = getYouTubeShortsSearchUrl(
            video.youtubeShortsQuery ?? video.tiktokSearchQuery
          );
          const tiktokHref = video.tiktokUrl ?? getTikTokSearchUrl(video.tiktokSearchQuery);

          return (
            <div
              key={video.id}
              className={`min-w-0 rounded-lg bg-[var(--bg-canvas)] p-3.5 sm:p-4 ${
                compact ? 'flex flex-col gap-3 sm:flex-row sm:items-start' : 'flex flex-col justify-between gap-3'
              }`}
            >
              <button
                type="button"
                onClick={() => handlePlay(video.id)}
                aria-label={`${lang === 'bm' ? 'Mainkan video' : 'Play video'}: ${video.title}`}
                className={`group relative block shrink-0 overflow-hidden rounded-md bg-[var(--bg-recess)] text-left ${
                  compact ? 'w-full sm:w-44' : 'w-full'
                }`}
              >
                <img
                  src={thumbSrc}
                  alt={video.title}
                  loading="lazy"
                  onError={() =>
                    setFailedThumbs((prev) =>
                      prev[video.youtubeId] ? prev : { ...prev, [video.youtubeId]: true }
                    )
                  }
                  className="aspect-video w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-2 right-2 inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--hero-control-border)] bg-[var(--hero-control-bg)] text-[var(--hero-ink)] group-hover:scale-105"
                >
                  <Play className="h-4 w-4 fill-current" />
                </span>
              </button>

              <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                <div>
                  <p className="text-[13px] font-medium text-[var(--ink-secondary)] tabular-nums">
                    <span
                      className={
                        video.origin === 'malaysia'
                          ? 'font-semibold text-[var(--pillar-islamic)]'
                          : 'font-semibold text-[var(--pillar-science)]'
                      }
                    >
                      {video.origin === 'malaysia'
                        ? 'Malaysia'
                        : lang === 'bm'
                          ? 'Luar Negara'
                          : 'International'}
                    </span>
                    {' · '}
                    {isShort ? 'YouTube Shorts · ' : ''}
                    {video.channel} · {video.durationLabel} ·{' '}
                    {video.videoLang === 'bm' ? 'BM' : 'EN'}
                  </p>
                  <h5 className="mt-1 font-display text-base font-semibold leading-snug text-[var(--ink-primary)] sm:text-lg">
                    {video.title}
                  </h5>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {video.whyItHelps[lang]}
                  </p>
                </div>

                <div className="mt-1 flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={() => handlePlay(video.id)}
                    aria-pressed={isPlaying}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold ${
                      isPlaying
                        ? 'border border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--ink-primary)]'
                        : 'bg-[var(--accent-primary)] text-[var(--on-accent)] hover:opacity-90'
                    }`}
                  >
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    <span>
                      {isPlaying
                        ? lang === 'bm'
                          ? 'Sedang dimainkan'
                          : 'Playing'
                        : isShort
                          ? lang === 'bm'
                            ? 'Tonton Shorts'
                            : 'Play Short'
                          : lang === 'bm'
                            ? 'Tonton di sini'
                            : 'Play here'}
                    </span>
                  </button>

                  <a
                    href={ytHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    {isShort ? (
                      <Clapperboard className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    ) : (
                      <ExternalLink className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                    )}
                    <span>{isShort ? 'YouTube Shorts' : 'YouTube'}</span>
                  </a>

                  {!isShort && (
                    <a
                      href={shortsSearchHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                    >
                      <Clapperboard className="h-3.5 w-3.5 text-[var(--pillar-science)]" aria-hidden="true" />
                      <span>Shorts</span>
                    </a>
                  )}

                  <a
                    href={tiktokHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
                  >
                    <Smartphone className="h-3.5 w-3.5 text-[var(--pillar-islamic)]" aria-hidden="true" />
                    <span>
                      {lang === 'bm' ? 'Klip TikTok' : 'TikTok Clips'}
                    </span>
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
