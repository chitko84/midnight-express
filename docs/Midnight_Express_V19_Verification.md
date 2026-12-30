# V19 source verification report

- Node automated suite: 311 passed, 0 failed (291 inherited plus 20 new tests; population assertions extended and earlier puzzle-only test scope retained, with new chapter-specific evidence-gated tests).
- HTTP: 1,224/1,224 served assets, modules and main HTML/CSS returned 200 and matched local bytes.
- JavaScript syntax: `npm run check` passed.
- 60 mocked rendering configurations (3 locations × 5 realities × 4 presets) used a simulated canvas and image loader, not a screenshot or frame-rate benchmark.
- 24 simulated mandatory-only progression combinations (eight avatars × three difficulty modes); tests set completed earlier chapter markers and simulate quiet encounter success. No human playthrough was recorded.
- Inherited source paths: 1379/1379 retained. Original poster byte-identical: True.
- 15 full backgrounds (7680×2560) and 15 compact variants (1920×640). Archive illustrated source 2112×704 composited to target dimensions; office/vault drawn at target raster size using procedural geometry. Visual inspection confirmed inconsistent artistic quality. No claim of native 7680px illustration detail for archive.
- 58 evidence records, 18 mechanisms, 100 topics/200 response options, 12 supported deductions, 27 profile entries, 10 optional records, 3 entity definitions, 2 outfit overlays and 4 synthesized score tracks.
- Browser: Playwright-managed Chromium and Firefox executables absent. The installed `/usr/bin/chromium` starts but navigation to localhost and loopback returns `ERR_BLOCKED_BY_ADMINISTRATOR`. No circumvention attempted. See `browser-v19.txt`.

## Fixes
Evidence gates prevent solving mechanisms before prerequisites. Inherited Chapter VI frame cleanup previously cleared Chapter VII enemies: now restricted to Chapter VI rooms, with Chapter VII's own suppression condition. Save summary now prioritizes current chapter elapsed time. Authored connection targets verified against clue mappings; required and optional records separated. Older save formats retained, extended room bounds to 25 and updated protected checkpoint snapshots.

## Unverified / incomplete
45–70 minute first-time target, interactive campaign playthrough, real IndexedDB persistence, Windows execution, mobile/gamepad controls and performance remain unverified. The direct route may be much shorter. No fully independent adaptive creature intelligence, full character anatomy redesign or fully animated cinematics. Some conversations are templated, many objects are simple procedural art, and graph inference is authored. The AI-generated promotional mockup images produced during development were not used as evidence, bundled assets or release figures; their example test counts, claimed live playthrough and duration are inaccurate. Refer only to this report and actual files.

Acceptance: 44 partial, 43 implemented, 5 unverified, 1 outstanding. See 93-item matrix for detailed scope. Source-level delivery is not public-release acceptance.
