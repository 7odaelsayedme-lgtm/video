import { AbsoluteFill, useCurrentFrame } from "remotion";
import { pop, shake, tween } from "../anim";
import { brandGradient, C, gradientText } from "../theme";
import { Pop } from "../ui";

const particles = Array.from({ length: 22 }).map((_, i) => ({
  angle: (i / 22) * Math.PI * 2 + (i % 3) * 0.2,
  dist: 420 + (i % 5) * 110,
  size: 10 + (i % 4) * 6,
  color: [C.violet, C.pink, C.amber, C.cyan][i % 4],
}));

// The colour comes back: gradient burst, flash, then the big title.
export const Reveal: React.FC<{ top: string; title: string[]; badge: string }> = ({
  top,
  title,
  badge,
}) => {
  const f = useCurrentFrame();
  const burst = tween(f, [0, 12], [0, 150]);
  const burstFade = tween(f, [10, 24], [1, 0]);
  const ringIn = pop(f - 4, 11);
  const k = shake(f, 0, 26);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", transform: `translate(${k.x}px, ${k.y}px)` }}>
      <AbsoluteFill
        style={{
          background: brandGradient(135),
          clipPath: `circle(${burst}% at 50% 50%)`,
          opacity: burstFade,
        }}
      />
      {[0, 1].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 820 + i * 240,
            height: 820 + i * 240,
            borderRadius: "50%",
            border: `${i ? 3 : 5}px dashed ${i ? C.cyan : C.amber}`,
            opacity: 0.55,
            transform: `scale(${ringIn}) rotate(${(i ? -1 : 1) * f * 1.4}deg)`,
          }}
        />
      ))}
      {particles.map((p, i) => {
        const t = tween(f, [0, 40], [0, 1]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: p.color,
              opacity: tween(f, [20, 60], [1, 0]),
              transform: `translate(${Math.cos(p.angle) * p.dist * t}px, ${Math.sin(p.angle) * p.dist * t}px)`,
            }}
          />
        );
      })}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", lineHeight: 1.05 }}>
        <Pop at={10} style={{ fontSize: 72, fontWeight: 700, color: C.text, marginBottom: 20 }}>
          {top}
        </Pop>
        {title.map((w, i) => (
          <Pop key={w} at={16 + i * 8} rise={140} style={{ fontSize: 270, fontWeight: 900, filter: `drop-shadow(0 0 50px ${C.violet}aa)` }}>
            <span style={gradientText(100)}>{w}</span>
          </Pop>
        ))}
        <Pop at={45} style={{ marginTop: 50 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              color: C.bg,
              background: C.text,
              padding: "14px 56px 22px",
              borderRadius: 999,
              transform: `rotate(-3deg)`,
              boxShadow: `0 20px 60px ${C.pink}66`,
            }}
          >
            {badge}
          </div>
        </Pop>
      </div>
    </AbsoluteFill>
  );
};
