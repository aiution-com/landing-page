import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, Eyebrow, Words, easeOut, ramp, RegMarks, DotGrid } from "../components/System";

/* ============================================================
   SCENE 4 — After the audit: three verticals unlock, in sequence.
   ============================================================ */

const SERVICES = [
  {
    label: "Governance",
    title: "Make safe use possible",
    items: ["Permissions", "Review points", "Records"],
  },
  {
    label: "Adoption",
    title: "Move beyond the pilot",
    items: ["Teams aligned", "Knowledge wired", "Workflows shipped"],
  },
  {
    label: "Reliability",
    title: "Prepare for production",
    items: ["Failure paths tested", "Security reviewed", "Owner named"],
  },
];

export const SceneServices: React.FC = () => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [176, 204], [1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: C.paper, opacity: out }}>
      <DotGrid color={C.ink} opacity={0.05} spacing={60} driftX={-0.08} />
      <AbsoluteFill style={{ padding: "104px 140px" }}>
        <Eyebrow progress={easeOut(ramp(frame, 2, 22))}>After the audit</Eyebrow>
        <div
          style={{
            marginTop: 30,
            fontFamily: FONT,
            color: C.ink,
            fontSize: 78,
            lineHeight: 1.02,
            letterSpacing: "-0.04em",
            fontWeight: 700,
          }}
        >
          <Words text="Build the part that" frame={frame} start={8} stagger={3.5} />
          <div style={{ color: C.accent, marginTop: 4 }}>
            <Words text="needs to work next." frame={frame} start={22} stagger={3.5} />
          </div>
        </div>

        <div style={{ display: "flex", gap: 28, marginTop: 62 }}>
          {SERVICES.map((s, i) => {
            const start = 46 + i * 18;
            const p = easeOut(ramp(frame, start, 30));
            const itemP = (j: number) => easeOut(ramp(frame, start + 22 + j * 8, 20));
            return (
              <div
                key={s.label}
                style={{
                  flex: 1,
                  minHeight: 440,
                  background: "#ffffff",
                  border: `1px solid #e0ebe8`,
                  borderRadius: 10,
                  padding: "30px 30px",
                  display: "flex",
                  flexDirection: "column",
                  opacity: p,
                  transform: `translateY(${(1 - p) * 48}px)`,
                  boxShadow: "0 1px 0 rgba(21,59,59,0.03)",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: C.accent,
                  }}
                >
                  {s.label}
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: FONT,
                    fontSize: 34,
                    fontWeight: 700,
                    letterSpacing: "-0.035em",
                    lineHeight: 1.14,
                    color: C.ink,
                  }}
                >
                  {s.title}
                </div>
                <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 14 }}>
                  {s.items.map((item, j) => (
                    <div
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        fontFamily: FONT,
                        fontSize: 19,
                        color: C.soft,
                        opacity: itemP(j),
                        transform: `translateX(${(1 - itemP(j)) * -12}px)`,
                      }}
                    >
                      <span
                        style={{
                          width: 6,
                          height: 6,
                          borderRadius: 3,
                          background: C.accent,
                          flexShrink: 0,
                        }}
                      />
                      {item}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: 26,
                    borderTop: `1px solid ${C.line}`,
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: FONT,
                    fontSize: 15,
                    fontWeight: 700,
                    color: C.ink,
                    opacity: itemP(3),
                  }}
                >
                  <span>Explore service</span>
                  <span style={{ color: C.accent }}>↗</span>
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