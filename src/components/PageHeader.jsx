import { ClipboardList, Bell, Volume2 } from "lucide-react";
import { colors } from "../theme";
import Toggle from "./Toggle";

export default function PageHeader({ soundOn, onSoundToggle }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "space-between",
        padding: "24px 32px 0",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
        <ClipboardList size={26} color={colors.blue} style={{ marginTop: 3 }} />
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: colors.text, margin: 0 }}>
            Mening vazifalarim
          </h1>
          <p style={{ fontSize: 14, color: colors.textMuted, margin: "4px 0 0" }}>
            Barcha vazifalarni rejalashtiring va kuzatib boring.
          </p>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Bell size={16} color={colors.textMuted} />
        <span style={{ fontSize: 13, color: colors.textMuted }}>Bildirishnoma tovushi</span>
        <Toggle on={soundOn} onClick={onSoundToggle} size="sm" />
        <Volume2 size={17} color={colors.textFaint} />
      </div>
    </div>
  );
}
