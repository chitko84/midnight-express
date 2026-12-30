# Midnight Express V25.2 — Phase 1 dev.5 implementation
Development build; not a verified public release.

## Actual changes
- Reconstructed dev.4 from six original V25.2 source ZIPs and dev.4 cumulative patch. All seven passed CRC; baseline 426/426 automated tests passed.
- Added standalone AI-assisted Memory Realm Vestibule master (2172×724 native, 3:1). Low 960×320, Medium 1920×640, High/Ultra/Maximum native 2172×724 JPEG. No upscaling or native 4K claim.
- Added 1:memory manifest entry, realm-specific golden light and bounded clipped petal overlay; suppressed nighttime rain and scenery for Memory. Reduced-motion setting respected.
- All five Vestibule painted variants now selected by manifest. Full independent scenery cutouts, prop visual overlap, and live visual acceptance remain unverified.
- Blackwater station source interaction coordinates recorded in docs/Phase1_Blackwater_Production_Anchors.md. The generated diptych was unsuitable and rejected; no new Blackwater texture integrated.
- Retained all 3,565 baseline source paths. Compared all unchanged paths against baseline CRC/size; zero mismatches. Story and save schema unchanged.
- Updated five inherited tests' obsolete expectations of the previously missing Memory artwork: fallback assertions moved to unchanged room 2, painted coverage count changed from four to five. No tests removed. Three new Memory-specific tests cover all presets, bounded/clipped/reduced-motion effects and mocked renderer/legacy selection.
- Final npm test: 429/429 passed. npm run check passed. Nine HTTP resources returned matching bytes. No new interactive browser or physical-device test performed; prior administrator restriction remains unresolved.
- 5/175 standalone painted variants integrated. 170 other variants still require painted production/refinement; earlier vector backgrounds retained. No public release claim.

## Installation
Stop server, back up saves, extract cumulative patch over V25.2 dev.1–dev.4, allowing replacement. Keep optional texture packs if installed. Start with START WINDOWS.bat (Node 18+) and open localhost:4173. Enable premium/illustrated artwork. Test all five realities, object placement, graphics presets, reduced motion, legacy toggle and save reload. Blackwater still uses inherited art.
