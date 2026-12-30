# Midnight Express V24 — Verification and limitations

## Scope and result
Development source release with partial acceptance. V23 baseline is verified. No V25 work performed. No public-release readiness is claimed.

- V23 source ZIP: 2,329 entries, ZIP CRC check passed.
- Baseline regression: 385/385. Final regression: 397/397 (12 additional V24 tests).
- Inherited file paths: 2,329/2,329 retained.
- 2,068 inherited files under assets/ and previews/ were byte-identical, including audio and artwork.
- 2,810 HTTP resource checks: all response bodies byte-identical to the local source files.
- 700 new environment JPEG dimensions independently checked (35 rooms × five realities × four tiers).
- 700 room/reality/preset configurations tested on mocked canvas, NOT browser rendering.
- 224 fitted avatar-outfit sheets, 39 enhanced creature sheets, 56 central portraits, all existence/dimension checks.
- Five supported ending routes exercised using V22 campaign fixtures, continuous movement model, task and interaction checks. No live player playthrough.
- Earlier save tests passed; partial ending position round-trips through a save envelope. Previous lifetime profile fallback tested using fake storage.

## Browser and device blocker
An actual Playwright/Chromium navigation attempt on localhost:4173 returned `net::ERR_BLOCKED_BY_ADMINISTRATOR`. The normal port was already occupied in this environment; the V24 server was run on port 4184 solely for local HTTP resource integrity checks. Browser access was not retried on another address to bypass the restriction. No interactive V24 page was successfully loaded. No FPS, GPU-memory, real IndexedDB, Windows, physical touchscreen or controller test is available. No measured campaign or ending playtime is claimed.

## Artwork provenance
All refined backgrounds use the inherited active 1920×640 compact artwork as source plus authored material grain, light pools, floor details and reality-specific accents, then resampled to the four tiers. The attempted dedicated AI-assisted terminal illustration did not start; none is included. Ultra files have actual 7680×2560 dimensions but are enlarged from a 1920×640 treated source, not native 6K/8K illustrations. The original V23 files remain intact. Avatar, outfit and expression sheets are original procedural pixel artwork. Creature variants derive from preserved V23 creature sheets. New files do not imply premium quality.

## Known gaps
Full premium environment illustrations, independent layered parallax, full prop artwork, creature anatomy redesign and new choreography, supporting portraits, cinematic rebuild, audio redesign, comprehensive UI/HUD and controller improvements, full achievement live reachability, advanced New Game+ variation, real device performance and true atomic cross-storage persistence remain incomplete or outstanding. The 5–10 minute ending design target is unverified. The same-renderer arrival canvas offers proximity-gated movement and existing ending challenges, not five fully standalone levels. Several authored pose rows are not comprehensively mapped to real gameplay events. Some procedural portrait expressions are similar. The active package grows because all original assets and four new tiers are retained.

## Evidence
See V24_Requirements_Acceptance.md, V24_Performance_Benchmarks.md, V24_Artwork_Catalogue.md, V24_Defect_Register.md, V24_Manual_Acceptance.md, and logs/. 
