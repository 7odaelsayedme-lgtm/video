import { Img, staticFile, useCurrentFrame } from "remotion";
import { pop, tween } from "./anim";
import { C } from "./theme";
import type { IconName } from "./copy";

// One word or phrase that snaps in: rises, de-blurs and settles with a spring.
// Arabic must be animated per word, never per letter, or the letters lose their joins.
export const Pop: React.FC<{
  at: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  rise?: number;
}> = ({ at, children, style, rise = 90 }) => {
  const f = useCurrentFrame() - at;
  const p = pop(f);
  return (
    <div
      style={{
        opacity: tween(f, [0, 5], [0, 1]),
        filter: `blur(${tween(f, [0, 9], [16, 0])}px)`,
        transform: `translateY(${(1 - p) * rise}px) scale(${0.8 + 0.2 * p})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const paths: Record<IconName, string[]> = {
  megaphone: [
    "M18 42 L18 58 L32 58 L64 78 L64 22 L32 42 Z",
    "M76 38 Q86 50 76 62",
    "M32 58 L38 80 L48 80 L44 62",
  ],
  play: [
    "M20 24 H80 A10 10 0 0 1 90 34 V66 A10 10 0 0 1 80 76 H20 A10 10 0 0 1 10 66 V34 A10 10 0 0 1 20 24 Z",
    "M42 38 L62 50 L42 62 Z",
  ],
  sparkle: [
    "M48 12 L56 42 L86 50 L56 58 L48 88 L40 58 L10 50 L40 42 Z",
    "M80 12 L83 21 L92 24 L83 27 L80 36 L77 27 L68 24 L77 21 Z",
  ],
  phone: [
    "M36 8 H64 A9 9 0 0 1 73 17 V83 A9 9 0 0 1 64 92 H36 A9 9 0 0 1 27 83 V17 A9 9 0 0 1 36 8 Z",
    "M44 80 H56",
    "M44 38 L60 48 L44 58 Z",
  ],
};

// Line icon that draws itself in from `at`.
export const Icon: React.FC<{ name: IconName; at: number; size: number }> = ({
  name,
  at,
  size,
}) => {
  const f = useCurrentFrame() - at;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {paths[name].map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          stroke={C.text}
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={1}
          strokeDashoffset={1 - tween(f, [4 + i * 4, 22 + i * 4], [0, 1])}
        />
      ))}
    </svg>
  );
};

// The brand logo: the real file when `src` is set, otherwise a wordmark.
export const Logo: React.FC<{ brand: string; src: string | null; height: number }> = ({
  brand,
  src,
  height,
}) => {
  if (src) {
    return <Img src={staticFile(src)} style={{ height, objectFit: "contain" }} />;
  }
  return (
    <div
      style={{
        fontSize: height,
        lineHeight: 1,
        fontWeight: 900,
        letterSpacing: -height * 0.03,
        direction: "ltr",
        color: C.text,
        display: "flex",
        alignItems: "baseline",
      }}
    >
      {brand}
      <span style={{ width: height * 0.2, height: height * 0.2, borderRadius: "50%", background: C.pink, marginLeft: height * 0.06 }} />
    </div>
  );
};
