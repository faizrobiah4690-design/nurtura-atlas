export type AmbientMode = 'off' | 'womb' | 'rain' | 'forest';
export type BreathPhase = 'inhale' | 'hold' | 'exhale';
export type SleepTimerMinutes = 0 | 15 | 30 | 60;

interface ActiveNodes {
  source: AudioBufferSourceNode;
  lfo?: OscillatorNode;
  lfoGain?: GainNode;
  masterGain: GainNode;
}

let sharedCtx: AudioContext | null = null;
let activeNodes: ActiveNodes | null = null;
let currentMode: AmbientMode = 'off';
let currentVolume = 0.45;
let timerMinutes: SleepTimerMinutes = 0;
let remainingSeconds = 0;
let countdownInterval: number | null = null;
let onExpireCallback: (() => void) | undefined;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedCtx) {
    sharedCtx = new Ctx();
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume().catch(() => {
      // Ignore autoplay resume blocks until next user gesture
    });
  }
  return sharedCtx;
}

function createNoiseBuffer(ctx: AudioContext, kind: 'brown' | 'pink', seconds = 4): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  if (kind === 'brown') {
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = Math.max(-1, Math.min(1, lastOut * 3.4));
    }
  } else {
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      const pink = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
      b6 = white * 0.115926;
      data[i] = Math.max(-1, Math.min(1, pink * 0.11));
    }
  }

  // Smooth loop boundary crossfade over last 2048 samples
  const fadeSamples = Math.min(2048, Math.floor(length / 8));
  for (let i = 0; i < fadeSamples; i++) {
    const t = i / fadeSamples;
    data[i] = data[i] * t + data[length - fadeSamples + i] * (1 - t);
  }

  return buffer;
}

function teardownNodes(fadeSec = 0.3) {
  const ctx = sharedCtx;
  const nodes = activeNodes;
  activeNodes = null;
  if (!nodes || !ctx) return;

  const now = ctx.currentTime;
  try {
    nodes.masterGain.gain.cancelScheduledValues(now);
    nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, now);
    nodes.masterGain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
  } catch {
    // Ignore scheduling errors
  }

  window.setTimeout(() => {
    try {
      nodes.source.stop();
      nodes.source.disconnect();
      nodes.lfo?.stop();
      nodes.lfo?.disconnect();
      nodes.lfoGain?.disconnect();
      nodes.masterGain.disconnect();
    } catch {
      // Already stopped
    }
  }, Math.ceil((fadeSec + 0.08) * 1000));
}

export function stopAmbient(): void {
  currentMode = 'off';
  teardownNodes(0.35);
}

export async function startAmbient(mode: AmbientMode): Promise<void> {
  if (mode === 'off') {
    stopAmbient();
    return;
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      // Continue safely
    }
  }

  teardownNodes(0.2);
  currentMode = mode;

  const masterGain = ctx.createGain();
  const now = ctx.currentTime;
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.linearRampToValueAtTime(Math.max(0.01, currentVolume * 0.65), now + 0.7);
  masterGain.connect(ctx.destination);

  const source = ctx.createBufferSource();
  source.loop = true;

  let lfo: OscillatorNode | undefined;
  let lfoGain: GainNode | undefined;

  if (mode === 'womb') {
    // Warm low-frequency brown noise + gentle heartbeat-paced rhythmic pulse (5 S's shush)
    source.buffer = createNoiseBuffer(ctx, 'brown', 5);
    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(240, now);
    lowpass.Q.setValueAtTime(0.8, now);

    const pulseFilter = ctx.createBiquadFilter();
    pulseFilter.type = 'lowshelf';
    pulseFilter.frequency.setValueAtTime(110, now);
    pulseFilter.gain.setValueAtTime(4, now);

    lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.24, now);
    lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(55, now);
    lfo.connect(lfoGain);
    lfoGain.connect(lowpass.frequency);
    lfo.start();

    source.connect(lowpass);
    lowpass.connect(pulseFilter);
    pulseFilter.connect(masterGain);
  } else if (mode === 'rain') {
    // Soft pink noise wash shaped like steady roof/canopy rainfall
    source.buffer = createNoiseBuffer(ctx, 'pink', 5);
    const highpass = ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(260, now);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(1750, now);
    lowpass.Q.setValueAtTime(0.5, now);

    source.connect(highpass);
    highpass.connect(lowpass);
    lowpass.connect(masterGain);
  } else {
    // Modulated forest breeze: soft pink noise through sweeping bandpass filter
    source.buffer = createNoiseBuffer(ctx, 'pink', 6);
    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(420, now);
    bandpass.Q.setValueAtTime(1.1, now);

    const warmth = ctx.createBiquadFilter();
    warmth.type = 'lowpass';
    warmth.frequency.setValueAtTime(950, now);

    lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.11, now);
    lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(190, now);
    lfo.connect(lfoGain);
    lfoGain.connect(bandpass.frequency);
    lfo.start();

    source.connect(bandpass);
    bandpass.connect(warmth);
    warmth.connect(masterGain);
  }

  source.start();
  activeNodes = { source, lfo, lfoGain, masterGain };
}

export const setAmbientMode = startAmbient;

export function setAmbientVolume(volume: number): void {
  currentVolume = Math.max(0, Math.min(1, volume));
  if (!sharedCtx || !activeNodes) return;
  const now = sharedCtx.currentTime;
  activeNodes.masterGain.gain.cancelScheduledValues(now);
  activeNodes.masterGain.gain.setTargetAtTime(
    currentMode === 'off' ? 0.0001 : Math.max(0.005, currentVolume * 0.65),
    now,
    0.08
  );
}

export function setSleepTimerMinutes(
  minutes: SleepTimerMinutes,
  onExpire?: () => void
): void {
  if (countdownInterval !== null) {
    window.clearInterval(countdownInterval);
    countdownInterval = null;
  }
  timerMinutes = minutes;
  onExpireCallback = onExpire;

  if (minutes === 0) {
    remainingSeconds = 0;
    return;
  }

  remainingSeconds = minutes * 60;
  countdownInterval = window.setInterval(() => {
    remainingSeconds = Math.max(0, remainingSeconds - 1);
    if (remainingSeconds <= 0) {
      if (countdownInterval !== null) {
        window.clearInterval(countdownInterval);
        countdownInterval = null;
      }
      timerMinutes = 0;
      stopAmbient();
      onExpireCallback?.();
    }
  }, 1000);
}

export function getAmbientState() {
  return {
    mode: currentMode,
    volume: currentVolume,
    timerMinutes,
    remainingSeconds,
  };
}

export function playBreathChime(phase: BreathPhase): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();

  const baseFreq =
    phase === 'inhale' ? 293.66 : phase === 'hold' ? 440.0 : 261.63;

  osc.type = 'sine';
  osc.frequency.setValueAtTime(baseFreq, now);

  harmonic.type = 'sine';
  harmonic.frequency.setValueAtTime(baseFreq * 1.5, now);

  const harmonicGain = ctx.createGain();
  harmonicGain.gain.setValueAtTime(0.22, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.075, now + 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

  osc.connect(gain);
  harmonic.connect(harmonicGain);
  harmonicGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + 1.0);
  harmonic.stop(now + 1.0);
}

export function playWinChime(): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    void ctx.resume().catch(() => {});
  }

  const now = ctx.currentTime;
  const freqs = [392.0, 587.33]; // G4 + D5 soft warm fifth

  freqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const startAt = now + idx * 0.09;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startAt);

    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.linearRampToValueAtTime(0.055, startAt + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.85);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startAt);
    osc.stop(startAt + 0.9);
  });
}
