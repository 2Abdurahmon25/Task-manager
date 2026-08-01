// Shared color tokens — referenced directly inside inline style={{}} props.
// No Tailwind / CSS modules, just plain values kept in one place.

export const colors = {
  bg: "#0a0e16",
  sidebarBg: "#0c1018",
  panelBg: "#0f141d",
  cardBg: "#111722",
  headerBg: "#0f141d",
  border: "#1e2530",
  borderLight: "#262e3d",
  text: "#e8eaed",
  textMuted: "#8b94a3",
  textFaint: "#5a6274",
  blue: "#3b82f6",
  blueDark: "#2563eb",
  blueBg: "rgba(59,130,246,0.12)",
  green: "#22c55e",
  greenBg: "rgba(34,197,94,0.12)",
  yellow: "#eab308",
  orange: "#f59e0b",
  red: "#ef4444",
  purple: "#a855f7",
  pink: "#ec4899",
  cyan: "#06b6d4",
  gray: "#6b7280",
};

export const categoryMeta = {
  Dars: { color: colors.blue, dot: colors.blue },
  Loyiha: { color: colors.purple, dot: colors.purple },
  Shaxsiy: { color: colors.green, dot: colors.green },
  Boshqa: { color: colors.orange, dot: colors.orange },
};

// Deterministic avatar color per person name so the same person
// always renders with the same color, without hardcoding every name.
const avatarPalette = [colors.blue, colors.cyan, colors.pink, colors.purple, colors.orange, colors.green];

export function avatarColor(name) {
  if (!name) return colors.gray;
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return avatarPalette[Math.abs(hash) % avatarPalette.length];
}
