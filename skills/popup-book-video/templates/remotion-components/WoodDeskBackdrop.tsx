import React from "react";
import { AbsoluteFill } from "remotion";
import { BookTheme, DEFAULT_BOOK_THEME } from "./theme";

interface WoodDeskBackdropProps {
  theme?: BookTheme;
}

export const WoodDeskBackdrop: React.FC<WoodDeskBackdropProps> = ({
  theme = DEFAULT_BOOK_THEME,
}) => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at 50% 18%, ${theme.deskTop} 0%, ${theme.deskMid} 52%, ${theme.deskBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(180deg, rgba(255,235,210,0.025) 0px, rgba(255,235,210,0.025) 3px, rgba(15,10,6,0.08) 4px, transparent 14px, transparent 118px, rgba(15,10,6,0.2) 120px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(255, 240, 215, 0.14) 0%, rgba(10, 6, 4, 0.42) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
