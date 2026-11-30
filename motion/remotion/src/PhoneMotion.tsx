import React from "react";
import { AbsoluteFill, Audio, staticFile, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GREY, INK, YEL } from "./colors";

export type PhoneProps = { bg: "dark" | "transparent" };

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const PIVOT = { x: 200, y: 230 };

export const PhoneMotion: React.FC<PhoneProps> = ({ bg }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // ---- masuk
  const enter = spring({ frame, fps, config: { damping: 14, stiffness: 90, mass: 0.9 } });
  const enterY = interpolate(enter, [0, 1], [330, 0]);
  const enterRot = interpolate(enter, [0, 1], [12, -4]);
  const enterOp = interpolate(frame, [0, 8], [0, 1], clamp);
  const idle = interpolate(frame, [40, 70], [0, 1], clamp);
  const floatY = Math.sin(frame / 22) * 5 * idle;
  const floatR = Math.sin(frame / 30) * 0.8 * idle;
  const dy = enterY + floatY;
  const rot = enterRot + floatR;

  // titik lokal -> koordinat dunia (rotasi sekitar pivot + geser)
  const toWorld = (x: number, y: number) => {
    const a = (rot * Math.PI) / 180;
    const dx = x - PIVOT.x;
    const dyy = y - PIVOT.y;
    return { x: PIVOT.x + dx * Math.cos(a) - dyy * Math.sin(a), y: PIVOT.y + dx * Math.sin(a) + dyy * Math.cos(a) + dy };
  };

  // ---- UI layar muncul
  const frameIn = spring({ frame: frame - 16, fps, config: { damping: 15, stiffness: 120 } });
  const line = (d: number) => interpolate(frame, [26 + d, 44 + d], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp });

  // ---- sorot menyapu, lalu berhenti di bingkai klip
  const sweepKeys = [40, 54, 68, 82, 96];
  const sx = interpolate(frame, sweepKeys, [246, 150, 252, 168, 204], { easing: Easing.inOut(Easing.cubic), ...clamp });
  const sy = interpolate(frame, sweepKeys, [318, 270, 232, 200, 146], { easing: Easing.inOut(Easing.cubic), ...clamp });
  const beamOp = interpolate(frame, [36, 50], [0, 1], clamp);
  const landed = interpolate(frame, [96, 100], [0, 1], clamp);
  const settle = spring({ frame: frame - 96, fps, config: { damping: 9, stiffness: 180, mass: 0.5 } });
  const spotRx = interpolate(frame, [40, 96], [30, 46], clamp);
  const pulse = frame > 110 ? 0.9 + 0.1 * Math.sin((frame - 110) / 8) : 1;

  const top = toWorld(sx, sy);
  const bot = toWorld(sx, sy + 70);
  // sumber cahaya tetap di kanan-atas, di luar layar
  const S1 = { x: 330, y: -150 };
  const S2 = { x: 430, y: -150 };
  const L = { x: top.x - spotRx, y: top.y };
  const R = { x: top.x + spotRx, y: top.y };

  // ---- momen mendarat
  const play = spring({ frame: frame - 100, fps, config: { damping: 8, stiffness: 160, mass: 0.6 } });
  const ring = interpolate(frame, [100, 128], [0, 1], clamp);
  const spark = (i: number) => interpolate(frame, [104 + i * 4, 114 + i * 4], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp });
  const sparkFade = interpolate(frame, [150, 190], [1, 0.55], clamp);

  const frameStroke = landed > 0.5 ? YEL : "#8C90BC";

  return (
    <AbsoluteFill style={{ backgroundColor: bg === "dark" ? INK : "transparent" }}>
      <Audio src={staticFile("sfx/phone.wav")} />
      <svg viewBox="20 -20 360 450" width="100%" height="100%" style={{ overflow: "visible" }}>
        <defs>
          <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={YEL} stopOpacity="0.95" />
            <stop offset="1" stopColor={YEL} stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="halo">
            <stop offset="0" stopColor={YEL} stopOpacity="0.6" />
            <stop offset="1" stopColor={YEL} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* bayangan lantai */}
        <ellipse cx="200" cy="404" rx={130 - dy * 0.05} ry="18" fill="#000" opacity={0.3 * enterOp * (1 - Math.min(dy, 200) / 400)} />

        {/* ponsel */}
        <g opacity={enterOp} transform={`translate(0 ${dy}) rotate(${rot} ${PIVOT.x} ${PIVOT.y})`}>
          <rect x="118" y="48" width="164" height="332" rx="26" fill={INK} stroke="#6C70A0" strokeWidth="7" />
          <rect x="132" y="62" width="136" height="300" rx="14" fill="#1C2040" />
          <rect x="168" y="62" width="64" height="14" rx="7" fill={INK} />
          <rect x="186" y="66" width="28" height="4" rx="2" fill={GREY} />

          {/* bingkai klip */}
          <g transform={`translate(200 173) scale(${interpolate(frameIn, [0, 1], [0.7, 1])}) translate(-200 -173)`} opacity={interpolate(frameIn, [0, 1], [0, 1])}>
            <rect x="146" y="130" width="108" height="86" rx="8" fill={landed > 0 ? "#3A4078" : "#2A2F57"} stroke={frameStroke} strokeWidth={landed > 0 ? 4 : 3} />
          </g>

          {/* baris teks */}
          <g fill="#8C90BC" opacity="0.85">
            <rect x="146" y="238" width={96 * line(0)} height="7" rx="3.5" />
            <rect x="146" y="256" width={78 * line(5)} height="7" rx="3.5" />
            <rect x="146" y="282" width={34 * line(10)} height="12" rx="4" />
          </g>

          {/* tombol play */}
          <g transform={`translate(200 173) scale(${Math.max(play, 0)}) translate(-200 -173)`}>
            <circle cx="200" cy="173" r="22" fill={YEL} opacity="0.18" />
            <path d="M194 160 L194 186 L216 173 Z" fill="#FFF3B0" stroke="#FFF3B0" strokeWidth="5" strokeLinejoin="round" />
          </g>
          {/* gelombang cahaya saat mendarat */}
          {ring > 0 && ring < 1 && <circle cx="200" cy="173" r={14 + ring * 70} fill="none" stroke={YEL} strokeWidth={4 * (1 - ring)} opacity={1 - ring} />}
        </g>

        {/* halo di titik sorot */}
        <circle cx={top.x} cy={top.y + 30} r={90} fill="url(#halo)" opacity={beamOp * 0.4 * pulse} />

        {/* berkas cahaya */}
        <g opacity={beamOp * pulse}>
          <path d={`M${S1.x} ${S1.y} L${S2.x} ${S2.y} L${R.x} ${R.y} L${L.x} ${L.y} Z`} fill="url(#beam)" />
          <path d={`M${L.x} ${L.y} L${R.x} ${R.y} L${bot.x + spotRx * 0.45} ${bot.y} L${bot.x - spotRx * 0.45} ${bot.y} Z`} fill={YEL} opacity="0.32" />
          <ellipse cx={top.x} cy={top.y} rx={spotRx * settle * 0 + spotRx} ry="10" fill={YEL} />
          <ellipse cx={bot.x} cy={bot.y} rx={spotRx * 0.45} ry="7" fill={YEL} />
        </g>

        {/* kilau di kiri */}
        <g stroke={YEL} strokeWidth="6" strokeLinecap="round" fill="none" opacity={sparkFade}>
          <path d="M58 118 L84 136" strokeDasharray="40" strokeDashoffset={40 * (1 - spark(0))} />
          <path d="M48 160 L78 164" strokeDasharray="40" strokeDashoffset={40 * (1 - spark(1))} />
          <path d="M70 84 L88 102" strokeDasharray="30" strokeDashoffset={30 * (1 - spark(2))} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
