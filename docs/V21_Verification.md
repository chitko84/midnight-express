# Midnight Express V21 verification report

## Verified source-level results

- Node automated regression suite: **347/347 passed**, 18 new dedicated Chapter IX tests; inherited 329 tests retained, with expected expansion counts and source-scope assertions updated.
- Syntax verification: `npm run check` passed.
- Model progression: 648 combinations = 3 V19 routes × 3 V20 decisions × 8 avatars × 3 difficulties × 3 final moral choices. Every mandatory-only route completed, using programmatic puzzle solutions and simulated encounter completion conditions.
- Separate movement-model test: the Sentinel traversal reaches the protected exit with movement updates; not browser gameplay.
- 60 mocked canvas configurations (3 new rooms × 5 realities × 4 graphics presets).
- HTTP resource integrity: 1514/1514 assets, modules and web pages returned their exact on-disk bytes.
- V20 source paths retained: 1771/1771. Inherited artwork/preview/source-art paths unchanged byte-for-byte: 1568/1568.
- Original poster SHA-256: `132d6183d6096ce54c30729c472cb22088b6f68bab7acf3239529dcd344e7947` (unchanged).
- 15 new 7680 × 2560 procedural background files and 15 compact 1920 × 640 files; verified asset dimensions.
- Three new enemy animation sheets and portraits, nine witness sprite/portrait pairs, 55 record cards, 16 mechanism cards, seven cinematic/encounter assets, four synthesized soundtracks, two outfit overlays.
- All 110 requirements assessed: 61 implemented at source level, 41 partial, 5 unverified, 3 outstanding.

## Browser blocker

Installed Chromium was launched using Playwright's supported async API. Both localhost and 127.0.0.1 navigation returned `net::ERR_BLOCKED_BY_ADMINISTRATOR`. No workaround was attempted to evade the restriction; Firefox was not installed. No live game session, human playthrough, actual browser IndexedDB persistence, mobile, physical controller or measured playtime was verified. The 50–75-minute chapter duration remains a design target.

## Art inspection and limitations

The requested AI-assisted locomotive image failed to generate. The three new environments are original native-size procedural drawings using distinct engine, office and control-chamber geometry, repeated motifs, material shading and realm-specific palettes. They remain visibly schematic, and the intended premium illustrated HD-2D quality is not established. New portraits and creature animations are procedural; comprehensive avatar anatomy, movement animation and eight-expression portrait targets remain outstanding. Original V20 art is unchanged. Do not claim premium artistic completion.

## Corrective work

- Preserved the inherited enemy registry ordering; a temporary prepend broke older test assumptions and was corrected.
- Scoped V20 enemy cleanup to rooms 26–28 so Chapter IX encounters are not inadvertently cancelled.
- Scoped reverse reflection controls to the Chapter IV rooms.
- Expanded location-state bounds for the new rooms, and corrected the prior visited-location retention bound to 32.
- Expanded inherited source-level expected population counts (rooms, outfits, enemies, puzzles and stations).
- Final confrontation completion requires independent evidence groups, the false-voice deduction and an explicit evidence-supported rejection, not a repeated concealment timer.

## Reproduce

Run `npm test` and `npm run check`. Run `npm start` to serve the game, and follow the manual acceptance checklist on a permitted browser. Export an existing save before upgrading. No paid APIs or remote database are required.

