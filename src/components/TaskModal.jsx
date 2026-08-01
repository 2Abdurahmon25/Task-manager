import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { colors } from "../theme";
import { categories as categoryList } from "../data/tasks";

const label = { fontSize: 13, fontWeight: 600, color: colors.textMuted, marginBottom: 6, display: "block" };
const input = {
  width: "100%",
  background: colors.panelBg,
  border: `1px solid ${colors.border}`,
  borderRadius: 8,
  padding: "10px 12px",
  color: colors.text,
  fontSize: 14,
  outline: "none",
  boxSizing: "border-box",
};

export default function TaskModal({ initialTask, onClose, onSave, isMobile = false }) {
  const isEdit = Boolean(initialTask);
  const [name, setName] = useState(initialTask?.name || "");
  const [category, setCategory] = useState(initialTask?.category || categoryList[0]);
  const [assignedTo, setAssignedTo] = useState(initialTask?.assignedTo || "");
  const [dueDate, setDueDate] = useState(initialTask?.dueISO || "");

  useEffect(() => {
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !assignedTo.trim() || !dueDate) return;
    onSave({ name: name.trim(), category, assignedTo: assignedTo.trim(), dueDate });
  }

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.6)",
        display: "flex",
        alignItems: isMobile ? "flex-end" : "center",
        justifyContent: "center",
        zIndex: 50,
        padding: isMobile ? 0 : 16,
        overflowY: "auto",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 420,
          maxHeight: isMobile ? "92vh" : "calc(100vh - 32px)",
          overflowY: "auto",
          background: colors.cardBg,
          border: `1px solid ${colors.border}`,
          borderRadius: isMobile ? "16px 16px 0 0" : 14,
          padding: isMobile ? "18px 16px calc(20px + env(safe-area-inset-bottom, 0px))" : 22,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: colors.text, margin: 0 }}>
            {isEdit ? "Vazifani tahrirlash" : "Yangi vazifa qo'shish"}
          </h2>
          <button
            onClick={onClose}
            style={{ background: "transparent", border: "none", cursor: "pointer", padding: 4 }}
          >
            <X size={18} color={colors.textMuted} />
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={label}>Vazifa nomi</label>
            <input
              style={input}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masalan: Kimyo darsiga tayyorlanish"
              autoFocus
            />
          </div>

          <div>
            <label style={label}>Kategoriya</label>
            <select style={{ ...input, cursor: "pointer" }} value={category} onChange={(e) => setCategory(e.target.value)}>
              {categoryList.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label style={label}>Kimga topshirilgan</label>
            <input
              style={input}
              value={assignedTo}
              onChange={(e) => setAssignedTo(e.target.value)}
              placeholder="Masalan: Abdurahmon"
            />
          </div>

          <div>
            <label style={label}>Qachongacha bajarish kerak</label>
            <input type="date" style={{ ...input, colorScheme: "dark" }} value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1,
                padding: "10px 0",
                borderRadius: 8,
                border: `1px solid ${colors.border}`,
                background: "transparent",
                color: colors.textMuted,
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Bekor qilish
            </button>
            <button
              type="submit"
              style={{
                flex: 1,
                padding: "12px 0",
                borderRadius: 8,
                border: "none",
                background: colors.blue,
                color: "#fff",
                fontSize: 14,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {isEdit ? "Saqlash" : "Qo'shish"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
