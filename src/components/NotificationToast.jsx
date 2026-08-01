import { Bell, Volume2, X } from "lucide-react";
import { colors } from "../theme";

export default function NotificationToast({ task, onDismiss, onPlaySound }) {
  if (!task) return null;

  return (
    <div
      style={{
        position: "fixed",
        left: "50%",
        bottom: 24,
        transform: "translateX(-50%)",
        background: colors.cardBg,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        boxShadow: "0 12px 32px rgba(0,0,0,0.5)",
        maxWidth: "90vw",
        zIndex: 40,
      }}
    >
      <Bell size={18} color={colors.orange} />
      <span style={{ fontSize: 14, color: colors.text }}>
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
