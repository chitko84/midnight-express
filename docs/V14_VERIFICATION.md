# Midnight Express V14 — Verification

## Release scope
Chapter II additive source implementation: 6 acts, 27 records, 6 optional mysteries, 50 authored branching topics / 100 responses, 10 new linked mechanisms, 3 new witness identities, 2 new locations, 10 reality backgrounds, 5 illustrated cinematic scenes, 4 synthesized music themes, 2 selected survival encounters and 2 new outfit colour variations. Chapter I and earlier game modules remain in the distribution.

## Executed checks
- `npm run check`: pass (JavaScript syntax).
- `npm test`: 223 tests passed, 0 failed, including 201 inherited tests (content-count assertions updated to reflect intentional expansion) and 22 dedicated Chapter II tests. Dedicated tests use public puzzle APIs and exercise six-act state progression across 24 avatar/difficulty combinations; encounter results are simulated in progression tests, not physical playthroughs.
- 40 new simulated renderer configurations (2 new rooms × 5 realities × 4 presets); 200 inherited V13 configurations are retained.
- HTTP GET resources: 618/618 passed with Node server running on localhost:4173.
- All 685 V13 file paths retained. Original homepage poster byte-identical.
- All ten new full and compact environment dimensions checked: 7680×2560 and 1920×640. Full files are nearest-neighbour enlarged from native pixel artwork drawn at 1920×640.
- Local fallback save slot isolation, JSON backup round trips, partial puzzle state, save position validation, previous Chapter I flags and danger recovery tested in simulation.

## Not verified / partial requirements
- A real Chromium run through Playwright was attempted at http://127.0.0.1:4173/game.html; `net::ERR_BLOCKED_BY_ADMINISTRATOR` prevented local navigation. This is an environment restriction, not a successful browser playthrough. No actual player-facing game interaction or real IndexedDB persistence was verified. HTTP checks and model tests are not substitutes.
- The 35–55-minute duration is an approved design target. The direct path uses 10 mechanisms with relatively explicit clues and may be substantially shorter. No measured first-time playtime is claimed.
- Environment artwork is procedural, stylized and repetitive in places; resolution is not equivalent to handcrafted detail. The three new NPCs are recoloured variants of original sprites; all eight avatars and two selected entities received modest contrast/material refinements, not newly authored anatomy or animation cycles. Two extra outfits are colour treatments.
- Cinematics are illustrated stills with simple CSS transitions, not full layered animation. Voice support is optional local-device narration and character-specific synthesized cues; no recorded voice acting. Four original synthesized ambient loops are supplied.
- The missing-passenger board uses button-based evidence pair matching, not the V8 drag-and-thread visual board; the old board remains accessible. New puzzles reuse the existing engine's manipulation types, rather than entirely new physics.
- Companion behaviour, branching flags, scene timing, encounter balancing, touchscreen and controller navigation require manual acceptance. Windows launcher, browser memory performance, cross-device JSON transfer and real hardware have not been exercised.
- The three new witnesses have Chapter II relationship records; the original ten keep their existing dossiers. The new witness artwork is not a full NPC-system redesign.
- V15 is not implemented. Public release readiness is not established.

## Manual acceptance
See V14_MANUAL_ACCEPTANCE.md, and the Chapter II walkthrough. Export existing saves before upgrade; use the same localhost origin to preserve local progress.
