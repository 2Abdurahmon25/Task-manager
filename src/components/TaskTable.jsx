import { useState } from "react";
import { Calendar, Pencil, Trash2, ClipboardX } from "lucide-react";
import { colors, categoryMeta } from "../theme";
import Avatar from "./Avatar";
import Toggle from "./Toggle";

const dayColorMap = {
  red: colors.red,
  orange: colors.orange,
  green: colors.green,
};

const th = {
  textAlign: "left",
  fontSize: 12,
  fontWeight: 600,
  color: colors.textFaint,
  padding: "12px 16px",
  whiteSpace: "nowrap",
};

const td = {
  padding: "14px 16px",
  verticalAlign: "middle",
  borderTop: `1px solid ${colors.border}`,
};

export default function TaskTable({ tasks, onToggleActive, onEdit, onDelete }) {
  const [selected, setSelected] = useState([]);

  const allSelected = tasks.length > 0 && selected.length === tasks.length;

  function toggleAll() {
    setSelected(allSelected ? [] : tasks.map((t) => t.id));
  }

  function toggleOne(id) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  return (
    <div
      style={{
        margin: "18px 32px 32px",
        background: colors.cardBg,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        overflow: "hidden",
      }}
    >
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 920 }}>
          <thead>
            <tr style={{ background: colors.panelBg }}>
              <th style={{ ...th, width: 40 }}>
                <input type="checkbox" checked={allSelected} onChange={toggleAll} style={{ cursor: "pointer" }} />
              </th>
              <th style={th}>Vazifa nomi</th>
              <th style={th}>Kim yozdi</th>
              <th style={th}>Qachon yozdi</th>
              <th style={th}>Kimga topshirilgan</th>
              <th style={th}>Qachongacha bajarish kerak</th>
              <th style={th}>Holat</th>
              <th style={th}>Amallar</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => {
              const cat = categoryMeta[task.category] || categoryMeta.Boshqa;
              return (
                <tr key={task.id}>
                  <td style={td}>
                    <input
                      type="checkbox"
                      checked={selected.includes(task.id)}
                      onChange={() => toggleOne(task.id)}
                      style={{ cursor: "pointer" }}
                    />
                  </td>

                  <td style={{ ...td, minWidth: 200 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: colors.text }}>{task.name}</div>
                    <span
                      style={{
                        display: "inline-block",
                        marginTop: 6,
                        fontSize: 11,
                        fontWeight: 600,
                        color: cat.color,
                        background: `${cat.color}22`,
                        borderRadius: 5,
                        padding: "2px 8px",
                      }}
                    >
                      {task.category}
                    </span>
                  </td>

                  <td style={td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Avatar name={task.createdBy} />
                      <div>
                        <div style={{ fontSize: 13, color: colors.text }}>{task.createdBy}</div>
                        <div style={{ fontSize: 11, color: colors.textFaint }}>{task.createdRelative}</div>
                      </div>
                    </div>
                  </td>

                  <td style={td}>
                    <div style={{ fontSize: 13, color: colors.text }}>{task.createdAbsolute}</div>
                    <div style={{ fontSize: 11, color: colors.textFaint }}>{task.createdTime}</div>
                  </td>

                  <td style={td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Avatar name={task.assignedTo} />
                      <span style={{ fontSize: 13, color: colors.text }}>{task.assignedTo}</span>
                    </div>
                  </td>

                  <td style={td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: colors.text }}>
                      <Calendar size={13} color={colors.textFaint} />
                      {task.dueDate}
                    </div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: dayColorMap[task.daysColor] || colors.textFaint, marginTop: 3 }}>
                      {task.daysLabel}
                    </div>
                  </td>

                  <td style={td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
                      <Toggle on={task.active} onClick={() => onToggleActive(task.id)} />
                      <span style={{ fontSize: 12, fontWeight: 600, color: task.active ? colors.green : colors.textFaint }}>
                        {task.active ? "Faol" : "Faol emas"}
                      </span>
                    </div>
                  </td>

                  <td style={td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <button
                        onClick={() => onEdit(task)}
                        aria-label="Tahrirlash"
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 7,
                          border: `1px solid ${colors.border}`,
                          background: colors.panelBg,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Pencil size={14} color={colors.textMuted} />
                      </button>
                      <button
                        onClick={() => onDelete(task.id)}
                        aria-label="O'chirish"
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 7,
                          border: `1px solid rgba(239,68,68,0.3)`,
                          background: "rgba(239,68,68,0.1)",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Trash2 size={14} color={colors.red} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {tasks.length === 0 && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10, padding: "48px 0" }}>
          <ClipboardX size={28} color={colors.textFaint} />
          <span style={{ fontSize: 14, color: colors.textMuted }}>Vazifalar topilmadi</span>
        </div>
      )}
    </div>
  );
}
