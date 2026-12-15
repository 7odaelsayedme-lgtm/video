import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame } from "remotion";
import { BEAT, tween } from "../anim";
import { accentGradient, brandGradient, C, gradientText } from "../theme";
import { Pop } from "../ui";

// End card: the yeqai emblem reveal plays on the downbeat, then the offer
// and a pulsing button. The clip is landscape on black, so it is screen-blended
// onto the backdrop and cropped to the emblem.
const edgeFade =
  "linear-gradient(90deg, transparent 4%, black 18%, black 82%, transparent 96%), linear-gradient(transparent, black 8%, black 94%, transparent)";

export const Cta: React.FC<{
  reveal: string;
  question: string;
  line: string;
  button: string;
  handle: string;
  website: string | null;
}> = ({ reveal, question, line, button, handle, website }) => {
  const f = useCurrentFrame();
  const pulse = f > 66 ? 1 + 0.04 * Math.exp(-((f - 66) % (BEAT * 2)) / 5) : 1;
  const shine = ((f - 70) % 45) / 45;

  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <div
        style={{
          position: "absolute",
          top: 260,
          width: 760,
          height: 420,
          borderRadius: 999,
          background: brandGradient(),
          filter: "blur(120px)",
          opacity: tween(f, [30, 70], [0, 0.35]),
        }}
      />
      {/* Pull the clip's near-black background (~rgb 11,12,17) and faint dust down to pure black. */}
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <filter id="crushBlacks" colorInterpolationFilters="sRGB">
          <feComponentTransfer>
            <feFuncR type="linear" slope={1.09} intercept={-0.09} />
            <feFuncG type="linear" slope={1.09} intercept={-0.09} />
            <feFuncB type="linear" slope={1.11} intercept={-0.11} />
          </feComponentTransfer>
        </filter>
      </svg>
      <div
        style={{
          position: "absolute",
          top: 110,
          left: -210,
          width: 1500,
          height: 844,
          mixBlendMode: "screen",
          filter: "url(#crushBlacks)",
          maskImage: edgeFade,
          WebkitMaskImage: edgeFade,
          maskComposite: "intersect",
          WebkitMaskComposite: "source-in",
        }}
      >
        <OffthreadVideo src={staticFile(reveal)} muted style={{ width: "100%", height: "100%" }} />
      </div>

      <Pop at={36} style={{ position: "absolute", top: 1000, fontSize: 70, fontWeight: 700, color: C.muted }}>
        {question}
      </Pop>
      <Pop at={46} rise={120} style={{ position: "absolute", top: 1085, fontSize: 150, fontWeight: 900, filter: `drop-shadow(0 0 40px ${C.cyan}77)` }}>
        <span style={gradientText()}>{line}</span>
      </Pop>

      <Pop at={66} style={{ position: "absolute", top: 1380 }}>
        <div
          style={{
            position: "relative",
            overflow: "hidden",
            padding: "26px 90px 36px",
            borderRadius: 999,
            background: accentGradient(),
            fontSize: 66,
            fontWeight: 900,
            color: C.text,
            transform: `scale(${pulse})`,
            boxShadow: `0 25px 80px ${C.orange}77`,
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
      <Pop at={80} style={{ position: "absolute", top: 1585, display: "flex", flexDirection: "column", alignItems: "center", gap: 6, direction: "ltr" }}>
        {website && (
          <div style={{ fontSize: 54, fontWeight: 800, color: C.cyan, letterSpacing: 1 }}>{website}</div>
        )}
        <div style={{ fontSize: website ? 40 : 50, fontWeight: 700, color: website ? C.muted : C.text, letterSpacing: 2 }}>{handle}</div>
      </Pop>
    </AbsoluteFill>
  );
};
