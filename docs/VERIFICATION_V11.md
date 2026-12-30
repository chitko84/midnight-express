# Midnight Express V11 — Finalisation and verification

Release 11.0.0 • 6 December 2026

## Scope and verdict

Packaged V11 source is based on the existing V11 implementation and the V10 release. It is suitable for local testing and further development. Automated and static verification passed; **interactive release acceptance remains pending** because Chromium could not navigate to the local server. The full ten-chapter campaign and measured 6–10-hour playtime are not complete.

## Checks performed

| Check | Result |
|---|---|
| Inherited automated suite (with V11 population/room assertions already updated) | 123 passed |
| New dedicated V11 tests | 25 passed |
| Total `npm test` | 148 passed, 0 failed |
| Syntax checks | All source `.mjs` modules and server passed |
| HTTP fetches of homepage, game, stylesheet, source modules and all assets | 457/457 returned 200 and expected byte length |
| Simulated canvas render configurations | 160 (8 rooms × 5 realities × 4 quality presets) |
| Medical art dimensions and image integrity | 5 full 7680×2560 JPEGs, 5 compact 1920×640 WebPs |
| Creature sprite, compact sheet and portrait existence | 15 entities × 3 assets |
| V10 file path preservation | All V10 archived files exist in V11 |
| Approved poster | Byte-identical to V10; SHA256 132d6183d6096ce54c30729c472cb22088b6f68bab7acf3239529dcd344e7947 |
| Chromium live browser attempt | Blocked: ERR_BLOCKED_BY_ADMINISTRATOR |

Logs: `test-results-v11.txt`, `http-checks-v11.txt`, `browser-v11.txt`. The renderer tests use a simulated Canvas context, not rendered screenshots. Storage tests use simulated IndexedDB/LocalStorage; browser persistence is not independently verified on a real browser.

## Bugs corrected during finalisation

- Continuous flashlight exposure no longer resets a retreat on each frame; the creature can leave. Explicit weakness-based retreat is protected against immediate reacquisition.
- Decoys maintain an investigation window instead of being instantly overridden by sight. Creatures can respawn after every entity in a realm has been encountered.
- Safe ward simulation advances the incapacitation timer; difficulty and malformed survival/checkpoint values are normalized. Escaping through search is recorded; capture does not award escape.
- LocalStorage now mirrors each active slot synchronously before IndexedDB commits. Reads prefer the newest valid copy; an older queued write cannot overwrite the newer per-slot mirror. This improves interrupted-save resilience but cannot guarantee survival of all abrupt shutdowns or storage eviction.
- Save imports and recovery restoration require confirmation before replacing an existing slot; editing/deleting an active slot while playing is restricted. Finished slots require replacement confirmation too. Save feedback reflects actual success, and recovery is restricted to matching journeys when loading a damaged slot.
- Legacy progress validation now checks the underlying state version, room, coordinate and required arrays. Legacy migration remains additive. Existing V10 slot structure remains schema 2.
- Corrected awareness labels, entity count and V11 documentation.

## Implemented scope

15 creatures, 8 locations, 5 realities, 8 playable avatars and outfit/name selection; 3 difficulty modes; sanity, health, stamina, breath, noise and enemy awareness; cover points, decoys, directional flashlight, medical supplies and a safe ward; 10 survival challenges, 3 designated boss objectives, adjacent-room pursuit and protected recovery. Existing investigation, inventory, puzzle, relationship, reality and audio systems are retained. Manual save, 15-second periodic autosaves, three slots, local installation ID, JSON export/import, and Save & Exit remain supported. No hosted database, account, external tracking or paid runtime service.

## Scope limitations / outstanding acceptance

- Art is original procedural pixel art; no full handcrafted creature/anatomy or avatar-animation redesign was completed. Some survival animation effects reuse V10 artwork. Creature audio largely reuses existing synthesized cues; not every creature has a unique recorded sound set.
- Sanity hallucinations are primarily conditional distortion, visual atmosphere and captions/audio cues. Full interactive false-NPC encounters are not implemented. Difficulty scaling is parameter-based rather than sophisticated adaptive AI. Boss objectives and ten challenges are compact optional mechanics, not complete boss campaigns.
- The enemy engine simulates one active creature at a time and pursues adjacent carriages; no complex multi-agent pathfinding. The safe ward is one designated recovery area. Resource and flashlight behaviour is based on existing mechanics with additional survival logic, not a full physical simulation.
- Save storage uses three independent slots with a shared latest recovery copy and per-slot mirrors; it is not a cloud service. Same-origin/browser-profile constraints apply. Abrupt shutdown can lose recent unsaved changes; clearing site data can erase all saves. Export JSON for portability. Real IndexedDB, close/reopen, mobile, gamepad, Windows launcher, accessibility experience, FPS and playtime still need interactive device testing.
- No browser screenshot or measured campaign duration is claimed. The browser test failed on navigation, before gameplay began.
- No V12 source has been implemented.

## Manual acceptance checklist

1. Run `START WINDOWS.bat` or `npm start` (Node 18+), open the same origin `http://localhost:4173` every session.
2. Start a new journey, choose an avatar/name/outfit, select a save slot, skip intro, move, manually save in the pause menu. Verify success before closing.
3. Reopen the same browser/profile and origin, choose Continue Journey, confirm name/avatar/position/inventory and progress.
4. Start a second slot; confirm slot 1 is unchanged. Export both saves; import into an empty slot; verify replace confirmation and deletion.
5. Reach midnight, enter the mirror compartment and medical carriage, test all five realities, hide and hold breath, use supplies, rest, test difficulty and recovery after a hunt. Check original mandatory puzzles remain completable.
6. Test on a real mobile touchscreen, controller and low-end machine. Report actual FPS, audio and accessibility findings.
