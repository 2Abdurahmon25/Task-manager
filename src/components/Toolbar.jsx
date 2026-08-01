import { Search, Plus } from "lucide-react";
import { colors } from "../theme";

const tabs = [
  { key: "all", label: "Barchasi" },
  { key: "active", label: "Faol", dot: colors.green },
  { key: "inactive", label: "Faol emas", dot: colors.textFaint },
];

export default function Toolbar({ statusTab, onStatusTab, search, onSearch, onAddClick }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "22px 32px 0",
        gap: 16,
        flexWrap: "wrap",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
        {tabs.map((tab) => {
          const isActive = statusTab === tab.key;
          return (
            <button
              key={tab.key}
              onClick={() => onStatusTab(tab.key)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "9px 14px",
                background: "transparent",
                border: "none",
                borderBottom: isActive ? `2px solid ${colors.blue}` : "2px solid transparent",
                cursor: "pointer",
                fontSize: 14,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? colors.blue : colors.textMuted,
                marginBottom: -1,
              }}
            >
              {tab.dot && (
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: tab.dot,
                    display: "inline-block",
                  }}
                />
              )}
              {tab.label}
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: colors.panelBg,
            border: `1px solid ${colors.border}`,
            borderRadius: 8,
            padding: "8px 12px",
            width: 220,
          }}
        >
          <Search size={15} color={colors.textFaint} />
          <input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Qidirish..."
            style={{
              background: "transparent",
              border: "none",
              outline: "none",
              color: colors.text,
              fontSize: 13,
              width: "100%",
            }}
          />
        </div>

        <button
          onClick={onAddClick}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            background: colors.blue,
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "10px 16px",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          <Plus size={16} strokeWidth={2.5} />
          Yangi vazifa qo'shish
        </button>
      </div>
    </div>
  );
}
