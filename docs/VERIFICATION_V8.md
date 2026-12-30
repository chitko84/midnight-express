# Midnight Express V8 — Verification and limitations

Base: V7.1 Character Selection release. Version 8.0.0. Original homepage poster SHA-256 unchanged. All eight avatars, the five mandatory story puzzles, V5 audio and V6 inventory are retained. The new archive is optional and reached via an explicit door at the right edge of the baggage car.

## Verified
- Node test runner: 81 passed, 0 failed (71 inherited, 10 new). Updated two inherited assertions to expect the fifth room and the new optional name assignment; previous functionality assertions remain.
- 50 distinct authored evidence entries in six cases, 18 supported pair connections, invalid/cross-case connection rejection, source and midnight gates, conclusion checks, timeline validation, all-eight-avatar save restoration, archive movement and exit, new asset existence and dimensions, simulated Canvas archive rendering in all four presets and both realities.
- All 345 checked local HTTP URLs returned 200 (homepage, game, stylesheet, all source and asset paths). This confirms delivery, not browser execution.
- JavaScript syntax checks; original poster digest matched V7.1.
- Native archive variants 7680 × 2560; compact variants 1920 × 640. Eight avatar sprite sheets refined with deterministic clothing textures, preserving 64 existing poses per avatar.

## Implementation decisions and limits
- Original dependency-free Canvas engine and browser-local checkpoint schema retained. New fields are additive. No paid APIs, no network dependencies for core gameplay. Node 18+ needed for local server; optional art regeneration uses Python Pillow and NumPy.
- The archive board supports selecting two recovered cards, red supported threads, muted unsupported threads, draggable pins, zoom, inspection and case conclusions. Focus-based controller input reuses the existing modal navigation. Not physically device tested.
- The 50 records include newly authored descriptions and illustrated cards, several derived from earlier clues; the archive cabinets grant batches of records, rather than 50 independent pickups. Some evidence illustrations use shared visual templates. Reversed/speech audio is represented by text descriptions, synthesized cue recreation, and optional local TTS; no original voice recordings or dedicated reversed tracks. Photograph inspection supports zoom and rotate; the existing photograph ordering puzzle is retained, not a new freeform reconstruction editor. Case rewards are unlockable notes and persistent resolution flags, not six new physical compartments or completed ending branches.
- Artwork is procedural; new archive environment and evidence assets plus modest avatar fabric texture improvements, not a substantial handcrafted redesign of every existing room, avatar anatomy, portrait, or animation. Existing frame counts retained. The new interrogation responses use deterministic evidence-specific rules, not a full new autonomous NPC dialogue engine.
- Browser launch attempted using Chromium/Playwright, but navigation returned ERR_BLOCKED_BY_ADMINISTRATOR. No live gameplay screenshots or interactive end-to-end test claimed. Static artwork previews are included. Actual device performance, Windows launcher, touch/controller use, and campaign playtime remain unverified.
- Full ten chapters and 6–10 hour target remain future milestones. V9 has not been started.

See test-results-v8.txt, http-checks-v8.txt and browser-v8.txt for logs.
