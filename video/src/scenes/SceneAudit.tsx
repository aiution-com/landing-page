import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, Eyebrow, Words, easeOut, ramp, Grain } from "../components/System";

/* ============================================================
   SCENE 3 — The audit: dark panel, scanner sweep, four deliverables land.
   ============================================================ */

const DELIVERABLES = [
  { n: "01", title: "Inventory", text: "Every tool, owner, use case and spend." },
  { n: "02", title: "Findings", text: "Waste, confidentiality risk, control gaps." },
  { n: "03", title: "Priorities", text: "Three opportunities, ranked for action." },
  { n: "04", title: "Roadmap", text: "A 90-day plan for the first workflow." },
];

export const SceneAudit: React.FC = () => {
  const frame = useCurrentFrame();

  const panelIn = easeOut(ramp(frame, 6, 34));
  const out = interpolate(frame, [200, 228], [1, 0], { extrapolateRight: "clamp" });

  // Scanner sweep across the dark panel
  const SWEEP_START = 58;
  const SWEEP_DUR = 84;
  const sweep = interpolate(frame, [SWEEP_START, SWEEP_START + SWEEP_DUR], [-0.15, 1.15], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sweepOn = frame >= SWEEP_START && frame <= SWEEP_START + SWEEP_DUR;

  const countStart = 40;
  const count = Math.round(
    interpolate(frame, [countStart, countStart + 70], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );

  return (
    <AbsoluteFill style={{ background: C.ink, opacity: out }}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        {/* Dark editorial panel */}
        <div
          style={{
            width: 1500,
            height: 690,
            position: "relative",
            background: `linear-gradient(155deg, ${C.ink} 0%, ${C.inkDeep} 100%)`,
            border: `1px solid rgba(184,231,217,0.16)`,
            borderRadius: 14,
            overflow: "hidden",
            transform: `translateY(${(1 - panelIn) * 40}px) scale(${0.985 + panelIn * 0.015})`,
            opacity: panelIn,
          }}
        >
          {/* Sweep beam */}
          {sweepOn && (
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${sweep * 100}%`,
                width: 380,
                transform: "translateX(-50%)",
                background: `linear-gradient(90deg, transparent, rgba(39,168,146,0.22), transparent)`,
                boxShadow: "0 0 120px 40px rgba(39,168,146,0.10)",
              }}
            />
          )}

          <div style={{ position: "absolute", inset: 0, padding: "52px 76px" }}>
            {/* Panel header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                borderBottom: "1px solid rgba(184,231,217,0.16)",
                paddingBottom: 26,
              }}
            >
              <div>
                <div style={{ fontFamily: FONT, fontSize: 15, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: C.mint, opacity: 0.85 }}>
                  AI Readiness &amp; Waste Audit
                </div>
                <div style={{ marginTop: 14, fontFamily: FONT, fontSize: 58, fontWeight: 700, letterSpacing: "-0.04em", color: "#f2fbf8", lineHeight: 1.05 }}>
                  Five days to a <span style={{ color: C.accentBright }}>clearer next move.</span>
                </div>
              </div>
              <div style={{ textAlign: "right", fontFamily: FONT, color: C.mint }}>
                <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.05em", color: "#eafaf5", fontVariantNumeric: "tabular-nums" }}>
                  {count}%
                </div>
                <div style={{ marginTop: 8, fontSize: 14, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.75 }}>
                  Reviewed
                </div>
              </div>
            </div>

            {/* Deliverable rows land as the sweep passes them */}
            <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 0 }}>
              {DELIVERABLES.map((d, i) => {
                const trigger = SWEEP_START + (i / DELIVERABLES.length) * SWEEP_DUR + 6;
                const lock = easeOut(ramp(frame, trigger, 22));
                return (
                  <div
                    key={d.n}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 34,
                      padding: "21px 0",
                      borderBottom: "1px solid rgba(184,231,217,0.10)",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: FONT,
                        fontSize: 15,
                        fontWeight: 700,
                        color: lock > 0.5 ? C.accentBright : "rgba(184,231,217,0.5)",
                        letterSpacing: "0.1em",
                        width: 40,
                      }}
                    >
                      {d.n}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT,
                        fontSize: 34,
                        fontWeight: 650,
                        letterSpacing: "-0.025em",
                        color: "#eafaf5",
                        width: 250,
                        opacity: 0.35 + lock * 0.65,
                      }}
                    >
                      {d.title}
                    </span>
                    <span
                      style={{
                        fontFamily: FONT,
                        fontSize: 22,
                        color: "rgba(234,250,245,0.62)",
                        flex: 1,
                        opacity: 0.3 + lock * 0.7,
                        transform: `translateX(${(1 - lock) * -18}px)`,
                      }}
                    >
                      {d.text}
                    </span>
                    <div
                      style={{
                        width: 30,
                        height: 30,
                        borderRadius: 15,
                        border: `1.5px solid ${lock > 0.5 ? C.accentBright : "rgba(184,231,217,0.22)"}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transform: `scale(${lock})`,
                        background: lock > 0.5 ? "rgba(39,168,146,0.16)" : "transparent",
                      }}
                    >
                      <svg width={15} height={15} viewBox="0 0 16 16">
                        <path d="M2.5 8.5 L6.5 12.5 L13.5 4" stroke={C.accentBright} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                position: "absolute",
                left: 76,
                right: 76,
                bottom: 30,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: FONT,
                fontSize: 15,
                color: C.mint,
                opacity: 0.7 * ramp(frame, 130, 30),
                letterSpacing: "0.06em",
              }}
            >
              <span>Scope and commercial terms agreed after an initial conversation.</span>
              <span style={{ letterSpacing: "0.2em", textTransform: "uppercase" }}>Five-day review</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>
      <Grain opacity={0.35} />
    </AbsoluteFill>
  );
};