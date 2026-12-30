# Midnight Express V25.2.0-dev.7 — Phase 1 continuation
Status: development build, partial Blackwater completion, not release-ready.

## Implemented
- New standalone AI-assisted Blackwater Corrupted Reality master, native 2172 × 724 (3:1); runtime JPEG exports 960 × 320, 1920 × 640, 2172 × 724. No upscale, no native 4K claim.
- New `9:corrupted` painted manifest override, available at all five graphics presets with or without optional texture packs.
- Scene-specific lamp anchors and clipped atmospheric windows; inherited steam plus new clipped canopy embers (maximum 18, disabled in reduced-motion mode).
- Separately authored variant clock-face overlay uses the same 23:57 hands as Ordinary; coordinates tailored to painted face. Visual alignment is not live-tested.
- Existing six prop sprites and gameplay anchors preserved: ledger 150, bench 280, stub 440, notice 830, schedule 1100, board 1360 (world X). No story, collision, campaign, save schema or distribution flag changes.
- Reflection, Forgotten and Memory still use inherited V25.1 vector artwork. Generated collages and duplicate Corrupted images were rejected. No promotional art or invented results in package.

## Verification
- Six full source archives and dev.6 cumulative patch passed CRC; reconstructed baseline 433/433 tests passed.
- Current automated tests 437/437 passed, four new tests. Existing ordinary Blackwater test updated to assert its original mapping, remaining inherited realities and five Vestibule entries instead of historical total count. No tests deleted.
- npm run check passed; 18 sampled HTTP resources matched source bytes.
- All 3,586 inherited file paths preserved; all 2,874 inherited assets unchanged (SHA-256).
- Mock Canvas renderer checks verify selected asset and props, not live appearance.
- No new browser/device playthrough or FPS test performed. Full independent cutout layers and visual prop/clock overlap remain unverified; native 4K production remains incomplete.
- Painted coverage: Vestibule 5/5, Blackwater 2/5, overall 7/175. These are integration counts, not final premium quality acceptance.

## Install
Stop server, back up saves, extract cumulative ZIP over an existing V25.2 dev.1–dev.6 installation, allowing replacement. Does not contain entire game or replace distribution-v25.mjs. Node 18+, START WINDOWS.bat, http://localhost:4173. Enable premium/illustrated graphics. Compare Ordinary and Corrupted Blackwater, all presets, legacy switch, clock, props, reduced motion, save reload and performance on local hardware. Remaining three Blackwater variants should still load inherited art.
