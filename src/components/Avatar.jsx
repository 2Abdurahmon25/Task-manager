import { avatarColor } from "../theme";

export default function Avatar({ name, size = 30 }) {
  return (
    <div
      title={name}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: avatarColor(name),
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: size * 0.42,
        fontWeight: 600,
        flexShrink: 0,
      }}
    >
      {name ? name.charAt(0).toUpperCase() : "?"}
    </div>
  );
}
