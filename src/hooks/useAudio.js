// ============================================
// useAudio - React hook for audio management
// Wraps audioManager with React state
// ============================================

import { useState, useCallback, useEffect } from "react";
import {
  initAudio,
  resumeAudio,
  getMuted,
  setMuted as setAudioMuted,
  getBGMVolume,
  setBGMVolume as setAudioBGMVolume,
  playClick,
  playMove,
  playTurn,
  playJump,
  playFail,
  playSuccess,
  playWarning,
  playLevelUp,
  startBGM,
  stopBGM,
  isBGMPlaying,
} from "../utils/audioManager";

export default function useAudio() {
  const [muted, setMutedState] = useState(() => {
    try {
      return localStorage.getItem("robotNusantara_muted") === "true";
    } catch {
      return false;
    }
  });
  const [bgmVolume, setBgmVolumeState] = useState(() => {
    try {
      const saved = localStorage.getItem("robotNusantara_bgmVolume");
      return saved !== null ? parseFloat(saved) : 0.7;
    } catch {
      return 0.7;
    }
  });
  const [initialized, setInitialized] = useState(false);

  // Initialize audio on first call (must be from user gesture)
  const init = useCallback(() => {
    if (!initialized) {
      initAudio();
      setInitialized(true);
    }
    resumeAudio();
  }, [initialized]);

  // Toggle mute with React state sync
  const toggleMute = useCallback(() => {
    const newMuted = !muted;
    setMutedState(newMuted);
    setAudioMuted(newMuted);
  }, [muted]);

  // Set BGM volume with React state sync
  const setBGMVolume = useCallback((vol) => {
    setBgmVolumeState(vol);
    setAudioBGMVolume(vol);
  }, []);

  // Cleanup BGM on unmount
  useEffect(() => {
    return () => {
      stopBGM();
    };
  }, []);

  return {
    muted,
    bgmVolume,
    initialized,
    init,
    toggleMute,
    setBGMVolume,
    playClick,
    playMove,
    playTurn,
    playJump,
    playFail,
    playSuccess,
    playWarning,
    playLevelUp,
    startBGM,
    stopBGM,
    isBGMPlaying,
  };
}
