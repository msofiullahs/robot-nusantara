// ============================================
// GameGrid
// Renders the level grid with tiles & robot
// Responsive: cell size adapts to screen width
// ============================================

import React, { useRef, useState, useEffect } from "react";
import { CELL_SIZE, TILE_TYPES, TILE_COLORS, COLORS } from "../constants";
import RobotSprite from "./RobotSprite";

export default function GameGrid({
  level,
  robotPos,
  robotDir,
  isAnimating,
  isJumping,
  trail,
}) {
  const { grid, goal, gridSize } = level;
  const containerRef = useRef(null);
  const [cellSize, setCellSize] = useState(CELL_SIZE);

  useEffect(() => {
    function calcSize() {
      const el = containerRef.current;
      if (!el) return;
      const available = el.clientWidth;
      const gap = 2;
      const padding = 8 * 2;
      const border = 3 * 2;
      const totalGaps = (gridSize.cols - 1) * gap;
      const maxCell = Math.floor((available - padding - border - totalGaps) / gridSize.cols);
      setCellSize(Math.max(28, Math.min(CELL_SIZE, maxCell)));
    }

    calcSize();
    window.addEventListener("resize", calcSize);
    return () => window.removeEventListener("resize", calcSize);
  }, [gridSize.cols]);

  const fontSize = Math.max(14, Math.round(cellSize * 0.46));
  const borderRadius = Math.max(4, Math.round(cellSize * 0.16));

  return (
    <div ref={containerRef} style={{ width: "100%", display: "flex", justifyContent: "center" }}>
      <div
        style={{
          display: "inline-grid",
          gridTemplateColumns: `repeat(${gridSize.cols}, ${cellSize}px)`,
          gap: 2,
          padding: 8,
          background: "rgba(0,0,0,0.15)",
          borderRadius: 14,
          border: "3px solid rgba(255,255,255,0.15)",
        }}
      >
        {grid.map((row, y) =>
          row.map((cell, x) => {
            const isRobot = robotPos.x === x && robotPos.y === y;
            const isGoal = goal.x === x && goal.y === y;
            const isTrail = trail.some((t) => t.x === x && t.y === y);
            const tile = TILE_TYPES[cell];

            return (
              <div
                key={`${x}-${y}`}
                style={{
                  width: cellSize,
                  height: cellSize,
                  background: isTrail
                    ? `linear-gradient(135deg, ${TILE_COLORS[cell]}, ${COLORS.trailBg})`
                    : TILE_COLORS[cell] || "#86efac",
                  borderRadius,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize,
                  position: "relative",
                  boxShadow: isGoal
                    ? `0 0 12px rgba(250, 204, 21, 0.8)`
                    : isTrail
                    ? `inset 0 0 8px rgba(139, 92, 246, 0.3)`
                    : "inset 0 -2px 4px rgba(0,0,0,0.1)",
                  transition: "background 0.3s",
                  border: isGoal
                    ? `2px solid ${COLORS.primaryDark}`
                    : "1px solid rgba(0,0,0,0.08)",
                }}
              >
                {isRobot ? (
                  <RobotSprite
                    direction={robotDir}
                    isAnimating={isAnimating}
                    isJumping={isJumping}
                    size={cellSize}
                  />
                ) : tile.image ? (
                  <img
                    src={tile.image}
                    alt={tile.label}
                    style={{
                      width: Math.round(cellSize * 0.7),
                      height: Math.round(cellSize * 0.7),
                      opacity: 0.9,
                      display: "block",
                    }}
                  />
                ) : (
                  <span
                    style={{
                      opacity: cell === 0 || cell === 5 ? 0.4 : 0.9,
                    }}
                  >
                    {tile.emoji}
                  </span>
                )}
                {isTrail && !isRobot && (
                  <div
                    style={{
                      position: "absolute",
                      width: Math.max(4, Math.round(cellSize * 0.17)),
                      height: Math.max(4, Math.round(cellSize * 0.17)),
                      borderRadius: "50%",
                      background: COLORS.trail,
                      opacity: 0.6,
                    }}
                  />
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
