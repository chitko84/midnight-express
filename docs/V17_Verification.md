# Midnight Express V17 — Chapter V: The Empty Ward

## Verified this turn

- Node test suite: 273 passed, zero failed; 260 inherited plus 13 V17 tests. One inherited outfit assertion now verifies the original ten in order rather than rejecting the two new outfits. See `test-results-v17.txt`.
- `npm run check` succeeded.
- 940 HTTP resources returned status 200 with byte lengths matching local files. See `http-checks-v17.txt`.
- All 1,015 V16 source ZIP file paths remain present. Original poster SHA-256: `132d6183d6096ce54c30729c472cb22088b6f68bab7acf3239529dcd344e7947` (unchanged).
- All 20 new full-size backgrounds checked at 7680 × 2560; 20 compact images at 1920 × 640. Four new illustrated portraits checked at 768 × 960. Ward preview and portrait gallery visually inspected.
- 15 puzzles solved through public puzzle APIs, including corrected medical connection mappings. Six-act progression tested for 24 avatar/difficulty combinations using simulated encounter outcomes; not an actual browser playthrough. Save envelope import/export roundtrip, prior choice retention and memory state tested at source level.
- Source acceptance matrix: 34 implemented at source level, 27 partial and 6 unverified.

## Blockers and outstanding quality

Chromium Playwright navigation returned `ERR_BLOCKED_BY_ADMINISTRATOR` for localhost and loopback. The local HTTP server served resources successfully, but no real browser interaction, Windows execution, controller, mobile or actual IndexedDB persistence was verified. No measured first-time playtime is claimed; 40–70 minutes is a target and the direct route could be shorter.

Four new witness portraits use original AI-generated illustrations integrated into the game. Other environments, gameplay sprites and creature art are procedural and stylised rather than premium handcrafted HD-2D. Character expressions, comprehensive anatomy redesign, full cinematic animation, full independent NPC routines, recorded voices and broad dynamic reality simulation remain incomplete. Two additional outfit overlays are actual garments layered onto inherited sprite art, not fully redrawn avatars. The four new locations are connected authored rooms, not a fully simulated multi-floor facility. The memory device is a data-driven fragment system, not continuous audio/image reconstruction. The new encounters use shared AI and scripted preparation/quiet hiding conditions.

## Reproduction

Node 18+, `npm run check`, `npm test`, `npm start`, open http://localhost:4173. Export saves before upgrading. Consult the manual acceptance checklist. No paid services or hosted database added.
