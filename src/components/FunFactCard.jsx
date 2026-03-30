import React from "react";
import { COLORS, GRADIENTS, FONTS } from "../constants";

export default function FunFactCard({ funFact, knowledge, hasNextLevel, onNextLevel, onReset, onBackToLevels, onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.7)",
        backdropFilter: "blur(6px)",
        padding: 16,
        animation: "fadeIn 0.3s ease",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 420,
          maxHeight: "85vh",
          overflowY: "auto",
          background: "linear-gradient(145deg, #1e293b, #0f172a)",
          border: `2px solid ${COLORS.successBorder}`,
          borderRadius: 20,
          padding: "28px 22px 22px",
          animation: "modalSlideUp 0.4s cubic-bezier(0.17,0.67,0.29,1.2) forwards",
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: "50%",
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: COLORS.textMuted,
            fontSize: 16,
            fontWeight: 700,
            lineHeight: 1,
            padding: 0,
          }}
        >
          ✕
        </button>

        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: 18,
          }}
        >
          <div style={{ fontSize: 44, marginBottom: 6 }}>📚</div>
          <div
            style={{
              color: COLORS.primary,
              fontSize: 24,
              fontWeight: 800,
              fontFamily: FONTS.primary,
            }}
          >
            Tahukah Kamu?
          </div>
        </div>

        {/* Fun fact */}
        <p
          style={{
            color: COLORS.textSecondary,
            fontSize: 18,
            margin: "0 0 16px 0",
            lineHeight: 1.75,
            fontFamily: FONTS.primary,
          }}
        >
          {funFact}
        </p>

        {/* Knowledge facts */}
        {knowledge && knowledge.length > 0 && (
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              borderRadius: 12,
              padding: "14px 16px",
              marginBottom: 20,
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                color: COLORS.primary,
                fontSize: 17,
                fontWeight: 700,
                fontFamily: FONTS.primary,
                marginBottom: 10,
              }}
            >
              Fakta Menarik:
            </div>
            {knowledge.map((fact, i) => (
              <p
                key={i}
                style={{
                  color: COLORS.textMuted,
                  fontSize: 16,
                  margin: i < knowledge.length - 1 ? "0 0 10px 0" : 0,
                  lineHeight: 1.7,
                  fontFamily: FONTS.primary,
                }}
              >
                {fact}
              </p>
            ))}
          </div>
        )}

        {/* Action buttons */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {hasNextLevel && (
            <button
              onClick={onNextLevel}
              style={{
                width: "100%",
                background: GRADIENTS.primaryButton,
                color: "#fff",
                border: "3px solid rgba(255,255,255,0.2)",
                borderRadius: 14,
                padding: "14px 18px",
                fontSize: 19,
                fontWeight: 800,
                cursor: "pointer",
                fontFamily: FONTS.primary,
                boxShadow: "0 4px 16px rgba(249,115,22,0.4)",
              }}
            >
              ➡️ Level Berikutnya
            </button>
          )}
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={onBackToLevels}
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.08)",
                color: COLORS.textMuted,
                border: `2px solid ${COLORS.surfaceBorderLight}`,
                borderRadius: 14,
                padding: "12px 14px",
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: FONTS.primary,
              }}
            >
              🗺️ Peta Level
            </button>
            <button
              onClick={onReset}
              style={{
                flex: 1,
                background: "rgba(255,255,255,0.08)",
                color: COLORS.textMuted,
                border: `2px solid ${COLORS.surfaceBorderLight}`,
                borderRadius: 14,
                padding: "12px 14px",
                fontSize: 16,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: FONTS.primary,
              }}
            >
              🔄 Ulangi
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalSlideUp {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
