# V24 — Focused inherited defect and limitation register

| ID | Priority | Finding | Action | Verification |
|---|---|---|---|---|
| V24-D01 | High | High and Ultra selected same full-size image | Four texture tiers, bounded LRU and compact fallback | 700 path/renderer fixture cases; static decoding benchmark |
| V24-D02 | High | Fitted garments could be static overlays on changing pose | 224 fitted sprite sheets; legacy fallback | Path and PNG dimensions; representative comparisons |
| V24-D03 | High | Ending interactions used discrete movement buttons | Same campaign renderer, continuous movement, proximity gating | Five supported fixtures and no-skip test; browser blocked |
| V24-D04 | High | Invalid/corrupt primary profile had no fallback | Store previous valid profile and read it when primary JSON invalid | Fake-storage recovery test; last successful update may not survive |
| V24-D05 | High | End reward recording might be lost if interrupted before profile sync | Re-observe valid done ending during save | Existing predicate and persistence tests; cross-storage atomicity incomplete |
| V24-D06 | Medium | Legacy reflected avatar may not be decoded during refined load | Readiness guard before drawImage | Source checks; live not verified |
| V24-D07 | Medium | Later rooms shared generic footstep sound | Metal/stone/garden surface profiles | Unit test |
| V24-D08 | Medium | Ending and collection controls small at narrow width | Responsive CSS and keyboard focus styles | Source inspection; real devices unverified |
| V24-D09 | High | New Game+ and all achievements not fully verified in live play | Preserve V23 predicates and run regression | Unresolved live reachability |
| V24-D10 | High | No end-to-end interactive browser verification | Attempted Chromium; administrator blocked | Unresolved |
| V24-D11 | High | Premium original illustrated art, animations, cinematics and sound design incomplete | Secondary art refinements and fitted sheets only | Partial; independent illustrations failed |
| V24-D12 | High | Save and profile atomicity across browser stores incomplete | Prior profile backup, preservation of existing save architecture | Partial; no real browser storage proof |

No claim of zero critical defects: these are focused observations rather than exhaustive bug discovery.
