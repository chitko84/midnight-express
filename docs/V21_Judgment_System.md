# V21 Judgment and encounter system

`src/campaign-v21.mjs` is the pure state layer. The additive UI lives in `src/game.mjs`; `puzzles-v12.mjs` gates the sixteen mechanisms. The `campaign21` state contains `route`, `memory`, `priorMemory`, `records`, `deductions`, `claims`, `draft`, `relationships`, `causal`, `sentinel`, `encounters`, `confrontation`, `decision`, `elapsed` and `completed`. `campaignFlags21` carries ending-preparation data.

## Evidence judgment

A submission must include at least one owned record from every independent group, with no irrelevant evidence. Retry is allowed. Earlier V19/V20 evidence alternatives are optional, not prerequisites. The shared main route supplies local records.

### consent

Claim: You authorised all later alterations.

- Group 1: c21-scope, c20-scope, c19-scope, c19-consent
- Group 2: c21-amendment, c20-amendment
- Group 3: c21-witness, c20-witness-carbon, c19-witness

Conclusion: Limited consent is authenticated; the unsigned amendment is not.

### design

Claim: The railway was designed to repeat forever.

- Group 1: c21-design
- Group 2: c21-termination

Conclusion: The original design had a termination condition. Wycliffe chose to defer it.

### rowan

Claim: You and Rowan were strangers before the departure.

- Group 1: c21-promise, c20-promise, c19-rowan-letter, c19-agreement
- Group 2: c21-booking, c20-booking, c19-meeting

Conclusion: The earlier promise and booking establish prior acquaintance.

## Distinct encounter rules

1. Iron Sentinel: gate the far right until the three fictional indices are 2, 4, 1. Restored controls alter patrol behaviour; reach x ≥ 1270.
2. Last Second: persistent Past anchor, Present relay, Future gate; time-state-specific speed/route target. Reach x ≥ 1270 while in Future.
3. Unending Journey: three authenticated claims, false-voice deduction, and explicit rejection of the fabricated claim. No timed concealment or exit position is required.

Recovery: capture or manual withdrawal clears active pursuit and pending state; checkpoint saves retain completed deductions, controls and causal progress. Resume and retry from the encounter marker. This is model-tested; actual encounter difficulty is not verified in a browser.
