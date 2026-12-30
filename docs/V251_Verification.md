# Midnight Express V25.1 — Ultra HD graphics development build

**Version 25.1.0-dev.1; partial implementation. Not public-release ready.**

## Foundation
- Actual V25 5-part archives: CRC passed; 3,448 unique archived paths matched the extracted source by size and CRC. Baseline: 402/402 automated tests.
- Separate V25.1 directory, all original 3,448 paths retained. All 3,157 inherited assets and preview paths retain matching size and CRC; no inherited artwork overwritten. Save schema and content definitions are unchanged.
- New 9 tests, total 411/411 passing on Node 22.16.0. Syntax check passed. These are source/model and mocked canvas tests, not genuine playthroughs.

## Implemented
- Display-aware 2:1 canvas sizing, device pixel ratio, 50/75/100/125/150% internal render scale, bounded allocation (maximum 5760 × 2880); Low, Medium, High, Ultra, Maximum selection; adaptive graphics cap and reduced internal scale under slow frame averages. Native display resolution is capped by preset and memory limits; not unconditional.
- Smooth image filtering and CSS display scaling for refined art, explicit legacy/pixel-art toggle. Pointer hit testing rejects letterboxed regions and preserves logical 960 × 480 coordinate mapping. Fallback drawing scales and zooms with the main renderer. Same saved camera coordinates and game world.
- Two locations (0 Passenger carriage, 9 Blackwater departure station), five reality variants each. Ten newly authored vector illustrations; four direct rasterisations per variant (960×320, 1920×640, 3840×1280, 7680×2560). These are scalable vector artworks, not native photorealistic/painted illustrations or enlarged V24 art. Shapes, palettes, gradients and scene-specific details are authored using original SVG geometry. Reality differentiation includes palette and authored details, not comprehensive architectural redesign. New artwork selects automatically where available and falls back to inherited artwork on failure; independent animated scenery/window layer for the passenger carriage, subtle foreground atmosphere in both new locations. All other locations continue to use inherited V24 assets.
- Eight new illustrated Original-outfit sprite sheets, 1024×3072 with 128×256 cells and 12 existing pose rows; stylised vector art, not full semi-realistic painting. 66 populated frame slots per sheet. Preserve existing identities and gameplay-state mapping. New sheets are selected automatically for Original outfits. Other 216 combinations keep inherited fitted V24 sheets. Some poses remain visually similar; no all-frame or physical-device review.
- Refined HUD panel styling and improved portrait filtering; no full interface rebuild. Ending canvas uses new resolution logic but five standalone levels remain incomplete.
- No new creature redraws, music production, cinematic sequence overhaul, transactional cross-store rewrite or gameplay progression changes in this build.

## Real testing limitation
Five selected local HTTP resources matched on-disk bytes: game.html, src/game.mjs, src/display-v251.mjs, two new backgrounds. A permitted Chromium attempt at the normal local address returned net::ERR_BLOCKED_BY_ADMINISTRATOR; no policy bypass. No actual browser screenshot, live FPS, animation cadence measurement, end-to-end campaign, physical-device compatibility or real browser save validation is claimed.
Artwork previews are raster asset contact sheets, NOT gameplay captures.
Actual FPS and frame-time targets remain unverified. 400 MB standard-package target is measured on the compressed archive, not on disk or in memory.

## Install / verify
Back up existing saves via Manage Saves → Export JSON, keep the same browser and localhost origin. Stop the previous server. Extract the standard package to a fresh folder. Node.js 18+ required; double-click START WINDOWS.bat or run npm start and open http://localhost:4173. Use Settings → V25.1 illustrated artwork, Refined artwork, Smooth high-DPI texture filtering, Graphics preset, Internal render scale and Camera zoom. For new artwork start a new journey (Blackwater station) or visit passenger carriage, select Original outfit. High-quality new backgrounds are included in the standard player edition; optional pack restores inherited High/Ultra and new Ultra background files. Full source includes all optional content already. Extract all optional parts together before launching. Do not install optional pack Part 1 alone. Complete source: npm test and npm run check.

For local acceptance: verify both locations in five realities and all five presets; test high-DPI and zoom at 100% and 150%; test letterbox pointer interactions, touch and controller, all eight avatars and non-Original outfit fallback; test cold loading and missing asset fallback; record hardware and FPS/frame times, memory and actual game screenshots. Follow inherited V24 manual checklist for full campaign, endings and save validation. Preserve previous approved requirements; no public upload.
