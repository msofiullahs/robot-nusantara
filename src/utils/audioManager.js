// ============================================
// AUDIO MANAGER
// Synthesizes all game sounds using Web Audio API
// No external audio files needed — zero assets
// ============================================

let audioCtx = null;
let isMuted = false;
let bgmVolume = 0.7; // 0-1 user-controlled volume
let bgmNodes = null; // { gainNode, intervalId }

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize AudioContext. Must be called from a user gesture handler.
 */
export function initAudio() {
  if (audioCtx) return audioCtx;
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    isMuted = localStorage.getItem("robotNusantara_muted") === "true";
    const savedVol = localStorage.getItem("robotNusantara_bgmVolume");
    if (savedVol !== null) bgmVolume = parseFloat(savedVol);
  } catch (e) {
    console.warn("Web Audio API not supported:", e);
  }
  return audioCtx;
}

/**
 * Resume AudioContext if suspended (browser autoplay policy).
 */
export function resumeAudio() {
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

// ============================================
// MUTE CONTROLS
// ============================================

export function getMuted() {
  return isMuted;
}

export function setMuted(muted) {
  isMuted = muted;
  try {
    localStorage.setItem("robotNusantara_muted", String(muted));
  } catch (e) {
    /* localStorage unavailable */
  }
  _applyBGMGain();
}

export function toggleMute() {
  setMuted(!isMuted);
  return isMuted;
}

// ============================================
// VOLUME CONTROLS
// ============================================

export function getBGMVolume() {
  return bgmVolume;
}

export function setBGMVolume(vol) {
  bgmVolume = Math.max(0, Math.min(1, vol));
  try {
    localStorage.setItem("robotNusantara_bgmVolume", String(bgmVolume));
  } catch (e) {
    /* localStorage unavailable */
  }
  _applyBGMGain();
}

function _applyBGMGain() {
  if (bgmNodes && audioCtx) {
    const now = audioCtx.currentTime;
    bgmNodes.gainNode.gain.cancelScheduledValues(now);
    bgmNodes.gainNode.gain.setValueAtTime(isMuted ? 0 : bgmVolume * 0.8, now);
  }
}

// ============================================
// INTERNAL HELPERS
// ============================================

/**
 * Play a tone with envelope.
 * @param {number} freq - Frequency in Hz
 * @param {string} type - 'sine','square','sawtooth','triangle'
 * @param {number} duration - Duration in seconds
 * @param {number} volume - Max gain (0-1)
 * @param {number} delay - Start delay in seconds
 * @param {object} opts - { pitchEnd, attackTime, decayTime }
 */
function playTone(freq, type, duration, volume, delay = 0, opts = {}) {
  if (!audioCtx || isMuted) return;
  resumeAudio();
  const now = audioCtx.currentTime + delay;

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  if (opts.pitchEnd) {
    osc.frequency.linearRampToValueAtTime(opts.pitchEnd, now + duration);
  }

  const attack = opts.attackTime || 0.01;
  const decay = opts.decayTime || 0.05;

  gain.gain.setValueAtTime(0, now);
  gain.gain.linearRampToValueAtTime(volume, now + attack);
  gain.gain.setValueAtTime(volume, now + duration - decay);
  gain.gain.linearRampToValueAtTime(0, now + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.01);
}

/**
 * Play a noise burst (for clicks/percussive sounds).
 */
function playNoiseBurst(duration, volume, delay = 0, filterFreq = 1000) {
  if (!audioCtx || isMuted) return;
  resumeAudio();
  const now = audioCtx.currentTime + delay;

  const bufferSize = Math.floor(audioCtx.sampleRate * duration);
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const source = audioCtx.createBufferSource();
  source.buffer = buffer;

  const gain = audioCtx.createGain();
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  const filter = audioCtx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = filterFreq;
  filter.Q.value = 0.7;

  source.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);

  source.start(now);
  source.stop(now + duration + 0.01);
}

// ============================================
// SOUND EFFECTS
// ============================================

/** "maju" (move forward) — short robotic blip */
export function playMove() {
  playTone(440, "sine", 0.1, 0.25);
  playTone(660, "sine", 0.05, 0.12, 0.05);
}

/** "kiri"/"kanan" (turn) — mechanical click/tick */
export function playTurn() {
  playNoiseBurst(0.04, 0.2, 0, 2000);
  playTone(800, "square", 0.03, 0.12, 0.01);
}

/** "lompat" (jump) — rising whoosh + landing thud */
export function playJump() {
  playTone(200, "sine", 0.25, 0.25, 0, { pitchEnd: 600 });
  playTone(300, "triangle", 0.15, 0.1, 0.05, { pitchEnd: 500 });
  // Landing
  playNoiseBurst(0.08, 0.25, 0.28, 500);
  playTone(100, "triangle", 0.1, 0.15, 0.28);
}

/** Collision/fail — descending buzz */
export function playFail() {
  playTone(400, "sawtooth", 0.35, 0.2, 0, { pitchEnd: 80 });
  playNoiseBurst(0.12, 0.15, 0.08, 800);
  playTone(100, "square", 0.25, 0.1, 0.15);
}

/** Level success — triumphant fanfare with trumpet feel */
export function playSuccess() {
  // Trumpet-like fanfare: Ta-da-da-DAAAA!
  const fanfare = [
    { freq: 523.25, delay: 0, dur: 0.15 },    // C5 short
    { freq: 659.25, delay: 0.18, dur: 0.15 },  // E5 short
    { freq: 783.99, delay: 0.36, dur: 0.15 },  // G5 short
    { freq: 1046.5, delay: 0.54, dur: 0.6 },   // C6 long hold!
  ];
  fanfare.forEach(({ freq, delay, dur }) => {
    playTone(freq, "sine", dur, 0.3, delay);
    playTone(freq, "triangle", dur * 0.8, 0.12, delay);
    playTone(freq * 1.005, "sine", dur * 0.7, 0.06, delay);
  });
  // Final triumphant chord
  playTone(523.25, "sine", 0.8, 0.15, 0.9);
  playTone(659.25, "sine", 0.8, 0.12, 0.9);
  playTone(783.99, "sine", 0.8, 0.12, 0.9);
  playTone(1046.5, "sine", 0.8, 0.1, 0.9);
  // Sparkle sounds
  playTone(2093, "sine", 0.08, 0.06, 1.2);
  playTone(2637, "sine", 0.06, 0.05, 1.35);
  playTone(3136, "sine", 0.05, 0.04, 1.5);
}

/** Level up — pentatonic ascending fanfare */
export function playLevelUp() {
  const notes = [392, 440, 523.25, 587.33, 659.25, 783.99]; // G4→G5
  notes.forEach((freq, i) => {
    playTone(freq, "sine", 0.14, 0.2, i * 0.08);
    playTone(freq, "triangle", 0.1, 0.08, i * 0.08);
  });
  // Final chord
  playTone(523.25, "sine", 0.4, 0.15, 0.5);
  playTone(659.25, "sine", 0.4, 0.1, 0.5);
  playTone(783.99, "sine", 0.4, 0.1, 0.5);
}

/** Not at goal warning — gentle descending tone */
export function playWarning() {
  playTone(440, "triangle", 0.2, 0.18, 0, { pitchEnd: 330 });
  playTone(330, "triangle", 0.2, 0.12, 0.2);
}

/** UI click — subtle short click */
export function playClick() {
  playTone(1000, "sine", 0.04, 0.12);
  playNoiseBurst(0.02, 0.08, 0, 3000);
}

// ============================================
// BACKGROUND MUSIC
// Cheerful xylophone-style melody for kids
// ============================================

/**
 * Play a single BGM note through the master gain.
 */
function playBGMNote(freq, type, duration, volume, delay, master) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(volume, t + 0.02);
  gain.gain.setValueAtTime(volume, t + duration * 0.6);
  gain.gain.linearRampToValueAtTime(0, t + duration);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t);
  osc.stop(t + duration + 0.02);
}

/**
 * Start background music — playful, upbeat melody suitable for elementary school children.
 */
export function startBGM() {
  if (!audioCtx || bgmNodes) return;
  resumeAudio();

  const masterGain = audioCtx.createGain();
  masterGain.gain.setValueAtTime(isMuted ? 0 : bgmVolume * 0.8, audioCtx.currentTime);
  masterGain.connect(audioCtx.destination);

  // C major scale notes — bright and happy for kids
  const C4 = 261.63, D4 = 293.66, E4 = 329.63, F4 = 349.23;
  const G4 = 392.00, A4 = 440.00, B4 = 493.88, C5 = 523.25;
  const D5 = 587.33, E5 = 659.25;

  // Simple cheerful melody like a nursery rhyme
  const melody = [
    C4, E4, G4, E4, F4, G4, A4, G4,   // phrase 1
    A4, G4, E4, G4, F4, E4, D4, 0,    // phrase 2 (0 = rest)
    C4, C4, D4, D4, E4, E4, G4, E4,   // phrase 3
    A4, G4, F4, E4, D4, E4, C4, 0,    // phrase 4
    G4, A4, B4, C5, B4, A4, G4, E4,   // phrase 5 (higher)
    F4, G4, A4, G4, F4, E4, D4, 0,    // phrase 6
    C4, E4, G4, C5, B4, A4, G4, F4,   // phrase 7
    E4, D4, E4, F4, E4, D4, C4, 0,    // phrase 8
  ];

  let stepIndex = 0;

  // Assign bgmNodes BEFORE starting interval
  const intervalId = setInterval(() => {
    if (!audioCtx) return;

    const noteFreq = melody[stepIndex % melody.length];
    stepIndex++;

    // Skip playing if muted (but still advance stepIndex)
    if (isMuted) return;

    if (noteFreq > 0) {
      // Main melody — triangle wave (xylophone-like, bright)
      playBGMNote(noteFreq, "triangle", 0.35, 0.3, 0, masterGain);

      // Harmonic shimmer — sine wave an octave higher
      playBGMNote(noteFreq * 2, "sine", 0.2, 0.08, 0, masterGain);

      // Bass note every 4 beats
      if (stepIndex % 4 === 0) {
        playBGMNote(noteFreq / 2, "sine", 0.5, 0.15, 0, masterGain);
      }

      // Soft percussion click every 2 beats
      if (stepIndex % 2 === 0) {
        playNoiseBurst(0.03, 0.08, 0, 4000);
      }
    }
  }, 300);

  bgmNodes = { gainNode: masterGain, intervalId };
}

/**
 * Stop background music with fade-out.
 */
export function stopBGM() {
  if (!bgmNodes) return;
  clearInterval(bgmNodes.intervalId);

  if (audioCtx) {
    const now = audioCtx.currentTime;
    bgmNodes.gainNode.gain.linearRampToValueAtTime(0, now + 0.5);
    const ref = bgmNodes;
    setTimeout(() => {
      try {
        ref.gainNode.disconnect();
      } catch (e) {
        /* already disconnected */
      }
    }, 600);
  }
  bgmNodes = null;
}

/**
 * Check if BGM is playing.
 */
export function isBGMPlaying() {
  return bgmNodes !== null;
}
