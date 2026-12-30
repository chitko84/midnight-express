# Midnight Express V13 — verification and acceptance report

## Release checks
- 201/201 automated Node tests passed: 171 inherited and 30 V13-specific. Inherited count assertions were updated for the expanded data. Test output: `test-results-v13.txt`.
- 539/539 HTTP asset and source checks returned status 200 and exact expected response lengths: `http-checks-v13.txt`.
- `npm run check` passed. The complete model route was exercised with eight avatars and three difficulty modes (24 combinations); rendering used a simulated canvas across ten locations, five realities and four quality presets (200 combinations).
- All 618 V12 file paths retained; poster is byte-identical. Five new full station images verified at 7680 × 2560 and compact alternatives at 1920 × 640.
- Dedicated tests cover six-act gating, branch idempotence, puzzle solutions, legacy checkpoints, safe recovery, local fallback slots, save validation and completion without entering unreleased chapters. Fixed floating point accumulation at the eight-second hide threshold.

## Implementation scope
- Blackwater station is a playable prologue memory, followed by the train awakening; it is not a physical tenth carriage. It can be revisited after chapter completion.
- Six acts; original five required puzzles plus four new mechanisms, an additional receiver sequence and mandatory evidence-board case. Five optional mysteries. 20 story records, 25 authored dialogue prompts with two response branches each (50 responses). Eight intro panels (144 seconds, skippable) and four additional illustrated scene panels. Four synthesized original score tracks. Chapter 2–10 are locked placeholders.
- Existing V12 puzzle engine, investigation, survival, save and alternate-reality systems are retained. Story access progressively opens rooms. Legacy pre-midnight saves enter Act II and post-midnight saves enter Act IV with existing discoveries intact. Previously completed legacy saves are not falsely credited with new chapter completion.
- Replay is deliberately nonpersistent and is available from a completed chapter. It does not overwrite the main slot. No external analytics, paid API or database.

## Unverified or incomplete acceptance criteria
- Live Playwright Chromium navigation failed with `net::ERR_BLOCKED_BY_ADMINISTRATOR` at http://127.0.0.1:4193/game.html?play=1. No real end-to-end UI playthrough, browser IndexedDB persistence, Windows launcher execution, physical controller or mobile device testing is claimed. Model tests and simulated canvas results are not substitutes.
- The 40–60 minute first-time playthrough remains a design target, not a measured or established duration. A direct route may be substantially shorter. No artificial minimum playtime is enforced. Human playtesting and potential content expansion remain necessary before accepting that target.
- Original procedural station, evidence and cinematic artwork is supplied; some scenes reuse inherited artwork. Avatar texture refinements are modest; no comprehensive anatomy or animation redesign. The intro is a timed illustrated sequence, not fully animated film. Voice cues and optional local narration are not full voice acting. The chapter-specific score reuses the existing adaptive audio framework.
- The campaign model walkthrough and UI wiring checks establish code-level coverage, not proof that every physical interaction is accessible in a real browser. Treat V13 as a packaged source release pending device acceptance.
