# Midnight Express V25.2 accelerated dev.11 — implementation and verification

Classification: **development build; not a public release**. Original V25.2 dev.1–dev.10 content retained. Reconstructed from the six V25.2 foundation archives and the dev.10 cumulative patch; all seven passed ZIP CRC verification. The baseline run reproduced 468/468 passing Node tests. This batch adds 12 tests (480/480 passed, zero skipped or failed). All syntax checks in `npm run check` passed.

## Delivered changes

- Ten individually authored transparent architectural SVG detail layers: rooms 18, 19, 20, 21, 22, 24, 25, 27, 28 and 29. These extend detail-layer coverage from 15 to 25 locations (125 of 175 room/reality combinations), retaining existing background and interaction coordinates. They are not standalone paintings. The seven previously integrated standalone paintings remain unchanged.
- Eight new stylized vector creature sheets: Hollow Ticket, Bell-Eater, Unwritten, Night Porter, Sleepless, Crawling Shadow, Rustbound, Iron Sentinel. Each 1024 × 1152 atlas has 48 clipped 128 × 192 frame slots, with phase-specific articulated movement. 384 new frame slots; 13/39 creatures have newly authored sheets cumulatively. No enemy AI identity/behaviour changes. All 39 existing profiles retained.
- Seven new conversation portrait sheets (Lena, Conductor, Passenger 07, Madame Evelyn, Thomas, Nurse Clara, Stranger), eight 384 × 480 expressions each; 56 new expression slots, 80 cumulatively across ten characters. Stylized vector illustration, not semi-realistic paintings. Legacy fallback remains available.
- Eight Original outfit avatar sheet variants add hand seams and eye highlights at the established 128 × 256 frame dimensions. Default game setting selects refined Original variants, with existing asset fallback while loading or on failure. Modular outfits remain unchanged. These are small anatomical-detail refinements, not full anatomy redraws.
- All five endings now require three location-specific evidence interactions in the second walkable stage for new or unfinished UI runs. Each uses unique ordered anchors and saved `trail252` progress. Existing completed endings skip the new trail. Tests exercise all five eligible endings, simulate movement to the anchors, validate save export/import and reward recording. Existing campaign positions and story data remain unchanged. Duration targets and standalone ending acceptance remain unverified. Model-level tests are not an interactive playthrough.
- Added ending-specific synthesized collection cues and walk sounds in ending scenes. Hardened synchronous and asynchronous soundtrack playback failure handling and cooldowns. Restart recap transitions on changing scenes; reduced-motion mode respected. No new cinematic paintings or orchestral recordings.
- Fixed stage-two movement bounds (previously the avatar could walk into the invisible first-stage lane); prevent gamepad focus navigation stealing movement from the ending canvas; guard gamepad enumeration errors.

## Evidence and integrity

- 4,077 baseline file paths retained; 3,737 inherited asset/preview file hashes unchanged. 12 inherited files modified, 38 files added before adding this report and logs. `src/story.mjs` and `src/save-system.mjs` unchanged byte-for-byte. No inherited test assertions removed. Two tests appended to the inherited progression test file and ten new tests in `tests/accelerated-dev11.test.mjs`.
- 33 new production SVGs parsed and rasterised with CairoSVG. Representative creature and portrait frames inspected. Native vector detail is still simplified; some anatomy/pose proportions and artistic quality require further refinement.
- 41 HTTP resources verified byte-for-byte against the local server. Browser navigation blocked with `net::ERR_BLOCKED_BY_ADMINISTRATOR`; no live gameplay, FPS, physical device or interactive save-interruption evidence was obtained.
- Complete premium production and release readiness are not established. All prior requirements remain outstanding until individually accepted. No scope expansion or automatic publication.

## Remaining work

168 standalone painted environment variants, further native detail and layered composition; full-body character anatomy, all outfit refinements, remaining 26 creature redraws and improved animations; further portrait artistic refinement, full ending levels and actual 5–10 minute playtime checks; cinematic illustration/audio production; real gameplay/device/save testing and performance; final release acceptance and documentation. Existing inherited game content remains available while premium artwork production continues.

## Installation

Back up saves, stop the existing server, and extract the cumulative ZIP into an existing V25.2 installation (dev.1–dev.10), allowing file replacement. This is a cumulative update, not a standalone installation. Launch `START WINDOWS.bat` and use the existing localhost address. Node.js 18 or later. Existing optional texture packs remain compatible.
