import React from "react";
import { COMMANDS, FONTS } from "../constants";

export default function CommandPalette({ availableCommands, onAdd, disabled }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {COMMANDS.filter((c) => availableCommands.includes(c.id)).map((cmd) => (
        <button
          key={cmd.id}
          onClick={() => onAdd(cmd.id)}
          disabled={disabled}
          style={{
            background: disabled ? "#4b5563" : cmd.color,
            color: "#fff",
            border: "2px solid rgba(255,255,255,0.2)",
            borderRadius: 12,
            padding: "10px 16px",
            fontSize: 16,
            fontWeight: 700,
            cursor: disabled ? "not-allowed" : "pointer",
            fontFamily: FONTS.primary,
            boxShadow: disabled ? "none" : `0 3px 10px ${cmd.color}44`,
            opacity: disabled ? 0.5 : 1,
            transition: "transform 0.1s, box-shadow 0.2s",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
          }}
        >
          <span style={{ fontSize: 15, display: "flex", alignItems: "center", gap: 5 }}>
            <i className={cmd.faIcon} />
            {cmd.label}
          </span>
          <span style={{ fontSize: 12, opacity: 0.8, fontWeight: 500 }}>
            {cmd.desc}
          </span>
        </button>
      ))}
    </div>
  );
}
