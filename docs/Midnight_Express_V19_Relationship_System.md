# Passenger Manifest / relationship system

## Implementation
`src/campaign-v19.mjs` contains the data model and public functions. `src/game.mjs` implements the searchable profile list, evidence selection and SVG relationship graph. Deductions require both recovered records in an authored pair. Only supported pairs add graph edges; repeated pairs are idempotent. Profile status is documentary coverage (unknown, documented, disputed, supported), not a statistical confidence probability or definitive identity proof.

## Persistent state
`campaign19` is additive version 1 within the existing save envelope. Includes act, records, provenance, choices, relationships, deductions, optional mysteries, encounters, flags, era, decision, pending encounter and elapsed active frame time. The local IndexedDB and LocalStorage keys and three save slots are unchanged. Danger-state snapshots clear pending encounters only in the saved copy and preserve discoveries.

## Earlier chapters
A Chapter I promise and alliance grant initial companion trust. Six canonical prior-record references are displayed when previously collected. The Chapter III original register is a recovery alternative for the local verified seat record; provenance records the earlier source. Chapter V reconstructed identity is required for the resonance comparison (already mandatory for Chapter VI). Earlier optional evidence is not required. Temporal record comparison uses Past and Future copies, then Present; time state is distinct from reality. These are authored interactions, not a general identity inference engine.

## Graph
- passenger07 ↔ blackwood: The original passengers were selected referrals, not random ticket buyers.
- rowan ↔ passenger07: Rowan and Passenger 07 knew one another before departure.
- mara ↔ rowan: Mara investigated the selection before Rowan disappeared.
- vale ↔ celeste: Vale’s clock research was connected to Celeste’s observation work.
- lena ↔ eleanor: Eleanor escorted Lena to the station.
- rowan ↔ passenger07: The original image places Rowan alongside Passenger 07.
- passenger07 ↔ finch: The revised signature differs from the original specimen.
- unregistered ↔ finch: The unregistered witness held ticket 0713 without an assigned passenger identity.
- passenger07 ↔ celeste: Passenger 07’s witness status was changed after the transfer.
- passenger07 ↔ celeste: The identity memory corroborates the original intake meeting.
- evelyn ↔ rowan: Independent witness copies survived deliberate alteration.
- passenger07 ↔ finch: The altered authorization exceeds the original limited consent.

## Limits
No universal graph inference, draggable graph or autonomous NPC memory model. The graph is an SVG display plus keyboard/touch-friendly profile and evidence buttons. Existing controller support is inherited, not fully tested for every new control. Future-ending decisions are saved but V20–V23 consequences are not implemented yet.
