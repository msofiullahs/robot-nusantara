// ============================================
// useGameState - Core game state management
// ============================================

import { useState, useCallback, useRef } from "react";
import { ANIMATION } from "../constants";
import {
  isValidPosition,
  getTileAt,
  moveForward,
  jumpForward,
  turnLeft,
  turnRight,
  calculateStars,
  hasReachedGoal,
  sleep,
} from "../utils/gameEngine";

// localStorage keys
const STORAGE_KEY_COMPLETED = "robotNusantara_completedLevels";
const STORAGE_KEY_STARS = "robotNusantara_stars";

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* localStorage unavailable */
  }
}

export default function useGameState() {
  const [screen, setScreen] = useState("home");
  const [currentLevel, setCurrentLevel] = useState(null);
  const [commands, setCommands] = useState([]);
  const [robotPos, setRobotPos] = useState({ x: 0, y: 0 });
  const [robotDir, setRobotDir] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isJumping, setIsJumping] = useState(false);
  const [trail, setTrail] = useState([]);
  const [message, setMessage] = useState("");
  const [msgType, setMsgType] = useState("info");
  const [completedLevels, setCompletedLevels] = useState(() => loadFromStorage(STORAGE_KEY_COMPLETED, []));
  const [showHint, setShowHint] = useState(false);
  const [stars, setStars] = useState(() => loadFromStorage(STORAGE_KEY_STARS, {}));
  const [showFact, setShowFact] = useState(false);
  const runRef = useRef(false);

  const totalStars = Object.values(stars).reduce((a, b) => a + b, 0);

  // Start a specific level
  const startLevel = useCallback((level) => {
    setCurrentLevel(level);
    setCommands([]);
    setRobotPos({ x: level.start.x, y: level.start.y });
    setRobotDir(level.start.dir);
    setTrail([]);
    setMessage("");
    setMsgType("info");
    setIsRunning(false);
    setIsAnimating(false);
    setIsJumping(false);
    setShowHint(false);
    setShowFact(false);
    setScreen("game");
    runRef.current = false;
  }, []);

  // Reset current level
  const resetLevel = useCallback(() => {
    if (!currentLevel) return;
    setCommands([]);
    setRobotPos({ x: currentLevel.start.x, y: currentLevel.start.y });
    setRobotDir(currentLevel.start.dir);
    setTrail([]);
    setMessage("");
    setMsgType("info");
    setIsRunning(false);
    setIsAnimating(false);
    setIsJumping(false);
    setShowFact(false);
    runRef.current = false;
  }, [currentLevel]);

  // Add a command to the queue
  const addCommand = useCallback(
    (cmdId) => {
      if (currentLevel && commands.length < currentLevel.maxCommands) {
        setCommands((prev) => [...prev, cmdId]);
      }
    },
    [currentLevel, commands.length]
  );

  // Remove a command by index
  const removeCommand = useCallback((index) => {
    setCommands((prev) => prev.filter((_, i) => i !== index));
  }, []);

  // Stop execution
  const stopExecution = useCallback(() => {
    runRef.current = false;
  }, []);

  // Run all commands with animation
  // audioCallbacks: { onMove, onTurn, onJump, onFail, onSuccess, onWarning }
  const runCommands = useCallback(async (audioCallbacks = {}) => {
    if (!currentLevel || commands.length === 0) return;
    const { onMove, onTurn, onJump, onFail, onSuccess, onWarning } = audioCallbacks;

    setIsRunning(true);
    setMessage("");
    setTrail([]);
    runRef.current = true;

    let pos = { x: currentLevel.start.x, y: currentLevel.start.y };
    let dir = currentLevel.start.dir;
    let currentTrail = [{ ...pos }];
    let failed = false;

    setRobotPos({ ...pos });
    setRobotDir(dir);
    await sleep(ANIMATION.INITIAL_PAUSE);

    for (let i = 0; i < commands.length; i++) {
      if (!runRef.current) break;
      const cmd = commands[i];

      switch (cmd) {
        case "maju": {
          const newPos = moveForward(pos, dir);
          if (
            isValidPosition(
              currentLevel.grid,
              currentLevel.gridSize,
              newPos.x,
              newPos.y
            )
          ) {
            onMove?.();
            pos = newPos;
            setIsAnimating(true);
            setRobotPos({ ...pos });
            currentTrail.push({ ...pos });
            setTrail([...currentTrail]);
            await sleep(ANIMATION.MOVE_DELAY);
            setIsAnimating(false);
          } else {
            onFail?.();
            const tile = getTileAt(currentLevel.grid, currentLevel.gridSize, newPos.x, newPos.y);
            if (!tile) {
              setMessage("💥 Robot jatuh dari peta! Tidak bisa keluar dari area permainan.");
            } else {
              setMessage(`💥 Robot menabrak ${tile.emoji} ${tile.label}! Coba susun ulang perintahnya.`);
            }
            setMsgType("error");
            failed = true;
          }
          break;
        }

        case "kiri":
          onTurn?.();
          dir = turnLeft(dir);
          setRobotDir(dir);
          await sleep(ANIMATION.TURN_DELAY);
          break;

        case "kanan":
          onTurn?.();
          dir = turnRight(dir);
          setRobotDir(dir);
          await sleep(ANIMATION.TURN_DELAY);
          break;

        case "lompat": {
          const newPos = jumpForward(pos, dir);
          if (
            isValidPosition(
              currentLevel.grid,
              currentLevel.gridSize,
              newPos.x,
              newPos.y
            )
          ) {
            onJump?.();
            setIsJumping(true);
            await sleep(ANIMATION.JUMP_START);
            pos = newPos;
            setRobotPos({ ...pos });
            currentTrail.push({ ...pos });
            setTrail([...currentTrail]);
            await sleep(ANIMATION.JUMP_END);
            setIsJumping(false);
          } else {
            onFail?.();
            const tile = getTileAt(currentLevel.grid, currentLevel.gridSize, newPos.x, newPos.y);
            if (!tile) {
              setMessage("💥 Robot melompat keluar peta! Tidak bisa mendarat di luar area.");
            } else {
              setMessage(`💥 Robot mendarat di ${tile.emoji} ${tile.label}! Tidak bisa mendarat di sana.`);
            }
            setMsgType("error");
            failed = true;
          }
          break;
        }
      }

      if (failed) break;
      await sleep(ANIMATION.STEP_GAP);
    }

    // Evaluate result
    if (!failed && runRef.current) {
      if (hasReachedGoal(pos, currentLevel.goal)) {
        onSuccess?.();
        const starCount = calculateStars(commands.length, currentLevel.optimalMoves);
        setStars((prev) => {
          const updated = { ...prev, [currentLevel.id]: Math.max(prev[currentLevel.id] || 0, starCount) };
          saveToStorage(STORAGE_KEY_STARS, updated);
          return updated;
        });
        setCompletedLevels((prev) => {
          const updated = prev.includes(currentLevel.id) ? prev : [...prev, currentLevel.id];
          saveToStorage(STORAGE_KEY_COMPLETED, updated);
          return updated;
        });
        setMessage(`🎉 Hebat! Robot sampai di tujuan! ${"⭐".repeat(starCount)}`);
        setMsgType("success");
        setShowFact(true);
      } else {
        onWarning?.();
        setMessage("🤔 Robot belum sampai di tujuan. Tambah lebih banyak perintah!");
        setMsgType("warning");
      }
    }

    setIsRunning(false);
  }, [currentLevel, commands]);

  // Full reset (back to start)
  const resetAll = useCallback(() => {
    setCompletedLevels([]);
    setStars({});
    saveToStorage(STORAGE_KEY_COMPLETED, []);
    saveToStorage(STORAGE_KEY_STARS, {});
    setScreen("home");
  }, []);

  return {
    // State
    screen,
    currentLevel,
    commands,
    robotPos,
    robotDir,
    isRunning,
    isAnimating,
    isJumping,
    trail,
    message,
    msgType,
    completedLevels,
    showHint,
    stars,
    showFact,
    totalStars,

    // Actions
    setScreen,
    startLevel,
    resetLevel,
    addCommand,
    removeCommand,
    runCommands,
    stopExecution,
    setShowHint,
    resetAll,
  };
}
