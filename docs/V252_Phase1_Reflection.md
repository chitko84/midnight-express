# Midnight Express V25.2.0-dev.3 — Phase 1 continuation (partial)
Not release-ready. No scope expansion or major version change.

## Source and regression
- Actual extracted dev.2 project reopened. Previous Batch 01 patch: 18 ZIP entries, CRC pass, every entry matched extracted source CRC.
- Baseline 420/420 Node tests passed, Node 22.16.0.
- Separate working copy; all 3,553 existing files retained, no inherited asset or preview modified.
- 7 existing files modified (package metadata, game HTML, README, 3 renderer/manifest modules, 1 test).
- 3 additional regression tests passed; final 423/423, no failures/skips. Existing Batch 01 test adapted to allow manifest growth and to expect legacy fallback for the two still unfinished realities; original Corrupted assertions retained.
- npm run check passed. Nine actual sampled local HTTP responses matched source bytes.
- Fresh Playwright test blocked by missing Chromium executable in this environment (previous builds reported administrator navigation restriction); no live interactive playthrough, FPS or visual alignment certification.

## Actual artwork
- One new standalone AI-assisted Reflection World Vestibule painting (native 2172×724, 3:1). Original master PNG preserved; 960×320, 1920×640 and 2172×724 JPEG runtime exports; no upscaling.
- Manifest selects the painting for room 1, reflection, all presets, both full and standard editions; legacy toggle retained. Cool lamp palette, independently clipped moving mirror glints with reduced-motion guard; outdoor scenery/rain overlay suppressed for Reflection only. Shared separate props at original coordinates.
- Two unwanted generated posters were rejected; not included, not artwork or verification evidence. Forgotten and Memory retain inherited backgrounds.
- Actual painted coverage: Vestibule 3/5, entire game 3/175. Remaining 172 variants need painted production/refinement, including 2 remaining Vestibule realities. Existing painted assets require final live alignment/occlusion checks. Full cutout layers and native 4K detail remain unfulfilled.
- Other five completion phases remain outstanding. No save schema, game geometry, story or enemy behaviour changed.

## Installation
Cumulative patch is for V25.2.0-dev.1 or dev.2 (standard or full source); back up saves, stop server, extract into existing game directory, overwrite changed files. It includes the earlier Batch 01 patch plus Phase 1 continuation. The distribution flag file is not replaced, preserving installed optional texture-pack status. Start Windows launcher with Node 18+, then http://localhost:4173. No new standalone full game archive in this incremental delivery.

## Local acceptance
Enable Premium and illustrated artwork. Reach Vestibule, select Reflection World through existing gameplay. Check glints, room geometry, props, shadows, floor contact, reflection sprite and flashlight. Check Ordinary and Corrupted remain correct, Forgotten and Memory still use legacy, all five quality settings, reduced motion, legacy toggle, and save/reload. Record genuine screenshots, FPS and any visual overlaps. Do not infer live quality from mocked canvas tests.
