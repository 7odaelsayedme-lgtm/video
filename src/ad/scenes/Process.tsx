import { AbsoluteFill, useCurrentFrame } from "remotion";
import { pop, tween } from "../anim";
import { brandGradient, C } from "../theme";
import { Pop } from "../ui";
import type { AdCopy } from "../copy";

export const STEP_AT = [12, 36, 60, 84];
const TOP = 620;
const GAP = 270;

// Four steps on a timeline that draws itself down the right edge (RTL).
export const Process: React.FC<{ title: string; steps: AdCopy["steps"] }> = ({ title, steps }) => {
  const f = useCurrentFrame();
  const lineEnd = tween(f, [STEP_AT[0], STEP_AT[3]], [0, GAP * 3], (t) => t);

  return (
    <AbsoluteFill>
      <Pop at={0} style={{ position: "absolute", top: 250, width: "100%", textAlign: "center", fontSize: 92, fontWeight: 900, color: C.text }}>
        {title}
      </Pop>
      <div style={{ position: "absolute", right: 176, top: TOP + 46, width: 8, height: GAP * 3, borderRadius: 4, background: `${C.text}18` }}>
        <div style={{ width: "100%", height: lineEnd, borderRadius: 4, background: brandGradient(180) }} />
      </div>
      {steps.map((s, i) => {
        const at = STEP_AT[i];
        const p = pop(f - at, 10);
        return (
          <div
            key={s.title}
            style={{
              position: "absolute",
              right: 130,
              top: TOP + i * GAP,
              display: "flex",
              alignItems: "center",
              gap: 50,
              direction: "rtl",
            }}
          >
            <div
              style={{
                width: 100,
                height: 100,
                borderRadius: "50%",
                background: brandGradient(135 + i * 30),
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: 46,
                fontWeight: 900,
                color: C.text,
                transform: `scale(${p})`,
                boxShadow: `0 0 0 ${tween(f, [at, at + 20], [0, 30])}px ${C.pink}${f > at ? "00" : "55"}, 0 10px 40px ${C.violet}88`,
              }}
            >
              {i + 1}
            </div>
            <div style={{ opacity: tween(f, [at + 2, at + 10], [0, 1]), transform: `translateX(${(1 - p) * -80}px)` }}>
              <div style={{ fontSize: 84, fontWeight: 900, color: C.text, lineHeight: 1.1 }}>{s.title}</div>
              <div style={{ fontSize: 44, fontWeight: 500, color: C.muted }}>{s.caption}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
