# Midnight Express V17 — Chapter V: The Empty Ward

V17 continues the local, offline Midnight Express campaign from V16. It adds Ward 05, four medical-facility environments, 42 medical evidence records, 80 branching conversation topics (160 authored response branches), 15 data-driven puzzles, seven optional investigations, eight evidence deductions, a Memory Resonance Device and three medical-ward supernatural entities.

## Start the game

- Windows: double-click `START WINDOWS.bat`.
- Node.js: run `npm start`, then open `http://localhost:4173`.
- Stop the local server with `STOP WINDOWS.bat` or close the terminal.

The game preserves eight avatars and ten inherited outfits, with two new original Ward Attendant and Archive Explorer outfit overlays. The game is fully offline after extraction. No paid APIs, account, hosted database or network tracking are required. Existing local saves remain in the browser's IndexedDB/LocalStorage; export a JSON backup before moving browsers or devices.

## Chapter V locations

| Room | Location | Reality variants |
|---:|---|---|
| 16 | Ward 05 — Main Medical Ward | Ordinary, Corrupted, Reflection, Forgotten, Memory |
| 17 | Medical Records Basement | Ordinary, Corrupted, Reflection, Forgotten, Memory |
| 18 | Underground Research Laboratory | Ordinary, Corrupted, Reflection, Forgotten, Memory |
| 19 | Staff Quarters | Ordinary, Corrupted, Reflection, Forgotten, Memory |

Each native environment is authored at 7680 × 2560. Compact 1920 × 640 WebP alternatives are loaded on Low and Medium graphics presets.

## Chapter V gameplay

- 6 story acts and 6 illustrated cinematic scenes.
- 42 readable medical evidence records.
- 5 witnesses: Eleanor Whitlock, Samuel Ashford, Clara Bennett, the Unidentified Patient and Celeste Vane.
- 80 branching conversation topics with two distinct response paths each.
- 15 interconnected puzzles, saved through the shared puzzle engine.
- 7 optional mysteries and 8 supported evidence deductions.
- Memory Resonance Device: collect object/audio/witness traces and reconstruct platform, observation, arrival and identity memories.
- 3 medical entities: The Bedbound, The Night Nurse and The First Patient.
- Existing stealth, hiding, sanity, stamina, flashlight, recovery, manual save, autosave, JSON backup/import and three-slot local save systems are retained.

## Controls

- A/D or arrow keys: move
- Shift: run
- C / Ctrl: crouch
- E: interact
- F: flashlight
- I: inventory
- B: investigation board
- M: realities
- P: puzzle journal
- K: campaign journal
- Esc: pause / save menu

Touchscreen controls and gamepad navigation are retained from V16.

## Verification

```bash
npm test
npm run check
```

The automated suite includes inherited regression tests and new V17 tests for campaign gating, evidence collection, dialogue branching, memory reconstruction, puzzle solvability, encounter state, save migration, native artwork dimensions and release assets.

## Important testing disclosure

Automated tests and static HTTP checks are not a substitute for a complete human playthrough. The previous environment reported Chromium navigation blocked by administrator policy. V17's release report distinguishes source-level tests from unverified live browser gameplay and actual first-time play duration.

## Release contents

- `src/`: complete game and campaign source
- `assets/v17/`: Chapter V portraits, evidence art, puzzle art, cinematics and local soundtrack
- `assets/v17/`: 20 full-size and 20 compact environment variants; inherited environments remain in `assets/v9/`
- `assets/v10/`: retained creature sheets plus three new medical creature sheets
- `docs/`: narrative, walkthrough, puzzle catalogue, acceptance matrix and verification report
- `previews/v17/`: artwork previews
- `tools/generate_art_v17.py`: reproducible local artwork and audio generator
