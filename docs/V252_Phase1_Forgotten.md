# Midnight Express V25.2.0-dev.4 — Phase 1 continuation
Classification: partial development build; not a certified public release.

## Actual work
- Reopened extracted dev.3 source and verified all 24 entries of the previous cumulative patch against source CRCs. Patch CRC passed.
- Baseline regression 423/423 passed (Node 22.16.0). Separate working directory. All 3,559 inherited file paths retained; no inherited artwork or preview bytes changed.
- Integrated one newly generated standalone Forgotten Reality Vestibule painting. Native PNG 2172×724, aspect ratio 3:1. Runtime JPEG exports 960×320, 1920×640 and native 2172×724. No upscaling and no native 4K claim. Original PNG retained.
- Authored window clips and lamp anchors for this painting. New clipped condensation bands and bounded dust overlay, gated by reduced motion and effects settings. Outdoor rain pass suppressed for Forgotten; other realities retain their behavior. Shared props use their unchanged world coordinates.
- Manifest selection verified for all five presets, with and without optional texture pack. Legacy artwork toggle still works in mock renderer.
- Three new tests; two older fallback expectations updated to reflect the new Forgotten art, not removed. Final 426/426 passed; syntax check passed. Nine sampled local HTTP resources matched file bytes. Browser navigation using installed Chromium 144 returned ERR_BLOCKED_BY_ADMINISTRATOR; no bypass attempted. No live gameplay screenshots, FPS or visual alignment verification.
- Memory Realm generation produced unsuitable outputs (status/poster compositions or another Forgotten-style background); rejected, not included or counted. Next location not started.
- Painted Vestibule coverage now 4/5; all game painted coverage 4/175. Memory remains inherited, ten earlier vector backgrounds and 161 other inherited backgrounds remain. Full independent cutout layers, prop visual overlap checks, premium 4K detail and all other phases remain incomplete.

## Installation
Cumulative patch supports V25.2 dev.1, dev.2 or dev.3 standard/full source installations. Back up saves; stop server; extract into existing folder, overwrite updated files; run START WINDOWS.bat with Node 18+, then open localhost:4173. Distribution flag is not overwritten. No standalone full player edition delivered this increment.

## Local acceptance
Enable premium and illustrated graphics, reach Vestibule through ordinary gameplay, switch to Forgotten using existing gameplay. Check condensation, dust, light, props, flashlight, floor contact, creature and movement behavior; repeat all five graphics presets, reduced motion and legacy toggle; verify previous realities and save/reload. Memory still uses legacy artwork. Record screenshots, FPS, hardware and errors. Automated tests are not proof of live playability.
