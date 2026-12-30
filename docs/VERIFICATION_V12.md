# Midnight Express V12 — Verification report

Release 12.0.0, built on the finalised V11 project. This is an automated-verification release, not a claim of full real-device acceptance or the completed ten-chapter game.

## Results

| Check | Result |
|---|---|
| Inherited tests (three carriage-count assertions updated for the ninth carriage) | 148 passed |
| Dedicated V12 tests | 23 passed |
| Total automated tests | 171/171, 0 failed |
| Syntax | All src modules and server passed Node syntax checks |
| HTTP resources | 494/494 HTTP 200 responses with expected byte lengths |
| Renderer simulation | 180 room/reality/preset combinations (160 inherited, 20 new) |
| New environment artwork | 5 full 7680×2560 JPEGs and 5 compact 1920×640 WebPs verified |
| Mechanism artwork | 20 original 840×400 WebPs verified |
| V11 archived file paths | All retained |
| Approved poster | Byte-identical SHA-256 132d6183d6096ce54c30729c472cb22088b6f68bab7acf3239529dcd344e7947 |
| Browser navigation | Blocked by ERR_BLOCKED_BY_ADMINISTRATOR; no interactive browser acceptance |

Logs: `test-results-v12.txt`, `http-checks-v12.txt`, `syntax-v12.txt`, `browser-v12.txt`. Source and previews are packaged separately. Renderer testing uses a mocked Canvas context; persistence uses simulated local storage and the inherited simulated IndexedDB tests.

## Implemented

- Twenty authored optional mechanisms in seven physical stations, five interaction types, correct/incorrect validation, dependency chains, alternate bypass solution, two optional timed challenges, reflection/memory restrictions, hints and adaptive assistance by difficulty, persistent journal, rewards and one-time secret equipment locker.
- Tile reordering via drag and drop or two-button selection; terminal connections via source/target selection; numerical dials, switches and rotation controls. Legacy mandatory puzzles retain exact answers and prerequisites while gaining persisted drafts and additional hints.
- Ninth carriage: engineering/workshop with entrance and exit via the medical carriage, five realm backgrounds and three workshop stations. Four other stations are in existing carriages.
- All eight avatars, five realities, fifteen entities, investigation, inventory, survival and local save features retained. Additive `puzzles12`, `legacyDraft12` and `legacyHints12` state. Existing envelope schema remains 2; underlying legacy checkpoint version remains 1. Room 8 valid for V12; old versions cannot necessarily load a V12 save made in that room.
- Three slots, manual Save Game, Save & Exit, 15-second periodic autosave, JSON transfer, anonymous local installation ID; no external tracking or paid service. Draft changes trigger a local save. Safe recovery retains puzzle progress. Imported malformed puzzle records normalize to known valid controls.

## Scope limitations / decisions

- Art is original procedural pixel art. The engineering carriage is newly drawn with a 1440×480 design canvas scaled to 7680×2560; illustrations have authored labels but share five visual templates. The prior eight carriage artworks and avatar/creature art are retained, not comprehensively redesigned. Preview files are static artwork rather than gameplay screenshots.
- The 20 puzzles are compact, note-based mechanisms sharing five reusable control types, not 20 independent advanced physics simulations. Audio uses synthesized cues and optional local speech with transcripts; there are no newly recorded human voices or real reversed speech recordings. No mandatory puzzle is timed. Story rewards are lore records, supplies and the concealed locker, not a full branching campaign or entirely new hidden carriage. The five original mandatory puzzles gain improved hint/draft UI, not a redesigned physical puzzle engine.
- The puzzle definitions include a chapter field and reusable validation routines; future campaign content must still be authored and integrated. The original chapter ending remains unchanged; 6–10 hours of gameplay is an unverified future target.
- Actual live UI, drag-and-drop on real browsers, touch and controller usability, real IndexedDB close/reopen, Windows execution, FPS, accessibility and campaign playtime remain unverified. Timer tracks seconds while the puzzle panel is open and visible, rather than real elapsed wall-clock time. Enemies/reality countdown pause while the modal is open. Local storage can be cleared or evicted; JSON exports remain recommended.
- Three inherited tests asserting the total room population were updated from eight to nine; previous progression, assets, save and regression tests otherwise remain. No V13 content implemented.

## Manual acceptance checklist

1. Run `START WINDOWS.bat` or `npm start` using Node 18+. Open `http://localhost:4173` in a regular browser profile. Start or continue a journey.
2. Visit the medical carriage through the mirror compartment, enter the engineering carriage at its right end. Test the emergency power, mechanical and dispatch stations and the return door. Visit the archives, observation and mirror stations, and hospital trolley.
3. Try wrong and correct arrangements, four hints, tile dragging and two-tap swapping, source/destination matching, both bypass solutions and optional timers. Confirm expired timers preserve drafts and permit untimed solving.
4. Unlock reflection and memory realities; resolve their puzzles in the appropriate state. Complete all mechanisms and claim the secret locker twice (second attempt must not grant supplies).
5. Save partial progress, close and reopen the same browser and origin, continue; compare drafts, hints, completed rewards and selected avatar. Verify manual save, Save & Exit, JSON exports/imports and distinct slots. Retest original story progression and safe recovery.
6. Test physical mobile/controller and Windows devices; confirm actual asset performance, focus and readability. Report reproducible bugs before public release.
