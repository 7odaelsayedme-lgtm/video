import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CUTS, easeInOut, tween } from "./anim";
import { C } from "./theme";
import { Logo } from "./ui";

const WIPES = [CUTS.problem, CUTS.reveal, CUTS.services, CUTS.process, CUTS.cta];
const wipeColors = [C.violet, C.pink, C.amber];

// Three slanted colour bars that sweep across and hide each cut.
export const CutWipes: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {WIPES.map((cut) =>
        wipeColors.map((color, i) => {
          const start = cut - 9 + i * 2;
          if (frame < start || frame > start + 16) return null;
          const x = tween(frame, [start, start + 16], [1700, -1700], easeInOut);
          return (
            <div
              key={`${cut}-${i}`}
              style={{
                position: "absolute",
                top: -400,
                left: 0,
                width: 1080,
                height: 2720,
                background: color,
                transform: `translateX(${x + i * 140}px) skewX(-18deg)`,
              }}
            />
          );
        }),
      )}
    </AbsoluteFill>
  );
};

export const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={frame % 12} />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

export const Vignette: React.FC = () => (
  <AbsoluteFill
    style={{
      background: "radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.65) 100%)",
      pointerEvents: "none",
    }}
  />
);

// Viewfinder corner marks, a quiet "we shoot video" cue.
export const Corners: React.FC = () => {
  const frame = useCurrentFrame();
  const inset = tween(frame, [0, 20], [0, 56]);
  const len = 70;
  const s: React.CSSProperties = { position: "absolute", width: len, height: len, borderColor: `${C.text}55`, borderStyle: "solid", borderWidth: 0 };
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: tween(frame, [0, 20], [0, 1]) }}>
      <div style={{ ...s, top: inset, left: inset, borderTopWidth: 4, borderLeftWidth: 4 }} />
      <div style={{ ...s, top: inset, right: inset, borderTopWidth: 4, borderRightWidth: 4 }} />
      <div style={{ ...s, bottom: inset, left: inset, borderBottomWidth: 4, borderLeftWidth: 4 }} />
      <div style={{ ...s, bottom: inset, right: inset, borderBottomWidth: 4, borderRightWidth: 4 }} />
    </AbsoluteFill>
  );
};

// Small logo bug at the top, from the reveal until the end card takes over.
export const Watermark: React.FC<{ brand: string; logo: string | null }> = ({ brand, logo }) => {
  const frame = useCurrentFrame();
  const o = Math.min(tween(frame, [CUTS.reveal + 20, CUTS.reveal + 35], [0, 0.85]), tween(frame, [CUTS.cta - 10, CUTS.cta], [0.85, 0]));
  return (
    <AbsoluteFill style={{ alignItems: "center", pointerEvents: "none", opacity: o }}>
      <div style={{ position: "absolute", top: 110 }}>
        <Logo brand={brand} src={logo} height={54} />
      </div>
    </AbsoluteFill>
  );
};
