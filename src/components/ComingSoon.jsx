import { colors } from "../theme";

export default function ComingSoon({ icon: Icon, title, subtitle, isMobile = false }) {
  return (
    <div
      style={{
        margin: isMobile ? "16px 16px 24px" : "18px 32px 32px",
        background: colors.cardBg,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: isMobile ? "48px 20px" : "64px 24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <Icon size={30} color={colors.textFaint} />
      <span style={{ fontSize: 16, fontWeight: 600, color: colors.text }}>{title}</span>
      <span style={{ fontSize: 13, color: colors.textFaint }}>{subtitle}</span>
    </div>
  );
}
