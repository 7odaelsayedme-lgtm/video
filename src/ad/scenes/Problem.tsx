import { AbsoluteFill, useCurrentFrame } from "remotion";
import { easeIn, tween } from "../anim";
import { C } from "../theme";
import { Pop } from "../ui";

const FeedCard: React.FC = () => (
  <div
    style={{
      width: 760,
      height: 520,
      borderRadius: 40,
      background: "#1b1a24",
      padding: 40,
      boxSizing: "border-box",
      display: "flex",
      flexDirection: "column",
      gap: 24,
    }}
  >
    <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
      <div style={{ width: 70, height: 70, borderRadius: "50%", background: "#2c2b36" }} />
      <div style={{ width: 260, height: 26, borderRadius: 13, background: "#2c2b36" }} />
    </div>
    <div style={{ flex: 1, borderRadius: 24, background: "#24232e" }} />
    <div style={{ width: "70%", height: 24, borderRadius: 12, background: "#2c2b36" }} />
  </div>
);

// Grey feed racing past; "ordinary" content literally scrolls away.
export const Problem: React.FC<{ top: string[]; bottom: string[] }> = ({ top, bottom }) => {
  const f = useCurrentFrame();
  const scroll = f * 46;
  const leave = tween(f, [70, 82], [0, 1], easeIn);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill style={{ alignItems: "center", opacity: 0.55, filter: "blur(3px)" }}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 40,
            transform: `translateY(${-200 - (scroll % 560)}px)`,
          }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <FeedCard key={i} />
          ))}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{ background: `linear-gradient(transparent, ${C.bg}dd 30%, ${C.bg}dd 70%, transparent)` }} />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <Pop at={0} style={{ fontSize: 80, fontWeight: 700, color: C.muted }}>
          {top[0]}
        </Pop>
        <Pop at={8} style={{ fontSize: 120, fontWeight: 900, color: C.text }}>
          {top[1]}
        </Pop>
        <div style={{ height: 60 }} />
        <Pop at={38} style={{ fontSize: 90, fontWeight: 700, color: C.muted }}>
          {bottom[0]}
        </Pop>
        <div
          style={{
            transform: `translateX(${-leave * 1400}px) skewX(${leave * 25}deg)`,
            filter: `blur(${leave * 20}px)`,
          }}
        >
          <Pop at={50} style={{ fontSize: 190, fontWeight: 900, color: "#6f6c80" }}>
            {bottom[1]}
          </Pop>
        </div>
      </div>
    </AbsoluteFill>
  );
};
