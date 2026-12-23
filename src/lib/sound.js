import { useStore } from './store.js';

let ctx, noise;
/** Paper sounds are filtered noise, made on the spot. Browsers only allow them after a first tap. */
export function paperSound(kind) {
  if (!useStore.getState().sound || typeof AudioContext === 'undefined' || !navigator.userActivation?.hasBeenActive) return;
  ctx ??= new AudioContext();
  if (ctx.state === 'suspended') ctx.resume();
  if (!noise) { noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const { dur, from, to, gain } = { page: { dur: 0.5, from: 1400, to: 5200, gain: 0.1 }, cover: { dur: 0.8, from: 300, to: 1500, gain: 0.16 }, lift: { dur: 0.18, from: 2600, to: 4800, gain: 0.05 }, stick: { dur: 0.09, from: 900, to: 500, gain: 0.2 } }[kind];
  const t = ctx.currentTime, src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  src.buffer = noise; f.type = 'bandpass'; f.Q.value = 0.7; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(f).connect(g).connect(ctx.destination); src.start(t, Math.random() * 0.4, dur);
}
