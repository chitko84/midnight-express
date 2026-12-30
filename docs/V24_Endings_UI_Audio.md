# V24 — Ending, narrative, UI and audio changes

All five original ending IDs/eligibility/reward rules preserved. A dedicated canvas uses the existing `art-v7.mjs` game renderer and a scene proxy, rather than moving the player's campaign room. Each ending has four sequential proximity-gated stations; walking is continuous using keyboard, held pointer buttons or gamepad stick. Proximity-gated existing interaction/task logic prevents advancing before solving the station. A supported final outcome still passes the original eligibility check. Completing a valid ending retains existing lifetime reward logic. Original saved position is retained in the ending run; incomplete run can be saved explicitly.

| Ending | Renderer room / reality |
|---|---|
| A New Beginning | Ashbridge Terminal / Ordinary |
| The Last Farewell | Departure Garden / Ordinary |
| The Truth at a Cost | Conductor's Private Office / Ordinary |
| The Eternal Midnight | Passenger Carriage / Corrupted |
| Beyond the Last Arrival | Ashbridge Terminal / Memory |

The scene uses the same campaign renderer but remains a separate modal-based arrival area, not a separate multi-room level. Existing cinematic panels and audio remain. No verified 5–10 minute duration. Additional epilogue route lines are authored for Vale, Lena, Celeste and Evelyn, supplementing V23 conditional wording. They do not implement every individual character-choice permutation.

UI: focus-visible styling, responsive canvas, pointer-hold controls, keyboard remapping support, mobile gallery single-column layout, wrapping collection tabs, reduced-motion CSS. Broader UI and controller overhaul remains incomplete. Audio: surface-specific footstep frequency/cutoff for later metal, stone and garden rooms; all prior original themes and effects preserved. No new soundtrack arrangements or comprehensive sound design.

Real browser, controller and mobile interaction tests are unavailable. See verification report.
