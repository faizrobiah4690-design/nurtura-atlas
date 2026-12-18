import type { BilingualText, Lang } from '../types/parenting';

export interface AudioSegment {
  heading: BilingualText;
  text: BilingualText;
}

export interface AudioTrack {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  segments: AudioSegment[];
  sourceBookNumber?: number;
  audioUrl?: { en: string; bm: string };
}

export type SpeechSpeed = 0.85 | 1 | 1.15 | 1.25;
export type SpeechPlaybackState =
  | 'idle'
  | 'playing'
  | 'paused'
  | 'ended'
  | 'guided'
  | 'unsupported';

export interface SpeechCallbacks {
  onSegmentChange?: (index: number) => void;
  onStateChange?: (state: SpeechPlaybackState) => void;
}

let activeTrack: AudioTrack | null = null;
let activeLang: Lang = 'en';
let activeSpeed: SpeechSpeed = 1;
let activeSegmentIndex = 0;
let activeCallbacks: SpeechCallbacks = {};
let watchdogTimer: number | null = null;
let speakDelayTimer: number | null = null;
let startupCheckTimer: number | null = null;
let playbackToken = 0;
let cachedVoices: SpeechSynthesisVoice[] = [];

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

function refreshVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) {
    cachedVoices = voices;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  try {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      refreshVoices();
    });
  } catch {
    // Older Safari fallback
    window.speechSynthesis.onvoiceschanged = () => {
      refreshVoices();
    };
  }
}

export function pickBestVoice(lang: Lang): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = refreshVoices();
  if (!voices.length) return null;

  const candidateVoices =
    lang === 'bm'
      ? voices.filter(
          (v) =>
            !v.lang.toLowerCase().startsWith('id') &&
            !/indonesia/i.test(v.name)
        )
      : voices;

  const preferredTags =
    lang === 'bm'
      ? ['ms-my', 'ms_my', 'ms']
      : ['en-my', 'en-gb', 'en_gb', 'en-us', 'en_us', 'en'];

  for (const tag of preferredTags) {
    const exact = candidateVoices.find((v) => v.lang.toLowerCase() === tag);
    if (exact) return exact;
    const prefix = candidateVoices.find((v) =>
      v.lang.toLowerCase().startsWith(tag)
    );
    if (prefix) return prefix;
  }

  return null;
}

export function getSpeechDiagnostic(lang: Lang): {
  supported: boolean;
  hasVoice: boolean;
  voiceName: string | null;
} {
  const supported = isSpeechSupported();
  if (!supported) {
    return { supported: false, hasVoice: false, voiceName: null };
  }
  const voices = refreshVoices();
  const matched = pickBestVoice(lang);
  if (lang === 'bm') {
    return {
      supported: true,
      hasVoice: Boolean(matched),
      voiceName: matched?.name ?? null,
    };
  }
  return {
    supported: true,
    hasVoice: Boolean(matched) || voices.length > 0,
    voiceName: matched?.name ?? voices[0]?.name ?? null,
  };
}

function clearTimers() {
  if (watchdogTimer !== null) {
    window.clearInterval(watchdogTimer);
    watchdogTimer = null;
  }
  if (speakDelayTimer !== null) {
    window.clearTimeout(speakDelayTimer);
    speakDelayTimer = null;
  }
  if (startupCheckTimer !== null) {
    window.clearTimeout(startupCheckTimer);
    startupCheckTimer = null;
  }
}

function startWatchdog(token: number) {
  if (watchdogTimer !== null) {
    window.clearInterval(watchdogTimer);
  }
  if (!isSpeechSupported()) return;
  watchdogTimer = window.setInterval(() => {
    if (token !== playbackToken) {
      if (watchdogTimer !== null) {
        window.clearInterval(watchdogTimer);
        watchdogTimer = null;
      }
      return;
    }
    const synth = window.speechSynthesis;
    if (synth.speaking && !synth.paused) {
      synth.pause();
      synth.resume();
    }
  }, 12000);
}

function speakSegment(index: number, token: number) {
  if (token !== playbackToken || !activeTrack) return;
  if (!isSpeechSupported()) {
    activeCallbacks.onStateChange?.('guided');
    return;
  }

  const segments = activeTrack.segments;
  if (index < 0 || index >= segments.length) {
    clearTimers();
    activeCallbacks.onStateChange?.('ended');
    return;
  }

  clearTimers();
  activeSegmentIndex = index;
  activeCallbacks.onSegmentChange?.(index);

  const diag = getSpeechDiagnostic(activeLang);
  if (!diag.hasVoice) {
    activeCallbacks.onStateChange?.('guided');
    return;
  }

  const segment = segments[index];
  const content = `${segment.heading[activeLang]}. ${segment.text[activeLang]}`;
  const utterance = new SpeechSynthesisUtterance(content);
  utterance.lang = activeLang === 'bm' ? 'ms-MY' : 'en-US';
  utterance.rate = activeSpeed;
  utterance.pitch = 1;

  const voice = pickBestVoice(activeLang);
  if (activeLang === 'bm' && !voice) {
    activeCallbacks.onStateChange?.('guided');
    return;
  }
  if (voice) {
    utterance.voice = voice;
  }

  let didStart = false;

  utterance.onstart = () => {
    if (token !== playbackToken) return;
    didStart = true;
    if (startupCheckTimer !== null) {
      window.clearTimeout(startupCheckTimer);
      startupCheckTimer = null;
    }
    activeCallbacks.onStateChange?.('playing');
    startWatchdog(token);
  };

  utterance.onend = () => {
    if (token !== playbackToken) return;
    clearTimers();
    // Never silently jump 1/4 -> 4/4 if browser dropped speak() before onstart fired
    if (!didStart) {
      activeCallbacks.onStateChange?.('guided');
      return;
    }
    if (index + 1 < segments.length) {
      speakSegment(index + 1, token);
    } else {
      activeCallbacks.onStateChange?.('ended');
    }
  };

  utterance.onerror = (ev) => {
    if (token !== playbackToken) return;
    if (ev.error === 'interrupted' || ev.error === 'canceled') return;
    clearTimers();
    activeCallbacks.onStateChange?.('guided');
  };

  const synth = window.speechSynthesis;
  synth.cancel();

  // 60ms delay after cancel() avoids Chromium silently dropping the new speak() call
  speakDelayTimer = window.setTimeout(() => {
    if (token !== playbackToken) return;
    synth.speak(utterance);

    startupCheckTimer = window.setTimeout(() => {
      if (token !== playbackToken) return;
      if (!didStart && !synth.speaking) {
        clearTimers();
        activeCallbacks.onStateChange?.('guided');
      }
    }, 700);
  }, 60);
}

export function playTrack(
  track: AudioTrack,
  lang: Lang,
  speed: SpeechSpeed,
  callbacks: SpeechCallbacks,
  startIndex = 0
): void {
  playbackToken += 1;
  const token = playbackToken;
  activeTrack = track;
  activeLang = lang;
  activeSpeed = speed;
  activeCallbacks = callbacks;

  if (!isSpeechSupported()) {
    callbacks.onStateChange?.('guided');
    return;
  }

  speakSegment(startIndex, token);
}

export function pauseSpeech(): void {
  if (!isSpeechSupported()) return;
  clearTimers();
  window.speechSynthesis.pause();
  activeCallbacks.onStateChange?.('paused');
}

export function resumeSpeech(): void {
  if (!isSpeechSupported()) return;
  const synth = window.speechSynthesis;
  if (synth.paused) {
    synth.resume();
    activeCallbacks.onStateChange?.('playing');
    startWatchdog(playbackToken);
  } else if (activeTrack) {
    playbackToken += 1;
    speakSegment(activeSegmentIndex, playbackToken);
  }
}

export function stopSpeech(): void {
  playbackToken += 1;
  clearTimers();
  activeTrack = null;
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
  activeCallbacks.onStateChange?.('idle');
}

export function setSpeechSpeed(speed: SpeechSpeed, isCurrentlyPlaying: boolean): void {
  activeSpeed = speed;
  if (isCurrentlyPlaying && activeTrack) {
    playbackToken += 1;
    speakSegment(activeSegmentIndex, playbackToken);
  }
}

export function jumpToSegment(index: number): void {
  if (!activeTrack) return;
  playbackToken += 1;
  speakSegment(index, playbackToken);
}
