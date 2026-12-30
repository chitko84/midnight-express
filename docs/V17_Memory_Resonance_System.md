# Midnight Express V17 — Chapter V: The Empty Ward

## Implementation

The additive `campaign17` object is normalized in `src/campaign-v17.mjs`. It retains the previous campaign data, tracks records, first dialogue choices, relationships, deductions, encounter outcomes, optional mysteries, device activation, four fragment IDs, four reconstruction IDs and shared echo/receiver flags. `src/game.mjs` connects the ward, basement, laboratory and staff quarters to the existing runtime. The Memory Resonance Device uses the actual recovered record IDs and persisted state. It uses the shared rotate and connect mechanism types rather than continuous signal-processing or a physics simulation.

| Reconstruction | Required fragments |
|---|---|
| Platform | platform + voice |
| Observation | observation + voice |
| Arrival | arrival + platform |
| Identity | platform + observation + arrival |

Activation requires the resonance manual and waveform. The device retrieves previously collected traces when activated; new traces are added when records are collected. The case board requires eight exact evidence pairs. In Act IV, a Memory-realm echo enables an Ordinary-world receiver and reveals the hidden diary. These are authored cross-reality interactions.

No external AI, medical service, hardware identification or remote database is used. The existing local save manager and JSON transfer remain the persistence architecture. Replay uses an isolated session. Live IndexedDB behaviour must be checked on a real browser.
