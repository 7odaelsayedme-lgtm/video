import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BEAT, pop, shake, tween } from "../anim";
import { brandGradient, C, gradientText } from "../theme";
import { Logo, Pop } from "../ui";

// The logo lands on the downbeat, then the offer and a pulsing button.
export const Cta: React.FC<{
  brand: string;
  question: string;
  line: string;
  button: string;
  handle: string;
  logo: string | null;
}> = ({ brand, question, line, button, handle, logo }) => {
  const f = useCurrentFrame();
  const mark = pop(f, 11);
  const wipe = tween(f, [0, 14], [0, 1]);
  const pulse = f > 66 ? 1 + 0.04 * Math.exp(-((f - 66) % (BEAT * 2)) / 5) : 1;
  const shine = ((f - 70) % 45) / 45;
  const ring = tween(f, [0, 24], [0, 1]);
  const k = shake(f, 0, 16);

  return (
    <AbsoluteFill style={{ alignItems: "center", transform: `translate(${k.x}px, ${k.y}px)` }}>
      <div style={{ position: "absolute", top: 420, height: 300, width: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <div
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            border: `5px solid ${C.amber}`,
            opacity: 1 - ring,
            transform: `scale(${0.5 + ring * 1.7})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 260,
            borderRadius: 999,
            background: brandGradient(),
            filter: "blur(90px)",
            opacity: 0.55 * mark,
          }}
        />
        <div
          style={{
            transform: `scale(${0.6 + 0.4 * mark})`,
            opacity: tween(f, [0, 4], [0, 1]),
            filter: `blur(${tween(f, [0, 10], [20, 0])}px)`,
            clipPath: `inset(0 ${(1 - wipe) * 100}% 0 0)`,
          }}
        >
          <Logo brand={brand} src={logo} height={220} />
        </div>
      </div>

      <Pop at={36} style={{ position: "absolute", top: 900, fontSize: 70, fontWeight: 700, color: C.muted }}>
        {question}
      </Pop>
      <Pop at={46} rise={120} style={{ position: "absolute", top: 990, fontSize: 150, fontWeight: 900, filter: `drop-shadow(0 0 40px ${C.pink}88)` }}>
        <span style={gradientText()}>{line}</span>
      </Pop>

      <Pop at={66} style={{ position: "absolute", top: 1300 }}>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "26px 90px 36px",
            borderRadius: 999,
            background: brandGradient(),
            fontSize: 66,
            fontWeight: 900,
            color: C.text,
            transform: `scale(${pulse})`,
            boxShadow: `0 25px 80px ${C.pink}77`,
          }}
        >
          {button}
          {f > 70 && (
            <div
              style={{
                position: "absolute",
                top: -50,
                bottom: -50,
                width: 120,
                left: `${-20 + shine * 140}%`,
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)",
                transform: "skewX(-20deg)",
              }}
            />
          )}
        </div>
      </Pop>
      <Pop at={80} style={{ position: "absolute", top: 1520, fontSize: 52, fontWeight: 700, color: C.text, direction: "ltr", letterSpacing: 2 }}>
        {handle}
      </Pop>
    </AbsoluteFill>
  );
};
