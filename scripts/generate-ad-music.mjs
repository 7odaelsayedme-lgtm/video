// Original, royalty-free score for the MotionAd composition (24s, 120 BPM).
// One beat = 0.5s = 15 frames, matching src/ad/anim.ts, so every hit lands on a cut.
// Usage: npm run ad-music  (writes public/audio/ad-music.mp3, needs ffmpeg)
import { writeFileSync, mkdirSync } from "node:fs";

const SR = 44100;
const DURATION = 24;
const BEAT = 0.5;
const N = SR * DURATION;
const L = new Float32Array(N);
const R = new Float32Array(N);

// Scene cuts in seconds (frames / 30), mirrored from src/ad/anim.ts.
const CUT = { problem: 3, reveal: 6, services: 9, process: 15, cta: 19 };

const midi = (n) => 440 * 2 ** ((n - 69) / 12);
const add = (i, l, r = l) => {
  if (i >= 0 && i < N) {
    L[i] += l;
    R[i] += r;
  }
};
let seed = 7;
const noise = () => {
  seed = (seed * 16807) % 2147483647;
  return (seed / 2147483647) * 2 - 1;
};
const at = (t) => Math.floor(t * SR);

// Section helpers
const inDrop = (t) => t >= CUT.reveal && t < 22.5;
const muffled = (t) => t >= CUT.problem && t < CUT.reveal;

// Am - F - C - G, one chord per bar (2s)
const chords = [
  [57, 60, 64],
  [53, 57, 60],
  [48, 55, 64],
  [55, 59, 62],
];
const roots = [33, 29, 36, 31];
const barOf = (t) => Math.floor(t / 2) % 4;

// --- Instruments ---------------------------------------------------------

const kick = (t0, gain = 1, dark = false) => {
  let ph = 0;
  for (let j = 0; j < SR * 0.45; j++) {
    const t = j / SR;
    ph += (45 + (dark ? 60 : 120) * Math.exp(-t * 28)) / SR;
    add(at(t0) + j, Math.sin(2 * Math.PI * ph) * Math.exp(-t * 7) * 0.7 * gain);
  }
};

const clap = (t0, gain = 1) => {
  let prev = 0;
  for (let j = 0; j < SR * 0.18; j++) {
    const t = j / SR;
    const n = noise();
    const bp = n - prev;
    prev = n;
    const env = Math.exp(-t * 22) * (t < 0.02 ? 0.6 + 0.4 * Math.sin(t * 900) : 1);
    add(at(t0) + j, bp * env * 0.22 * gain, bp * env * 0.2 * gain);
  }
};

const hat = (t0, gain = 1) => {
  let prev = 0;
  for (let j = 0; j < SR * 0.05; j++) {
    const n = noise();
    const v = (n - prev) * Math.exp(-(j / SR) * 70) * 0.07 * gain;
    prev = n;
    add(at(t0) + j, v * 0.8, v);
  }
};

// Low boom + noise crash for big moments
const impact = (t0, gain = 1) => {
  kick(t0, 1.5 * gain);
  let lp = 0;
  for (let j = 0; j < SR * 1.6; j++) {
    const t = j / SR;
    lp += 0.25 * (noise() - lp);
    const v = lp * Math.exp(-t * 2.6) * 0.5 * gain;
    add(at(t0) + j, v, v * 0.9);
    add(at(t0) + j, Math.sin(2 * Math.PI * 41 * t) * Math.exp(-t * 2.2) * 0.35 * gain);
  }
};

// Filtered noise swelling into time `t1`
const whoosh = (t1, len = 0.45, gain = 1) => {
  const n = Math.floor(len * SR);
  let lp = 0;
  for (let j = 0; j < n; j++) {
    const p = j / n;
    lp += (0.02 + 0.35 * p) * (noise() - lp);
    const v = lp * p * p * 0.6 * gain;
    add(at(t1) - n + j, v * (1 - p * 0.5), v * (0.5 + p * 0.5));
  }
};

const riser = (t0, t1, gain = 1) => {
  let ph = 0;
  let lp = 0;
  for (let i = at(t0); i < at(t1); i++) {
    const p = (i - at(t0)) / (at(t1) - at(t0));
    ph += (200 + 1400 * p * p) / SR;
    lp += (0.01 + 0.3 * p) * (noise() - lp);
    add(i, (Math.sin(2 * Math.PI * ph) * 0.05 + lp * 0.25) * p * p * gain);
  }
};

const pluck = (t0, note, gain = 1, pan = 0) => {
  const f = midi(note);
  for (let j = 0; j < SR * 0.5; j++) {
    const t = j / SR;
    const v = (Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(4 * Math.PI * f * t) + 0.12 * Math.sin(6 * Math.PI * f * t)) * Math.exp(-t * 9) * 0.09 * gain;
    add(at(t0) + j, v * (1 - pan), v * (1 + pan));
  }
};

// --- Arrangement ---------------------------------------------------------

// Pad all the way through: dark and closed in the problem, open in the drop.
{
  const phases = new Float64Array(6);
  let lpL = 0;
  let lpR = 0;
  for (let i = 0; i < N; i++) {
    const t = i / SR;
    const chord = chords[barOf(t)];
    let sl = 0;
    let sr = 0;
    chord.forEach((note, k) => {
      [-0.1, 0.1].forEach((det, d) => {
        const idx = k * 2 + d;
        phases[idx] = (phases[idx] + midi(note + det) / SR) % 1;
        if (d === 0) sl += phases[idx] * 2 - 1;
        else sr += phases[idx] * 2 - 1;
      });
    });
    const cutoff = muffled(t) ? 0.012 : t < CUT.problem ? 0.025 : 0.07;
    lpL += cutoff * (sl - lpL);
    lpR += cutoff * (sr - lpR);
    const g = t < CUT.problem ? 0.07 : muffled(t) ? 0.06 : 0.085;
    add(i, lpL * g, lpR * g);
  }
}

// Hook: a hit on each word, a riser under it
[0, 1, 2].forEach((t, i) => impact(t, i === 2 ? 1 : 0.6));
riser(0.2, CUT.problem, 0.6);
whoosh(CUT.problem - 0.05, 0.4);

// Problem: muffled, ticking, bored
for (let t = CUT.problem; t < CUT.reveal; t += BEAT) kick(t, 0.45, true);
for (let t = CUT.problem; t < CUT.reveal; t += BEAT / 4) hat(t, 0.35);
whoosh(CUT.problem + 70 / 30 + 0.35, 0.5, 0.9); // the word that "passes by"
riser(CUT.reveal - 1.5, CUT.reveal, 1.2);

// Drop: full groove from the reveal to the end card
impact(CUT.reveal, 1.2);
for (let t = CUT.reveal; t < 22.5; t += BEAT) {
  kick(t);
  hat(t + BEAT / 2, 1);
  if (Math.round((t - CUT.reveal) / BEAT) % 2 === 1) clap(t);
}
for (let t = CUT.reveal; t < 22.5; t += BEAT / 2) {
  const f = midi(roots[barOf(t)]);
  for (let j = 0; j < SR * 0.22; j++) {
    const tt = j / SR;
    const s = Math.sin(2 * Math.PI * f * tt) + 0.4 * Math.sin(4 * Math.PI * f * tt);
    add(at(t) + j, s * Math.min(1, tt * 200) * Math.exp(-tt * 5) * 0.2);
  }
}
let step = 0;
for (let t = CUT.reveal; t < 22.5; t += BEAT / 2, step++) {
  const chord = chords[barOf(t)];
  pluck(t, chord[step % 3] + 12 + (step % 6 >= 3 ? 12 : 0), 0.8, step % 2 ? 0.4 : -0.4);
}

// Cut accents
[CUT.services, CUT.process, CUT.cta].forEach((t) => whoosh(t - 0.02, 0.45, 1.1));
[1.5, 3, 4.5].forEach((d) => whoosh(CUT.services + d, 0.3, 0.5));
[12, 36, 60, 84].forEach((f, i) => pluck(CUT.process + f / 30, [81, 84, 88, 93][i], 1.6));

// End card: logo impact, button ping, then let it ring
impact(CUT.cta, 1.3);
pluck(CUT.cta + 66 / 30, 93, 1.6);
pluck(CUT.cta + 66 / 30 + 0.12, 100, 1.1);
impact(22.5, 0.7);

// Soft clip and write 16-bit stereo WAV
const data = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  data.writeInt16LE(Math.round(Math.tanh(L[i] * 1.1) * 32000), i * 4);
  data.writeInt16LE(Math.round(Math.tanh(R[i] * 1.1) * 32000), i * 4 + 2);
}
const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + data.length, 4);
header.write("WAVEfmt ", 8);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(2, 22);
header.writeUInt32LE(SR, 24);
header.writeUInt32LE(SR * 4, 28);
header.writeUInt16LE(4, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(data.length, 40);

mkdirSync("public/audio", { recursive: true });
writeFileSync("public/audio/ad-music.wav", Buffer.concat([header, data]));
console.log("Wrote public/audio/ad-music.wav");
