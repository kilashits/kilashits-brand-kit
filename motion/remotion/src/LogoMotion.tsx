import React from "react";
import { AbsoluteFill, Audio, staticFile, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { LOGO } from "./logoData";
import { INK, WHITE, YEL } from "./colors";

export type LogoProps = {
  bg: "dark" | "transparent";
  textColor: "white" | "ink";
};

const [VX, VY, VW, VH] = LOGO.viewBox as unknown as number[];
const iconBox = LOGO.iconBox as unknown as number[];
const letters = LOGO.letters as unknown as { d: string; x0: number; x1: number; y0: number; y1: number }[];
const textTop = Math.min(...letters.map((l) => l.y0)) - 40;
const textBottom = Math.max(...letters.map((l) => l.y1)) + 2;
const textX0 = letters[0].x0 - 20;
const textX1 = letters[letters.length - 1].x1 + 20;
const icx = (iconBox[0] + iconBox[2]) / 2;
const icy = (iconBox[1] + iconBox[3]) / 2;

export const LogoMotion: React.FC<LogoProps> = ({ bg, textColor }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const tcol = textColor === "white" ? WHITE : INK;

  // ---- ikon K: sapuan kilat dari atas + pegas
  const iconSpring = spring({ frame: frame - 4, fps, config: { damping: 11, stiffness: 140, mass: 0.7 } });
  const iconScale = interpolate(iconSpring, [0, 1], [0.35, 1]);
  const iconRot = interpolate(iconSpring, [0, 1], [-14, 0]);
  const wipe = interpolate(frame, [4, 17], [0, 1], { easing: Easing.out(Easing.cubic), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const iconTop = iconBox[1] - 10;
  const iconH = (iconBox[3] - iconBox[1] + 20) * wipe;
  const flash = interpolate(frame, [12, 18, 40], [0, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const idleGlow = frame > 60 ? 0.12 + 0.1 * Math.sin((frame - 60) / 14) : 0;
  const glow = Math.max(flash, idleGlow);

  // ---- huruf naik dari garis dasar, berurutan
  const letterEls = letters.map((l, i) => {
    const s = spring({ frame: frame - (18 + i * 3), fps, config: { damping: 13, stiffness: 150, mass: 0.6 } });
    const ty = interpolate(s, [0, 1], [(textBottom - textTop) * 1.05, 0]);
    const op = interpolate(frame - (18 + i * 3), [0, 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    return (
      <path key={i} d={l.d} fill={tcol} fillRule="evenodd" transform={`translate(0 ${ty})`} opacity={op} />
    );
  });

  // ---- kilau menyapu wordmark
  const shineX = interpolate(frame, [62, 92], [textX0 - 200, textX1 + 100], { easing: Easing.inOut(Easing.quad), extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const showShine = frame >= 62 && frame <= 92;

  // ---- kamera: dorong perlahan sepanjang klip
  const camScale = interpolate(frame, [0, 150], [0.96, 1.02]);
  const baseW = width * 0.74;
  const baseH = (baseW * VH) / VW;

  return (
    <AbsoluteFill style={{ backgroundColor: bg === "dark" ? INK : "transparent", alignItems: "center", justifyContent: "center" }}>
      <Audio src={staticFile("sfx/logo.wav")} />
      <svg
        viewBox={`${VX} ${VY} ${VW} ${VH}`}
        width={baseW}
        height={baseH}
        style={{ transform: `scale(${camScale})`, overflow: "visible" }}
      >
        <defs>
          <radialGradient id="glow">
            <stop offset="0" stopColor={YEL} stopOpacity="0.9" />
            <stop offset="1" stopColor={YEL} stopOpacity="0" />
          </radialGradient>
          <clipPath id="iconclip">
            <rect x={iconBox[0] - 20} y={iconTop} width={iconBox[2] - iconBox[0] + 40} height={Math.max(iconH, 0.01)} />
          </clipPath>
          <clipPath id="textclip">
            <rect x={textX0} y={textTop} width={textX1 - textX0} height={textBottom - textTop} />
          </clipPath>
          <linearGradient id="shine" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="lettermask" maskUnits="userSpaceOnUse">
            {letters.map((l, i) => (
              <path key={i} d={l.d} fill="#fff" fillRule="evenodd" />
            ))}
          </mask>
        </defs>

        {/* cahaya di belakang ikon */}
        <circle cx={icx} cy={icy} r={190} fill="url(#glow)" opacity={glow * 0.55} />

        {/* ikon */}
        <g transform={`translate(${icx} ${icy}) rotate(${iconRot}) scale(${iconScale}) translate(${-icx} ${-icy})`}>
          <g clipPath="url(#iconclip)">
            <path d={LOGO.icon} fill={YEL} fillRule="evenodd" />
          </g>
        </g>

        {/* huruf */}
        <g clipPath="url(#textclip)">{letterEls}</g>

        {/* kilau */}
        {showShine && (
          <g mask="url(#lettermask)">
            <g transform={`translate(${shineX} 0) skewX(-18)`}>
              <rect x={-60} y={textTop - 10} width={120} height={textBottom - textTop + 20} fill="url(#shine)" />
            </g>
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
