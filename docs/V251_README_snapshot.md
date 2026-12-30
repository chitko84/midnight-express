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

---
## V25 history

# Midnight Express V25 — Development build 25.0.0-dev.1

## Classification
Partial implementation; not a release candidate or verified public release. No public upload.
The approved 150 requirements, 25 creative decisions and 20 technical decisions remain the target.
The original four V24 archives were extracted separately: all CRC checks passed, 3,435 unique entries, 1,083,315,289 uncompressed bytes. No original archive was modified.
Baseline 397/397; final 402/402 (5 added tests). Syntax checks passed. Tests are source/model checks, not player playthroughs.

## Delivered changes
- Lifetime profile snapshots travel with the save envelope and are merged when scanning legacy slots and exporting backups. IndexedDB saves and prior-slot recovery copies are written in the same saves-store transaction; local fallback writes include profile data in the same record. Standalone profile mirror still exists. Global profile atomicity across all slots/stores, concurrent tabs and browser crashes are not verified.
- Reject invalid snapshots and older timestamped writes, keep previous valid slot snapshots, recover corrupt primary records, remove prior snapshot on slot deletion. Equal timestamps and competing-tab races need further testing.
- Arrival sequences: save button, save unfinished arrival on visibility/page hide, held input activity accounting, guarded controller polling, improved focus/touch layouts. Existing five ending routes and scripts preserved. Not five newly built standalone levels.
- Adaptive graphics uses uncapped frame delta instead of capped simulation delta; reduced-motion camera snaps rather than easing. Optional texture pack flag maps unavailable High/Ultra background files to Medium in standard edition. All original assets stay in full source.
- No new premium gameplay illustration, soundtrack, full cinematic rebuild, or creature redraw was produced. Concept boards are not integrated assets. No new campaign chapters, avatars, outfits, ending pathways or entities.

## Evidence
See V25_logs. Node 22.16.0. HTTP checks returned six matching resources. Browser navigation attempted on http://localhost:4173/game.html and blocked by administrator policy; no bypass attempted. No live campaign playthrough, physical device testing, measured FPS or genuine playtime. Existing source/model preservation is not release certification.

## Installation and local acceptance
Back up each existing slot using Manage Saves -> Export JSON, plus lifetime profile. Use the same browser and localhost origin; stop the previous server. Extract all full-source parts to the SAME new folder, or extract the standard edition alone. Install Node.js 18+ if required. Double-click START WINDOWS.bat or run npm start; open http://localhost:4173. Full source: npm test; npm run check. Standard package intentionally excludes tests/development files and optional High/Ultra V24 backgrounds; Low/Medium gameplay remains available, High/Ultra effects may still run with Medium background. Optional pack restores original high/ultra backgrounds and enables their selection. It is inherited V24 artwork, not newly illustrated premium V25 art.

For actual acceptance: follow docs/V24_Manual_Acceptance.md using copies of saves. Start each of the three difficulty modes; complete ten chapters and all five legitimately eligible endings; verify 60 achievements, three NG+ modes, all 25 discoveries, all outfit combinations and entities. Test actual browser storage interruption, quota, multiple tabs, deletion, migration, backup and reload. Run on Windows, desktop browser, Android, iOS and a controller. Record exact hardware/browser, screenshots, elapsed gameplay, FPS/frame times, memory, startup and scene-transition durations. Compare against baseline using identical scenarios. Record failures and stop release approval if blockers remain.

Content warning: psychological horror, supernatural imagery, sudden sounds and flashing effects; use available accessibility settings. No account or paid infrastructure required. Assets and dependency redistribution/licensing audit is incomplete. Do not publish until approved acceptance gates and licence review are satisfied.

---
## Previous version history

# Midnight Express V24 — Premium Artwork, Polish and Optimisation

Partial quality-improvement development release based on the verified V23 source. All ten chapters, five endings, 60 achievements, three New Game+ modes and original assets remain. Adds secondary background artwork passes and distinct texture tiers, fitted avatar/outfit sprites, refined creature and expression artwork, continuous movement in the existing renderer for ending sequences, focused profile recovery, responsive styling and late-room footsteps.

## Run
Node.js 18+; extract the archive and run `START WINDOWS.bat` or `npm start`. Open `http://localhost:4173`. Stop earlier servers first. Back up V23 JSON saves and retain the same browser/origin. Settings → V24 refined artwork toggles the new active renderer assets. `npm test` and `npm run check` for verification.

## Acceptance
397 automated tests passed; live Chromium navigation blocked by administrator policy. Not a release candidate. Full premium illustrated redraw, substantial cinematic/audio/UI redesign, comprehensive device and live-gameplay verification remain incomplete. See `docs/V24_Requirements_Acceptance.md` and `docs/V24_Verification.md` before interpreting release quality. Original V23 README follows for reference.

---

# Midnight Express V23 — Five Alternative Endings, Achievements & New Game+

Additive offline release built on the verified V22 project. Retains the ten-chapter campaign and original artwork. Introduces five distinct station-based ending sequences, seven character epilogues, 60 local achievement definitions, three New Game+ modes, 25 additional discoveries, six earned outfits, an ending gallery and lifetime statistics.

## Run
Install Node.js 18+ if needed, extract the complete source folder, double-click `START WINDOWS.bat` or run `npm start`; open http://localhost:4173. Export prior important JSON saves before upgrading; use the same browser and origin. The existing controls and manual/automatic save features remain. See docs/V23_Walkthrough.md.

## Verification
`npm test` (385 tests) and `npm run check` passed. Read docs/V23_Requirements_Acceptance.md and docs/V23_Verification.md. Live Chromium navigation was blocked by administrator policy. This is a source-level release with partial acceptance, not a certified public-release build.

## New content
See docs/V23_Ending_Scripts.md, V23_Passenger_Epilogues.md, V23_Achievement_Catalogue.md, V23_New_Game_Plus.md and V23_Save_Migration.md. Original V22 README follows for historical reference.

---

# Midnight Express V22 — Chapter X: The Last Arrival

Additive offline release based on V21. Preserves Chapters I–IX, existing artwork, eight avatars, previous choices, investigation systems and local saves. Adds the final six-act main chapter, three locations, three distinct encounters, 66 evidence definitions, 18 mechanisms, 15 deductions and five tested ending pathways with basic outcome-specific epilogues.

## Run locally
Extract the ZIP. Install Node.js 18+ if needed. Double-click `START WINDOWS.bat` or run `npm start`; open `http://localhost:4173`. Export a V21 JSON backup before upgrading and retain the same browser/origin. K = campaign, B = final case, E = interact, P = puzzles, M = realities, I = inventory, F = flashlight, Esc = pause/save. Chapter X follows Chapter IX completion.

## Verification and limitations
365 automated tests passed. Run `npm test` and `npm run check`. Chromium aborted due to GPU process failure in this environment; real gameplay duration, mobile/controller, Windows and browser IndexedDB are unverified. Original procedural backgrounds and portraits are not premium illustrated artwork. Expanded endings, achievements and New Game+ remain V23. See `docs/V22_Verification.md` and `docs/V22_Requirements_Acceptance.md`.

## Earlier project notes (preserved)

# Midnight Express V21 — Chapter IX: The Final Conductor

Additive, offline source release based on V20. Preserves Chapters I–VIII and their artwork, previous campaign decisions, avatars, investigation systems and local saving. Adds Chapter IX, Alistair Wycliffe, Harrow, Ashbourne, three rooms, the Judgment interface, three distinct encounters, and three persistent final decisions. Chapter X remains locked.

## Run locally

Extract the ZIP and double-click `START WINDOWS.bat` on Windows, or install Node.js 18+ and run `npm start`. Open `http://localhost:4173`. No network API or database service is required.

Export a V20 JSON backup before upgrading. Use the same browser and origin for existing local saves. Use K for campaign, E for interaction, B for historical case, P for mechanisms, M for realities, I for inventory, F for flashlight, Esc for pause and save. Chapter IX begins from completed Chapter VIII.

## Verification

347 automated tests passed. Run `npm test` and `npm run check`. Browser navigation remains blocked by administrator policy in the test environment. Human playtime, mobile/controller and live IndexedDB testing are unverified. Native procedural backgrounds are not premium illustrated art; generation failed, and full avatar animation and expression upgrades remain outstanding. See `docs/V21_Requirements_Acceptance.md`, `docs/V21_Verification.md` and `docs/V21_Manual_Acceptance.md`.

## Earlier project notes (preserved)

# Midnight Express V20 — Chapter VIII: Fragments of Memory

Version 20.0.0 | Offline psychological horror adventure | Node 18+

V20 adds three locations, three decision-specific paths within a shared six-act story, 52 records, 15 mechanisms, ten deductions, three persistent memory reconstructions, eight optional mysteries, three creatures, two outfits and four original synthesized tracks. Earlier chapters, eight avatars, 18 total outfits, 29 locations and 33 entity definitions are retained in the expanded source.

## Launch
Extract the complete ZIP. Install Node 18+ if necessary. Double-click START WINDOWS.bat or run `npm start`. Open http://localhost:4173. Stop with STOP WINDOWS.bat or Ctrl+C. No npm dependencies or hosted services for gameplay.

## Controls and progression
A/D or arrows move; Shift run; C crouch; E interact; K campaign journal and memory reconstruction/Temporal Compass; B memory evidence board (earlier Manifest accessible); P mechanism journal; M reality journal; I inventory; F flashlight; Esc pause and save. Complete Chapter VII and select Continue to Chapter VIII. Collect mandatory evidence, solve the mechanisms in sequence, reconstruct scenes and inspect unlocked memory objects. K lists nearby interactions, useful if markers overlap. See the walkthrough and puzzle catalogue in docs.

## Saves
Export a JSON backup before upgrading; use the same browser and localhost origin. Three slots, manual saves, autosaves, recovery and nonpersistent replay retained. Actual browser persistence unverified.

## Verification
`npm test` and `npm run check`. 329 tests passed, 1372 runtime resources checked. Browser navigation blocked. 45–70 minute target unverified. Artwork is a mixture of one illustrated environment and procedural rooms/sprites; not full artistic acceptance. See the 107-requirement acceptance matrix and verification report. No claim of full public-release readiness.
