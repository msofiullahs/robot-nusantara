// ============================================
// THEME & STYLE CONSTANTS
// Global design tokens for consistent theming
// ============================================

export const COLORS = {
  // Primary palette
  primary: "#fde047",
  primaryDark: "#eab308",
  accent: "#f97316",
  accentLight: "#fbbf24",

  // Background gradient stops
  bgStart: "#0f172a",
  bgMid1: "#1e3a5f",
  bgMid2: "#0c4a6e",
  bgEnd: "#134e4a",

  // UI surfaces
  surface: "rgba(255,255,255,0.05)",
  surfaceHover: "rgba(255,255,255,0.08)",
  surfaceBorder: "rgba(255,255,255,0.08)",
  surfaceBorderLight: "rgba(255,255,255,0.15)",

  // Text
  textPrimary: "#f1f5f9",
  textSecondary: "#e2e8f0",
  textMuted: "#94a3b8",
  textDim: "#64748b",
  textDisabled: "#4b5563",

  // Feedback
  success: "#22c55e",
  successDark: "#16a34a",
  successBg: "rgba(34,197,94,0.15)",
  successBorder: "rgba(34,197,94,0.4)",
  error: "#ef4444",
  errorBg: "rgba(239,68,68,0.2)",
  errorBorder: "rgba(239,68,68,0.4)",
  warning: "#f59e0b",
  warningBg: "rgba(245,158,11,0.2)",
  warningBorder: "rgba(245,158,11,0.4)",
  info: "#3b82f6",
  infoDark: "#6366f1",
  infoBg: "rgba(99,102,241,0.15)",
  infoBorder: "rgba(99,102,241,0.3)",

  // Trail
  trail: "#8b5cf6",
  trailBg: "#c4b5fd",
};

export const GRADIENTS = {
  background: `linear-gradient(160deg, ${COLORS.bgStart} 0%, ${COLORS.bgMid1} 40%, ${COLORS.bgMid2} 70%, ${COLORS.bgEnd} 100%)`,
  primaryButton: `linear-gradient(135deg, ${COLORS.warning}, ${COLORS.accent})`,
  successButton: `linear-gradient(135deg, ${COLORS.success}, ${COLORS.successDark})`,
  infoButton: `linear-gradient(135deg, ${COLORS.info}, ${COLORS.infoDark})`,
};

export const FONTS = {
  primary: "'Fredoka', 'Nunito', 'Comic Neue', sans-serif",
  googleFontsUrl:
    "https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700;800&display=swap",
};

export const SHADOWS = {
  button: (color) => `0 4px 12px ${color}55`,
  buttonLarge: (color) => `0 8px 24px ${color}44`,
  glow: (color) => `0 0 20px ${color}44`,
  drop: "0 2px 3px rgba(0,0,0,0.3)",
  dropHeavy: "0 8px 16px rgba(0,0,0,0.3)",
  insetTile: "inset 0 -2px 4px rgba(0,0,0,0.1)",
};

export const BORDER_RADIUS = {
  small: 6,
  medium: 10,
  large: 14,
  xl: 18,
  round: 20,
};

// CSS Keyframe animations (injected once)
export const KEYFRAMES = `
  @keyframes float0 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-15px) rotate(5deg)} }
  @keyframes float1 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-20px) rotate(-5deg)} }
  @keyframes float2 { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-10px) scale(1.05)} }
  @keyframes pulse { 0%,100%{transform:scale(1)} 50%{transform:scale(1.05)} }
  @keyframes bounce { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
  @keyframes glow { 0%,100%{box-shadow:0 0 20px rgba(250,204,21,0.3)} 50%{box-shadow:0 0 40px rgba(250,204,21,0.6)} }
  @keyframes slideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
  @keyframes successPulse { 0%,100%{background:rgba(34,197,94,0.1)} 50%{background:rgba(34,197,94,0.25)} }
  @keyframes confetti { 0%{opacity:1;transform:translateY(0) rotate(0)} 100%{opacity:0;transform:translateY(100px) rotate(720deg)} }
`;
