import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, Eyebrow, Words, easeOut, ramp, Grain } from "../components/System";

/* ============================================================
   SCENE 5 — Close: wordmark on deep teal, CTA, domain.
   ============================================================ */

/** The Aiution "A" mark, drawn as strokes. */
const Mark: React.FC<{ progress: number; size?: number; color?: string }> = ({
  progress,
  size = 150,
  color = C.accentBright,
}) => {
  const len = 320;
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" style={{ overflow: "visible" }}>
      <line x1={50} y1={8} x2={8} y2={92} stroke={color} strokeWidth={7} strokeLinecap="round"
        strokeDasharray={len} strokeDashoffset={len * (1 - progress)} />
      <line x1={50} y1={8} x2={92} y2={92} stroke={color} strokeWidth={7} strokeLinecap="round"
        strokeDasharray={len} strokeDashoffset={len * (1 - Math.max(0, progress - 0.22) / 0.78)} />
      <line x1={26} y1={68} x2={74} y2={68} stroke={color} strokeWidth={7} strokeLinecap="round"
        strokeDasharray={len} strokeDashoffset={len * (1 - Math.max(0, progress - 0.6) / 0.4)} />
    </svg>
  );
};

export const SceneClose: React.FC = () => {
  const frame = useCurrentFrame();

  const markP = easeOut(ramp(frame, 8, 40));
  const nameP = easeOut(ramp(frame, 34, 26));
  const tagP = easeOut(ramp(frame, 58, 26));
  const ctaP = easeOut(ramp(frame, 84, 26));
  const urlP = easeOut(ramp(frame, 104, 24));

  return (
    <AbsoluteFill style={{ background: `linear-gradient(165deg, ${C.ink} 0%, ${C.inkDeep} 100%)` }}>
      {/* Soft radial glow that breathes */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 42%, rgba(39,168,146,0.22) 0%, transparent 58%)`,
          opacity: 0.6 + Math.sin(frame / 26) * 0.15,
        }}
      />
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", paddingBottom: "7%" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <Mark progress={markP} size={132} />

          <div
            style={{
              marginTop: 22,
              fontFamily: FONT,
              fontSize: 118,
              fontWeight: 700,
              letterSpacing: "-0.06em",
              color: "#f2fbf8",
              lineHeight: 1,
              opacity: nameP,
              transform: `translateY(${(1 - nameP) * 26}px)`,
            }}
          >
            Aiution
          </div>

          <div
            style={{
              marginTop: 22,
              textAlign: "center",
              fontFamily: FONT,
              fontSize: 36,
              lineHeight: 1.35,
              letterSpacing: "-0.02em",
              color: "rgba(234,250,245,0.82)",
              maxWidth: 900,
              opacity: tagP,
              transform: `translateY(${(1 - tagP) * 20}px)`,
            }}
          >
            Know where to start. <span style={{ color: C.accentBright, fontWeight: 650 }}>Know what to fix.</span>
          </div>

          <div
            style={{
              marginTop: 44,
              display: "flex",
              alignItems: "center",
              gap: 28,
              opacity: ctaP,
              transform: `translateY(${(1 - ctaP) * 18}px)`,
            }}
          >
            <div
              style={{
                background: C.mintSoft,
                color: "#0f4a44",
                fontFamily: FONT,
                fontSize: 22,
                fontWeight: 700,
                padding: "20px 30px",
                borderRadius: 7,
                display: "flex",
                alignItems: "center",
                gap: 34,
              }}
            >
              Request an audit call
              <span style={{ fontWeight: 400, fontSize: 24 }}>↗</span>
            </div>
            <div
              style={{
                fontFamily: FONT,
                fontSize: 21,
                color: "rgba(234,250,245,0.72)",
                borderBottom: `1px solid rgba(184,231,217,0.4)`,
                paddingBottom: 4,
              }}
            >
              aiution.com
            </div>
          </div>

          <div
            style={{
              marginTop: 46,
              fontFamily: FONT,
              fontSize: 14,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: C.mint,
              opacity: 0.55 * urlP,
            }}
          >
            Governance · Adoption · Reliability
          </div>
        </div>
      </AbsoluteFill>
      <Grain opacity={0.4} />
    </AbsoluteFill>
  );
};