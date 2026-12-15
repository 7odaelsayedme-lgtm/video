import { AbsoluteFill, useCurrentFrame } from "remotion";
import { easeIn, pop, tween } from "../anim";
import { brandGradient, C } from "../theme";
import { Icon, Pop } from "../ui";
import type { AdCopy } from "../copy";

export const ITEM = 45;

// One service per 1.5s: icon tile swings in, draws itself, then lifts away.
export const Services: React.FC<{ title: string; items: AdCopy["services"] }> = ({ title, items }) => {
  const f = useCurrentFrame();

  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <Pop at={0} style={{ position: "absolute", top: 250, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ fontSize: 110, fontWeight: 900, color: C.text }}>{title}</div>
        <div style={{ width: tween(f, [6, 26], [0, 260]), height: 10, borderRadius: 5, background: brandGradient(), marginTop: 6 }} />
      </Pop>

      {items.map((item, i) => {
        const start = i * ITEM;
        const lf = f - start;
        if (lf < 0 || (i < items.length - 1 && lf > ITEM)) return null;
        const p = pop(lf, 14);
        const out = i < items.length - 1 ? tween(lf, [ITEM - 8, ITEM], [0, 1], easeIn) : 0;
        return (
          <AbsoluteFill
            key={item.title}
            style={{
              justifyContent: "center",
              alignItems: "center",
              opacity: tween(lf, [0, 5], [0, 1]) * (1 - out),
              transform: `translateY(${(1 - p) * 220 - out * 260}px)`,
              filter: `blur(${out * 14}px)`,
            }}
          >
            <div style={{ perspective: 1200 }}>
              <div
                style={{
                  width: 340,
                  height: 340,
                  borderRadius: 84,
                  background: brandGradient(135 + i * 40),
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  boxShadow: `0 40px 120px ${[C.violet, C.pink, C.amber, C.cyan][i % 4]}77`,
                  transform: `rotateY(${(1 - p) * 70}deg) rotateZ(${(1 - p) * -12}deg)`,
                }}
              >
                <Icon name={item.icon} at={start} size={200} />
              </div>
            </div>
            <div style={{ fontSize: 88, fontWeight: 900, color: C.text, marginTop: 70, textAlign: "center" }}>{item.title}</div>
            <div style={{ fontSize: 48, fontWeight: 500, color: C.muted, marginTop: 6, opacity: tween(lf, [8, 16], [0, 1]) }}>
              {item.caption}
            </div>
          </AbsoluteFill>
        );
      })}

      <div style={{ position: "absolute", bottom: 300, display: "flex", gap: 18, direction: "rtl" }}>
        {items.map((_, i) => (
          <div key={i} style={{ width: 120, height: 10, borderRadius: 5, background: `${C.text}22`, overflow: "hidden" }}>
            <div
              style={{
                width: `${tween(f, [i * ITEM, (i + 1) * ITEM], [0, 100], (t) => t)}%`,
                height: "100%",
                background: brandGradient(),
                marginLeft: "auto",
              }}
            />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", bottom: 230, fontSize: 36, fontWeight: 700, color: C.muted, direction: "ltr", letterSpacing: 6 }}>
        {String(Math.min(items.length, Math.floor(f / ITEM) + 1)).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
      </div>
    </AbsoluteFill>
  );
};
