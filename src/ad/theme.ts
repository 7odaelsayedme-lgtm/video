export { fontFamily } from "../theme";

export const C = {
  bg: "#07060d",
  panel: "#14111f",
  // Sampled from the yeqai emblem
  blue: "#2f7de1",
  cyan: "#1dcef0",
  orange: "#f69046",
  steel: "#4f6f99",
  text: "#f7f5ff",
  muted: "#9a96b5",
};

export const brandGradient = (angle = 90) =>
  `linear-gradient(${angle}deg, ${C.blue}, ${C.cyan})`;

// The emblem's orange, kept for the call to action and accents.
export const accentGradient = (angle = 90) =>
  `linear-gradient(${angle}deg, ${C.orange}, #ff6a3d)`;

export const gradientText = (angle = 90): React.CSSProperties => ({
  backgroundImage: brandGradient(angle),
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  color: "transparent",
});
