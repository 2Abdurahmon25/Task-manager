import { Bell, Volume2, X } from "lucide-react";
import { colors } from "../theme";

export default function NotificationToast({ task, onDismiss, onPlaySound, isMobile = false }) {
  if (!task) return null;

  return (
    <div
      style={{
        position: "fixed",
        left: isMobile ? 12 : "50%",
        right: isMobile ? 12 : undefined,
        bottom: isMobile ? 12 : 24,
        transform: isMobile ? "none" : "translateX(-50%)",
        background: colors.cardBg,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: "14px 16px",
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
        maxWidth: "90vw",
        zIndex: 40,
      }}
    >
      <Bell size={18} color={colors.orange} style={{ flexShrink: 0, marginTop: 1 }} />
      <span style={{ fontSize: 14, color: colors.text, flex: 1, lineHeight: 1.4 }}>
        Eslatma: "{task.name}" vazifasi uchun {task.daysLabel.toLowerCase()}!
      </span>
      <button
        onClick={onPlaySound}
        aria-label="Ovozda o'qish"
        style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4, display: "flex" }}
      >
        <Volume2 size={16} color={colors.textMuted} />
      </button>
      <button
        onClick={onDismiss}
        aria-label="Yopish"
        style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4, display: "flex" }}
      >
        <X size={16} color={colors.textMuted} />
      </button>
    </div>
  );
}
