# Midnight Express V18 — Chapter VI: The Impossible Station

## Implementation

- `src/campaign-v18.mjs`: additive `campaign18` state, six act gates, evidence, conversation choices, relationships, eight deductions and eight optional investigations. Chapter V completion is required to initialise.
- `src/game.mjs`: Temporal Compass, station props, authored room routes, time-dependent return arch, evidence panel, conversation UI, four encounter sequences, chapter selector, summary and isolated replay. Press K to open the campaign journal.
- `src/puzzles-v12.mjs`: 15 new mechanisms using order, dial, rotate, toggle and connect interactions. Gate puzzle requires Past; chain prerequisites prevent skipping. Progressive hints inherited.
- Three local time states, Past / Present / Future, are independent of Ordinary / Corrupted / Reflection / Forgotten / Memory. Time-state selection does not rewind inventory or erase choices. Only selected station props change.
- Causality: solve the gate pins in Past, repair historical gear in Past, power the relay in Present, release gate in Future. Flags persist and are normalized in order (gate → power → solved gear). Repeating a repair cannot grant duplicated items. The Future return arch becomes available after gate release.
- Historical echo: in tower, Past and Ward waveform record required. Compare with the preserved Chapter V identity fragment and solved Ward 05 Revisited mechanism. This is a record/flag comparison, not a new full audio reconstruction engine.
- Repeating departure: after loop puzzle, inspect the repeating departure object; state-dependent message and persistent counter. This is authored logic rather than real-time world rollback or simulation.
- Encounter preparation flags and eight-second concealment interval extend the inherited survival engine. Hourless has time-dependent patrol target; Repeater permits a time shift during encounter and can transition out of pursuit once. No general temporal enemy navigation or behavioural learning.
- Save envelopes retain earlier chapter data, independent three slots, JSON backups and safe recovery. Corrected previous safe-room limit; room 16–22 are recognized and interrupted encounter pending flags cleared in recovery snapshots. This is verified in unit tests, not actual browser storage.

## Limits

No continuous rewind simulation, moving-platform physics, universal causality graph, dynamic NPC schedule engine or new independent time-state background set. New time-state tint/overlays and authored passage gates supplement the five reality backgrounds. A tower hazard warning is implemented; full moving train and unstable-floor mechanics are not. Companion is a persistent selection and hint, not an autonomous helper. Inherited accessibility settings remain; comprehensive new controller mappings and performance profiling are unverified. Art remains procedural except the four newly illustrated portraits. Cinematics use illustrations, text and basic transitions; music is synthesized and narration depends on local OS/browser voices.

