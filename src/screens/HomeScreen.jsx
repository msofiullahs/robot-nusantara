import React, { useState } from "react";
import { ScreenWrapper } from "../components";
import { COLORS, GRADIENTS, FONTS, COMMANDS } from "../constants";
import robotImg from "../assets/robot.png";
import finishImg from "../assets/finish.png";

const DECORATIONS = ["🌴", "🏔️", "🌊", "🦎", "🏛️", "🌺"];

export default function HomeScreen({ onStart }) {
  const [showGuide, setShowGuide] = useState(false);

  return (
    <ScreenWrapper maxWidth={480} padding="60px 20px 48px" center>
      <div style={{ textAlign: "center" }}>
        {/* Floating decorations */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 16,
            marginBottom: 20,
            fontSize: 32,
          }}
        >
          {DECORATIONS.map((emoji, i) => (
            <span
              key={i}
              style={{
                animation: `float${i % 3} ${3 + i * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* Robot mascot */}
        <div
          style={{
            marginBottom: 16,
            animation: "bounce 2s ease-in-out infinite",
            filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.3))",
          }}
        >
          <img src={robotImg} alt="robot" width={100} height={100} style={{ display: "block", margin: "0 auto" }} />
        </div>

        {/* Title */}
        <h1
          style={{
            color: COLORS.primary,
            fontSize: 32,
            fontWeight: 800,
            fontFamily: FONTS.primary,
            margin: "0 0 8px 0",
            textShadow: "0 2px 8px rgba(250,204,21,0.3)",
          }}
        >
          Petualangan Robot Nusantara
        </h1>

        {/* Subtitle */}
        <p
          style={{
            color: COLORS.textMuted,
            fontSize: 17,
            fontFamily: FONTS.primary,
            margin: "0 0 8px 0",
            fontWeight: 600,
          }}
        >
          Belajar Coding + Geografi Indonesia
        </p>
        <p
          style={{
            color: COLORS.textDim,
            fontSize: 15,
            fontFamily: FONTS.primary,
            margin: "0 0 32px 0",
            lineHeight: 1.6,
          }}
        >
          Arahkan robot menjelajahi 38 provinsi Indonesia
          <br />
          dengan menyusun blok perintah!
        </p>

        {/* Start button */}
        <button
          onClick={onStart}
          style={{
            background: GRADIENTS.primaryButton,
            color: "#fff",
            border: "3px solid rgba(255,255,255,0.2)",
            borderRadius: 20,
            padding: "18px 48px",
            fontSize: 22,
            fontWeight: 800,
            cursor: "pointer",
            fontFamily: FONTS.primary,
            boxShadow: "0 8px 24px rgba(249,115,22,0.4)",
            letterSpacing: 1,
            animation: "glow 2s ease-in-out infinite",
          }}
        >
          🚀 MULAI PETUALANGAN
        </button>

        {/* How to play button */}
        <div style={{ marginTop: 16 }}>
          <button
            onClick={() => setShowGuide(true)}
            style={{
              background: "rgba(255,255,255,0.08)",
              color: COLORS.textMuted,
              border: `2px solid ${COLORS.surfaceBorderLight}`,
              borderRadius: 14,
              padding: "12px 28px",
              fontSize: 17,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: FONTS.primary,
            }}
          >
            <i className="fa-solid fa-circle-question" style={{ marginRight: 8 }} />
            Cara Bermain
          </button>
        </div>

        {/* Footer info */}
        <div
          style={{
            marginTop: 40,
            color: COLORS.textDim,
            fontSize: 13,
            fontFamily: FONTS.primary,
          }}
        >
          🇮🇩 Game edukasi untuk anak Indonesia
        </div>
      </div>

      {showGuide && <HowToPlayModal onClose={() => setShowGuide(false)} />}
    </ScreenWrapper>
  );
}

// ===== How To Play Modal =====

function HowToPlayModal({ onClose }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.75)",
        backdropFilter: "blur(6px)",
        zIndex: 10000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "linear-gradient(160deg, #1e293b 0%, #0f172a 100%)",
          border: `2px solid ${COLORS.surfaceBorderLight}`,
          borderRadius: 20,
          padding: "24px 20px",
          maxWidth: 440,
          width: "100%",
          maxHeight: "85vh",
          overflowY: "auto",
          position: "relative",
          boxShadow: "0 16px 48px rgba(0,0,0,0.5)",
          animation: "slideUp 0.3s ease-out",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 12,
            right: 12,
            background: "rgba(255,255,255,0.1)",
            border: "none",
            borderRadius: 10,
            width: 32,
            height: 32,
            fontSize: 16,
            cursor: "pointer",
            color: COLORS.textMuted,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <i className="fa-solid fa-xmark" />
        </button>

        {/* Title */}
        <div style={{ textAlign: "center", marginBottom: 20 }}>
          <img src={robotImg} alt="robot" width={56} height={56} style={{ display: "block", margin: "0 auto 8px" }} />
          <h2
            style={{
              color: COLORS.primary,
              fontSize: 22,
              fontWeight: 800,
              fontFamily: FONTS.primary,
              margin: 0,
            }}
          >
            Cara Bermain
          </h2>
        </div>

        {/* Section 1: Tujuan */}
        <GuideSection icon="fa-solid fa-bullseye" title="Tujuan Permainan">
          <p style={pStyle}>
            Arahkan robot menuju ke <img src={finishImg} alt="tujuan" width={18} height={18} style={{ verticalAlign: "middle" }} /> <strong>Tujuan</strong> dengan menyusun blok perintah yang benar. Setiap level menampilkan peta dari provinsi di Indonesia!
          </p>
        </GuideSection>

        {/* Section 2: Perintah */}
        <GuideSection icon="fa-solid fa-gamepad" title="Perintah yang Tersedia">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {COMMANDS.map((cmd) => (
              <div
                key={cmd.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  background: "rgba(255,255,255,0.04)",
                  borderRadius: 10,
                  padding: "8px 12px",
                  border: `1px solid ${cmd.color}33`,
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: `${cmd.color}22`,
                    border: `2px solid ${cmd.color}55`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: cmd.color,
                    fontSize: 16,
                    flexShrink: 0,
                  }}
                >
                  <i className={cmd.faIcon} />
                </div>
                <div>
                  <div style={{ color: cmd.color, fontSize: 15, fontWeight: 700, fontFamily: FONTS.primary }}>
                    {cmd.label}
                  </div>
                  <div style={{ color: COLORS.textDim, fontSize: 13, fontFamily: FONTS.primary }}>
                    {cmd.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GuideSection>

        {/* Section 3: Langkah bermain */}
        <GuideSection icon="fa-solid fa-list-ol" title="Langkah Bermain">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <StepItem number={1} text="Pilih level dari peta provinsi Indonesia" />
            <StepItem number={2} text="Perhatikan posisi robot dan tujuan di grid peta" />
            <StepItem number={3} text="Ketuk blok perintah untuk menyusun urutan langkah" />
            <StepItem number={4} text='Tekan tombol "Jalankan" untuk menjalankan perintah' />
            <StepItem number={5} text="Robot akan bergerak mengikuti urutan perintahmu" />
            <StepItem number={6} text="Jika berhasil, kamu dapat Fun Fact tentang provinsi tersebut!" />
          </div>
        </GuideSection>

        {/* Section 4: Tips */}
        <GuideSection icon="fa-solid fa-lightbulb" title="Tips">
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <TipItem text="Perhatikan arah hadap robot (panah di atas robot)" />
            <TipItem text="Perintah Maju akan bergerak sesuai arah hadap robot" />
            <TipItem text="Lompat akan melewati 1 kotak — bisa melewati rintangan!" />
            <TipItem text="Robot tidak bisa melewati air, gunung, atau rintangan lain" />
            <TipItem text="Gunakan tombol petunjuk jika kesulitan" />
            <TipItem text="Kamu bisa menghapus perintah dengan mengetuknya" />
          </div>
        </GuideSection>

        {/* Section 5: Bintang */}
        <GuideSection icon="fa-solid fa-star" title="Sistem Bintang">
          <p style={pStyle}>
            Setiap level bisa mendapatkan <strong style={{ color: "#fde047" }}>1-3 bintang</strong> berdasarkan jumlah perintah yang kamu gunakan. Semakin sedikit perintah, semakin banyak bintang!
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 8 }}>
            <StarBadge count={3} label="Sempurna" />
            <StarBadge count={2} label="Bagus" />
            <StarBadge count={1} label="Selesai" />
          </div>
        </GuideSection>

        {/* Close button bottom */}
        <button
          onClick={onClose}
          style={{
            width: "100%",
            background: GRADIENTS.primaryButton,
            color: "#fff",
            border: "3px solid rgba(255,255,255,0.2)",
            borderRadius: 14,
            padding: "14px 20px",
            fontSize: 18,
            fontWeight: 800,
            cursor: "pointer",
            fontFamily: FONTS.primary,
            marginTop: 20,
            boxShadow: "0 4px 16px rgba(249,115,22,0.4)",
          }}
        >
          Mengerti!
        </button>
      </div>
    </div>
  );
}

const pStyle = {
  color: COLORS.textMuted,
  fontSize: 14,
  fontFamily: FONTS.primary,
  margin: 0,
  lineHeight: 1.6,
};

function GuideSection({ icon, title, children }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${COLORS.surfaceBorder}`,
        borderRadius: 14,
        padding: 14,
        marginBottom: 12,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 10,
        }}
      >
        <i className={icon} style={{ color: COLORS.primary, fontSize: 16 }} />
        <span style={{ color: COLORS.primary, fontSize: 16, fontWeight: 700, fontFamily: FONTS.primary }}>
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

function StepItem({ number, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          background: GRADIENTS.primaryButton,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 14,
          fontWeight: 800,
          fontFamily: FONTS.primary,
          flexShrink: 0,
        }}
      >
        {number}
      </div>
      <span style={{ color: COLORS.textMuted, fontSize: 14, fontFamily: FONTS.primary, lineHeight: 1.4 }}>
        {text}
      </span>
    </div>
  );
}

function TipItem({ text }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
      <span style={{ color: COLORS.success, fontSize: 12, marginTop: 2, flexShrink: 0 }}>
        <i className="fa-solid fa-check" />
      </span>
      <span style={{ color: COLORS.textMuted, fontSize: 14, fontFamily: FONTS.primary, lineHeight: 1.4 }}>
        {text}
      </span>
    </div>
  );
}

function StarBadge({ count, label }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 18, letterSpacing: 2 }}>
        {"⭐".repeat(count)}
      </div>
      <div style={{ color: COLORS.textDim, fontSize: 12, fontWeight: 600, fontFamily: FONTS.primary, marginTop: 2 }}>
        {label}
      </div>
    </div>
  );
}
