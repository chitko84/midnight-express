# Midnight Express V25.2.0-dev.1 — Verification and limitations
Classification: incomplete development build. Not a verified public release.

## Source foundation
- Six V25.1 source archives independently checked with ZIP CRC: all passed.
- 3,526 unique archived files; all matched extracted V25.1 files by size and CRC.
- V25.1 baseline: 411/411 Node tests passed (Node 22.16.0).
- Separate V25.2 directory. No original archive or source file edited.
- Final regression: 416/416, including 5 new V25.2 tests (source/model/mock canvas).
- `npm run check`: passed. Seven sampled HTTP resources returned 200, bytes matched source.
- Live browser test: Page.goto: net::ERR_BLOCKED_BY_ADMINISTRATOR at http://localhost:4173/
Call log:
  - navigating to "http://localhost:4173/", waiting until "load". No workaround attempted.
- No genuine screenshots, interactive campaign/ending completion, physical-device FPS, or live storage verification.

## Actual integrated artwork
- One new AI-assisted painted Ordinary Reality Vestibule background (room 1). Native master 2172×724, 3:1. Runtime low 960×320, medium 1920×640, high/ultra/maximum use the 2172×724 native export. No 4K/8K claim and no upscaling. Master and derivatives provided. Existing collision and object coordinates unchanged; rain and lamp overlays aligned to painted scene, but full visual alignment unverified. Static objects drawn by inherited renderer may not perfectly align with the painted cabinet/luggage.
- One hand-authored SVG-derived Moss Conductor sheet, 1024×1152, 128×192 cells, 8 columns × 6 rows, authored motion across rows, not semi-realistic painted art. Original generation script included. Attack pose has limited motion variation; live visual QA unavailable.
- Two automatically generated marketing/presentation boards in the conversation contain invented completion figures. They are explicitly excluded; they are not game screenshots, test results or assets.
- Existing V25.1 new vector backgrounds (10), original-outfit sheets (8), and all prior assets preserved.
- No new outfit sheets, portraits, full cinematics, soundtrack, or complete ending levels in V25.2.
- Cumulative coverage: 11/175 new environment variants across 3/35 rooms (only one new painted background); 8/224 newly authored avatar/outfit combinations from V25.1 only; 1/39 new creature sheets. 164 remaining variants, 32 other rooms, 216 remaining outfit combinations and 38 remaining creatures require new artwork; all prior vector assets require premium visual refinement.

## Actual code changes
- `artwork-v252.mjs`: complete manifest inventory for 175 environments × four texture tiers, 224 avatar/outfit combinations, 39 entities. Inherited paths labelled honestly, with new asset overrides and package fallback.
- `art-v7.mjs`: manifest-based selection, native dimension cache accounting, fallback to inherited art, painted-scene lamp and rain overlay, phase-local player frame clocks, matching fitted reflection sprite, Moss Conductor row/cell integration, attack cue mapped to existing cooldown.
- `game.mjs`: injury pose connected to actual injury event and recovery mapped to incapacitation state instead of camera shake. No persistence schema or story definitions changed.
- Full layered artwork, premium props, animations, actual FPS, audio and endings remain incomplete.

## Manual testing
Back up saves. Extract standard package or all six source parts into a fresh directory; run START WINDOWS.bat with Node 18+; open localhost:4173. Enable Premium art and illustrated artwork in settings. Reach Vestibule via normal gameplay, inspect new background at every preset, switch reality and compare legacy fallback. Reach Forgotten Vestibule and encounter Moss Conductor; observe patrol, hunt, attack and retreat, compare legacy toggle. Test pause/resume, reflection outfit consistency, injury/recovery, input, save export/import and existing campaign. Record OS, hardware, browser, measured FPS/frame times, screenshots, errors. Never infer live performance from source tests.
