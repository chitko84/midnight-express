# Midnight Express V18 — Chapter VI: The Impossible Station

## Verified results

- 291 automated tests passed; 273 inherited plus 18 V18 tests; zero failed. `docs/test-results-v18.txt`. Historical population assertions were expanded to include new content, not removed. Dedicated chapter tests cover the new mechanisms.
- `npm run check` passed; `docs/syntax-v18.txt`.
- 1,075 served source/asset resources returned HTTP 200 and matched the source bytes exactly. `docs/http-checks-v18.txt`.
- All 1,198 V17 file paths retained. Poster SHA-256 `132d6183d6096ce54c30729c472cb22088b6f68bab7acf3239529dcd344e7947`, byte-identical to V17.
- 15 new native environments: 7680 × 2560; 15 compact alternatives: 1920 × 640. All dimensions checked. Four new original illustrated station dialogue portraits integrated into the actual dialogue UI, plus procedural sprites and creatures. Terminal and portrait artwork inspected.
- 15 puzzle solutions via public APIs; six-act completion in 24 avatar/difficulty combinations, including injected encounter preparation and outcomes; separate mandatory-only route test without optional records. Simulated state progression, not interactive browser gameplay.
- Source tests cover three time states, gate dependency ordering, idempotence, invalid causal import normalization, partial puzzle persistence, safe recovery in Chapter V and VI, evidence, deduced connections and conversation choice persistence.
- Acceptance matrix: 40 implemented at source level, 35 partial, 6 unverified of 81. No claim of full acceptance.

## Outstanding verification

Chromium Playwright navigation failed with `ERR_BLOCKED_BY_ADMINISTRATOR` for both loopback and localhost; Firefox executable was unavailable. See `docs/browser-v18.txt`. Real IndexedDB persistence, complete interactive playthrough, 45–70 minute target, Windows execution, touch, physical controllers, frame rate and actual encounter balance remain unverified. No measured human playtime is claimed. Procedural artwork, repeated dialogue structures, simplified encounters, partial causality, basic cinematics and limited companion behaviour do not meet every premium-art and gameplay requirement. See the acceptance matrix and manual checklist.

## Reproduction

Use Node.js 18+; run `npm run check`, `npm test`, `npm start`, then visit `http://localhost:4173`. Keep the same browser/origin for local saves and export JSON before upgrades. No installation of npm dependencies, paid API or hosted database is required.

