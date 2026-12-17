import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { SPREAD_H, SPREAD_W } from "./BookShell";
import { BackdropVariant, BookTheme, DEFAULT_BOOK_THEME, SpreadPalette } from "./theme";

interface BookPageSpreadProps {
  palette: SpreadPalette;
  theme?: BookTheme;
  staticTimeFrame?: number;
  children?: React.ReactNode;
}

const PaperCloud: React.FC<{ x: number; y: number; scale?: number; ink: string }> = ({
  x,
  y,
  scale = 1,
  ink,
}) => (
  <svg
    width={140 * scale}
    height={76 * scale}
    viewBox="0 0 140 76"
    style={{
      position: "absolute",
      left: x,
      top: y,
      pointerEvents: "none",
      filter: "drop-shadow(0 6px 8px rgba(20, 20, 20, 0.18))",
    }}
  >
    <path
      d="M22,56 Q12,56 12,44 Q12,32 26,31 Q33,14 55,15 Q74,8 89,22 Q112,20 119,38 Q130,42 126,56 Z"
      fill="#FFFDF6"
      stroke="#FFFDF6"
      strokeWidth="7"
      strokeLinejoin="round"
    />
    <path
      d="M22,56 Q12,56 12,44 Q12,32 26,31 Q33,14 55,15 Q74,8 89,22 Q112,20 119,38 Q130,42 126,56 Z"
      fill="#FFF9EE"
      stroke={ink}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

const TopicBackdropDecor: React.FC<{
  variant: BackdropVariant;
  palette: SpreadPalette;
  ink: string;
  tFrame: number;
}> = ({ variant, palette, ink, tFrame }) => {
  const rot = interpolate(tFrame, [0, 360], [0, 45]);
  const driftL = Math.sin(tFrame / 55) * 10;
  const driftR = Math.cos(tFrame / 65) * 10;

  if (variant === "night-cosmos") {
    return (
      <>
        {/* Subtle blueprint grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            pointerEvents: "none",
          }}
        />
        {/* Paper ringed planet top-right */}
        <svg width="116" height="96" viewBox="0 0 116 96" style={{ position: "absolute", right: 26, top: 18, pointerEvents: "none" }}>
          <ellipse cx="58" cy="48" rx="48" ry="14" transform="rotate(-18 58 48)" fill="none" stroke="#FFFDF6" strokeWidth="7" />
          <circle cx="58" cy="48" r="24" fill="#F4B942" stroke="#FFFDF6" strokeWidth="5" />
          <ellipse cx="58" cy="48" rx="48" ry="14" transform="rotate(-18 58 48)" fill="none" stroke={ink} strokeWidth="2.5" />
        </svg>
        {/* Cut-paper crescent moon top-left */}
        <svg width="72" height="72" viewBox="0 0 72 72" style={{ position: "absolute", left: 32, top: 22, transform: `translateY(${driftL * 0.4}px)`, pointerEvents: "none" }}>
          <path d="M44,12 A24,24 0 1,0 60,48 A19,19 0 1,1 44,12 Z" fill="#FFF7D6" stroke="#FFFDF6" strokeWidth="5" strokeLinejoin="round" />
        </svg>
        <svg width={SPREAD_W} height="210" viewBox="0 0 1662 210" style={{ position: "absolute", left: 0, bottom: -14, pointerEvents: "none" }}>
          <path d="M0,120 Q280,55 560,110 T1120,96 T1662,112 L1662,210 L0,210 Z" fill={palette.hillBack} stroke="#FFFDF6" strokeWidth="5" />
          <path d="M0,152 Q360,104 760,148 T1480,130 L1662,146 L1662,210 L0,210 Z" fill={palette.hillFront} stroke="#FFFDF6" strokeWidth="5" />
        </svg>
      </>
    );
  }

  if (variant === "botanical") {
    return (
      <>
        <svg width="104" height="104" viewBox="0 0 126 126" style={{ position: "absolute", right: 24, top: 16, transform: `rotate(${rot}deg)`, pointerEvents: "none" }}>
          <g transform="translate(63,63)">
            {Array.from({ length: 10 }).map((_, i) => (
              <polygon key={i} points="-6,-52 6,-52 0,-36" fill="#F4C752" stroke="#FFFDF6" strokeWidth="2.5" transform={`rotate(${i * 36})`} />
            ))}
            <circle cx="0" cy="0" r="28" fill="#F8D26A" stroke="#FFFDF6" strokeWidth="5" />
          </g>
        </svg>
        <PaperCloud x={24 + driftL} y={20} scale={0.76} ink={ink} />
        {/* Cut-paper botanical leaves along bottom corners */}
        <svg width={SPREAD_W} height="230" viewBox="0 0 1662 230" style={{ position: "absolute", left: 0, bottom: -14, pointerEvents: "none" }}>
          <path d="M18,220 C12,130 62,88 102,138 C78,162 66,192 66,220 Z" fill="#3D7D5B" stroke="#FFFDF6" strokeWidth="6" strokeLinejoin="round" />
          <path d="M1644,220 C1650,130 1600,88 1560,138 C1584,162 1596,192 1596,220 Z" fill="#3D7D5B" stroke="#FFFDF6" strokeWidth="6" strokeLinejoin="round" />
          <path d="M0,126 Q280,68 560,118 T1120,104 T1662,120 L1662,230 L0,230 Z" fill={palette.hillBack} stroke="#FFFDF6" strokeWidth="5" />
          <path d="M0,162 Q360,116 760,162 T1480,144 L1662,156 L1662,230 L0,230 Z" fill={palette.hillFront} stroke="#FFFDF6" strokeWidth="5" />
        </svg>
      </>
    );
  }

  if (variant === "skyline") {
    return (
      <>
        <PaperCloud x={24 + driftL} y={20} scale={0.76} ink={ink} />
        <PaperCloud x={1485 + driftR} y={96} scale={0.65} ink={ink} />
        <svg width="96" height="96" viewBox="0 0 126 126" style={{ position: "absolute", right: 24, top: 16, transform: `rotate(${rot}deg)`, pointerEvents: "none" }}>
          <g transform="translate(63,63)">
            <circle cx="0" cy="0" r="28" fill="#F8CB54" stroke="#FFFDF6" strokeWidth="5" />
            <circle cx="0" cy="0" r="22" fill="none" stroke={ink} strokeWidth="2" />
          </g>
        </svg>
        {/* Cut-paper geometric city silhouette behind rounded park hill */}
        <svg width={SPREAD_W} height="220" viewBox="0 0 1662 220" style={{ position: "absolute", left: 0, bottom: -14, pointerEvents: "none" }}>
          <g stroke="#FFFDF6" strokeWidth="5" strokeLinejoin="round" opacity="0.92">
            <rect x="42" y="72" width="66" height="148" rx="6" fill={palette.hillBack} />
            <rect x="118" y="98" width="54" height="122" rx="6" fill={palette.hillBack} />
            <rect x="1488" y="84" width="62" height="136" rx="6" fill={palette.hillBack} />
            <rect x="1560" y="62" width="68" height="158" rx="6" fill={palette.hillBack} />
          </g>
          <path d="M0,136 Q320,96 760,138 T1480,124 L1662,136 L1662,220 L0,220 Z" fill={palette.hillFront} stroke="#FFFDF6" strokeWidth="5" />
        </svg>
      </>
    );
  }

  if (variant === "ocean-wave") {
    return (
      <>
        <PaperCloud x={24 + driftL} y={20} scale={0.78} ink={ink} />
        <PaperCloud x={1485 + driftR} y={92} scale={0.66} ink={ink} />
        <svg width={SPREAD_W} height="215" viewBox="0 0 1662 215" style={{ position: "absolute", left: 0, bottom: -14, pointerEvents: "none" }}>
          <path d="M0,110 Q140,70 280,110 T560,110 T840,110 T1120,110 T1400,110 T1662,110 L1662,215 L0,215 Z" fill={palette.hillBack} stroke="#FFFDF6" strokeWidth="5" />
          <path d="M0,148 Q120,112 240,148 T480,148 T720,148 T960,148 T1200,148 T1440,148 T1662,148 L1662,215 L0,215 Z" fill={palette.hillFront} stroke="#FFFDF6" strokeWidth="5" />
        </svg>
      </>
    );
  }

  // Default / pastel-sky / warm-cafe / studio-desk clean hills
  return (
    <>
      <PaperCloud x={24 + driftL} y={20} scale={0.78} ink={ink} />
      <PaperCloud x={1485 + driftR} y={96} scale={0.65} ink={ink} />
      <svg width={SPREAD_W} height="210" viewBox="0 0 1662 210" style={{ position: "absolute", left: 0, bottom: -14, pointerEvents: "none" }}>
        <path d="M0,108 Q280,48 560,102 T1120,88 T1662,108 L1662,210 L0,210 Z" fill={palette.hillBack} stroke="#FFFDF6" strokeWidth="5" />
        <path d="M0,144 Q360,98 760,144 T1480,126 L1662,140 L1662,210 L0,210 Z" fill={palette.hillFront} stroke="#FFFDF6" strokeWidth="5" />
      </svg>
    </>
  );
};

export const BookPageSpread: React.FC<BookPageSpreadProps> = ({
  palette,
  theme = DEFAULT_BOOK_THEME,
  staticTimeFrame,
  children,
}) => {
  const currentFrame = useCurrentFrame();
  const tFrame = staticTimeFrame !== undefined ? staticTimeFrame : currentFrame;

  return (
    <div
      style={{
        position: "relative",
        width: SPREAD_W,
        height: SPREAD_H,
        overflow: "hidden",
        background: `linear-gradient(180deg, ${palette.skyTop} 0%, ${palette.skyMid} 56%, ${palette.skyBottom} 100%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(40, 35, 30, 0.045) 1px, transparent 0)",
          backgroundSize: "18px 18px",
          pointerEvents: "none",
        }}
      />

      <TopicBackdropDecor
        variant={theme.backdropVariant}
        palette={palette}
        ink={theme.inkColor}
        tFrame={tFrame}
      />

      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>{children}</div>

      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,
          left: "50%",
          width: 44,
          transform: "translateX(-50%)",
          background:
            "linear-gradient(90deg, transparent 0%, rgba(25, 22, 18, 0.14) 44%, rgba(18, 14, 10, 0.28) 50%, rgba(25, 22, 18, 0.14) 56%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 18,
        }}
      />
    </div>
  );
};
