import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

interface PaperCardProps {
  children: React.ReactNode;
  delayFrames?: number;
  mode?: "popup" | "spring";
  staticSettled?: boolean;
  padding?: string;
  borderColor?: string;
  bgColor?: string;
  starColor?: string;
  showStars?: boolean;
  style?: React.CSSProperties;
}

const CornerStar: React.FC<{ style: React.CSSProperties; color: string; stroke: string }> = ({
  style,
  color,
  stroke,
}) => (
  <svg width="18" height="18" viewBox="0 0 24 24" style={{ position: "absolute", pointerEvents: "none", ...style }}>
    <polygon
      points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6"
      fill={color}
      stroke={stroke}
      strokeWidth="1.2"
    />
  </svg>
);

export const PaperCard: React.FC<PaperCardProps> = ({
  children,
  delayFrames = 0,
  mode = "popup",
  staticSettled = false,
  padding = "18px 24px",
  borderColor = "#3F7A84",
  bgColor = "#FFFDF6",
  starColor = "#F4B942",
  showStars = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - delayFrames);

  const prog = staticSettled
    ? 1
    : spring({
        frame: localFrame,
        fps,
        config: { damping: 14, stiffness: 130, mass: 0.75 },
      });

  const opacity = staticSettled
    ? 1
    : interpolate(localFrame, [0, 5], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const rotateX = staticSettled
    ? 0
    : mode === "popup"
    ? interpolate(localFrame, [0, 14], [-72, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.3)),
      })
    : 0;

  const scaleVal = staticSettled
    ? 1
    : mode === "spring"
    ? interpolate(prog, [0, 1], [0.82, 1])
    : 1;

  const translateY = staticSettled
    ? 0
    : mode === "popup"
    ? interpolate(prog, [0, 1], [22, 0])
    : 0;

  return (
    <div
      style={{
        position: "relative",
        opacity,
        transform: `perspective(1200px) translateY(${translateY}px) rotateX(${rotateX}deg) scale(${scaleVal})`,
        transformOrigin: mode === "popup" ? "center bottom" : "center center",
        background: "#FFFFFF",
        padding: 6,
        borderRadius: 22,
        boxShadow: "0 10px 22px rgba(24, 24, 24, 0.24), 0 3px 0 rgba(24, 24, 24, 0.14)",
        ...style,
      }}
    >
      <div
        style={{
          position: "relative",
          background: bgColor,
          border: `3.5px solid ${borderColor}`,
          borderRadius: 17,
          padding,
          boxShadow: "inset 0 2px 0 rgba(255,255,255,0.7)",
        }}
      >
        {showStars && (
          <>
            <CornerStar color={starColor} stroke={borderColor} style={{ top: -9, left: -9 }} />
            <CornerStar color={starColor} stroke={borderColor} style={{ top: -9, right: -9 }} />
            <CornerStar color={starColor} stroke={borderColor} style={{ bottom: -9, left: -9 }} />
            <CornerStar color={starColor} stroke={borderColor} style={{ bottom: -9, right: -9 }} />
          </>
        )}
        {children}
      </div>
    </div>
  );
};
