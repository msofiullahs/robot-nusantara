import React from "react";
import { DIR_ARROWS } from "../constants";
import robotImg from "../assets/robot.png";

export default function RobotSprite({ direction, isAnimating, isJumping, size = 48 }) {
  const imgSize = Math.max(16, Math.round(size * 0.7));
  const arrowFontSize = Math.max(7, Math.round(size * 0.2));

  return (
    <div
      style={{
        transition: "transform 0.3s ease",
        transform: isJumping
          ? "scale(1.3) translateY(-8px)"
          : isAnimating
          ? "scale(1.1)"
          : "scale(1)",
        filter: isJumping
          ? "drop-shadow(0 8px 6px rgba(0,0,0,0.3))"
          : "drop-shadow(0 2px 3px rgba(0,0,0,0.3))",
        zIndex: 10,
        position: "relative",
        lineHeight: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <img src={robotImg} alt="robot" width={imgSize} height={imgSize} style={{ display: "block" }} />
      <span
        style={{
          position: "absolute",
          bottom: -3,
          right: -3,
          fontSize: arrowFontSize,
          background: "rgba(0,0,0,0.5)",
          borderRadius: 3,
          padding: "2px 3px",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <i className={`fa-solid ${DIR_ARROWS[direction]}`} />
      </span>
    </div>
  );
}
