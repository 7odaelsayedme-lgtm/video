import { AbsoluteFill, useCurrentFrame } from "remotion";
import { shake, tween } from "../anim";
import { C, gradientText } from "../theme";
import { Pop } from "../ui";

// Three words land on beats 0, 2 and 4; the last one hits hardest.
export const Hook: React.FC<{ words: string[] }> = ({ words }) => {
  const f = useCurrentFrame();
  const hits = [0, 30, 60];
  const s = hits.reduce(
    (acc, at, i) => {
      const k = shake(f, at, i === 2 ? 22 : 8);
      return { x: acc.x + k.x, y: acc.y + k.y };
    },
    { x: 0, y: 0 },
  );
  const ring = tween(f, [60, 85], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        transform: `translate(${s.x}px, ${s.y}px) scale(${tween(f, [0, 90], [1, 1.08])})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          border: `6px solid ${C.pink}`,
          opacity: 1 - ring,
          transform: `scale(${0.3 + ring * 1.2})`,
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1.15 }}>
        <Pop at={hits[0]} style={{ fontSize: 170, fontWeight: 900, color: C.text }}>
          {words[0]}
        </Pop>
        <Pop at={hits[1]} style={{ fontSize: 170, fontWeight: 900, color: C.text }}>
          {words[1]}
        </Pop>
        <Pop at={hits[2]} rise={160} style={{ fontSize: 270, fontWeight: 900, filter: `drop-shadow(0 0 40px ${C.pink}88)` }}>
          <span style={gradientText()}>{words[2]}</span>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};
