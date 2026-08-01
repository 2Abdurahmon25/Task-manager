import { ClipboardList, Bell, Volume2, Menu } from "lucide-react";
import { colors } from "../theme";
import Toggle from "./Toggle";

export default function PageHeader({ soundOn, onSoundToggle, isMobile = false, onMenuClick }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: isMobile ? "center" : "flex-start",
        justifyContent: "space-between",
        padding: isMobile ? "16px 16px 0" : "24px 32px 0",
        gap: 12,
        flexWrap: isMobile ? "wrap" : "nowrap",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
        {isMobile && (
          <button
            onClick={onMenuClick}
            aria-label="Menyuni ochish"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 38,
              height: 38,
              flexShrink: 0,
              borderRadius: 9,
              border: `1px solid ${colors.border}`,
              background: colors.panelBg,
              color: colors.text,
              cursor: "pointer",
            }}
          >
            <Menu size={20} />
          </button>
        )}
        <ClipboardList size={isMobile ? 22 : 26} color={colors.blue} style={{ marginTop: isMobile ? 0 : 3, flexShrink: 0 }} />
        <div style={{ minWidth: 0 }}>
          <h1 style={{ fontSize: isMobile ? 20 : 24, fontWeight: 700, color: colors.text, margin: 0, lineHeight: 1.2 }}>
            Mening vazifalarim
          </h1>
          <p
            style={{
              fontSize: isMobile ? 13 : 14,
              color: colors.textMuted,
              margin: "4px 0 0",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: isMobile ? "normal" : "nowrap",
            }}
          >
            Barcha vazifalarni rejalashtiring va kuzatib boring.
          </p>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: isMobile ? 8 : 10, flexShrink: 0 }}>
        <Bell size={16} color={colors.textMuted} />
        {!isMobile && <span style={{ fontSize: 13, color: colors.textMuted }}>Bildirishnoma tovushi</span>}
        <Toggle on={soundOn} onClick={onSoundToggle} size="sm" />
        <Volume2 size={17} color={colors.textFaint} />
      </div>
    </div>
  );
}
