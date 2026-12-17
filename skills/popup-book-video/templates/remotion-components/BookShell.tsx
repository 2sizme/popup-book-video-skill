import React from "react";
import { BookTheme, DEFAULT_BOOK_THEME } from "./theme";

export const SPREAD_W = 1662;
export const SPREAD_H = 812;
export const HALF_W = 831;
export const FOOTER_H = 70;

interface BookShellProps {
  theme?: BookTheme;
  footerLabel?: string;
  displayFont?: string;
  activeId?: number | string;
  completedUpToIndex?: number;
  itemIds: Array<number | string>;
  children: React.ReactNode;
}

export const BookShell: React.FC<BookShellProps> = ({
  theme = DEFAULT_BOOK_THEME,
  footerLabel = "VOCABULARY POP-UP BOOK",
  displayFont = "sans-serif",
  activeId,
  completedUpToIndex = -1,
  itemIds,
  children,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 96,
        top: 63,
        width: 1728,
        height: 954,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 28,
          background: `linear-gradient(180deg, ${theme.coverTop} 0%, ${theme.coverBottom} 100%)`,
          boxShadow: `0 34px 55px rgba(10, 8, 6, 0.65), 0 12px 0 ${theme.coverShadow}, inset 0 2px 0 rgba(255,255,255,0.28)`,
          padding: "16px 20px 26px 20px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: 18,
            background: "#ECE1CA",
            padding: "8px 10px 16px 10px",
            boxSizing: "border-box",
            boxShadow:
              "0 6px 0 #D4C5A6, 0 12px 0 #B9A785, inset 0 0 12px rgba(24, 24, 24, 0.22)",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              borderRadius: 12,
              overflow: "hidden",
              border: `3px solid ${theme.inkColor}`,
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              background: "#F5ECD9",
            }}
          >
            <div
              style={{
                position: "relative",
                width: SPREAD_W,
                height: SPREAD_H,
                overflow: "hidden",
                flexShrink: 0,
              }}
            >
              {children}
            </div>

            <div
              style={{
                position: "relative",
                width: SPREAD_W,
                height: FOOTER_H,
                flexShrink: 0,
                background: `linear-gradient(180deg, ${theme.railTop} 0%, ${theme.railBottom} 100%)`,
                borderTop: "5px solid #FFFDF6",
                boxSizing: "border-box",
                boxShadow: "0 -4px 12px rgba(20, 18, 16, 0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 36px",
                zIndex: 30,
              }}
            >
              <div
                style={{
                  fontFamily: displayFont,
                  fontSize: 22,
                  fontWeight: 700,
                  color: theme.inkColor,
                  letterSpacing: 0.4,
                }}
              >
                {footerLabel}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {itemIds.map((id, idx) => {
                  const isActive = activeId === id;
                  const isPast = !isActive && idx <= completedUpToIndex;
                  return (
                    <div
                      key={String(id)}
                      style={{
                        padding: isActive ? "4px 14px" : "4px 10px",
                        borderRadius: 999,
                        background: isActive
                          ? theme.pillActiveBg
                          : isPast
                          ? theme.pillPastBg
                          : "#FFFDF6",
                        color: isActive || isPast ? "#FFFDF6" : theme.inkColor,
                        border: "2.5px solid #FFFDF6",
                        fontFamily: displayFont,
                        fontSize: isActive ? 20 : 17,
                        fontWeight: 800,
                        boxShadow: isActive
                          ? "0 4px 10px rgba(20,20,20,0.28)"
                          : "none",
                      }}
                    >
                      {id}
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  width: 58,
                  height: 36,
                  borderRadius: 10,
                  background: theme.pillActiveBg,
                  border: "3px solid #FFFDF6",
                  boxShadow: "0 4px 8px rgba(20,20,20,0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="26" height="18" viewBox="0 0 26 18">
                  <path
                    d="M3,9 L20,9 M14,3 L21,9 L14,15"
                    fill="none"
                    stroke="#FFFDF6"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: "50%",
                  width: 36,
                  transform: "translateX(-50%)",
                  background:
                    "linear-gradient(90deg, transparent 0%, rgba(20, 18, 16, 0.2) 50%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
