# Final Resolution Engine — V22
`src/campaign-v22.mjs` holds authored records, route definitions, stages, the deterministic eligibility function, passenger outcomes and the epilogues. `src/game.mjs` integrates the case board, temporal controls, escort, evidence confrontation and resolution panel.

- `init22` requires Chapter IX completion. `normalize22` preserves route authority from Chapters VII–IX and sanitises records, deductions, causal states, encounter state, preferences and draft selections.
- `collect22` enforces room, era, act and prior decision. `connect22` requires two collected independent records. `objectives22` gates each act with its mandatory evidence, mechanisms and deductions.
- The escort requires two lamps on, decoy off, Rowan following, player x≥1270 and companion x≥1220. Before protection, proximity to the enemy interrupts following; the protected lane prevents strikes. A simple follower model is used, not advanced companion navigation.
- The temporal encounter requires Past anchor → Present relay → Future gate and a physical passage. Causal state persists.
- The final confrontation has three independently corroborated claims, three symbolic seals and seven documented preferences. It uses the established enemy and movement architecture, not a full combat boss system.
- `eligibility22` requires all 18 mechanisms, 15 deductions, causal gate, three encounters and seven preferences for an ordinary supported resolution. The secret pathway adds three optional corroborating records, Rowan's authenticated relationship and the earlier alternative route.
- `resolve22` commits exactly one outcome and stores `campaignFlags22`, including prior decisions, optional discoveries and individual outcomes. `advance22` marks the full main campaign complete. `rewind22` explicitly clears only the committed final outcome, maintaining investigations and prior chapters. No separate immutable snapshot or ending collection is included in V22.
- Dangerous saves preserve evidence, selected draft, mechanisms and claims while cancelling the active encounter and returning to the recorded safe position.
- The V17–V21 investigation interfaces remain reachable through the inherited system and links. Some cross-chapter integration is local corroboration and route flags rather than direct reuse of every historical evidence object.
- All five expanded dedicated cinematic epilogues, the ending collection and New Game+ remain V23 requirements.
