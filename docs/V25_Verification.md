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
