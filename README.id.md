<div align="center">

<img src="docs/preview/banner.png" alt="Kilashits brand kit + motion pack" width="100%">

<br>

**⚡ Semua yang kamu butuhkan supaya konten tampil (dan terdengar) seperti Kilashits.**
<br>
Logo, warna, tipografi, aset vektor, dan motion siap pakai lengkap dengan sound effect hasil sintesis.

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
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-E0147A?style=flat-square&labelColor=0F1226)](#-berkontribusi)

[English](README.md) · **Bahasa Indonesia**

</div>

---

## ✨ Preview motion

Dirender langsung dari sumber Remotion di repo ini. Klik judulnya untuk MP4 lengkap **dengan suara**.

<table align="center">
  <tr>
    <td align="center" valign="bottom">
      <img src="docs/preview/logo-motion.gif" alt="Motion logo" width="360"><br>
      <a href="motion/video/kilashits-logo-motion-latar-gelap.mp4"><b>Logo</b></a> · 16:9 · 5 dtk
    </td>
    <td align="center" valign="bottom">
      <img src="docs/preview/phone-motion.gif" alt="Motion ponsel" width="240"><br>
      <a href="motion/video/kilashits-ponsel-motion-latar-gelap.mp4"><b>Ponsel</b></a> · 4:5 · 7 dtk
    </td>
    <td align="center" valign="bottom">
      <img src="docs/preview/outro-motion.gif" alt="Motion outro" width="170"><br>
      <a href="motion/video/kilashits-outro-9x16.mp4"><b>Outro</b></a> · 9:16 · 6 dtk
    </td>
  </tr>
</table>

> Preview GIF sengaja tanpa suara dan fps rendah. File MP4 dan WebM di [`motion/video`](motion/video) sudah berisi sound effect.

## 📦 Isi repo

| Folder | Isinya |
| --- | --- |
| [`brand/logo`](brand/logo) | Logo PNG transparan (horizontal, vertikal, ikon, satu warna), app icon, foto profil, favicon |
| [`brand/svg`](brand/svg) | Logo vektor, ikon "k", app icon, foto profil, ikon garis, kilau, ilustrasi (bisa diwarnai ulang di Canva) |
| [`brand/color`](brand/color) | Swatch warna, polos dan berlabel |
| [`brand/decorative`](brand/decorative) | Ilustrasi ponsel + berkas cahaya, lampu sorot, kartu layanan, kartu paket, tombol CTA, ceklis |
| [`brand/board-reference`](brand/board-reference) | Potongan brand board, **hanya referensi** (hasil AI, lihat [catatan](#-perlu-diketahui)) |
| [`motion/video`](motion/video) | 4 MP4 + 3 WebM transparan, semuanya bersuara |
| [`motion/sfx`](motion/sfx) | Sound effect WAV terpisah (stereo, 44,1 kHz) |
| [`motion/remotion`](motion/remotion) | Sumber lengkap Remotion 4: komposisi, font, generator SFX |
| [`docs`](docs) | Panduan brand, panduan Canva, panduan motion |

## 🎨 Warna

<table>
  <tr>
    <td align="center"><img src="brand/color/swatch-polos-tinta-malam.png" width="72" alt="#0F1226"></td>
    <td align="center"><img src="brand/color/swatch-polos-kilat-kuning.png" width="72" alt="#FFD60A"></td>
    <td align="center"><img src="brand/color/swatch-polos-sorot-magenta.png" width="72" alt="#E0147A"></td>
    <td align="center"><img src="brand/color/swatch-polos-layar-putih.png" width="72" alt="#F8F7FC"></td>
    <td align="center"><img src="brand/color/swatch-polos-abu-bayangan.png" width="72" alt="#5A5E78"></td>
  </tr>
  <tr>
    <td align="center"><b>Tinta Malam</b><br><code>#0F1226</code><br><sub>Utama: latar gelap, teks gelap</sub></td>
    <td align="center"><b>Kilat Kuning</b><br><code>#FFD60A</code><br><sub>Utama: ikon, tombol, penanda</sub></td>
    <td align="center"><b>Sorot Magenta</b><br><code>#E0147A</code><br><sub>Aksen: 1 elemen kejutan per tampilan</sub></td>
    <td align="center"><b>Layar Putih</b><br><code>#F8F7FC</code><br><sub>Latar terang</sub></td>
    <td align="center"><b>Abu Bayangan</b><br><code>#5A5E78</code><br><sub>Teks pendukung di atas Layar Putih</sub></td>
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

**Aturan kontras:** teks kuning **dilarang** di atas putih, teks abu **dilarang** di atas Tinta Malam, dan magenta hanya untuk teks besar dan tebal, bentuk, atau ikon.

## 🔤 Tipografi

| Peran | Font | Gaya |
| --- | --- | --- |
| Judul | **Bricolage Grotesque** | Bold, huruf kecil semua |
| Isi | **Inter** | Regular / Medium |
| Teknis | **JetBrains Mono** | Regular |

Semuanya gratis lewat Google Fonts (SIL OFL). Di Canva biasanya sudah tersedia.

## 🚀 Mulai cepat

### Hanya butuh asetnya?

Unduh repo (**Code → Download ZIP**) atau ambil zip dari [Releases](https://github.com/kilashits/kilashits-brand-kit/releases), lalu:

- **Canva:** masukkan warna lewat kode hex di *Brand Kit*, unggah file dari `brand/svg` lewat *Uploads*. Detailnya di [`docs/canva-guide.md`](docs/canva-guide.md) (bahasa Inggris).
- **Web:** pakai logo SVG dan favicon.

  ```html
  <link rel="icon" href="brand/logo/favicon-32.png" sizes="32x32">
  <link rel="icon" href="brand/logo/favicon-512.png" sizes="512x512">
  <img src="brand/svg/logo-horizontal-untuk-latar-terang.svg" alt="Kilashits" height="40">
  ```

- **Editor video:** taruh video dari `motion/video` ke timeline. Pakai `motion/sfx/*.wav` di detik 0 kalau ingin mengganti suaranya.

### Mau edit atau render ulang motion-nya?

```bash
cd motion/remotion
npm install
npm run dev                 # buka Remotion Studio
npm run render:outro-vertical
```

Butuh Node ≥ 20.19. Hasil render masuk ke `motion/remotion/out/`.

| Komposisi | Ukuran | Durasi | Catatan |
| --- | --- | --- | --- |
| `LogoDark` | 1920×1080 | 5 dtk | Latar Tinta Malam |
| `LogoTransparentWhite` | 1920×1080 | 5 dtk | Alpha, teks putih (untuk latar gelap) |
| `LogoTransparentInk` | 1920×1080 | 5 dtk | Alpha, teks gelap (untuk latar terang) |
| `PhoneDark` | 1080×1350 | 7 dtk | 4:5 |
| `PhoneTransparent` | 1080×1350 | 7 dtk | Alpha, bisa di latar apa saja |
| `OutroVertical` | 1080×1920 | 6 dtk | Kilat Kuning, Reels / TikTok / Shorts |
| `OutroWide` | 1920×1080 | 6 dtk | Kilat Kuning, YouTube / slide |

Render transparan (WebM + alpha):

```bash
npx remotion render LogoTransparentWhite out/logo.webm \
  --codec=vp8 --audio-codec=opus --image-format=png --pixel-format=yuva420p
```

Selengkapnya di [`docs/motion-guide.md`](docs/motion-guide.md) (bahasa Inggris).

## 🔊 Suara

Setiap video membawa sound effect yang **disintesis dengan kode**, tanpa sampel pihak lain:

- **Logo:** whoosh naik → zap kilat → ketikan nada pentatonik per huruf → kilau menyapu → ding penutup
- **Ponsel:** whoosh masuk → klik baris UI → lampu sorot menyala → sapuan panning → mendarat, play, gelombang cahaya
- **Outro:** pita cahaya → zap → pop per kata → garis magenta → klik tombol → chime sukses C-E-G

Level sekitar −21 dBFS RMS dengan puncak sekitar −3 dBFS dan tanpa clipping. Mau mengubah suaranya? Edit [`sfx-generator.py`](motion/remotion/sfx-generator.py) (waktu kejadian = nomor frame / 30) lalu jalankan `npm run sfx` (butuh `pip install -r requirements.txt`).

## 📌 Perlu diketahui

- **WebM transparan** (VP8 + alpha, audio Opus) terbaca di Chrome, Firefox, Edge, DaVinci Resolve, dan OBS. Dukungan di Premiere, CapCut, dan Canva tergantung versi dan **belum diuji**. Pemutar bawaan sering menampilkan latar hitam; itu bukan bug.
- **`brand/board-reference`** hasil AI dan ada typo kecil (mis. "Tinta Maranuh"). Pakai kode hex di atas, jangan teks di dalam gambar.
- **File `@3x` di `brand/decorative`** hanya diperbesar, bukan lebih tajam. Kartu layanan, kartu paket, tombol CTA, dan ceklis masih berupa raster.
- **Logo vertikal** dan **logo satu warna putih** baru tersedia dalam PNG. Untuk cetak besar, versi vektornya belum tersedia.

## 🗂️ Struktur repo

```text
kilashits-brand-kit/
├── brand/
│   ├── logo/                 logo PNG, app icon, favicon
│   ├── svg/                  aset vektor
│   ├── color/                swatch warna
│   ├── decorative/           ilustrasi, kartu, ikon, CTA
│   └── board-reference/      potongan board hasil AI (referensi saja)
├── motion/
│   ├── video/                MP4 + WebM transparan (bersuara)
│   ├── sfx/                  sound effect WAV
│   └── remotion/             sumber Remotion 4 (src/, public/, sfx-generator.py)
├── docs/                     panduan + gambar preview README
├── LICENSE                   MIT
└── NOTICE.md                 lisensi pihak ketiga & kredit
```

## 🤝 Berkontribusi

Menemukan typo, file rusak, atau ingin menambahkan versi vektor dari aset raster? Issue dan PR sangat diterima. Jalankan `npm run lint` di `motion/remotion` sebelum membuka PR yang menyentuh kode sumber.

## 📄 Lisensi

Dirilis dengan [Lisensi MIT](LICENSE) © 2026 Kilashits.

Font memakai SIL OFL 1.1, dan [Remotion](https://www.remotion.dev/docs/license) punya ketentuan lisensinya sendiri. MIT tidak memberi hak merek atas nama maupun logo Kilashits. Lihat [`NOTICE.md`](NOTICE.md).

<div align="center">
<br>
<sub>Dibuat dengan ⚡ oleh <a href="https://github.com/kilashits">Kilashits</a></sub>
</div>
