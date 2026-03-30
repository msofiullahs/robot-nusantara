import React, { useEffect, useState } from "react";
import { FONTS } from "../constants";

const EMOJIS = ["🎉", "🎊", "✨", "🌟", "⭐", "🏆", "🎈", "💫", "🥳", "🎆"];

function randomBetween(a, b) {
  return a + Math.random() * (b - a);
}

function Particle({ emoji, style }) {
  return <div style={style}>{emoji}</div>;
}

export default function CelebrationOverlay({ starCount, onDone }) {
  const [particles] = useState(() =>
    Array.from({ length: 24 }, (_, i) => ({
      id: i,
      emoji: EMOJIS[i % EMOJIS.length],
      left: randomBetween(5, 95),
      delay: randomBetween(0, 1.5),
      duration: randomBetween(1.8, 3.2),
      size: randomBetween(18, 32),
    }))
  );

  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 3200);
    const doneTimer = setTimeout(() => {
      setVisible(false);
      onDone();
    }, 4000);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "rgba(0,0,0,0.65)",
        backdropFilter: "blur(4px)",
        opacity: fading ? 0 : 1,
        transition: "opacity 0.8s ease",
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Confetti particles */}
      {particles.map((p) => (
        <Particle
          key={p.id}
          emoji={p.emoji}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            top: "-40px",
            fontSize: p.size,
            animation: `celebFall ${p.duration}s ${p.delay}s ease-in forwards`,
            opacity: 0,
          }}
        />
      ))}

      {/* Sparkle ring */}
      <div
        style={{
          position: "absolute",
          width: 200,
          height: 200,
          borderRadius: "50%",
          border: "3px solid rgba(250,204,21,0.4)",
          animation: "celebRing 1.5s ease-out forwards",
          opacity: 0,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 280,
          height: 280,
          borderRadius: "50%",
          border: "2px solid rgba(250,204,21,0.2)",
          animation: "celebRing 1.5s 0.3s ease-out forwards",
          opacity: 0,
        }}
      />

      {/* Center content */}
      <div
        style={{
          textAlign: "center",
          animation: "celebBounceIn 0.6s cubic-bezier(0.17,0.67,0.29,1.3) forwards",
          transform: "scale(0)",
        }}
      >
        <div style={{ fontSize: 64, marginBottom: 8, filter: "drop-shadow(0 4px 12px rgba(250,204,21,0.5))" }}>
          🏆
        </div>
        <div
          style={{
            color: "#fde047",
            fontSize: 32,
            fontWeight: 900,
            fontFamily: FONTS.primary,
            textShadow: "0 2px 16px rgba(250,204,21,0.5)",
            marginBottom: 8,
          }}
        >
          Hore, Berhasil!
        </div>
        <div
          style={{
            color: "#fef9c3",
            fontSize: 18,
            fontWeight: 600,
            fontFamily: FONTS.primary,
            marginBottom: 12,
            opacity: 0.9,
          }}
        >
          Robot sampai di tujuan!
        </div>
        <div style={{ fontSize: 36, animation: "celebStarPop 0.4s 0.5s ease backwards" }}>
          {"⭐".repeat(starCount)}{"☆".repeat(3 - starCount)}
        </div>
      </div>

      {/* Injected keyframes */}
      <style>{`
        @keyframes celebFall {
          0% { opacity: 1; transform: translateY(0) rotate(0deg); }
          80% { opacity: 1; }
          100% { opacity: 0; transform: translateY(calc(100vh + 60px)) rotate(${360 + Math.random() * 360}deg); }
        }
        @keyframes celebBounceIn {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.15); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes celebRing {
          0% { transform: scale(0.3); opacity: 0; }
          40% { opacity: 0.8; }
          100% { transform: scale(1.5); opacity: 0; }
        }
        @keyframes celebStarPop {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
