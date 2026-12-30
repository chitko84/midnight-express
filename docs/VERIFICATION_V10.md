# Midnight Express V10 — Verification Report

Release: 10.0.0  
Foundation: V9.0.0  
Runtime dependencies added: none  

## Automated verification

- **123 automated tests passed, 0 failed.** This includes the full inherited V1–V9 regression suite plus new V10 save-system, enemy-AI and artwork tests.
- JavaScript syntax checks passed for the game entry point, local save manager, enemy simulation and all test modules.
- The save manager was exercised against a fake IndexedDB adapter for write, read, list, recovery-copy and delete operations. This validates application logic but is not a substitute for a real-browser storage test.
- Save-envelope validation, JSON export/import, installation-ID stability, three-slot restrictions, legacy save migration and invalid-save rejection are covered by tests.
- Enemy tests cover ten identities across five realities, patrol/hunt/investigate/retreat transitions, vision and sound detection, crouching/hiding, flashlight repulsion, distractions, injury, checkpoint recovery and weakness discovery.
- All 10 original creature sprite sheets, compact sheets and portraits are present and have their expected dimensions (512×576, 256×288 and 256×384).
- The approved V9 homepage poster was preserved byte-for-byte (SHA-256: `132d6183d6096ce54c30729c472cb22088b6f68bab7acf3239529dcd344e7947`).

## V10 implementation

- Ten original creature profiles and procedural pixel-art animation sheets.
- Offline deterministic enemy behaviour: patrol, investigate, search, hunt and retreat. Detection uses distance/vision, movement noise, running, crouching, hiding and lighting.
- No direct combat. The player can use the flashlight, a service-bell distraction, emergency lights and hiding places. A medical case restores condition; being caught returns the player to a saved safe checkpoint without permanent loss.
- Three save slots in IndexedDB, rolling recovery record, random anonymous local installation ID, LocalStorage compatibility/fallback, autosave, manual Save Game, JSON export/import, load/delete, privacy notice and legacy localStorage migration.
- Pause menu includes Resume, Save Game, Manage Saves, Settings, Save & return to main menu and Save & exit game. The browser cannot reliably close a user-opened tab; the exit action saves and tells the player to close it.

## Browser and device testing

A local HTTP server returned 200 for all 507 checked static resources (HTML, CSS, modules, JSON, images and audio), including the homepage, game page, save/AI modules and V10 creature assets. A headless Chromium interactive run was attempted but timed out during browser startup in this environment (zygote/DBus errors); no successful live gameplay, IndexedDB-in-Chromium, Windows, physical controller or mobile playtest is claimed.

The save-system integration has Node tests and a fake IndexedDB adapter test, but should still be tested in a real Chrome/Edge/Firefox browser before public release.

## Limitations

- Enemy behaviour is deterministic rule-based offline AI, not a learned model or fully general autonomous agent.
- Enemy sprites are original procedural pixel art with six animation states and eight frames per state, not hand-painted frame-by-frame animation.
- Ten creature profiles are defined; actual encounters are rare and gated until the first midnight.
- Enemy audio uses existing synthesized cues and spatial panning rather than ten fully recorded voice/sound suites.
- Save recovery cannot guarantee data survival if the user clears browser storage or the browser evicts site data. JSON export is the portable backup.
- Cross-device sync, accounts, hosted analytics and cloud backups are intentionally not included.
- The campaign remains Chapter I foundation plus optional systems; the 10-chapter / 6–10-hour target is not yet achieved or playtime-verified.
