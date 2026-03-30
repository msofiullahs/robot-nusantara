// ============================================
// GameScreen
// The main gameplay screen with grid + commands
// ============================================

import React, { useState, useEffect, useCallback } from "react";
import {
  ScreenWrapper,
  GameGrid,
  CommandPalette,
  CommandBlock,
  MessageBanner,
  FunFactCard,
  CelebrationOverlay,
} from "../components";
import { COLORS, GRADIENTS, FONTS, DIR_ARROWS, DIR_NAMES, LEGEND_ITEMS, ICON_IMAGES } from "../constants";
import { getNextLevel } from "../data/levels";

export default function GameScreen({
  level,
  robotPos,
  robotDir,
  isAnimating,
  isJumping,
  trail,
  commands,
  isRunning,
  message,
  msgType,
  showFact,
  showHint,
  stars,
  onAddCommand,
  onRemoveCommand,
  onRun,
  onReset,
  onBack,
  onToggleHint,
  onNextLevel,
  onStartLevel,
}) {
  // "idle" → "celebrating" → "factModal" → "dismissed"
  const [phase, setPhase] = useState("idle");

  // When showFact becomes true, start celebration
  useEffect(() => {
    if (showFact && phase === "idle") {
      setPhase("celebrating");
    }
    if (!showFact) {
      setPhase("idle");
    }
  }, [showFact]);

  const handleCelebrationDone = useCallback(() => {
    setPhase("factModal");
  }, []);

  const handleCloseFact = useCallback(() => {
    setPhase("dismissed");
  }, []);

  if (!level) return null;

  const nextLevel = getNextLevel(level.id);
  const starCount = stars?.[level.id] || 0;

  const handleNextLevel = () => {
    if (nextLevel) {
      onStartLevel(nextLevel);
    } else {
      onNextLevel(); // go to complete screen
    }
  };

  return (
    <ScreenWrapper maxWidth={520} padding="40px 12px 52px">
      {/* Header */}
      <GameHeader
        level={level}
        robotDir={robotDir}
        onBack={onBack}
      />

      {/* Description */}
      <DescriptionBar text={level.description} />

      {/* Grid */}
      <div style={{ marginBottom: 14 }}>
        <GameGrid
          level={level}
          robotPos={robotPos}
          robotDir={robotDir}
          isAnimating={isAnimating}
          isJumping={isJumping}
          trail={trail}
        />
      </div>

      {/* Legend */}
      <Legend />

      {/* Messages */}
      <MessageBanner message={message} type={msgType} />

      {/* Command area (hidden after winning, shown again if modal dismissed) */}
      {(!showFact || phase === "dismissed") && (
        <CommandArea
          level={level}
          commands={commands}
          isRunning={isRunning}
          showHint={showHint}
          levelCompleted={phase === "dismissed"}
          onAddCommand={onAddCommand}
          onRemoveCommand={onRemoveCommand}
          onRun={onRun}
          onReset={onReset}
          onToggleHint={onToggleHint}
          onOpenFact={() => setPhase("factModal")}
        />
      )}

      {/* Action buttons after level completed */}
      {phase === "dismissed" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 16 }}>
          {nextLevel && (
            <button
              onClick={handleNextLevel}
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
              onClick={onBack}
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
      )}

      {/* Celebration overlay (auto-dismisses after ~4s) */}
      {phase === "celebrating" && (
        <CelebrationOverlay starCount={starCount} onDone={handleCelebrationDone} />
      )}

      {/* Fun Fact modal (shown after celebration) */}
      {phase === "factModal" && (
        <FunFactCard
          funFact={level.funFact}
          knowledge={level.knowledge}
          hasNextLevel={!!nextLevel}
          onNextLevel={handleNextLevel}
          onReset={onReset}
          onBackToLevels={onBack}
          onClose={handleCloseFact}
        />
      )}
    </ScreenWrapper>
  );
}

// ===== Sub-components =====

function GameHeader({ level, robotDir, onBack }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        marginBottom: 12,
        flexWrap: "wrap",
      }}
    >
      <button
        onClick={onBack}
        style={{
          background: "rgba(255,255,255,0.1)",
          border: `2px solid ${COLORS.surfaceBorderLight}`,
          borderRadius: 10,
          color: COLORS.textMuted,
          padding: "6px 12px",
          cursor: "pointer",
          fontSize: 15,
          fontWeight: 700,
          fontFamily: FONTS.primary,
        }}
      >
        <i className="fa-solid fa-chevron-left" />
      </button>
      <div style={{ flex: 1 }}>
        <div style={{ color: COLORS.primary, fontSize: 18, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
          {ICON_IMAGES[level.icon] ? (
            <img src={ICON_IMAGES[level.icon]} alt="" width={22} height={22} style={{ display: "block" }} />
          ) : (
            <span>{level.icon}</span>
          )}
          {level.province}
        </div>
        <div style={{ color: COLORS.textDim, fontSize: 13, fontWeight: 600 }}>
          {level.title}
        </div>
      </div>
      <div
        style={{
          color: COLORS.textMuted,
          fontSize: 13,
          fontWeight: 600,
          background: COLORS.surface,
          padding: "4px 10px",
          borderRadius: 8,
        }}
      >
        Robot: <i className={`fa-solid ${DIR_ARROWS[robotDir]}`} style={{ marginRight: 4 }} /> {DIR_NAMES[robotDir]}
      </div>
    </div>
  );
}

function DescriptionBar({ text }) {
  return (
    <div
      style={{
        background: COLORS.surface,
        borderRadius: 12,
        padding: "10px 14px",
        marginBottom: 12,
        border: `1px solid ${COLORS.surfaceBorder}`,
      }}
    >
      <p style={{ color: "#cbd5e1", fontSize: 15, margin: 0, lineHeight: 1.5 }}>
        {text}
      </p>
    </div>
  );
}

function Legend() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 8,
        justifyContent: "center",
        marginBottom: 14,
      }}
    >
      {LEGEND_ITEMS.map(([label, image]) => (
        <span
          key={label}
          style={{
            color: COLORS.textMuted,
            fontSize: 13,
            background: COLORS.surface,
            padding: "3px 8px",
            borderRadius: 6,
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          <img src={image} alt={label} width={16} height={16} style={{ display: "block" }} />
          {label}
        </span>
      ))}
    </div>
  );
}

function CommandArea({
  level,
  commands,
  isRunning,
  showHint,
  levelCompleted,
  onAddCommand,
  onRemoveCommand,
  onRun,
  onReset,
  onToggleHint,
  onOpenFact,
}) {
  const commandsFull = commands.length >= level.maxCommands;

  return (
    <>
      {/* Command Palette */}
      <div
        style={{
          background: COLORS.surface,
          borderRadius: 14,
          padding: 14,
          marginBottom: 12,
          border: `1px solid ${COLORS.surfaceBorder}`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 10,
          }}
        >
          <span style={{ color: COLORS.textMuted, fontSize: 14, fontWeight: 700 }}>
            📦 PERINTAH TERSEDIA
          </span>
          <span style={{ color: COLORS.textDim, fontSize: 13, fontWeight: 600 }}>
            {commands.length}/{level.maxCommands}
          </span>
        </div>
        <CommandPalette
          availableCommands={level.availableCommands}
          onAdd={onAddCommand}
          disabled={isRunning || commandsFull}
        />
      </div>

      {/* Command Queue */}
      <div
        style={{
          background: COLORS.surface,
          borderRadius: 14,
          padding: 14,
          marginBottom: 12,
          border: `1px solid ${COLORS.surfaceBorder}`,
          minHeight: 60,
        }}
      >
        <div style={{ color: COLORS.textMuted, fontSize: 14, fontWeight: 700, marginBottom: 8 }}>
          📋 URUTAN PERINTAH
          {commands.length === 0 && (
            <span style={{ color: COLORS.textDim, fontWeight: 500, marginLeft: 8 }}>
              (Ketuk tombol di atas untuk menambah)
            </span>
          )}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
          {commands.map((cmd, i) => (
            <CommandBlock
              key={i}
              cmd={cmd}
              index={i}
              onRemove={isRunning ? null : () => onRemoveCommand(i)}
              small
            />
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{ display: "flex", gap: 10 }}>
        <button
          onClick={onRun}
          disabled={isRunning || commands.length === 0}
          style={{
            flex: 1,
            background:
              isRunning || commands.length === 0
                ? COLORS.textDisabled
                : `linear-gradient(135deg, ${COLORS.success}, ${COLORS.successDark})`,
            color: "#fff",
            border: "3px solid rgba(255,255,255,0.2)",
            borderRadius: 14,
            padding: "14px 20px",
            fontSize: 18,
            fontWeight: 800,
            cursor: isRunning || commands.length === 0 ? "not-allowed" : "pointer",
            fontFamily: FONTS.primary,
            boxShadow:
              isRunning || commands.length === 0
                ? "none"
                : `0 4px 16px rgba(34,197,94,0.4)`,
            letterSpacing: 0.5,
          }}
        >
          {isRunning ? "⏳ Menjalankan..." : "▶️ JALANKAN"}
        </button>
        <button
          onClick={onReset}
          disabled={isRunning}
          style={{
            background: "rgba(239,68,68,0.15)",
            color: "#f87171",
            border: "2px solid rgba(239,68,68,0.3)",
            borderRadius: 14,
            padding: "14px 18px",
            fontSize: 16,
            fontWeight: 700,
            cursor: isRunning ? "not-allowed" : "pointer",
            fontFamily: FONTS.primary,
          }}
        >
          🗑️ Reset
        </button>
        <button
          onClick={onOpenFact}
          disabled={!levelCompleted}
          style={{
            background: levelCompleted ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)",
            color: levelCompleted ? COLORS.primary : COLORS.textDim,
            border: `2px solid ${levelCompleted ? COLORS.surfaceBorderLight : "rgba(255,255,255,0.05)"}`,
            borderRadius: 14,
            padding: "14px 18px",
            fontSize: 16,
            fontWeight: 700,
            cursor: levelCompleted ? "pointer" : "not-allowed",
            fontFamily: FONTS.primary,
            opacity: levelCompleted ? 1 : 0.4,
          }}
        >
          📚 Fun Fact
        </button>
      </div>

      {/* Hint toggle */}
      <div style={{ textAlign: "center", marginTop: 12 }}>
        <button
          onClick={onToggleHint}
          style={{
            background: "none",
            border: "none",
            color: COLORS.textDim,
            fontSize: 15,
            cursor: "pointer",
            fontWeight: 600,
            fontFamily: FONTS.primary,
            textDecoration: "underline",
            textDecorationStyle: "dotted",
          }}
        >
          {showHint ? "Sembunyikan petunjuk" : "💡 Butuh petunjuk?"}
        </button>
        {showHint && (
          <div
            style={{
              color: COLORS.textMuted,
              fontSize: 15,
              marginTop: 8,
              background: COLORS.surface,
              padding: "10px 14px",
              borderRadius: 10,
              fontStyle: "italic",
              lineHeight: 1.5,
            }}
          >
            {level.hint}
          </div>
        )}
      </div>
    </>
  );
}
