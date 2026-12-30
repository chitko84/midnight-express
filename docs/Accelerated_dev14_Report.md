# Midnight Express V25.2.0-dev.14 — development update

Classification: development build, not public-release ready. This is a cumulative patch requiring an existing complete V25.2 installation. No previous feature approvals have been revoked.

## Actual implementation
- Ending evidence, challenge and finale controls now guard actions against detached views, replaced journeys and completed runs. Existing objective conditions, stage sequences, story data and rewards are retained.
- Ending puzzle controls now accept controller stick or D-pad navigation, A confirmation and B return to exploration. Held inputs do not automatically confirm subsequent panels. The back-to-exploration action retains partial puzzle state. Touch movement uses a single pointer owner and releases on cancel or focus loss.
- Final arrival completion now displays the asynchronous save result and offers an explicit save retry. An in-memory ending result is not presented as a confirmed persistent save when the write fails.
- Ending gallery and epilogue now select individual 384×480 WebP expression exports from the existing refined conversation atlases of Rowan, Mara, Vale, Lena and Evelyn (40 files). Legacy portraits remain the fallback, and Vane and Wycliffe retain their established images. These are exports of existing illustrations, not new semi-realistic portraits.
- Cinematic recap preloads the next three existing illustrations; failed image playback stops automatically and provides recovery instructions. No new cinematic painting is claimed.
- All 175 environment detail-layer mappings, 39 creature artwork mappings, 224 fitted outfit variants, all ten chapters, all five endings, original save schema and previous assets remain unchanged.

## Verification
- Verified the dev.13 cumulative ZIP: 1,106 entries, no CRC errors, every archived file matched the available dev.13 working source byte-for-byte. The seven earlier foundation archives were not independently rechecked in this turn.
- Fresh baseline: 499/499 automated tests. Fresh final run: 507/507; eight new tests; no failures, skips or cancellations. New tests cover action guards, stale actions, held-controller input, controller navigation, choice wraparound, portrait resources/fallback, save feedback and UI wiring. These tests are not live browser playthroughs.
- JavaScript syntax checks passed. All forty exported portrait files are 384×480. 68 HTTP response bodies matched local assets and source bytes.
- All 4,631 inherited working-tree paths retained; no inherited asset, preview, story-definition or save-system files modified. Four inherited files updated. 42 implementation files added before this report (40 WebP portrait exports, one source module, one regression test).
- Chromium launch succeeded but navigation to the local game returned ERR_BLOCKED_BY_ADMINISTRATOR. No live gameplay, controller-device playthrough or physical-device FPS evidence was obtained.

## Outstanding work and rejected artwork
Two image-generation attempts for Blackwater Memory Realm returned unwanted release graphics instead of usable standalone game backgrounds. Both are excluded from the project and archive; their displayed statistics are not valid evidence. No new standalone paintings, new full-body avatar anatomy, new portrait painting, or new cinematic paintings were completed. Standalone painted coverage remains 9/175; Blackwater remains 4/5. Premium semi-realistic character, creature and portrait quality, professional audio, cinematic artwork and genuine campaign/ending playthrough acceptance remain outstanding.

## Installation and local acceptance
Stop the game server, back up saves, and extract the cumulative ZIP into the existing V25.2 game folder, replacing matching files. Start using START WINDOWS.bat with Node.js 18 or later. For a complete installation, first install the three previously delivered dev.12 complete player archives; then apply this patch. No intermediate patches are necessary. The cumulative patch does not contain the entire base game.

For local validation: launch a new journey and verify movement and interaction; resume an eligible final arrival; test D-pad/stick choice navigation and A/B controls (including a held A across panel transitions); test touch cancel; return to exploration with a partially configured finale and re-enter; finish all five ending routes using eligible saves; verify the final save confirmation and retry, then reload the journey; compare refined and legacy ending portraits; play and stop each cinematic recap; measure frame times on real hardware. Do not certify release until the outstanding artwork and gameplay requirements pass.
