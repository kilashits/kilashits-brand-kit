# Motion guide

All videos are rendered from [`motion/remotion`](../motion/remotion) with [Remotion](https://www.remotion.dev/) 4 and already contain sound.

## Delivered files (`motion/video/`)

| File | Size | FPS | Length | Notes |
| --- | --- | --- | --- | --- |
| `kilashits-logo-motion-latar-gelap.mp4` | 1920×1080 | 30 | 5 s | Tinta Malam background |
| `kilashits-ponsel-motion-latar-gelap.mp4` | 1080×1350 (4:5) | 30 | 7 s | |
| `kilashits-outro-9x16.mp4` | 1080×1920 | 30 | 6 s | Kilat Kuning, Reels / TikTok / Shorts |
| `kilashits-outro-16x9.mp4` | 1920×1080 | 30 | 6 s | Kilat Kuning, YouTube / slides |
| `kilashits-logo-motion-transparan-teks-putih.webm` | 1920×1080 | 30 | 5 s | Alpha, for **dark** backgrounds |
| `kilashits-logo-motion-transparan-teks-gelap.webm` | 1920×1080 | 30 | 5 s | Alpha, for **light** backgrounds |
| `kilashits-ponsel-motion-transparan.webm` | 1080×1350 | 30 | 7 s | Alpha, any background |

Transparent files are WebM VP8 + alpha with Opus audio. They play in Chrome, Firefox, Edge, DaVinci Resolve and OBS. Premiere, CapCut and Canva support depends on version and is untested. Built-in players often show black instead of transparency.

## Sound-only files (`motion/sfx/`)

`logo.wav` (5 s), `phone.wav` (7 s), `outro.wav` (6 s). Stereo WAV, 44.1 kHz. Their length and timing match the videos exactly, so place them at 0:00 on your timeline when you want a silent video or your own music.

## Re-rendering

```bash
cd motion/remotion
npm install
npm run dev            # Remotion Studio (preview + edit)
```

| Script | Output |
| --- | --- |
| `npm run render:logo` | `out/kilashits-logo-motion-latar-gelap.mp4` |
| `npm run render:phone` | `out/kilashits-ponsel-motion-latar-gelap.mp4` |
| `npm run render:outro-vertical` | `out/kilashits-outro-9x16.mp4` |
| `npm run render:outro-wide` | `out/kilashits-outro-16x9.mp4` |

Transparent variants:

```bash
npx remotion render LogoTransparentWhite out/logo-white.webm \
  --codec=vp8 --audio-codec=opus --image-format=png --pixel-format=yuva420p
npx remotion render LogoTransparentInk   out/logo-ink.webm   <same flags>
npx remotion render PhoneTransparent     out/phone.webm      <same flags>
```

Compositions are registered in `src/Root.tsx`: `LogoDark`, `LogoTransparentWhite`, `LogoTransparentInk`, `PhoneDark`, `PhoneTransparent`, `OutroVertical`, `OutroWide`.

## Editing

| What | Where |
| --- | --- |
| Outro text | `src/OutroMotion.tsx` |
| Logo animation | `src/LogoMotion.tsx` (path data in `src/logoData.ts`) |
| Phone animation | `src/PhoneMotion.tsx` |
| Colors | `src/colors.ts` |
| Fonts | `src/fonts.ts` + `public/fonts/*.woff2` |
| Sound | `sfx-generator.py` → `public/sfx/*.wav` |

## Sound effects

Synthesized with NumPy/SciPy, no samples. Event time = frame number / 30.

```bash
pip install -r requirements.txt
npm run sfx            # rewrites public/sfx and ../sfx
```

## Licensing

Remotion is free for individuals and small teams. Larger companies need a company license: https://www.remotion.dev/docs/license
