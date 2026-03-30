import React from "react";
import { ScreenWrapper } from "../components";
import { COLORS, GRADIENTS, FONTS, MAX_STARS } from "../constants";

const CONFETTI = ["🎉", "🎊", "🌟", "✨", "🎈", "🏆"];

export default function CompleteScreen({ totalStars, onPlayAgain, onReset }) {
  return (
    <ScreenWrapper maxWidth={480} padding="60px 20px 48px" center>
      <div style={{ textAlign: "center" }}>
        {/* Confetti */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 12,
            marginBottom: 20,
            fontSize: 36,
          }}
        >
          {CONFETTI.map((emoji, i) => (
            <span
              key={i}
              style={{
                animation: `float${i % 3} ${2 + i * 0.4}s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* Trophy */}
        <div
          style={{
            fontSize: 80,
            marginBottom: 16,
            animation: "pulse 1.5s ease-in-out infinite",
          }}
        >
          🏆
        </div>

        <h1
          style={{
            color: COLORS.primary,
            fontSize: 30,
            fontWeight: 800,
            fontFamily: FONTS.primary,
            margin: "0 0 10px 0",
          }}
        >
          Luar Biasa!
        </h1>

        <p
          style={{
            color: COLORS.textSecondary,
            fontSize: 17,
            fontFamily: FONTS.primary,
            margin: "0 0 8px 0",
            fontWeight: 600,
          }}
        >
          Kamu telah menjelajahi seluruh Nusantara!
        </p>

        <div
          style={{
            color: COLORS.warning,
            fontSize: 22,
            fontWeight: 800,
            fontFamily: FONTS.primary,
            margin: "16px 0 32px 0",
          }}
        >
          ⭐ {totalStars} / {MAX_STARS} Bintang
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <button
            onClick={onPlayAgain}
            style={{
              background: GRADIENTS.primaryButton,
              color: "#fff",
              border: "3px solid rgba(255,255,255,0.2)",
              borderRadius: 16,
              padding: "16px 32px",
              fontSize: 19,
              fontWeight: 800,
              cursor: "pointer",
              fontFamily: FONTS.primary,
              boxShadow: "0 6px 20px rgba(249,115,22,0.4)",
            }}
          >
            🗺️ Kembali ke Peta
          </button>
          <button
            onClick={onReset}
            style={{
              background: "rgba(255,255,255,0.08)",
              color: COLORS.textMuted,
              border: `2px solid ${COLORS.surfaceBorderLight}`,
              borderRadius: 16,
              padding: "14px 32px",
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: FONTS.primary,
            }}
          >
            🔄 Mulai dari Awal
          </button>
        </div>
      </div>
    </ScreenWrapper>
  );
}
