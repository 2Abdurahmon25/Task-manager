import { colors } from "../theme";

export default function Toggle({ on, onClick, size = "md" }) {
  const width = size === "sm" ? 38 : 44;
  const height = size === "sm" ? 20 : 24;
  const knob = size === "sm" ? 16 : 18;

  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      style={{
        width,
        height,
        borderRadius: height,
        border: "none",
        cursor: "pointer",
        padding: 2,
        background: on ? colors.blue : "#2a3140",
        transition: "background 0.15s ease",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: on ? "flex-end" : "flex-start",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          width: knob,
          height: knob,
          borderRadius: "50%",
          background: "#fff",
          display: "block",
          transition: "transform 0.15s ease",
          boxShadow: "0 1px 2px rgba(0,0,0,0.4)",
        }}
      />
    </button>
  );
}
