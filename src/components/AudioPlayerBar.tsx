import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { Lang } from '../types/parenting';
import { getPreRenderedAudioUrl } from '../data/audioCatalog';
import type { AudioTrack, SpeechSpeed } from '../audio/speechEngine';

const SPEEDS: SpeechSpeed[] = [0.85, 1, 1.15, 1.25];

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const whole = Math.floor(sec);
  const mins = Math.floor(whole / 60);
  const rem = whole % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

function getErrorName(err: unknown): string {
  if (err && typeof err === 'object' && 'name' in err) {
    return String((err as { name?: unknown }).name);
  }
  return '';
}

export function AudioPlayerBar({
  track,
  lang,
  onClose,
  onOpenBook,
}: {
  track: AudioTrack | null;
  lang: Lang;
  onClose: () => void;
  onOpenBook?: (n: number) => void;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [segmentIndex, setSegmentIndex] = useState(0);
  const [speed, setSpeed] = useState<SpeechSpeed>(1);
  const [muted, setMuted] = useState(false);

  const [mp3Playing, setMp3Playing] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const speedRef = useRef<SpeechSpeed>(speed);
  const mutedRef = useRef<boolean>(muted);
  speedRef.current = speed;
  mutedRef.current = muted;

  const preRenderedUrl = track
    ? (track.audioUrl?.[lang] ?? getPreRenderedAudioUrl(track.id, lang))
    : null;

  useEffect(() => {
    setSegmentIndex(0);
    setCurrentTime(0);
    setDuration(0);
    setMp3Playing(false);
    setIsBuffering(false);
    setAutoplayBlocked(false);
    setAudioError(false);

    if (!track || !preRenderedUrl) {
      return;
    }

    const el = audioRef.current;
    if (!el) return;

    let cancelled = false;
    setIsBuffering(true);
    el.playbackRate = speedRef.current;
    el.muted = mutedRef.current;
    if (el.error || el.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
      el.load();
    }
    el.currentTime = 0;

    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          if (cancelled) return;
          setMp3Playing(true);
          setAutoplayBlocked(false);
          setAudioError(false);
          setIsBuffering(false);
        })
        .catch((err: unknown) => {
          if (cancelled) return;
          setMp3Playing(false);
          setIsBuffering(false);
          const name = getErrorName(err);
          if (name === 'NotAllowedError') {
            setAutoplayBlocked(true);
          } else if (name !== 'AbortError') {
            setAudioError(true);
          }
        });
    } else {
      setIsBuffering(false);
    }

    return () => {
      cancelled = true;
      el.pause();
    };
  }, [track, lang, preRenderedUrl]);

  if (!track) return null;

  const totalSegments = Math.max(1, track.segments.length);
  const activeSegment = track.segments[segmentIndex] ?? track.segments[0];
  const isPlaying = Boolean(preRenderedUrl && mp3Playing);

  const handleTogglePlay = () => {
    const el = audioRef.current;
    if (!el || !preRenderedUrl) return;

    if (mp3Playing) {
      el.pause();
      setMp3Playing(false);
      setIsBuffering(false);
      return;
    }

    setAutoplayBlocked(false);
    setIsBuffering(true);
    el.playbackRate = speed;
    el.muted = muted;

    if (audioError) {
      setAudioError(false);
      el.load();
    }

    const playPromise = el.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          setMp3Playing(true);
          setAutoplayBlocked(false);
          setAudioError(false);
          setIsBuffering(false);
        })
        .catch((err: unknown) => {
          setMp3Playing(false);
          setIsBuffering(false);
          const name = getErrorName(err);
          if (name === 'NotAllowedError') {
            setAutoplayBlocked(true);
          } else if (name !== 'AbortError') {
            setAudioError(true);
          }
        });
    } else {
      setIsBuffering(false);
    }
  };

  const handlePrev = () => {
    const prevIdx = Math.max(0, segmentIndex - 1);
    setSegmentIndex(prevIdx);

    if (preRenderedUrl && audioRef.current && duration > 0) {
      const targetTime = (prevIdx / totalSegments) * duration;
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const handleNext = () => {
    const nextIdx = Math.min(totalSegments - 1, segmentIndex + 1);
    setSegmentIndex(nextIdx);

    if (preRenderedUrl && audioRef.current && duration > 0) {
      const targetTime = (nextIdx / totalSegments) * duration;
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const handleCycleSpeed = () => {
    const currentIdx = SPEEDS.indexOf(speed);
    const nextSpeed = SPEEDS[(currentIdx + 1) % SPEEDS.length];
    setSpeed(nextSpeed);

    if (audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (audioRef.current) {
      audioRef.current.muted = nextMuted;
    }
  };

  const handleScrub = (nextSec: number) => {
    setCurrentTime(nextSec);
    if (audioRef.current) {
      audioRef.current.currentTime = nextSec;
    }
    if (duration > 0) {
      const idx = Math.min(
        totalSegments - 1,
        Math.floor((nextSec / duration) * totalSegments)
      );
      setSegmentIndex(Math.max(0, idx));
    }
  };

  const handleClose = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setMp3Playing(false);
    setIsBuffering(false);
    onClose();
  };

  const statusMessage = !preRenderedUrl
    ? lang === 'bm'
      ? 'Audio belum tersedia untuk segmen ini.'
      : 'Audio is unavailable for this track.'
    : audioError
      ? lang === 'bm'
        ? 'Audio gagal dimuatkan. Tekan Main untuk cuba semula.'
        : 'Audio failed to load. Press Play to retry.'
      : autoplayBlocked
        ? lang === 'bm'
          ? 'Tekan Main untuk mendengar audio.'
          : 'Press Play to listen.'
        : null;

  return (
    <aside
      aria-label={lang === 'bm' ? 'Pemain audio panduan' : 'Audio brief player'}
      className="fixed inset-x-0 bottom-[64px] z-40 border-t border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2.5 text-[var(--ink-primary)] shadow-md sm:px-6 lg:sticky lg:bottom-0"
    >
      {preRenderedUrl && (
        <audio
          key={preRenderedUrl}
          ref={audioRef}
          src={preRenderedUrl}
          preload="auto"
          onPlay={() => {
            setMp3Playing(true);
            setAutoplayBlocked(false);
            setAudioError(false);
          }}
          onPlaying={() => {
            setMp3Playing(true);
            setIsBuffering(false);
            setAutoplayBlocked(false);
            setAudioError(false);
          }}
          onWaiting={() => setIsBuffering(true)}
          onCanPlay={() => setIsBuffering(false)}
          onPause={() => {
            setMp3Playing(false);
            setIsBuffering(false);
          }}
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || 0);
            e.currentTarget.playbackRate = speedRef.current;
            e.currentTarget.muted = mutedRef.current;
          }}
          onTimeUpdate={(e) => {
            const cur = e.currentTarget.currentTime;
            const dur = e.currentTarget.duration || 0;
            setCurrentTime(cur);
            if (dur > 0) {
              setDuration(dur);
              const idx = Math.min(
                totalSegments - 1,
                Math.floor((cur / dur) * totalSegments)
              );
              setSegmentIndex(Math.max(0, idx));
            }
          }}
          onEnded={() => {
            setMp3Playing(false);
            setIsBuffering(false);
            setSegmentIndex(0);
            setCurrentTime(0);
          }}
          onError={() => {
            setMp3Playing(false);
            setIsBuffering(false);
            setAudioError(true);
          }}
        />
      )}

      <div className="mx-auto flex max-w-[1240px] flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div
            aria-hidden="true"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[var(--accent-soft)] text-[var(--accent-primary)]"
          >
            {isPlaying ? (
              <div className="flex h-4 items-end gap-0.5">
                <span className="h-3 w-0.5 origin-bottom animate-pulse bg-[var(--accent-primary)] motion-reduce:animate-none" />
                <span className="h-4 w-0.5 origin-bottom animate-pulse bg-[var(--accent-primary)] motion-reduce:animate-none" />
                <span className="h-2.5 w-0.5 origin-bottom animate-pulse bg-[var(--accent-primary)] motion-reduce:animate-none" />
                <span className="h-3.5 w-0.5 origin-bottom animate-pulse bg-[var(--accent-primary)] motion-reduce:animate-none" />
              </div>
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <p className="truncate font-display text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                {track.title[lang]}
              </p>
              <span className="text-xs font-medium tabular-nums text-[var(--ink-muted)]">
                {segmentIndex + 1} / {totalSegments}
              </span>
            </div>

            {activeSegment && (
              <p className="truncate text-xs text-[var(--ink-secondary)]">
                {activeSegment.heading[lang]}: {activeSegment.text[lang]}
              </p>
            )}

            {statusMessage && (
              <p
                role={audioError ? 'alert' : 'status'}
                className={`mt-0.5 text-xs font-medium ${
                  audioError
                    ? 'text-[var(--accent-primary)]'
                    : 'text-[var(--pillar-islamic)]'
                }`}
              >
                {statusMessage}
              </p>
            )}

            {preRenderedUrl && (
              <div className="mt-1.5 flex items-center gap-2">
                <input
                  type="range"
                  aria-label={lang === 'bm' ? 'Kemajuan audio' : 'Audio progress'}
                  min={0}
                  max={duration > 0 ? duration : 100}
                  step={0.5}
                  value={currentTime}
                  onChange={(e) => handleScrub(Number(e.target.value))}
                  className="h-1.5 flex-1 accent-[var(--accent-primary)]"
                />
                <span className="shrink-0 text-[11px] font-medium tabular-nums text-[var(--ink-muted)]">
                  {formatSeconds(currentTime)} / {formatSeconds(duration)}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {track.sourceBookNumber !== undefined && onOpenBook && (
            <button
              type="button"
              onClick={() => onOpenBook(track.sourceBookNumber!)}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="tabular-nums">#{track.sourceBookNumber}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handlePrev}
            disabled={segmentIndex === 0}
            aria-label={lang === 'bm' ? 'Segmen sebelumnya' : 'Previous segment'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] disabled:opacity-40"
          >
            <SkipBack className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            disabled={!preRenderedUrl}
            aria-busy={isBuffering}
            aria-label={
              isPlaying
                ? lang === 'bm'
                  ? 'Jeda audio'
                  : 'Pause audio'
                : lang === 'bm'
                  ? 'Mainkan audio'
                  : 'Play audio'
            }
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 text-xs font-semibold text-[var(--on-accent)] disabled:opacity-40"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {isPlaying
                ? lang === 'bm'
                  ? 'Jeda'
                  : 'Pause'
                : lang === 'bm'
                  ? 'Main'
                  : 'Play'}
            </span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={segmentIndex >= totalSegments - 1}
            aria-label={lang === 'bm' ? 'Segmen seterusnya' : 'Next segment'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)] disabled:opacity-40"
          >
            <SkipForward className="h-4 w-4" aria-hidden="true" />
          </button>

          {preRenderedUrl && (
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={
                muted
                  ? lang === 'bm'
                    ? 'Nyahsenyap audio'
                    : 'Unmute audio'
                  : lang === 'bm'
                    ? 'Senyapkan audio'
                    : 'Mute audio'
              }
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
            >
              {muted ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={handleCycleSpeed}
            aria-label={
              lang === 'bm'
                ? `Kelajuan pertuturan ${speed}x`
                : `Playback speed ${speed}x`
            }
            className="inline-flex min-h-[44px] items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 text-xs font-semibold tabular-nums text-[var(--ink-primary)] hover:border-[var(--border-strong)]"
          >
            {speed}x
          </button>

          <button
            type="button"
            onClick={handleClose}
            aria-label={lang === 'bm' ? 'Tutup pemain audio' : 'Close audio player'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
