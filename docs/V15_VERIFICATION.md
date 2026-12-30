# Midnight Express V15 — verification

## Measured checks
- npm run check: pass (listed JavaScript modules).
- npm test: 241/241 pass, including 18 new dedicated V15 tests; 223 inherited tests retained with expanded content-count expectations.
- HTTP resource check: 706/706 pass using V15 server on 4195.
- 24 combinations of eight avatars and three difficulty modes completed Chapter III through public campaign and puzzle APIs (simulated encounter completion; not interactive play).
- All 12 new puzzle solutions exercised through the manipulation API; prerequisites, cross-reality transfer, optional investigations, deductions, save roundtrip and danger snapshot checked.
- All ten new full image files are 7680 × 2560; compact counterparts are 1920 × 640. Full files are nearest-neighbor enlargements of procedural 1920 × 640 compositions, not native hand-authored 8K detail.
- Prior V14 paths: 785; missing: 0. Poster byte-identical: True.

## Limitations and scope
Chromium navigation returned ERR_BLOCKED_BY_ADMINISTRATOR on both the default origin and the dedicated V15 server. No attempt was made to bypass administrator restrictions. The HTTP checks validate resource serving, not game interaction. Actual first-time playtime (35–55 minute target), real IndexedDB persistence, full live browser progression, Windows, touch and hardware controller support remain unverified.

Art was inspected visually. The abandoned train and depot are original procedural illustrations, with geometry, texture, lighting and decay variants; they do not meet the requested premium handcrafted visual quality. Three new historical characters and two new creatures have separately drawn sprite silhouettes, but older avatars and enemies were not comprehensively redrawn. New outfit variations are colour treatments. Five scenes use illustrated panels and existing transition effects rather than fully layered animation. Four synthesized themes and existing local narration/captions are used; distinct recorded voice acting not implemented. Outdoor tracks are part of the depot scene, not an independently navigable 3D yard. Hazard damage is a simple warned inspection-pit trigger rather than separate fully simulated moving, electrical and flooring hazards. Puzzle mechanisms reuse five existing control types, rather than bespoke physical simulations. Companion assistance uses existing follower and relationship systems. Cross-reality repair is a persistent objective flag, not a full physical simulation. Survival encounters require distinct prerequisite actions and concealment, but actual encounter balancing remains unverified.

This is an incremental packaged source release, not acceptance of all 62 requirements. No runtime dependencies, hosted database, paid API or external analytics added. Chapter IV remains unreleased.

