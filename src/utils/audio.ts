import { PadSoundId } from '../data/portfolio';

let audioCtx: AudioContext | null = null;
let masterGain: GainNode | null = null;

function ensureAudio(): AudioContext | null {
  try {
    if (!audioCtx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      audioCtx = new Ctor();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.55;
      masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
      void audioCtx.resume();
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function envelope(g: GainNode, t: number, a: number, d: number, peak: number): void {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
}

function tone(
  ctx: AudioContext,
  master: GainNode,
  type: OscillatorType,
  f0: number,
  f1: number,
  t: number,
  dur: number,
  peak: number,
  attack = 0.005,
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(f0, t);
  if (f1 !== f0) {
    osc.frequency.exponentialRampToValueAtTime(f1, t + dur);
  }
  envelope(gain, t, attack, dur, peak);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t);
  osc.stop(t + dur + attack + 0.05);
}

function noiseBurst(
  ctx: AudioContext,
  master: GainNode,
  t: number,
  dur: number,
  peak: number,
  filterType: BiquadFilterType,
  freq: number,
  q?: number,
): void {
  const len = Math.floor(ctx.sampleRate * (dur + 0.05));
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.value = freq;
  if (q !== undefined) {
    filter.Q.value = q;
  }
  const gain = ctx.createGain();
  envelope(gain, t, 0.003, dur, peak);
  source.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  source.start(t);
  source.stop(t + dur + 0.05);
}

export function playPadSound(id: PadSoundId): void {
  const ctx = ensureAudio();
  if (!ctx || !masterGain) return;
  const t = ctx.currentTime + 0.005;

  switch (id) {
    case 'kick':
      tone(ctx, masterGain, 'sine', 150, 42, t, 0.3, 1.0, 0.004);
      break;
    case 'snare':
      noiseBurst(ctx, masterGain, t, 0.18, 0.7, 'highpass', 1400);
      tone(ctx, masterGain, 'triangle', 200, 140, t, 0.1, 0.5, 0.003);
      break;
    case 'hat':
      noiseBurst(ctx, masterGain, t, 0.06, 0.45, 'highpass', 8000);
      break;
    case 'cowbell':
      tone(ctx, masterGain, 'square', 587, 587, t, 0.28, 0.22, 0.002);
      tone(ctx, masterGain, 'square', 845, 845, t, 0.28, 0.22, 0.002);
      break;
    case 'talking': {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(200, t);
      osc.frequency.exponentialRampToValueAtTime(340, t + 0.12);
      osc.frequency.exponentialRampToValueAtTime(170, t + 0.4);
      envelope(gain, t, 0.006, 0.42, 0.85);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(t);
      osc.stop(t + 0.5);
      break;
    }
    case 'keys':
      [261.63, 329.63, 392.0, 493.88].forEach((freq) => {
        if (masterGain) {
          tone(ctx, masterGain, 'triangle', freq, freq, t, 0.9, 0.17, 0.01);
        }
      });
      break;
    case 'shaker':
      noiseBurst(ctx, masterGain, t, 0.12, 0.4, 'bandpass', 6000, 1);
      break;
    case 'bass': {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = 'sawtooth';
      osc.frequency.value = 55;
      filter.type = 'lowpass';
      filter.frequency.value = 220;
      envelope(gain, t, 0.01, 0.55, 0.9);
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(masterGain);
      osc.start(t);
      osc.stop(t + 0.65);
      break;
    }
  }
}

export const DEMO_GROOVE: Array<PadSoundId[]> = [
  ['kick', 'shaker', 'keys'],
  ['hat'],
  ['shaker'],
  ['talking', 'hat'],
  ['kick', 'snare'],
  ['shaker'],
  ['cowbell', 'hat'],
  ['talking'],
  ['kick', 'bass'],
  ['hat'],
  ['shaker', 'cowbell'],
  ['snare'],
  ['kick', 'hat'],
  ['shaker'],
  ['talking', 'keys'],
  ['hat', 'cowbell'],
];
