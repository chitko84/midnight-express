# Memory reconstruction technical documentation

## Data and API
`src/campaign-v20.mjs` adds `campaign20` only after Chapter VII completion. Existing `campaign13`–`campaign19`, `puzzles12`, `reality9`, inventory, NPC and save structures remain. `route` is derived from `campaign19.decision`; an absent/invalid legacy decision falls back to challenge. Prior Rowan promise is referenced in dialogue. All three routes retain the same six acts with distinct initial trust, route-specific record and dialogue.

`draft20` validates a permutation and 0–3 quarter-turns. `authenticate20` requires the correct order, upright fragments, supported perspective and completed mechanism; it classifies scenes as confirmed, disputed or unreliable using authored evidence. `inspect20` exposes three in-room hotspots per scene, only after authentication. Scene completion gates the next act. These are physical side-scrolling room interactions, not fully separate simulated historical environments. `memoryHint20` offers four levels and persists hint usage. `connect20` rejects unsupported pairs and duplicate deductions. `compare20` requires all temporal sources and the existing Ward 05 identity reconstruction. `advance20` requires mandatory objectives and never optional mysteries.

## Runtime
K opens `panel20`; B opens `board20` with a link to the earlier manifest. `reconstruct20` supports drag/drop, move-left/right buttons, rotate, and perspective selection. Touch buttons provide alternatives to drag. Native browser keyboard focus is available; actual gamepad navigation is not verified. `opening20` provides eight skippable 18-second shots. Three entity encounters use existing patrol and concealment mechanics, with a narrative confrontation for the third. Adaptive music switches with room, conversation, and danger, not fully with every choice.

## Persistence and migration
Save snapshot retains `campaign20.draft`, `scenes`, `records`, `choices`, `relationships`, `deductions`, `optional`, `era`, `flags`, `hints`, `encounters`, `decision`, `elapsed` and completion. Validation allows rooms 26–28 only with appropriate chapter markers. Malformed drafts are discarded. Protected recovery clears pending encounters while retaining progress. Earlier saved chapters remain accessible via their existing structures. Local three-slot IndexedDB/LocalStorage/JSON APIs are unchanged; simulated save tests do not prove real browser persistence. Replays use inherited non-persistent guard.

## Assets
`assets/v20` contains 15 full and 15 compact backgrounds, record illustrations, puzzle plates, procedural NPC sprites and portraits, fragments and outfit overlays. `assets/v10` contains the three new animated enemy sheets. `assets/audio` contains four original synthesized tracks. The illustrated theatre source (2172×724) is composited to 7680×2560; two other environments are native-size procedural raster drawings. Visual quality is inconsistent and the new avatars' anatomy and animations are not redesigned. No external gameplay services are needed.

`tools/build_v20.py` is a one-time build script retained for provenance; do not rerun on an already integrated V20 tree. Asset generation scripts require Pillow/numpy/ffmpeg for development only. The shipped game runs with Node 18+ and browser APIs.
