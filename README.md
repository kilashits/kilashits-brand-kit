<div align="center">

<img src="docs/preview/banner.png" alt="Kilashits brand kit + motion pack" width="100%">

<br>

**⚡ Everything you need to make content look (and sound) like Kilashits.**
<br>
Logos, color, typography, vector assets, and ready-to-use motion with synthesized sound effects.

<br>

[![License: MIT](https://img.shields.io/badge/license-MIT-FFD60A?style=flat-square&labelColor=0F1226)](LICENSE)
[![Brand Kit](https://img.shields.io/badge/brand%20kit-v1.0-FFD60A?style=flat-square&labelColor=0F1226)](CHANGELOG.md)
[![Lint](https://img.shields.io/github/actions/workflow/status/kilashits/kilashits-brand-kit/lint.yml?branch=main&label=lint&style=flat-square&labelColor=0F1226)](https://github.com/kilashits/kilashits-brand-kit/actions/workflows/lint.yml)
[![Stars](https://img.shields.io/github/stars/kilashits/kilashits-brand-kit?style=flat-square&color=E0147A&labelColor=0F1226)](https://github.com/kilashits/kilashits-brand-kit/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/kilashits/kilashits-brand-kit?style=flat-square&labelColor=0F1226)](https://github.com/kilashits/kilashits-brand-kit/commits/main)
[![Repo size](https://img.shields.io/github/repo-size/kilashits/kilashits-brand-kit?style=flat-square&labelColor=0F1226)](https://github.com/kilashits/kilashits-brand-kit)

[![Remotion](https://img.shields.io/badge/Remotion-4.0-0B84F3?style=flat-square&logo=remotion&logoColor=white&labelColor=0F1226)](https://www.remotion.dev/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=0F1226)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white&labelColor=0F1226)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/node-%E2%89%A5%2020.19-5FA04E?style=flat-square&logo=nodedotjs&logoColor=white&labelColor=0F1226)](https://nodejs.org/)
[![Fonts: OFL](https://img.shields.io/badge/fonts-OFL%201.1-F8F7FC?style=flat-square&labelColor=0F1226)](NOTICE.md)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-E0147A?style=flat-square&labelColor=0F1226)](#-contributing)

**English** · [Bahasa Indonesia](README.id.md)

</div>

---

## ✨ Motion preview

Rendered straight from the Remotion source in this repo. Click a title for the full MP4 **with sound**.

<table align="center">
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/preview/logo-motion.gif" alt="Logo motion" width="360"><br>
      <a href="motion/video/kilashits-logo-motion-latar-gelap.mp4"><b>Logo</b></a> · 16:9 · 5 s
    </td>
    <td align="center" valign="bottom">
      <img src="docs/preview/phone-motion.gif" alt="Phone motion" width="240"><br>
      <a href="motion/video/kilashits-ponsel-motion-latar-gelap.mp4"><b>Phone</b></a> · 4:5 · 7 s
    </td>
    <td align="center" valign="bottom">
      <img src="docs/preview/outro-motion.gif" alt="Outro motion" width="170"><br>
      <a href="motion/video/kilashits-outro-9x16.mp4"><b>Outro</b></a> · 9:16 · 6 s
    </td>
  </tr>
</table>

> GIF previews are silent and low-fps by design. The MP4 and WebM files in [`motion/video`](motion/video) carry the sound effects.

## 📦 What's inside

| Folder | What you get |
| --- | --- |
| [`brand/logo`](brand/logo) | Transparent PNG logos (horizontal, vertical, icon, one-color), app icon, profile photo, favicons |
| [`brand/svg`](brand/svg) | Vector logos, "k" icons, app icon, profile photo, line icons, sparkle, illustrations (recolorable in Canva) |
| [`brand/color`](brand/color) | Color swatches, plain and labeled |
| [`brand/decorative`](brand/decorative) | Phone + light-beam art, spotlight, service cards, package cards, CTA button, checkmarks |
| [`brand/board-reference`](brand/board-reference) | Brand board slices, **reference only** (AI-generated, see [notes](#-good-to-know)) |
| [`motion/video`](motion/video) | 4 MP4 + 3 transparent WebM, all with sound |
| [`motion/sfx`](motion/sfx) | Stand-alone WAV sound effects (stereo, 44.1 kHz) |
| [`motion/remotion`](motion/remotion) | Full Remotion 4 source: compositions, fonts, SFX generator |
| [`docs`](docs) | Brand guidelines, Canva setup, motion guide |

## 🎨 Color

<table>
  <tr>
    <td align="center"><img src="brand/color/swatch-polos-tinta-malam.png" width="72" alt="#0F1226"></td>
    <td align="center"><img src="brand/color/swatch-polos-kilat-kuning.png" width="72" alt="#FFD60A"></td>
    <td align="center"><img src="brand/color/swatch-polos-sorot-magenta.png" width="72" alt="#E0147A"></td>
    <td align="center"><img src="brand/color/swatch-polos-layar-putih.png" width="72" alt="#F8F7FC"></td>
    <td align="center"><img src="brand/color/swatch-polos-abu-bayangan.png" width="72" alt="#5A5E78"></td>
  </tr>
  <tr>
    <td align="center"><b>Tinta Malam</b><br><code>#0F1226</code><br><sub>Primary: dark bg, dark text</sub></td>
    <td align="center"><b>Kilat Kuning</b><br><code>#FFD60A</code><br><sub>Primary: icons, buttons, markers</sub></td>
    <td align="center"><b>Sorot Magenta</b><br><code>#E0147A</code><br><sub>Accent: one surprise per view</sub></td>
    <td align="center"><b>Layar Putih</b><br><code>#F8F7FC</code><br><sub>Light background</sub></td>
    <td align="center"><b>Abu Bayangan</b><br><code>#5A5E78</code><br><sub>Supporting text on Layar Putih</sub></td>
  </tr>
</table>

```css
:root {
  --kila-ink:     #0F1226; /* Tinta Malam */
  --kila-yellow:  #FFD60A; /* Kilat Kuning */
  --kila-magenta: #E0147A; /* Sorot Magenta */
  --kila-white:   #F8F7FC; /* Layar Putih */
  --kila-grey:    #5A5E78; /* Abu Bayangan */
}
```

**Contrast rules:** yellow text is **never** on white, grey text is **never** on Tinta Malam, and magenta is only for large bold text, shapes or icons.

## 🔤 Typography

| Role | Font | Style |
| --- | --- | --- |
| Headings | **Bricolage Grotesque** | Bold, all lowercase |
| Body | **Inter** | Regular / Medium |
| Technical | **JetBrains Mono** | Regular |

All free via Google Fonts (SIL OFL). Canva usually has them built in.

## 🚀 Quick start

### Just need the assets?

Download the repo (**Code → Download ZIP**) or grab a zip from [Releases](https://github.com/kilashits/kilashits-brand-kit/releases), then:

- **Canva:** add colors by hex in *Brand Kit*, upload files from `brand/svg` through *Uploads*. Details in [`docs/canva-guide.md`](docs/canva-guide.md).
- **Web:** use the SVG logos and favicons.

  ```html
  <link rel="icon" href="brand/logo/favicon-32.png" sizes="32x32">
  <link rel="icon" href="brand/logo/favicon-512.png" sizes="512x512">
  <img src="brand/svg/logo-horizontal-untuk-latar-terang.svg" alt="Kilashits" height="40">
  ```

- **Video editor:** drop a video from `motion/video` onto your timeline. Use `motion/sfx/*.wav` at 0:00 if you want to replace the audio.

### Want to edit or re-render the motion?

```bash
cd motion/remotion
npm install
npm run dev                 # open Remotion Studio
npm run render:outro-vertical
```

Requires Node ≥ 20.19. Outputs land in `motion/remotion/out/`.

| Composition | Size | Length | Notes |
| --- | --- | --- | --- |
| `LogoDark` | 1920×1080 | 5 s | Tinta Malam background |
| `LogoTransparentWhite` | 1920×1080 | 5 s | Alpha, white text (for dark backgrounds) |
| `LogoTransparentInk` | 1920×1080 | 5 s | Alpha, dark text (for light backgrounds) |
| `PhoneDark` | 1080×1350 | 7 s | 4:5 |
| `PhoneTransparent` | 1080×1350 | 7 s | Alpha, works on any background |
| `OutroVertical` | 1080×1920 | 6 s | Kilat Kuning, Reels / TikTok / Shorts |
| `OutroWide` | 1920×1080 | 6 s | Kilat Kuning, YouTube / slides |

Transparent render (WebM + alpha):

```bash
npx remotion render LogoTransparentWhite out/logo.webm \
  --codec=vp8 --audio-codec=opus --image-format=png --pixel-format=yuva420p
```

More in [`docs/motion-guide.md`](docs/motion-guide.md).

## 🔊 Sound

Every video ships with sound effects that were **synthesized with code**, with no third-party samples:

- **Logo:** rising whoosh → lightning zap → pentatonic tick per letter → sparkle sweep → closing ding
- **Phone:** whoosh-in → UI clicks → spotlight on → panning sweep → landing, play, light wave
- **Outro:** light ribbon → zap → pop per word → magenta line → button click → C-E-G success chime

Levels sit around −21 dBFS RMS with peaks near −3 dBFS and no clipping. Want to tweak a sound? Edit [`sfx-generator.py`](motion/remotion/sfx-generator.py) (event time = frame / 30) and run `npm run sfx` (needs `pip install -r requirements.txt`).

## 📌 Good to know

- **Transparent WebM** (VP8 + alpha, Opus audio) plays in Chrome, Firefox, Edge, DaVinci Resolve and OBS. Support in Premiere, CapCut and Canva depends on the version and is **untested**. Built-in players often show a black background; that's not a bug.
- **`brand/board-reference`** is AI-generated and has small typos (e.g. "Tinta Maranuh"). Use the hex codes above, not the text in the images.
- **`@3x` files in `brand/decorative`** are upscaled, not sharper. Service cards, package cards, the CTA button and checkmarks are still raster only.
- The **vertical logo** and **one-color white logo** are PNG only for now. For large print, vector versions of these are not available yet.

## 🗂️ Repo structure

```text
kilashits-brand-kit/
├── brand/
│   ├── logo/                 PNG logos, app icon, favicons
│   ├── svg/                  vector assets
│   ├── color/                swatches
│   ├── decorative/           illustrations, cards, icons, CTA
│   └── board-reference/      AI-generated board slices (reference only)
├── motion/
│   ├── video/                MP4 + transparent WebM (with sound)
│   ├── sfx/                  WAV sound effects
│   └── remotion/             Remotion 4 source (src/, public/, sfx-generator.py)
├── docs/                     guides + README previews
├── LICENSE                   MIT
└── NOTICE.md                 third-party licenses & credits
```

## 🤝 Contributing

Found a typo, a broken file or want to add a vector version of a raster asset? Issues and PRs are welcome. Please run `npm run lint` in `motion/remotion` before opening a PR that touches the source.

## 📄 License

Released under the [MIT License](LICENSE) © 2026 Kilashits.

Fonts are under the SIL OFL 1.1, and [Remotion](https://www.remotion.dev/docs/license) has its own license terms. MIT does not grant trademark rights to the Kilashits name or logo. See [`NOTICE.md`](NOTICE.md).

<div align="center">
<br>
<sub>Made with ⚡ by <a href="https://github.com/kilashits">Kilashits</a></sub>
</div>
