# Midnight Express V25.2.0-dev.8 — Accelerated completion checkpoint

**Classification:** Development build; not release-ready. No new feature scope or major version.
## Source and preservation
- Actual dev.7 working tree used. All 60 entries of its cumulative ZIP passed CRC and matched working files byte-for-byte.
- Fresh baseline: 437/437 automated tests passed.
- All 3,593 inherited file paths retained. 2,879 inherited asset files unchanged (SHA-256 comparison). Story, campaign, avatar, reality and enemy source definitions unchanged.
- Five readable original full-source archives plus dev.7 patch account for 2,961 archived paths, with zero mismatches against working source. One old local foundation archive (Part 5 of 6) is truncated; a fresh full six-part archive audit cannot be certified. Work uses the intact extracted dev.7 tree, not a guessed reconstruction.

## Implemented
1. Five independently authored transparent SVG detail layers for rooms 2–6 (Sleeper, Baggage, Railway archives, Observation, Mirror compartment). Actual renderer draws them for illustrated mode across 25 room/reality combinations, before interaction props and avatars. Scene-specific clipping and bounded animated accents preserve the legacy art option and reduced-motion. Static ordinary-reality composites were inspected and baggage fittings corrected. These are art refinements, not 25 new paintings or native 4K raster art.
2. All five existing ending sequences now present two distinct environment/reality stages. The original four station coordinates, eligibility rules, interaction objectives, task answers, rewards and campaign state remain intact. Existing save state determines the presentation stage; no new envelope schema. Closing unfinished ending presentation saves progress, replay save messaging is corrected, and held movement clears on focus loss. Active walking time no longer counts idle challenge time. Full standalone ending levels, 5–10-minute genuine playthroughs and live controller verification remain outstanding.
3. IndexedDB save transaction now writes the slot, prior slot copy, latest recovery and lifetime profile record together in the existing saves store. Old recovery records cannot overwrite newer cross-slot recovery, newer synchronous mirrors reject stale writes, lifetime rewards survive slot deletion, startup scans merge persisted lifetime data, and explicitly disabled IndexedDB selects fallback. Database caching separated by provider. The independent localStorage mirror is NOT part of the same transaction; real multi-tab and interruption tests are pending. Profile-only changes outside a save transaction still need broader verification.
4. Save UI reports the captured slot rather than a subsequently selected slot and reports deletion failure.
5. Preserved previous 175 environment definitions, 224 outfit entries, 39 creature entries, all chapters and original assets. No new independent painted backgrounds, avatar redraws, creature sheets or audio tracks added in this batch.

## Verification
- Final suite: 449/449 passed, 12 added tests (6 save transaction simulation, 3 ending route, 3 artwork layer tests). All 437 inherited tests retained. One old mock adapter's `.map(structuredClone)` was corrected to `.map(value=>structuredClone(value))`; original assertions retained.
- JavaScript syntax checks passed. 13 HTTP resource responses compared byte-for-byte to local files.
- Five SVG files parsed and statically composited for inspection. Mocked canvas renderer test checks selection in 25 combinations and legacy fallback. No genuine browser gameplay, physical-device or measured FPS test obtained this round. Prior browser administrator restriction remains unresolved; no bypass attempted.
- Save transaction tests simulate IndexedDB; they do not prove native browser atomicity, quota handling or competing-tab safety.

## Remaining acceptance
- Standalone painted backgrounds: 7/175 (Vestibule 5/5; Blackwater 2/5). Blackwater Reflection/Forgotten/Memory unchanged. The five new transparent room detail layers do not increase that total.
- High-resolution avatar–outfit artwork: 8/224 inherited redraws; remaining 216 and premium refinement pending.
- New creature artwork: 1/39 inherited redraws; 38 and premium refinement pending.
- Five endings: presentation expanded to two stages each; 0/5 fully accepted standalone levels.
- Premium portraits, cinematic/audio production, further scene artwork, full save integrity, genuine campaign gameplay, physical-device measurements and final release certification remain pending.
- Next work should continue across multiple related areas under the already approved three-stage plan, not require new approvals.

## Install
Cumulative patch includes earlier dev.7 patch entries and this checkpoint. Use on a V25.2 dev.1–dev.7 installation (full source or standard player), stop the server, export/back up saves, extract into the existing folder allowing replacement. Do not replace the standard distribution's graphics-pack flag. Launch START WINDOWS.bat with Node 18+ and open localhost:4173. Patch is not a standalone game.
