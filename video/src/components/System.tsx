import React from "react";
import {
  AbsoluteFill,
  interpolate,
  random,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

/* ---------- Aiution brand tokens (mirrors src/styles/global.css) ---------- */
export const C = {
  paper: "#f7faf9",
  paperStrong: "#eef4f2",
  ink: "#153b3b",
  inkDeep: "#0e2b2b",
  text: "#1c3338",
  soft: "#5d7275",
  accent: "#168675",
  accentBright: "#27a892",
  mint: "#b8e7d9",
  mintSoft: "#d1f3e8",
  line: "rgba(21,59,59,0.12)",
};

export const FONT =
  '"Inter", "Helvetica Neue", Helvetica, Arial, sans-serif';

/** Linear ramp helper: 0 before `start`, 1 after `start + dur`. */
export const ramp = (
  frame: number,
  start: number,
  dur: number,
  clamp = true
) => interpolate(frame, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: clamp ? "clamp" : "extend" });

/** Material-ish ease-out — fast entry, soft settle. */
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/* ---------- Paper texture + vignette, shared across scenes ---------- */
export const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.5 }) => {
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "multiply", opacity }}>
      <svg width={width} height={height}>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.055" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- Eyebrow label: hairline + tracked uppercase ---------- */
export const Eyebrow: React.FC<{
  children: React.ReactNode;
  color?: string;
  progress?: number;
  light?: boolean;
}> = ({ children, color = C.accent, progress = 1, light }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 16,
      fontFamily: FONT,
      fontSize: 17,
      fontWeight: 700,
      letterSpacing: "0.22em",
      textTransform: "uppercase",
      color: light ? C.mint : color,
      opacity: progress,
      transform: `translateY(${(1 - progress) * 12}px)`,
    }}
  >
    <span
      style={{
        display: "inline-block",
        width: 46 * progress,
        height: 1.5,
        background: light ? C.mint : color,
      }}
    />
    {children}
  </div>
);

/** Word-by-word reveal used for every headline. */
export const Words: React.FC<{
  text: string;
  frame: number;
  start?: number;
  stagger?: number;
  duration?: number;
  style?: React.CSSProperties;
}> = ({ text, frame, start = 0, stagger = 5, duration = 22, style }) => {
  const words = text.split(" ");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", ...style }}>
      {words.map((word, i) => {
        const p = easeOut(ramp(frame, start + i * stagger, duration));
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              overflow: "hidden",
              marginRight: "0.26em",
              paddingBottom: "0.08em",
            }}
          >
            <span
              style={{
                display: "inline-block",
                transform: `translateY(${(1 - p) * 110}%)`,
                opacity: p,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};

/* ---------- Corner registration marks, like a printed document ---------- */
export const RegMarks: React.FC<{ progress?: number; color?: string }> = ({
  progress = 1,
  color = C.accent,
}) => {
  const { width, height } = useVideoConfig();
  const m = 64;
  const len = 26 * progress;
  const marks = [
    { x: m, y: m, dx: 1, dy: 1 },
    { x: width - m, y: m, dx: -1, dy: 1 },
    { x: m, y: height - m, dx: 1, dy: -1 },
    { x: width - m, y: height - m, dx: -1, dy: -1 },
  ];
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {marks.map((mk, i) => (
        <svg
          key={i}
          width={60}
          height={60}
          style={{
            position: "absolute",
            left: mk.x - 30,
            top: mk.y - 30,
          }}
        >
          <line x1={30} y1={30} x2={30 + len * mk.dx} y2={30} stroke={color} strokeWidth={1.6} opacity={0.55} />
          <line x1={30} y1={30} x2={30} y2={30 + len * mk.dy} stroke={color} strokeWidth={1.6} opacity={0.55} />
        </svg>
      ))}
    </AbsoluteFill>
  );
};

/** Slow drifting dot-grid backdrop. */
export const DotGrid: React.FC<{
  color?: string;
  opacity?: number;
  spacing?: number;
  scale?: number;
  driftX?: number;
  driftY?: number;
}> = ({ color = C.ink, opacity = 0.07, spacing = 56, scale = 1, driftX = 0, driftY = 0 }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cols = Math.ceil(width / spacing) + 2;
  const rows = Math.ceil(height / spacing) + 6;
  const ox = (frame * driftX) % spacing;
  const oy = (frame * driftY) % spacing;
  const dots: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const seed = random(`d-${r}-${c}`);
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={c * spacing - ox}
          cy={r * spacing - oy}
          r={1.5 * scale * (0.6 + seed * 0.7)}
          fill={color}
        />
      );
    }
  }
  return (
    <AbsoluteFill style={{ opacity }}>
      <svg width={width} height={height}>{dots}</svg>
    </AbsoluteFill>
  );
};