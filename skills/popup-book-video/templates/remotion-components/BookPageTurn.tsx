import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { HALF_W, SPREAD_H, SPREAD_W } from "./BookShell";

export const TURN_FRAMES = 24;

interface BookPageTurnProps {
  fromSpread: React.ReactNode;
  toSpread: React.ReactNode;
}

export const BookPageTurn: React.FC<BookPageTurnProps> = ({
  fromSpread,
  toSpread,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, TURN_FRAMES], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.36, 0.0, 0.64, 1.0),
  });

  const angle = -180 * progress;
  const turnCurve = Math.sin(progress * Math.PI);
  const isFirstHalf = progress <= 0.5;

  const rightUnderShadow = isFirstHalf
    ? interpolate(progress, [0, 0.28, 0.5], [0.06, 0.34, 0.0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const leftUnderShadow = !isFirstHalf
    ? interpolate(progress, [0.5, 0.72, 1.0], [0.0, 0.34, 0.04], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  const leafShade = turnCurve * 0.28;

  return (
    <div
      style={{
        position: "relative",
        width: SPREAD_W,
        height: SPREAD_H,
        overflow: "hidden",
        perspective: 3400,
      }}
    >
      {/* Static Left Half: outgoing left page */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: HALF_W,
          height: SPREAD_H,
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        <div style={{ position: "absolute", left: 0, top: 0, width: SPREAD_W, height: SPREAD_H }}>
          {fromSpread}
        </div>
        {leftUnderShadow > 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(270deg, rgba(22, 18, 14, ${leftUnderShadow}) 0%, rgba(22, 18, 14, ${
                leftUnderShadow * 0.35
              }) 45%, transparent 100%)`,
              pointerEvents: "none",
            }}
          />
        )}
      </div>

      {/* Static Right Half: incoming right page */}
      <div
        style={{
          position: "absolute",
          left: HALF_W,
          top: 0,
          width: HALF_W,
          height: SPREAD_H,
          overflow: "hidden",
          zIndex: 1,
        }}
      >
        <div style={{ position: "absolute", left: -HALF_W, top: 0, width: SPREAD_W, height: SPREAD_H }}>
          {toSpread}
        </div>
        {rightUnderShadow > 0 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(90deg, rgba(22, 18, 14, ${rightUnderShadow}) 0%, rgba(22, 18, 14, ${
                rightUnderShadow * 0.35
              }) 45%, transparent 100%)`,
              pointerEvents: "none",
            }}
          />
        )}
      </div>

      {/* Double-sided turning leaf */}
      {isFirstHalf ? (
        <div
          style={{
            position: "absolute",
            left: HALF_W,
            top: 0,
            width: HALF_W,
            height: SPREAD_H,
            transformOrigin: "left center",
            transform: `rotateY(${angle}deg)`,
            overflow: "hidden",
            zIndex: 10,
            boxSizing: "border-box",
            borderRight: "3px solid #FFFDF6",
            boxShadow: `12px 0 28px rgba(20, 16, 12, ${turnCurve * 0.35})`,
          }}
        >
          <div style={{ position: "absolute", left: -HALF_W, top: 0, width: SPREAD_W, height: SPREAD_H }}>
            {fromSpread}
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(90deg, rgba(24, 20, 16, ${
                0.14 + leafShade * 0.6
              }) 0%, rgba(24, 20, 16, ${leafShade}) 35%, rgba(255, 250, 240, ${
                turnCurve * 0.08
              }) 100%)`,
              pointerEvents: "none",
            }}
          />
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: HALF_W,
            height: SPREAD_H,
            transformOrigin: "right center",
            transform: `rotateY(${180 + angle}deg)`,
            overflow: "hidden",
            zIndex: 10,
            boxSizing: "border-box",
            borderLeft: "3px solid #FFFDF6",
            boxShadow: `-12px 0 28px rgba(20, 16, 12, ${turnCurve * 0.35})`,
          }}
        >
          <div style={{ position: "absolute", left: 0, top: 0, width: SPREAD_W, height: SPREAD_H }}>
            {toSpread}
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(270deg, rgba(24, 20, 16, ${
                0.14 + leafShade * 0.6
              }) 0%, rgba(24, 20, 16, ${leafShade}) 35%, rgba(255, 250, 240, ${
                turnCurve * 0.08
              }) 100%)`,
              pointerEvents: "none",
            }}
          />
        </div>
      )}

      {/* Center Spine Seam */}
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: HALF_W - 22,
          width: 44,
          background: `linear-gradient(90deg, transparent 0%, rgba(22, 18, 14, ${
            0.22 + turnCurve * 0.24
          }) 50%, transparent 100%)`,
          pointerEvents: "none",
          zIndex: 20,
        }}
      />
    </div>
  );
};
