import { Easing, interpolate, spring } from "remotion";

// 120 BPM at 30fps: one beat is exactly 15 frames, so every cut below lands on a beat.
// scripts/generate-ad-music.mjs uses the same grid.
export const FPS = 30;
export const BEAT = 15;

export const CUTS = {
  hook: 0,
  problem: 90,
  reveal: 180,
  services: 270,
  process: 450,
  cta: 570,
  end: 720,
};
export const TOTAL = CUTS.end;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);
export const easeIn = Easing.bezier(0.7, 0, 0.84, 0);

// Clamped interpolation over two frame keys.
export const tween = (
  f: number,
  [a, b]: [number, number],
  [x, y]: [number, number],
  easing = easeOut,
) => interpolate(f, [a, b], [x, y], { ...clamp, easing });

export const pop = (f: number, damping = 13) =>
  spring({ frame: f, fps: FPS, config: { damping, stiffness: 170, mass: 0.8 } });

// Decaying shake after an impact at frame `at`.
export const shake = (f: number, at: number, strength = 14) => {
  const t = f - at;
  if (t < 0 || t > 14) return { x: 0, y: 0 };
  const d = strength * Math.exp(-t / 4);
  return { x: Math.sin(t * 2.7) * d, y: Math.cos(t * 3.3) * d };
};
