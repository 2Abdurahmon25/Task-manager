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

function ActionButtons({ onEdit, onDelete }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <button
        onClick={onEdit}
        aria-label="Tahrirlash"
        style={{
          width: 34,
          height: 34,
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
        onClick={onDelete}
        aria-label="O'chirish"
        style={{
          width: 34,
          height: 34,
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
  );
}

function TaskCard({ task, selected, onSelect, onToggleActive, onEdit, onDelete }) {
  const cat = categoryMeta[task.category] || categoryMeta.Boshqa;
  return (
    <div
      style={{
        background: colors.cardBg,
        border: `1px solid ${colors.border}`,
        borderRadius: 12,
        padding: "14px 16px",
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
        <input
          type="checkbox"
          checked={selected}
          onChange={onSelect}
          style={{ cursor: "pointer", marginTop: 2, flexShrink: 0 }}
          aria-label="Vazifani belgilash"
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: colors.text, lineHeight: 1.35 }}>{task.name}</div>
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
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6, flexShrink: 0 }}>
          <Toggle on={task.active} onClick={() => onToggleActive(task.id)} size="sm" />
          <span
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: task.active ? colors.green : colors.textFaint,
              whiteSpace: "nowrap",
            }}
          >
            {task.active ? "Faol" : "Faol emas"}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Avatar name={task.assignedTo} size={26} />
          <span style={{ fontSize: 13, color: colors.text }}>{task.assignedTo}</span>
          <span style={{ fontSize: 12, color: colors.textFaint, marginLeft: "auto" }}>
            {task.createdBy} • {task.createdRelative}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: colors.text }}>
          <Calendar size={13} color={colors.textFaint} />
          {task.dueDate}
          <span style={{ fontSize: 11, fontWeight: 600, color: dayColorMap[task.daysColor] || colors.textFaint }}>
            • {task.daysLabel}
          </span>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", borderTop: `1px solid ${colors.border}`, paddingTop: 10 }}>
        <ActionButtons onEdit={onEdit} onDelete={onDelete} />
      </div>
    </div>
  );
}

export default function TaskTable({ tasks, onToggleActive, onEdit, onDelete, isMobile = false }) {
  const [selected, setSelected] = useState([]);

  const allSelected = tasks.length > 0 && selected.length === tasks.length;

  function toggleAll() {
    setSelected(allSelected ? [] : tasks.map((t) => t.id));
  }

  function toggleOne(id) {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  }

  const containerStyle = {
    margin: isMobile ? "16px 16px 24px" : "18px 32px 32px",
    background: colors.cardBg,
    border: `1px solid ${colors.border}`,
    borderRadius: 12,
    overflow: "hidden",
  };

  if (isMobile) {
    return (
      <div style={containerStyle}>
      {tasks.length > 0 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 16px",
            borderBottom: `1px solid ${colors.border}`,
            background: colors.panelBg,
          }}
        >
          <input type="checkbox" checked={allSelected} onChange={toggleAll} style={{ cursor: "pointer" }} />
          <span style={{ fontSize: 12, fontWeight: 600, color: colors.textFaint }}>Barchasini belgilash</span>
          <span style={{ fontSize: 12, color: colors.textFaint, marginLeft: "auto" }}>{tasks.length} ta</span>
        </div>
      )}

        <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: 12 }}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              selected={selected.includes(task.id)}
              onSelect={() => toggleOne(task.id)}
              onToggleActive={onToggleActive}
              onEdit={() => onEdit(task)}
              onDelete={() => onDelete(task.id)}
            />
          ))}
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

  return (
    <div style={containerStyle}>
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
                    <ActionButtons onEdit={() => onEdit(task)} onDelete={() => onDelete(task.id)} />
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
