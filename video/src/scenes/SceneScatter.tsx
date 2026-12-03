import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, Eyebrow, Words, easeOut, ramp, DotGrid, RegMarks } from "../components/System";

/* ============================================================
   SCENE 2 — The inventory problem: scattered chips resolve into rows.
   ============================================================ */

type Tool = { name: string; cost: string; risk: number };

const TOOLS: Tool[] = [
  { name: "Chat assistant", cost: "$41 /mo", risk: 0.2 },
  { name: "Meeting notes", cost: "unknown", risk: 0.72 },
  { name: "Drafting copilot", cost: "$890 /mo", risk: 0.35 },
  { name: "Doc summarizer", cost: "unknown", risk: 0.88 },
  { name: "Research agent", cost: "$310 /mo", risk: 0.44 },
  { name: "Contract reader", cost: "$0 (trial)", risk: 0.94 },
  { name: "Billing expert", cost: "unknown", risk: 0.66 },
];

const ROW_START = 92;
const ROW_GAP = 76;

export const SceneScatter: React.FC = () => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();

  // Camera: slow push-in then settle
  const zoom = interpolate(frame, [0, 240], [1.06, 1], { extrapolateRight: "clamp" });
  const out = interpolate(frame, [228, 258], [1, 0], { extrapolateRight: "clamp" });

  const tableIn = easeOut(ramp(frame, ROW_START - 18, 24));

  return (
    <AbsoluteFill style={{ background: C.paper, opacity: out }}>
      <DotGrid color={C.ink} opacity={0.06} spacing={54} driftY={0.12} />
      <AbsoluteFill
        style={{
          padding: "96px 140px",
          transform: `scale(${zoom})`,
          transformOrigin: "center",
        }}
      >
        <Eyebrow progress={easeOut(ramp(frame, 4, 22))}>The inventory</Eyebrow>

        <div
          style={{
            marginTop: 30,
            fontFamily: FONT,
            color: C.ink,
            fontSize: 78,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            fontWeight: 700,
            maxWidth: 1100,
          }}
        >
          <Words text="Every team has an AI stack" frame={frame} start={10} stagger={3.5} />
          <div style={{ color: C.accent, marginTop: 6 }}>
            <Words text="no one can fully see." frame={frame} start={26} stagger={3.5} />
          </div>
        </div>

        {/* Column headers */}
        <div
          style={{
            position: "absolute",
            left: 140,
            top: 430,
            width: width - 280,
            display: "flex",
            gap: 24,
            padding: "0 34px 14px",
            borderBottom: `1px solid ${C.line}`,
            opacity: tableIn,
            fontFamily: FONT,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: C.soft,
          }}
        >
          <span style={{ flex: 1 }}>Tool</span>
          <span style={{ width: 260 }}>Confirmed spend</span>
          <span style={{ width: 300, textAlign: "right" }}>Client data exposure</span>
        </div>

        {/* Rows */}
        <div style={{ position: "absolute", left: 140, top: 500, width: width - 280, height: TOOLS.length * ROW_GAP }}>
          {TOOLS.map((tool, i) => {
            const settle = easeOut(ramp(frame, ROW_START + i * 6, 40));
            const scatX = (random(`x${i}`) - 0.5) * 900;
            const scatY = (random(`y${i}`) - 0.5) * 700;
            const scatR = (random(`r${i}`) - 0.5) * 34;
            const x = interpolate(settle, [0, 1], [scatX, 0]);
            const y = interpolate(settle, [0, 1], [scatY, i * ROW_GAP]);
            const rot = interpolate(settle, [0, 1], [scatR, 0]);
            const scale = interpolate(settle, [0, 1], [0.86, 1]);
            const appear = easeOut(ramp(frame, 40 + i * 4, 18));
            const unknown = tool.cost === "unknown";
            const flagP = easeOut(ramp(frame, 168 + i * 5, 20));

            return (
              <div
                key={tool.name}
                style={{
                  position: "absolute",
                  left: 34,
                  right: 34,
                  top: 0,
                  height: 56,
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                  transform: `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${scale})`,
                  opacity: appear * (settle < 1 ? 1 : 1),
                  borderBottom: `1px solid ${settle > 0.95 ? C.line : "transparent"}`,
                }}
              >
                <span
                  style={{
                    flex: 1,
                    fontFamily: FONT,
                    fontSize: 27,
                    fontWeight: 600,
                    color: C.text,
                    letterSpacing: "-0.01em",
                  }}
                >
                  {tool.name}
                </span>

                <span
                  style={{
                    width: 260,
                    fontFamily: FONT,
                    fontSize: 23,
                    fontWeight: 600,
                    color: unknown ? "#b26a3d" : C.soft,
                    background: unknown ? "rgba(196,120,66,0.10)" : "transparent",
                    padding: unknown ? "6px 14px" : 0,
                    borderRadius: 6,
                    display: "inline-block",
                    boxSizing: "border-box",
                  }}
                >
                  {unknown ? "Not tracked" : tool.cost}
                </span>

                <div style={{ width: 300, display: "flex", alignItems: "center", gap: 14, justifyContent: "flex-end" }}>
                  <div style={{ width: 150, height: 8, flexShrink: 0, borderRadius: 4, background: "rgba(21,59,59,0.08)", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${tool.risk * 100 * flagP}%`,
                        height: "100%",
                        borderRadius: 4,
                        background: tool.risk > 0.6 ? "#c4783d" : C.accent,
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontFamily: FONT,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: tool.risk > 0.6 ? "#a45e2f" : C.soft,
                      width: 78,
                      opacity: flagP,
                    }}
                  >
                    {tool.risk > 0.6 ? "AT RISK" : "LOW"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <RegMarks progress={easeOut(ramp(frame, 2, 26))} />
    </AbsoluteFill>
  );
};