import React from "react";
import { COMMANDS, FONTS } from "../constants";

export default function CommandBlock({ cmd, index, onRemove, small }) {
  const command = COMMANDS.find((c) => c.id === cmd);
  if (!command) return null;

  return (
    <div
      style={{
        background: command.color,
        color: "#fff",
        borderRadius: small ? 8 : 10,
        padding: small ? "4px 10px" : "8px 14px",
        fontSize: small ? 14 : 16,
        fontWeight: 700,
        fontFamily: FONTS.primary,
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        cursor: onRemove ? "pointer" : "default",
        boxShadow: `0 2px 6px ${command.color}55`,
        border: "2px solid rgba(255,255,255,0.25)",
        transition: "transform 0.15s, opacity 0.15s",
        userSelect: "none",
      }}
      onClick={onRemove}
      title={onRemove ? `Hapus perintah #${index + 1}` : ""}
    >
      <i className={command.faIcon} />
      <span>{command.label}</span>
      {onRemove && (
        <span
          style={{
            marginLeft: 4,
            fontSize: small ? 12 : 14,
            opacity: 0.7,
            fontWeight: 800,
          }}
        >
          ✕
        </span>
      )}
    </div>
  );
}
