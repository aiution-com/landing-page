import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "./components/System";
import { SceneOpen } from "./scenes/SceneOpen";
import { SceneScatter } from "./scenes/SceneScatter";
import { SceneAudit } from "./scenes/SceneAudit";
import { SceneServices } from "./scenes/SceneServices";
import { SceneClose } from "./scenes/SceneClose";

/** Scene timings in frames @ 30fps. Each scene ends with its own fade-out. */
const SCENES = [
  { comp: SceneOpen, from: 0, dur: 150, label: "Already in use" },
  { comp: SceneScatter, from: 150, dur: 258, label: "The inventory" },
  { comp: SceneAudit, from: 408, dur: 228, label: "Five-day audit" },
  { comp: SceneServices, from: 636, dur: 204, label: "After the audit" },
  { comp: SceneClose, from: 840, dur: 165, label: "Aiution" },
];

export const TOTAL_FRAMES = 1005; // 33.5s @ 30fps

/** Thin progress rail anchored bottom — reads as a document page count. */
const Rail: React.FC = () => {
  const frame = useCurrentFrame();
  const p = frame / (TOTAL_FRAMES - 1);
  const active = SCENES.filter((s) => frame >= s.from).pop();
  const onDark = active && (active.comp === SceneAudit || active.comp === SceneClose);
  const fadeIn = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: fadeIn }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 3,
          background: onDark ? "rgba(184,231,217,0.12)" : "rgba(21,59,59,0.08)",
        }}
      >
        <div
          style={{
            width: `${p * 100}%`,
            height: "100%",
            background: onDark ? C.accentBright : C.accent,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          right: 140,
          bottom: 34,
          fontFamily: FONT,
          fontSize: 13,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: onDark ? "rgba(184,231,217,0.7)" : "rgba(21,59,59,0.45)",
        }}
      >
        Aiution — AI Readiness &amp; Governance
      </div>
    </AbsoluteFill>
  );
};

export const LaunchVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const firstScene = frame < 150;

  return (
    <AbsoluteFill style={{ background: firstScene ? C.paper : C.ink }}>
      {SCENES.map((s, i) => (
        <Sequence key={i} from={s.from} durationInFrames={s.dur} name={s.label}>
          <s.comp />
        </Sequence>
      ))}
      <Rail />
    </AbsoluteFill>
  );
};