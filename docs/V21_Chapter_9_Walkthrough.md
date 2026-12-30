# Chapter IX walkthrough (spoilers)

Start from a completed Chapter VIII save or the campaign selector. K opens Campaign, E interacts with the nearest object, B opens historical case, P opens mechanisms, M opens the existing reality journal. Use K's nearby list if records and controls overlap. Move to a record's location; collect all mandatory records for the act. Act advancement is through K. All 8 optional mysteries are optional. Record names and locations appear in the campaign journal.

## Act 1 — The Voice Behind the Journey

Authenticate the summons.

**Records**
- Summons carbon — Midnight Locomotive, x=95, Present.
- Seal register — Midnight Locomotive, x=208, Present.
- Engine plan — Midnight Locomotive, x=321, Present.
- Engine log — Midnight Locomotive, x=434, Present.
- Lamp plate — Midnight Locomotive, x=327, Present.
- Locomotive key — Midnight Locomotive, x=440, Present.
- Confidential interview — Midnight Locomotive, x=1011, Present, only protect route.
- Public hearing — Midnight Locomotive, x=1124, Present, only reveal route.
- Consent examination — Midnight Locomotive, x=1237, Present, only challenge route.

**Mechanisms and solutions**
- The Conductor's Summons: Summons bears seal; register names superintendent. (solution values [1, 0]).
- The Locked Locomotive: Key stamped 2357. (solution values [2, 3, 5, 7]).
- The Engine That Never Stops: Lamp, anchor, gate on; bypass off. (solution values [1, 1, 1, 0]).

**Deductions**
- Connect `summons` and `seal`: The summons is authentic.
- Connect `engine-plan` and `engine-log`: The original engine had a protected route.

## Act 2 — The Heart of the Midnight Express

Restore the engine and cross the protected route.

**Records**
- Engine warning — Midnight Locomotive, x=547, Present.
- Engine inspection carbon — Midnight Locomotive, x=660, Present.
- Rail marker — Midnight Locomotive, x=553, Present.
- Patrol observation — Midnight Locomotive, x=666, Present.
- Safety note — Midnight Locomotive, x=1121, Present.

**Mechanisms and solutions**
- The Original Engineering Plan: Lamp, anchor, gate. (solution values [2, 1, 0]).
- The Sentinel's Passage: Symbolic archive indices 2, 4, 1. (solution values [2, 4, 1]).

**Deductions**
- Connect `engine-warning` and `engine-carbon`: The sentinel passage is documented.

Begin the Iron Sentinel after the passage puzzle. Set the three maintenance controls to fictional indices 2, 4, 1. Move to the far-right passage (x ≥ 1270); avoid the enemy. You can withdraw and retry from K if captured or blocked.

## Act 3 — The Man Behind the Uniform

Establish Wycliffe's identity.

**Records**
- Historical portrait — Conductor Private Office, x=773, Present.
- Appointment register — Conductor Private Office, x=886, Present.
- Family letter — Conductor Private Office, x=999, Present.
- Unsent reply — Conductor Private Office, x=1112, Present.
- Brass nameplate — Conductor Private Office, x=779, Present.
- Private correspondence — Conductor Private Office, x=892, Present.
- Photograph reverse — Conductor Private Office, x=1005, Present.

**Mechanisms and solutions**
- The Conductor's Photograph: Wycliffe superintendent, Harrow engineer, Ashbourne director. (solution values [2, 0, 1]).
- The Letter Never Sent: Family letter before return circuit, regret after. (solution values [1, 2, 0]).

**Deductions**
- Connect `portrait` and `appointment`: The Conductor is Alistair Wycliffe.
- Connect `family` and `reply`: Compassion became a reason for continued confinement.

The right-hand door of the locomotive unlocks in Act III. Enter the office; the control chamber unlocks in Act IV.

## Act 4 — The Journey We Created

Reconstruct the original incident and cross the temporal passage.

**Records**
- Departure carbon — Final Control Chamber, x=1225, Present.
- Incident log — Final Control Chamber, x=98, Present.
- Rowan's promise — Final Control Chamber, x=211, Present.
- Meeting booking — Final Control Chamber, x=324, Present.
- Original scope — Final Control Chamber, x=437, Present.
- Unsigned amendment — Final Control Chamber, x=550, Present.
- Original clock — Final Control Chamber, x=1118, Present.
- Historical anchor — Final Control Chamber, x=1231, Past.
- Future release — Final Control Chamber, x=104, Future.
- Present relay — Final Control Chamber, x=217, Present.
- Medical routing — Final Control Chamber, x=330, Present.

**Mechanisms and solutions**
- The First Departure: Meeting, agreement, amendment, departure. (solution values [2, 3, 1, 0]).
- Rowan's Final Promise: Protect witnesses and preserve consent; never erase names. (solution values [1, 0, 1]).
- The Original Instruction: Original scope is one memory; amendment unsigned. (solution values [1, 0]).
- The Last Second: Past anchor, Present relay, Future gate. (solution values [1, 2, 0]).

**Deductions**
- Connect `departure` and `incident`: The original departure failed and initiated repetition.
- Connect `promise` and `booking`: Rowan and Passenger 07 were collaborators before departure.
- Connect `scope` and `amendment`: The expanded consent is not authenticated.

Use Temporal Compass in the chamber: collect Past anchor, Present relay and Future release records; in Past restore anchor, in Present activate relay, in Future release gate. Solve The Last Second; begin the encounter and cross the right-hand passage in Future. The changes persist.

## Act 5 — The Judgment of the Conductor

Challenge three statements and confront the echo.

**Records**
- Engineering specification — Final Control Chamber, x=663, Present.
- Termination order — Final Control Chamber, x=776, Present.
- Ward 05 receipt — Final Control Chamber, x=889, Present.
- Passenger selection carbon — Final Control Chamber, x=1002, Present.
- Echo transcript — Final Control Chamber, x=1115, Present.
- Original recording — Final Control Chamber, x=1228, Present.
- Routing order — Final Control Chamber, x=443, Present.
- Witness carbon — Final Control Chamber, x=556, Present.
- Signal chart — Final Control Chamber, x=669, Present.
- Testimony index — Final Control Chamber, x=1234, Present.

**Mechanisms and solutions**
- The Railway's Hidden Purpose: Ward 05 received memory trace; selection identifies witnesses. (solution values [1, 0]).
- The Repeating Engine: Restore anchor, authorise release, open gate; no indefinite repetition. (solution values [1, 1, 0, 1]).
- The Conductor's Testimony: Scope limits consent, order limits repetition, booking establishes prior acquaintance. (solution values [1, 2, 0]).
- The Unending Journey: Original voice and witness carbon; reject echo. (solution values [1, 0, 1]).

**Deductions**
- Connect `design` and `termination`: Indefinite repetition was a later decision.
- Connect `ward` and `selection`: The railway contained a threat linked to remembered names.
- Connect `echo` and `voice`: The echo's claim is fabricated.

Open Judgment from K. For consent submit Original Scope + Unsigned Amendment + Witness Carbon (or corroborating inherited alternatives). For original design submit Engineering Specification + Termination Order. For Rowan submit Rowan's Promise + Meeting Booking (or inherited alternatives). Complete false voice deduction and Unending Journey mechanism, begin encounter, reopen Judgment and reject the false claim by selecting protection of witnesses, not erasure. No concealment timer is used.

## Act 6 — One Last Departure

Establish responsibility and choose a departure policy.

**Records**
- Departure proposal — Final Control Chamber, x=101, Present.
- Cost memorandum — Final Control Chamber, x=214, Present.
- Final order — Final Control Chamber, x=782, Present.
- Stopped watch — Final Control Chamber, x=895, Present.
- Destination marker — Final Control Chamber, x=1008, Present.

**Mechanisms and solutions**
- The Final Departure Order: Keep witnesses, preserve consent, permit departure; reject indefinite repetition. (solution values [1, 0, 1, 1]).

**Deductions**
- Connect `proposal` and `cost`: The next departure requires an unresolved collective decision.

Resolve final deduction and choose cooperate, oppose or demand an alternative. Complete final departure mechanism and advance from K. Chapter X is not yet implemented.

## Optional mysteries

- The Conductor's Family: collect `c21-family-extra`, then conclude from K.
- The Engineer's Warning: collect `c21-warning-extra`, then conclude from K.
- The Director's Confidential Order: collect `c21-director-extra`, then conclude from K.
- The Passenger Who Refused: collect `c21-refusal`, then conclude from K.
- Rowan's Final Message: collect `c21-rowan-extra`, then conclude from K.
- The First Repetition: collect `c21-repetition-extra`, then conclude from K.
- The Conductor's Regret: collect `c21-regret`, then conclude from K.
- The Destination Beyond Midnight: collect `c21-destination-extra`, then conclude from K.
