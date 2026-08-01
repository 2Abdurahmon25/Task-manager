import { Search, Plus } from "lucide-react";
import { colors } from "../theme";

const tabs = [
  { key: "all", label: "Barchasi" },
  { key: "active", label: "Faol", dot: colors.green },
  { key: "inactive", label: "Faol emas", dot: colors.textFaint },
];

export default function Toolbar({ statusTab, onStatusTab, search, onSearch, onAddClick, isMobile = false }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: isMobile ? "16px 16px 0" : "22px 32px 0",
        gap: 14,
        flexWrap: "wrap",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          width: isMobile ? "100%" : "auto",
          overflowX: isMobile ? "auto" : "visible",
          paddingBottom: isMobile ? 2 : 0,
          marginBottom: isMobile ? 4 : 0,
        }}
      >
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
                padding: isMobile ? "9px 12px" : "9px 14px",
                background: "transparent",
                border: "none",
                borderBottom: isActive ? `2px solid ${colors.blue}` : "2px solid transparent",
                cursor: "pointer",
                fontSize: 14,
                fontWeight: isActive ? 600 : 500,
                color: isActive ? colors.blue : colors.textMuted,
                marginBottom: -1,
                whiteSpace: "nowrap",
                flexShrink: 0,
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

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          width: isMobile ? "100%" : "auto",
          flexWrap: isMobile ? "wrap" : "nowrap",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            background: colors.panelBg,
            border: `1px solid ${colors.border}`,
            borderRadius: 8,
            padding: "8px 12px",
            width: isMobile ? "100%" : 220,
            flex: isMobile ? "1 1 100%" : "0 0 auto",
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
            justifyContent: "center",
            gap: 7,
            background: colors.blue,
            color: "#fff",
            border: "none",
            borderRadius: 8,
            padding: "11px 16px",
            fontSize: 14,
            fontWeight: 600,
            cursor: "pointer",
            whiteSpace: "nowrap",
            width: isMobile ? "100%" : "auto",
            flex: isMobile ? "1 1 100%" : "0 0 auto",
          }}
        >
          <Plus size={16} strokeWidth={2.5} />
          Yangi vazifa qo'shish
        </button>
      </div>
    </div>
  );
}
