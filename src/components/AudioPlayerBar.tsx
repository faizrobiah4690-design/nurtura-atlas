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
import { playBreathChime } from '../audio/soundEngine';
import {
  jumpToSegment,
  pauseSpeech,
  playTrack,
  resumeSpeech,
  setSpeechSpeed,
  stopSpeech,
  type AudioTrack,
  type SpeechPlaybackState,
  type SpeechSpeed,
} from '../audio/speechEngine';

const SPEEDS: SpeechSpeed[] = [0.85, 1, 1.15, 1.25];

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const whole = Math.floor(sec);
  const mins = Math.floor(whole / 60);
  const rem = whole % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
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
  const guidedTimerRef = useRef<number | null>(null);

  const [segmentIndex, setSegmentIndex] = useState(0);
  const [speechState, setSpeechState] = useState<SpeechPlaybackState>('idle');
  const [speed, setSpeed] = useState<SpeechSpeed>(1);

  const [mp3Failed, setMp3Failed] = useState(false);
  const [mp3Playing, setMp3Playing] = useState(false);
  const [muted, setMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [guidedPlaying, setGuidedPlaying] = useState(false);

  const preRenderedUrl = track
    ? (track.audioUrl?.[lang] ?? getPreRenderedAudioUrl(track.id, lang))
    : null;
  const usingMp3 = Boolean(preRenderedUrl && !mp3Failed);

  const clearGuidedTimer = () => {
    if (guidedTimerRef.current !== null) {
      window.clearInterval(guidedTimerRef.current);
      guidedTimerRef.current = null;
    }
  };

  useEffect(() => {
    clearGuidedTimer();
    setGuidedPlaying(false);
    setSegmentIndex(0);
    setCurrentTime(0);
    setDuration(0);
    setMp3Failed(false);
    setMp3Playing(false);

    if (!track) {
      stopSpeech();
      setSpeechState('idle');
      return;
    }

    if (preRenderedUrl) {
      stopSpeech();
      setSpeechState('idle');
      const el = audioRef.current;
      if (el) {
        el.playbackRate = speed;
        el.muted = muted;
        el.currentTime = 0;
        const playPromise = el.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              setMp3Playing(true);
            })
            .catch(() => {
              // Browser autoplay gate: stay cleanly paused until user presses Play/Main
              setMp3Playing(false);
            });
        }
      }
      return;
    }

    playTrack(
      track,
      lang,
      speed,
      {
        onSegmentChange: (idx) => setSegmentIndex(idx),
        onStateChange: (state) => setSpeechState(state),
      },
      0
    );

    return () => {
      stopSpeech();
      clearGuidedTimer();
    };
    // Restart cleanly when track ID, preRenderedUrl, or active language changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track?.id, lang, preRenderedUrl]);

  useEffect(() => {
    if (!usingMp3 && mp3Failed && track) {
      playTrack(
        track,
        lang,
        speed,
        {
          onSegmentChange: (idx) => setSegmentIndex(idx),
          onStateChange: (state) => setSpeechState(state),
        },
        0
      );
    }
    // Fall back cleanly if an MP3 fails to load
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mp3Failed]);

  useEffect(() => {
    if (!guidedPlaying || !track) {
      clearGuidedTimer();
      return;
    }
    const intervalMs = Math.round(8000 / speed);
    guidedTimerRef.current = window.setInterval(() => {
      setSegmentIndex((prev) => {
        if (prev + 1 < track.segments.length) {
          playBreathChime('hold');
          return prev + 1;
        }
        setGuidedPlaying(false);
        return prev;
      });
    }, intervalMs);

    return () => clearGuidedTimer();
  }, [guidedPlaying, speed, track]);

  if (!track) return null;

  const totalSegments = Math.max(1, track.segments.length);
  const activeSegment = track.segments[segmentIndex] ?? track.segments[0];
  const isGuided = !usingMp3 && speechState === 'guided';
  const isPlaying = usingMp3
    ? mp3Playing
    : isGuided
      ? guidedPlaying
      : speechState === 'playing';

  const handleTogglePlay = () => {
    if (usingMp3) {
      const el = audioRef.current;
      if (!el) return;
      if (mp3Playing) {
        el.pause();
        setMp3Playing(false);
      } else {
        el.playbackRate = speed;
        el.muted = muted;
        void el
          .play()
          .then(() => setMp3Playing(true))
          .catch(() => setMp3Playing(false));
      }
      return;
    }

    if (isGuided) {
      if (guidedPlaying) {
        setGuidedPlaying(false);
      } else {
        if (segmentIndex >= totalSegments - 1) {
          setSegmentIndex(0);
        }
        playBreathChime('inhale');
        setGuidedPlaying(true);
      }
      return;
    }

    if (speechState === 'playing') {
      pauseSpeech();
    } else if (speechState === 'paused') {
      resumeSpeech();
    } else {
      playTrack(
        track,
        lang,
        speed,
        {
          onSegmentChange: (idx) => setSegmentIndex(idx),
          onStateChange: (state) => setSpeechState(state),
        },
        speechState === 'ended' ? 0 : segmentIndex
      );
    }
  };

  const handlePrev = () => {
    const prevIdx = Math.max(0, segmentIndex - 1);
    setSegmentIndex(prevIdx);

    if (usingMp3 && audioRef.current && duration > 0) {
      const targetTime = (prevIdx / totalSegments) * duration;
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
      return;
    }

    if (isGuided) {
      playBreathChime('exhale');
      return;
    }

    jumpToSegment(prevIdx);
  };

  const handleNext = () => {
    const nextIdx = Math.min(totalSegments - 1, segmentIndex + 1);
    setSegmentIndex(nextIdx);

    if (usingMp3 && audioRef.current && duration > 0) {
      const targetTime = (nextIdx / totalSegments) * duration;
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
      return;
    }

    if (isGuided) {
      playBreathChime('hold');
      return;
    }

    jumpToSegment(nextIdx);
  };

  const handleCycleSpeed = () => {
    const currentIdx = SPEEDS.indexOf(speed);
    const nextSpeed = SPEEDS[(currentIdx + 1) % SPEEDS.length];
    setSpeed(nextSpeed);

    if (usingMp3 && audioRef.current) {
      audioRef.current.playbackRate = nextSpeed;
      return;
    }

    if (!isGuided) {
      setSpeechSpeed(nextSpeed, isPlaying);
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
    clearGuidedTimer();
    setGuidedPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
    stopSpeech();
    onClose();
  };

  return (
    <aside
      aria-label={lang === 'bm' ? 'Pemain audio panduan' : 'Audio brief player'}
      className="fixed inset-x-0 bottom-[64px] z-40 border-t border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2.5 text-[var(--ink-primary)] shadow-md sm:px-6 lg:sticky lg:bottom-0"
    >
      {usingMp3 && preRenderedUrl && (
        <audio
          ref={audioRef}
          src={preRenderedUrl}
          preload="auto"
          onPlay={() => setMp3Playing(true)}
          onPause={() => setMp3Playing(false)}
          onLoadedMetadata={(e) => {
            setDuration(e.currentTarget.duration || 0);
            e.currentTarget.playbackRate = speed;
            e.currentTarget.muted = muted;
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
            setSegmentIndex(0);
            setCurrentTime(0);
          }}
          onError={() => {
            setMp3Failed(true);
            setMp3Playing(false);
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

            {isGuided && (
              <p className="mt-0.5 text-xs font-medium text-[var(--pillar-islamic)]">
                {lang === 'bm'
                  ? 'Mod Bacaan Berpandu: tekan Main untuk rentak lembut setiap langkah.'
                  : 'Guided Reading Mode: press Play to pace through each step gently.'}
              </p>
            )}

            {usingMp3 && (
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
            aria-label={
              isPlaying
                ? lang === 'bm'
                  ? 'Jeda audio'
                  : 'Pause audio'
                : lang === 'bm'
                  ? 'Mainkan audio'
                  : 'Play audio'
            }
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-3.5 text-xs font-semibold text-[var(--on-accent)]"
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

          {usingMp3 && (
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
