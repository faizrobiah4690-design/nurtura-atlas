import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Lang } from '../types/parenting';
import { UI_COPY, t } from '../data/uiCopy';

export interface HeroVideoSource {
  src: string;
  poster: string;
  alt: string;
}

export function MediaHeroBanner({
  video,
  lang,
  children,
  compact = false,
}: {
  video: HeroVideoSource;
  lang: Lang;
  children: ReactNode;
  compact?: boolean;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [paused, setPaused] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
  }, [video.src]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReducedMotion(mq.matches);
      if (mq.matches) setPaused(true);
    };
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const togglePlayback = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  };

  const showPosterOnly = reducedMotion || videoFailed;

  return (
    <section
      className={`relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-recess)] ${
        compact ? 'min-h-[260px]' : 'min-h-[340px] sm:min-h-[390px]'
      }`}
    >
      <img
        src={video.poster}
        alt={showPosterOnly ? video.alt : ''}
        aria-hidden={!showPosterOnly}
        className="absolute inset-0 h-full w-full object-cover"
      />

      {!showPosterOnly && (
        <video
          ref={videoRef}
          src={video.src}
          poster={video.poster}
          aria-label={video.alt}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onError={() => setVideoFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}

      <div
        aria-hidden="true"
        className="hero-scrim-overlay absolute inset-0"
      />

      <div
        className={`relative z-10 flex h-full flex-col justify-between gap-6 ${
          compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10 lg:p-12'
        }`}
      >
        <div className="max-w-2xl text-[var(--hero-ink)]">{children}</div>

        {!showPosterOnly && (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={togglePlayback}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-[13px] font-medium backdrop-blur-xs"
              style={{
                backgroundColor: 'var(--hero-control-bg)',
                borderColor: 'var(--hero-control-border)',
                color: 'var(--hero-ink)',
              }}
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_COPY.controls.playMotion, lang)}</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t(UI_COPY.controls.pauseMotion, lang)}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
