export { fontFamily } from "../theme";

export const C = {
  bg: "#07060d",
  panel: "#14111f",
  violet: "#7b5cff",
  pink: "#ff3d81",
  amber: "#ffb547",
  cyan: "#22d3ee",
  text: "#f7f5ff",
  muted: "#9a96b5",
};

export const brandGradient = (angle = 90) =>
  `linear-gradient(${angle}deg, ${C.violet}, ${C.pink} 55%, ${C.amber})`;

export const gradientText = (angle = 90): React.CSSProperties => ({
  backgroundImage: brandGradient(angle),
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
});
