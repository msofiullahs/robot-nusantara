// ============================================
// GAME ENGINE UTILITIES
// Pure functions for game logic
// ============================================

import { DIRECTIONS, TILE_TYPES, ANIMATION } from "../constants";

/**
 * Check if a position is valid on the grid
 * @param {number[][]} grid - The level grid
 * @param {object} gridSize - { cols, rows }
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 * @returns {boolean}
 */
export function isValidPosition(grid, gridSize, x, y) {
  if (x < 0 || x >= gridSize.cols || y < 0 || y >= gridSize.rows) return false;
  const tile = TILE_TYPES[grid[y][x]];
  return tile.walkable;
}

/**
 * Get info about what's at a position (for collision messages)
 * @param {number[][]} grid - The level grid
 * @param {object} gridSize - { cols, rows }
 * @param {number} x - X coordinate
 * @param {number} y - Y coordinate
 * @returns {object|null} { emoji, label } or null if out of bounds
 */
export function getTileAt(grid, gridSize, x, y) {
  if (x < 0 || x >= gridSize.cols || y < 0 || y >= gridSize.rows) return null;
  const tileId = grid[y][x];
  return TILE_TYPES[tileId];
}

/**
 * Calculate new position after a "maju" (forward) command
 * @param {object} pos - { x, y }
 * @param {number} dir - Direction index (0-3)
 * @returns {object} New position { x, y }
 */
export function moveForward(pos, dir) {
  const d = DIRECTIONS[dir];
  return { x: pos.x + d.dx, y: pos.y + d.dy };
}

/**
 * Calculate new position after a "lompat" (jump) command
 * @param {object} pos - { x, y }
 * @param {number} dir - Direction index (0-3)
 * @returns {object} New position { x, y }
 */
export function jumpForward(pos, dir) {
  const d = DIRECTIONS[dir];
  return { x: pos.x + d.dx * 2, y: pos.y + d.dy * 2 };
}

/**
 * Turn left (counter-clockwise)
 * @param {number} dir - Current direction
 * @returns {number} New direction
 */
export function turnLeft(dir) {
  return (dir + 3) % 4;
}

/**
 * Turn right (clockwise)
 * @param {number} dir - Current direction
 * @returns {number} New direction
 */
export function turnRight(dir) {
  return (dir + 1) % 4;
}

/**
 * Calculate star rating based on move efficiency
 * @param {number} moveCount - Number of commands used
 * @param {number} optimalMoves - Optimal number of moves
 * @returns {number} Stars (1-3)
 */
export function calculateStars(moveCount, optimalMoves) {
  if (moveCount <= optimalMoves) return 3;
  if (moveCount <= optimalMoves + 3) return 2;
  return 1;
}

/**
 * Check if robot reached the goal
 * @param {object} pos - Robot position { x, y }
 * @param {object} goal - Goal position { x, y }
 * @returns {boolean}
 */
export function hasReachedGoal(pos, goal) {
  return pos.x === goal.x && pos.y === goal.y;
}

/**
 * Execute all commands and return the result
 * (non-animated, for validation/testing)
 * @param {object} level - Level data
 * @param {string[]} commands - Array of command IDs
 * @returns {object} { success, finalPos, finalDir, trail, failReason }
 */
export function simulateCommands(level, commands) {
  let pos = { x: level.start.x, y: level.start.y };
  let dir = level.start.dir;
  const trail = [{ ...pos }];

  for (let i = 0; i < commands.length; i++) {
    const cmd = commands[i];

    if (cmd === "maju") {
      const newPos = moveForward(pos, dir);
      if (!isValidPosition(level.grid, level.gridSize, newPos.x, newPos.y)) {
        return {
          success: false,
          finalPos: pos,
          finalDir: dir,
          trail,
          failReason: "collision",
          failStep: i,
        };
      }
      pos = newPos;
      trail.push({ ...pos });
    } else if (cmd === "kiri") {
      dir = turnLeft(dir);
    } else if (cmd === "kanan") {
      dir = turnRight(dir);
    } else if (cmd === "lompat") {
      const newPos = jumpForward(pos, dir);
      if (!isValidPosition(level.grid, level.gridSize, newPos.x, newPos.y)) {
        return {
          success: false,
          finalPos: pos,
          finalDir: dir,
          trail,
          failReason: "bad_landing",
          failStep: i,
        };
      }
      pos = newPos;
      trail.push({ ...pos });
    }
  }

  const reached = hasReachedGoal(pos, level.goal);
  return {
    success: reached,
    finalPos: pos,
    finalDir: dir,
    trail,
    failReason: reached ? null : "not_at_goal",
  };
}

/**
 * Helper to create a sleep promise
 * @param {number} ms - Milliseconds
 * @returns {Promise}
 */
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
