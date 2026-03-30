import React, { useEffect, useState } from "react";
import { GRADIENTS, FONTS, KEYFRAMES } from "../constants";

let stylesInjected = false;

export default function ScreenWrapper({ children, maxWidth = 520, padding = "20px", center = false }) {
  const [ready, setReady] = useState(stylesInjected);

  useEffect(() => {
    if (!stylesInjected) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = FONTS.googleFontsUrl;
      document.head.appendChild(link);

      const style = document.createElement("style");
      style.textContent = KEYFRAMES + `
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
          background: #0f172a;
          min-height: 100vh;
          height: 100%;
        }
        #root {
          min-height: 100vh;
        }
      `;
      document.head.appendChild(style);
      stylesInjected = true;
      setReady(true);
    }
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: GRADIENTS.background,
        fontFamily: FONTS.primary,
        display: "flex",
        justifyContent: "center",
        alignItems: center ? "center" : "flex-start",
        paddingLeft: 8,
        paddingRight: 8,
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth,
          padding,
        }}
      >
        {children}
      </div>
    </div>
  );
}
