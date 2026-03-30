import React, { useState } from "react";
import { ScreenWrapper } from "../components";
import { COLORS, FONTS, ICON_IMAGES } from "../constants";
import LEVELS, { ISLANDS } from "../data/levels";

export default function LevelsScreen({
  completedLevels,
  stars,
  totalStars,
  onSelectLevel,
  onBack,
}) {
  const [selectedIsland, setSelectedIsland] = useState(null);

  const displayLevels = selectedIsland
    ? LEVELS.filter((l) => selectedIsland.ids.includes(l.id))
    : LEVELS;

  return (
    <ScreenWrapper maxWidth={520} padding="44px 12px 52px">
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 16,
        }}
      >
        <button
          onClick={selectedIsland ? () => setSelectedIsland(null) : onBack}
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
          <div
            style={{
              color: COLORS.primary,
              fontSize: 20,
              fontWeight: 800,
              fontFamily: FONTS.primary,
            }}
          >
            {selectedIsland ? selectedIsland.name : "🗺️ Peta Nusantara"}
          </div>
          <div style={{ color: COLORS.textDim, fontSize: 14, fontWeight: 600 }}>
            {selectedIsland
              ? `${displayLevels.length} provinsi`
              : `${LEVELS.length} level • ⭐ ${totalStars}`}
          </div>
        </div>
      </div>

      {/* Island filter (when no island selected) */}
      {!selectedIsland && (
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            marginBottom: 16,
          }}
        >
          {ISLANDS.map((island) => {
            const completed = island.ids.filter((id) =>
              completedLevels.includes(id)
            ).length;
            const total = island.ids.filter((id) =>
              LEVELS.some((l) => l.id === id)
            ).length;
            return (
              <button
                key={island.name}
                onClick={() => setSelectedIsland(island)}
                style={{
                  background: COLORS.surface,
                  border: `1px solid ${COLORS.surfaceBorder}`,
                  borderRadius: 10,
                  color: COLORS.textSecondary,
                  padding: "8px 14px",
                  cursor: "pointer",
                  fontSize: 14,
                  fontWeight: 700,
                  fontFamily: FONTS.primary,
                }}
              >
                {island.name}{" "}
                <span style={{ color: COLORS.textDim }}>
                  {completed}/{total}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Level grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
          gap: 10,
        }}
      >
        {displayLevels.map((level) => {
          const isCompleted = completedLevels.includes(level.id);
          const levelStars = stars[level.id] || 0;
          const isLocked =
            level.id > 1 && !completedLevels.includes(level.id - 1) && !isCompleted;

          return (
            <button
              key={level.id}
              onClick={() => !isLocked && onSelectLevel(level)}
              disabled={isLocked}
              style={{
                background: isCompleted
                  ? COLORS.successBg
                  : isLocked
                  ? "rgba(255,255,255,0.02)"
                  : COLORS.surface,
                border: isCompleted
                  ? `2px solid ${COLORS.successBorder}`
                  : `1px solid ${COLORS.surfaceBorder}`,
                borderRadius: 14,
                padding: "14px 10px",
                cursor: isLocked ? "not-allowed" : "pointer",
                textAlign: "center",
                opacity: isLocked ? 0.4 : 1,
                fontFamily: FONTS.primary,
                transition: "transform 0.15s",
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 4, display: "flex", justifyContent: "center" }}>
                {isLocked ? "🔒" : ICON_IMAGES[level.icon] ? (
                  <img src={ICON_IMAGES[level.icon]} alt="" width={32} height={32} style={{ display: "block" }} />
                ) : (
                  level.icon
                )}
              </div>
              <div
                style={{
                  color: isCompleted ? COLORS.success : COLORS.textSecondary,
                  fontSize: 14,
                  fontWeight: 700,
                }}
              >
                {level.province}
              </div>
              <div
                style={{
                  color: COLORS.textDim,
                  fontSize: 12,
                  fontWeight: 600,
                  marginTop: 2,
                }}
              >
                Level {level.id}
              </div>
              {!isLocked && (
                <div style={{ marginTop: 4, fontSize: 14, opacity: isCompleted ? 1 : 0.4 }}>
                  {"⭐".repeat(levelStars)}
                  {"☆".repeat(3 - levelStars)}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </ScreenWrapper>
  );
}
