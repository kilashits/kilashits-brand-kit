import React from "react";
import { AbsoluteFill, Audio, staticFile, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { LOGO } from "./logoData";
import { F_BODY, F_HEAD, F_MONO, loadKilaFonts } from "./fonts";
import { INK, MAG, WHITE, YEL } from "./colors";

loadKilaFonts();

export type OutroProps = { layout: "vertical" | "wide" };

const iconBox = LOGO.iconBox as unknown as number[];
const [VX, VY, VW, VH] = LOGO.viewBox as unknown as number[];
const letters = LOGO.letters as unknown as { d: string }[];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const IconInk: React.FC<{ size: number; color: string }> = ({ size, color }) => {
  const w = iconBox[2] - iconBox[0];
  const h = iconBox[3] - iconBox[1];
  return (
    <svg viewBox={`${iconBox[0]} ${iconBox[1]} ${w} ${h}`} width={(size * w) / h} height={size} style={{ display: "block", overflow: "visible" }}>
      <path d={LOGO.icon} fill={color} fillRule="evenodd" />
    </svg>
  );
};

export const OutroMotion: React.FC<OutroProps> = ({ layout }) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const vertical = layout === "vertical";
  const fs = vertical ? 168 : 132; // ukuran tagline

  // ---- latar: pita cahaya menyapu sekali (gema berkas sorot)
  const bandX = interpolate(frame, [0, 46], [-0.4, 1.4], { easing: Easing.inOut(Easing.cubic), ...clamp });
  // ---- ikon kilat
  const ic = spring({ frame: frame - 4, fps, config: { damping: 10, stiffness: 150, mass: 0.7 } });
  const icScale = interpolate(ic, [0, 1], [0.3, 1]);
  const icRot = interpolate(ic, [0, 1], [-16, 0]);
  const breathe = frame > 70 ? 1 + 0.025 * Math.sin((frame - 70) / 12) : 1;
  const ping = interpolate(frame, [10, 34], [0, 1], clamp);

  // ---- kata tagline naik berurutan
  const word = (i: number) => {
    const s = spring({ frame: frame - (20 + i * 5), fps, config: { damping: 14, stiffness: 140, mass: 0.6 } });
    return interpolate(s, [0, 1], [1.15, 0]);
  };
  const Word: React.FC<{ i: number; children: string; underline?: boolean }> = ({ i, children, underline }) => (
    <span style={{ position: "relative", display: "inline-block", marginRight: "0.26em" }}>
      <span style={{ display: "inline-block", overflow: "hidden", paddingBottom: "0.16em", marginBottom: "-0.16em", verticalAlign: "bottom" }}>
        <span style={{ display: "inline-block", transform: `translateY(${word(i) * 100}%)` }}>{children}</span>
      </span>
      {underline && (
        <span
          style={{
            position: "absolute",
            left: "0.02em",
            right: "0.26em",
            bottom: "-0.02em",
            height: "0.1em",
            borderRadius: 999,
            background: MAG,
            transformOrigin: "left center",
            transform: `scaleX(${interpolate(frame, [48, 68], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp })})`,
          }}
        />
      )}
    </span>
  );

  // ---- tombol CTA
  const btn = spring({ frame: frame - 66, fps, config: { damping: 11, stiffness: 160, mass: 0.7 } });
  const press = interpolate(frame, [104, 108, 118], [1, 0.92, 1], { easing: Easing.out(Easing.cubic), ...clamp });
  const pressSpring = frame >= 108 ? spring({ frame: frame - 108, fps, config: { damping: 7, stiffness: 220, mass: 0.5 } }) : 0;
  const btnScale = interpolate(btn, [0, 1], [0.4, 1]) * (frame < 108 ? press : 0.92 + 0.08 * pressSpring);
  const ripple = interpolate(frame, [106, 140], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp });
  const btnOp = interpolate(frame, [66, 74], [0, 1], clamp);

  // ---- caption sukses + logo
  const cap = interpolate(frame, [114, 130], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp });
  const logoIn = interpolate(frame, [128, 150], [0, 1], { easing: Easing.out(Easing.cubic), ...clamp });

  const btnH = vertical ? 150 : 112;
  const btnFont = vertical ? 64 : 50;

  return (
    <AbsoluteFill style={{ backgroundColor: YEL, alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
      <Audio src={staticFile("sfx/outro.wav")} />
      {/* pita cahaya */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          bottom: "-20%",
          left: `${bandX * 100 - 15}%`,
          width: "30%",
          transform: "skewX(-18deg)",
          background: `linear-gradient(90deg, rgba(248,247,252,0), rgba(248,247,252,0.38), rgba(248,247,252,0))`,
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", width: width * 0.9, transform: `translateY(${vertical ? -190 : -70}px)` }}>
        {/* ikon */}
        <div style={{ position: "relative", marginBottom: vertical ? 70 : 28 }}>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              width: 240,
              height: 240,
              marginLeft: -120,
              marginTop: -120,
              borderRadius: "50%",
              border: `6px solid ${INK}`,
              opacity: (1 - ping) * 0.5,
              transform: `scale(${0.6 + ping * 1.6})`,
            }}
          />
          <div style={{ transform: `rotate(${icRot}deg) scale(${icScale * breathe})`, opacity: interpolate(frame, [4, 9], [0, 1], clamp) }}>
            <IconInk size={vertical ? 190 : 120} color={INK} />
          </div>
        </div>

        {/* tagline */}
        <div style={{ fontFamily: F_HEAD, fontWeight: 800, fontSize: fs, lineHeight: 1.02, letterSpacing: "-0.03em", color: INK }}>
          {vertical ? (
            <>
              <div><Word i={0}>Kilas</Word><Word i={1}>dulu,</Word></div>
              <div><Word i={2}>baru</Word><Word i={3} underline>hits</Word></div>
            </>
          ) : (
            <div><Word i={0}>Kilas</Word><Word i={1}>dulu,</Word><Word i={2}>baru</Word><Word i={3} underline>hits</Word></div>
          )}
        </div>

        {/* CTA */}
        <div style={{ position: "relative", marginTop: vertical ? 90 : 44, opacity: btnOp }}>
          {ripple > 0 && ripple < 1 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 999,
                border: `6px solid ${INK}`,
                opacity: (1 - ripple) * 0.45,
                transform: `scale(${1 + ripple * 0.55})`,
              }}
            />
          )}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 26,
              height: btnH,
              padding: `0 ${vertical ? 72 : 60}px`,
              borderRadius: 999,
              background: INK,
              color: WHITE,
              fontFamily: F_HEAD,
              fontWeight: 700,
              fontSize: btnFont,
              transform: `scale(${btnScale})`,
            }}
          >
            <IconInk size={btnFont * 0.95} color={YEL} />
            Ikuti kilashits
          </div>
        </div>

        {/* caption sukses */}
        <div
          style={{
            marginTop: vertical ? 54 : 26,
            height: vertical ? 56 : 44,
            fontFamily: F_BODY,
            fontWeight: 500,
            fontSize: vertical ? 42 : 34,
            color: INK,
            opacity: cap,
            transform: `translateY(${(1 - cap) * 18}px)`,
          }}
        >
          Beres. Kamu sudah masuk daftar kilas.
        </div>
      </div>

      {/* logo penutup */}
      <div
        style={{
          position: "absolute",
          bottom: vertical ? 300 : 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 22,
          opacity: logoIn,
          transform: `translateY(${(1 - logoIn) * 26}px)`,
        }}
      >
        <svg viewBox={`${VX} ${VY} ${VW} ${VH}`} width={vertical ? 400 : 280} height={((vertical ? 400 : 280) * VH) / VW} style={{ display: "block" }}>
          <path d={LOGO.icon} fill={INK} fillRule="evenodd" />
          {letters.map((l, i) => (
            <path key={i} d={l.d} fill={INK} fillRule="evenodd" />
          ))}
        </svg>
        <div style={{ fontFamily: F_MONO, fontWeight: 500, fontSize: vertical ? 34 : 28, letterSpacing: "0.04em", color: INK }}>@kilashits</div>
      </div>
    </AbsoluteFill>
  );
};
