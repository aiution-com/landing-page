import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, Eyebrow, Words, easeOut, ramp, RegMarks } from "../components/System";

/* ============================================================
   SCENE 1 — Cold open. The problem, named.
   ============================================================ */
export const SceneOpen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineP = easeOut(ramp(frame, 0, 26));
  const out = interpolate(frame, [118, 150], [1, 0], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: C.paper, opacity: out }}>
      <AbsoluteFill style={{ justifyContent: "center", padding: "0 140px" }}>
        <Eyebrow progress={easeOut(ramp(frame, 4, 24))}>AI operations for high-trust teams</Eyebrow>

        <div
          style={{
            marginTop: 46,
            fontFamily: FONT,
            color: C.ink,
            fontSize: 108,
            lineHeight: 0.98,
            letterSpacing: "-0.045em",
            fontWeight: 700,
            maxWidth: 1500,
          }}
        >
          <Words text="Your team already" frame={frame} start={16} stagger={4} />
          <Words text="uses AI." frame={frame} start={34} stagger={4} />
          <div
            style={{
              marginTop: 12,
              color: C.accent,
              opacity: easeOut(ramp(frame, 56, 22)),
              transform: `translateY(${(1 - easeOut(ramp(frame, 56, 22))) * 24}px)`,
            }}
          >
            Nobody can prove where.
          </div>
        </div>

        <div
          style={{
            marginTop: 64,
            height: 1.5,
            width: 620 * lineP,
            background: C.line,
          }}
        />
        <div
          style={{
            marginTop: 28,
            fontFamily: FONT,
            fontSize: 26,
            lineHeight: 1.55,
            color: C.soft,
            maxWidth: 780,
            opacity: easeOut(ramp(frame, 78, 26)),
          }}
        >
          Shadow tools. Unreviewed client data. Spend nobody approved.
        </div>
      </AbsoluteFill>
      <RegMarks progress={easeOut(ramp(frame, 2, 30))} />
      <div style={{ position: "absolute", right: 140, bottom: 96, fontFamily: FONT, fontSize: 15, letterSpacing: "0.18em", color: C.soft, opacity: 0.7 * ramp(frame, 20, 30) }}>
        01 / 05
      </div>
    </AbsoluteFill>
  );
};