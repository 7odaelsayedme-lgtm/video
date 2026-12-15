import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CUTS } from "./anim";
import { C } from "./theme";

const orbs = [
  { color: C.blue, x: 20, y: 22, size: 900, sx: 0.7, sy: 0.5 },
  { color: C.cyan, x: 85, y: 58, size: 800, sx: -0.6, sy: 0.8 },
  { color: C.orange, x: 30, y: 88, size: 650, sx: 0.9, sy: -0.4 },
  { color: C.steel, x: 75, y: 10, size: 520, sx: -0.5, sy: -0.7 },
];

// Living background for the whole ad. It drains of colour during the
// "ordinary content" scene and floods back on the reveal.
export const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const sat = interpolate(
    frame,
    [CUTS.problem, CUTS.problem + 10, CUTS.reveal - 2, CUTS.reveal + 6],
    [1, 0.05, 0.05, 1.3],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const glow = interpolate(
    frame,
    [0, 30, CUTS.problem, CUTS.problem + 10, CUTS.reveal, CUTS.reveal + 10],
    [0.15, 0.4, 0.4, 0.18, 0.18, 0.55],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ filter: `saturate(${sat})` }}>
        {orbs.map((o, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: `${o.x}%`,
              top: `${o.y}%`,
              width: o.size,
              height: o.size,
              borderRadius: "50%",
              background: `radial-gradient(circle, ${o.color} 0%, transparent 65%)`,
              opacity: glow,
              transform: `translate(-50%, -50%) translate(${Math.sin(frame / 45 * o.sx + i) * 120}px, ${Math.cos(frame / 55 * o.sy + i) * 160}px)`,
            }}
          />
        ))}
      </AbsoluteFill>
      {/* Perspective grid floor drifting towards the viewer */}
      <div
        style={{
          position: "absolute",
          left: "-50%",
          width: "200%",
          top: "55%",
          height: "90%",
          transformOrigin: "50% 0%",
          transform: "perspective(700px) rotateX(62deg)",
          backgroundImage: `linear-gradient(${C.text}1a 2px, transparent 2px), linear-gradient(90deg, ${C.text}1a 2px, transparent 2px)`,
          backgroundSize: "120px 120px",
          backgroundPosition: `0px ${(frame * 4) % 120}px`,
          maskImage: "linear-gradient(to bottom, transparent, black 30%, black 60%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent, black 30%, black 60%, transparent)",
        }}
      />
    </AbsoluteFill>
  );
};
