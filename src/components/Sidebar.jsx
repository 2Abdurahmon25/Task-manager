import { useEffect, useRef } from "react";
import {
  CheckSquare,
  ClipboardList,
  Circle,
  CircleDot,
  User,
  Calendar,
  Settings,
  Bell,
  X,
} from "lucide-react";
import { colors, categoryMeta } from "../theme";

const navItems = [
  { key: "all", label: "Barcha vazifalar", icon: ClipboardList },
  { key: "active", label: "Faol vazifalar", icon: CircleDot, iconColor: colors.green },
  { key: "done", label: "Bajarilganlar", icon: Circle, iconColor: colors.textFaint },
  { key: "mine", label: "Mening vazifalarim", icon: User },
  { key: "calendar", label: "Kalendar", icon: Calendar },
  { key: "settings", label: "Sozlamalar", icon: Settings },
];

export default function Sidebar({
  view,
  onViewChange,
  categoryCounts,
  activeCategory,
  onCategoryClick,
  notifOn,
  onNotifToggle,
  isMobile = false,
  open = false,
  onClose,
}) {
  const navRef = useRef(null);

  useEffect(() => {
    if (isMobile && open && navRef.current) navRef.current.focus();
  }, [isMobile, open]);

  return (
    <aside
      aria-hidden={isMobile && !open}
      inert={isMobile && !open || undefined}
      style={{
        width: 228,
        minWidth: 228,
        background: colors.sidebarBg,
        borderRight: `1px solid ${colors.border}`,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        ...(isMobile
          ? {
              position: "fixed",
              top: 0,
              left: 0,
              bottom: 0,
              zIndex: 60,
              transform: open ? "translateX(0)" : "translateX(-100%)",
              visibility: open ? "visible" : "hidden",
              transition: open
                ? "transform 0.25s ease"
                : "transform 0.25s ease, visibility 0s linear 0.25s",
              boxShadow: open ? "0 0 40px rgba(0,0,0,0.6)" : "none",
              borderRight: `1px solid ${colors.border}`,
            }
          : { position: "sticky", top: 0 }),
      }}
    >
      <div style={{ padding: "20px 20px 16px", display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            background: colors.blue,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CheckSquare size={17} color="#fff" strokeWidth={2.5} />
        </div>
        <span style={{ fontSize: 16, fontWeight: 700, color: colors.text }}>Task Manager</span>
        {isMobile && (
          <button
            onClick={onClose}
            aria-label="Menyuni yopish"
            style={{
              marginLeft: "auto",
              background: "transparent",
              border: "none",
              cursor: "pointer",
              padding: 4,
              display: "flex",
            }}
          >
            <X size={18} color={colors.textMuted} />
          </button>
        )}
      </div>

      <nav ref={navRef} tabIndex={-1} style={{ padding: "8px 12px", display: "flex", flexDirection: "column", gap: 2, outline: "none" }}>
        {navItems.map(({ key, label, icon: Icon, iconColor }) => {
          const isActive = view === key;
          return (
            <button
              key={key}
              onClick={() => {
                onViewChange(key);
                if (isMobile) onClose?.();
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 11,
                padding: "9px 12px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                fontSize: 14,
                fontWeight: isActive ? 600 : 500,
                background: isActive ? colors.blueBg : "transparent",
                color: isActive ? colors.blue : colors.textMuted,
              }}
            >
              <Icon size={17} color={isActive ? colors.blue : iconColor || colors.textFaint} />
              {label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding: "20px 20px 8px" }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: colors.textFaint, letterSpacing: 0.3 }}>
          Kategoriyalar
        </span>
      </div>
      <div style={{ padding: "4px 12px", display: "flex", flexDirection: "column", gap: 2 }}>
        {Object.keys(categoryMeta).map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                onCategoryClick(cat);
                if (isMobile) onClose?.();
              }}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                borderRadius: 8,
                border: "none",
                cursor: "pointer",
                background: isActive ? colors.blueBg : "transparent",
                fontSize: 14,
                color: isActive ? colors.text : colors.textMuted,
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: categoryMeta[cat].dot,
                    display: "inline-block",
                  }}
                />
                {cat}
              </span>
              <span style={{ fontSize: 12, color: colors.textFaint }}>{categoryCounts[cat] || 0}</span>
            </button>
          );
        })}
      </div>

      <div style={{ marginTop: "auto", padding: 16 }}>
        <div
          style={{
            background: colors.panelBg,
            border: `1px solid ${colors.border}`,
            borderRadius: 10,
            padding: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: colors.text }}>
              <Bell size={15} color={colors.textMuted} />
              Bildirishnomalar
            </span>
            <button
              onClick={onNotifToggle}
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: notifOn ? colors.green : colors.textFaint,
                background: "transparent",
                border: "none",
                cursor: "pointer",
                letterSpacing: 0.5,
              }}
            >
              {notifOn ? "ON" : "OFF"}
            </button>
          </div>
          <p style={{ fontSize: 12, color: colors.textFaint, margin: "6px 0 0" }}>
            Vaqtida eslatmalar olasiz
          </p>
        </div>
      </div>
    </aside>
  );
}
