import React from "react";
import { COLORS, FONTS } from "../constants";

const BANNER_STYLES = {
  success: {
    background: COLORS.successBg,
    border: `2px solid ${COLORS.successBorder}`,
    color: COLORS.success,
  },
  error: {
    background: COLORS.errorBg,
    border: `2px solid ${COLORS.errorBorder}`,
    color: COLORS.error,
  },
  warning: {
    background: COLORS.warningBg,
    border: `2px solid ${COLORS.warningBorder}`,
    color: COLORS.warning,
  },
  info: {
    background: COLORS.infoBg,
    border: `2px solid ${COLORS.infoBorder}`,
    color: COLORS.info,
  },
};

export default function MessageBanner({ message, type = "info" }) {
  if (!message) return null;

  const style = BANNER_STYLES[type] || BANNER_STYLES.info;

  return (
    <div
      style={{
        ...style,
        borderRadius: 12,
        padding: "12px 16px",
        marginBottom: 12,
        fontSize: 16,
        fontWeight: 700,
        fontFamily: FONTS.primary,
        textAlign: "center",
        animation: "slideUp 0.3s ease",
      }}
    >
      {message}
    </div>
  );
}
