// ============================================
// App.jsx
// Petualangan Robot Nusantara
// Main entry point — Screen router + Audio wiring
// ============================================

import React from "react";
import useGameState from "./hooks/useGameState";
import useAudio from "./hooks/useAudio";
import { initAudio, resumeAudio, startBGM as startBGMDirect } from "./utils/audioManager";
import { HomeScreen, LevelsScreen, GameScreen, CompleteScreen } from "./screens";
import { COLORS, FONTS } from "./constants";

// ===== Audio Control (floating) =====
function AudioControl({ muted, bgmVolume, onToggle, onVolumeChange }) {
  const [open, setOpen] = React.useState(false);

  return (
    <div style={{ position: "fixed", top: 12, right: 12, zIndex: 9999 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: "rgba(255,255,255,0.08)",
          border: `2px solid rgba(255,255,255,0.15)`,
          borderRadius: 12,
          padding: "6px 10px",
          fontSize: 18,
          cursor: "pointer",
          color: COLORS.textMuted,
          fontFamily: FONTS.primary,
          backdropFilter: "blur(8px)",
          transition: "transform 0.15s",
        }}
        title="Pengaturan suara"
      >
        {muted ? "🔇" : bgmVolume > 0.5 ? "🔊" : bgmVolume > 0 ? "🔉" : "🔈"}
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: 44,
            right: 0,
            background: "rgba(15,23,42,0.95)",
            border: `2px solid rgba(255,255,255,0.15)`,
            borderRadius: 14,
            padding: 16,
            minWidth: 200,
            backdropFilter: "blur(12px)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          }}
        >
          <div
            style={{
              color: COLORS.primary,
              fontSize: 13,
              fontWeight: 800,
              fontFamily: FONTS.primary,
              marginBottom: 12,
            }}
          >
            🎵 Pengaturan Suara
          </div>

          {/* BGM On/Off */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <span
              style={{
                color: COLORS.textMuted,
                fontSize: 13,
                fontWeight: 600,
                fontFamily: FONTS.primary,
              }}
            >
              Musik
            </span>
            <button
              onClick={onToggle}
              style={{
                background: muted
                  ? "rgba(239,68,68,0.2)"
                  : "rgba(34,197,94,0.2)",
                border: `2px solid ${muted ? "rgba(239,68,68,0.4)" : "rgba(34,197,94,0.4)"}`,
                borderRadius: 10,
                padding: "5px 14px",
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
                color: muted ? "#f87171" : "#4ade80",
                fontFamily: FONTS.primary,
              }}
            >
              {muted ? "OFF" : "ON"}
            </button>
          </div>

          {/* Volume Slider */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  color: COLORS.textMuted,
                  fontSize: 13,
                  fontWeight: 600,
                  fontFamily: FONTS.primary,
                }}
              >
                Volume
              </span>
              <span
                style={{
                  color: COLORS.textDim,
                  fontSize: 11,
                  fontWeight: 600,
                  fontFamily: FONTS.primary,
                }}
              >
                {Math.round(bgmVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={Math.round(bgmVolume * 100)}
              onChange={(e) => onVolumeChange(parseInt(e.target.value) / 100)}
              disabled={muted}
              style={{
                width: "100%",
                accentColor: COLORS.primary,
                opacity: muted ? 0.4 : 1,
                cursor: muted ? "not-allowed" : "pointer",
              }}
            />
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: 2,
              }}
            >
              <span style={{ color: COLORS.textDim, fontSize: 10 }}>🔈</span>
              <span style={{ color: COLORS.textDim, fontSize: 10 }}>🔊</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const game = useGameState();
  const audio = useAudio();

  // Auto-start BGM on first user interaction (click/touch anywhere)
  // Uses audioManager directly to avoid stale React closure issues
  React.useEffect(() => {
    const handleInteraction = () => {
      initAudio();
      resumeAudio();
      startBGMDirect();
    };

    document.addEventListener("click", handleInteraction);
    document.addEventListener("touchstart", handleInteraction);

    return () => {
      document.removeEventListener("click", handleInteraction);
      document.removeEventListener("touchstart", handleInteraction);
    };
  }, []);

  switch (game.screen) {
    case "home":
      return (
        <>
          <AudioControl muted={audio.muted} bgmVolume={audio.bgmVolume} onToggle={audio.toggleMute} onVolumeChange={audio.setBGMVolume} />
          <HomeScreen
            onStart={() => {
              audio.init();
              audio.playClick();
              audio.startBGM();
              game.setScreen("levels");
            }}
          />
        </>
      );

    case "levels":
      return (
        <>
          <LevelsScreen
            completedLevels={game.completedLevels}
            stars={game.stars}
            totalStars={game.totalStars}
            onSelectLevel={(level) => {
              audio.playClick();
              game.startLevel(level);
            }}
            onBack={() => {
              audio.playClick();
              game.setScreen("home");
            }}
          />
        </>
      );

    case "game":
      return (
        <>
          <GameScreen
            level={game.currentLevel}
            robotPos={game.robotPos}
            robotDir={game.robotDir}
            isAnimating={game.isAnimating}
            isJumping={game.isJumping}
            trail={game.trail}
            commands={game.commands}
            isRunning={game.isRunning}
            message={game.message}
            msgType={game.msgType}
            showFact={game.showFact}
            showHint={game.showHint}
            stars={game.stars}
            onAddCommand={(cmdId) => {
              audio.playClick();
              game.addCommand(cmdId);
            }}
            onRemoveCommand={(i) => {
              audio.playClick();
              game.removeCommand(i);
            }}
            onRun={() => {
              audio.playClick();
              game.runCommands({
                onMove: audio.playMove,
                onTurn: audio.playTurn,
                onJump: audio.playJump,
                onFail: audio.playFail,
                onSuccess: audio.playSuccess,
                onWarning: audio.playWarning,
              });
            }}
            onReset={() => {
              audio.playClick();
              game.resetLevel();
            }}
            onBack={() => {
              audio.playClick();
              game.stopExecution();
              game.setScreen("levels");
            }}
            onToggleHint={() => {
              audio.playClick();
              game.setShowHint(!game.showHint);
            }}
            onNextLevel={() => {
              audio.playLevelUp();
              game.setScreen("complete");
            }}
            onStartLevel={(level) => {
              audio.playLevelUp();
              game.startLevel(level);
            }}
          />
        </>
      );

    case "complete":
      return (
        <>
          <AudioControl muted={audio.muted} bgmVolume={audio.bgmVolume} onToggle={audio.toggleMute} onVolumeChange={audio.setBGMVolume} />
          <CompleteScreen
            totalStars={game.totalStars}
            onPlayAgain={() => {
              audio.playClick();
              game.setScreen("levels");
            }}
            onReset={() => {
              audio.playClick();
              audio.stopBGM();
              game.resetAll();
            }}
          />
        </>
      );

    default:
      return null;
  }
}
