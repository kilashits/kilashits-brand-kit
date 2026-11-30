# Changelog

All notable changes to this project are documented here.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versioning follows [SemVer](https://semver.org/).

## [1.0.0] - 2026-12-01

### Added
- **Brand kit v1.0**: transparent PNG logos (horizontal, vertical, icon, one-color), app icon, profile photo, favicons, color swatches.
- **Vector assets**: horizontal logos, "k" icons, app icon, profile photo, line icons, sparkle, redrawn phone and spotlight illustrations (SVG).
- **Decorative elements**: service cards, package cards, CTA button, checkmarks (raster).
- **Motion pack** (Remotion 4): logo, phone and outro animations in 7 compositions, with synthesized sound effects.
- **Videos**: 4 MP4 (with audio) and 3 transparent WebM (VP8 + alpha, Opus audio).
- **SFX**: `logo.wav`, `phone.wav`, `outro.wav`, generated from code (`sfx-generator.py`), no third-party samples.
- Docs for brand guidelines, Canva setup and motion rendering.

### Changed (vs. the original delivery zips)
- `sfx-generator.py` now writes to paths relative to the script instead of a hard-coded absolute path.
- `package.json`: license set to MIT, added project metadata and per-composition render scripts.
- Removed the nested `.git` directory from the Remotion source.
