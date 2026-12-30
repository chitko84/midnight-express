# Midnight Express V12 — Puzzle catalogue

20 new optional mechanisms. The five original mandatory story puzzles remain unchanged. Each mechanism is discovered at its physical station. No timed challenge is compulsory.

## Spoiler-light overview

| # | Puzzle | Station / carriage | Interaction | Requirements |
|---:|---|---|---|---|
| 1 | Emergency circuit | Emergency power bench / Engineering carriage | toggle | None |
| 2 | Bridge the relay | Emergency power bench / Engineering carriage | connect | Emergency circuit |
| 3 | Pressure governor | Emergency power bench / Engineering carriage | dial | Bridge the relay |
| 4 | Emergency bypass | Emergency power bench / Engineering carriage | toggle | Emergency circuit |
| 5 | Gear alignment | Mechanical workbench / Engineering carriage | rotate | None |
| 6 | Tool chest combination | Mechanical workbench / Engineering carriage | dial | Gear alignment |
| 7 | Escapement assembly | Mechanical workbench / Engineering carriage | order | Gear alignment |
| 8 | Brake interlock | Mechanical workbench / Engineering carriage | toggle | Pressure governor; 45 s optional timer |
| 9 | Dispatch sequence | Dispatch and radio desk / Engineering carriage | order | Bridge the relay |
| 10 | Receiver pulse code | Dispatch and radio desk / Engineering carriage | order | None |
| 11 | Reversed announcement | Dispatch and radio desk / Engineering carriage | order | Receiver pulse code |
| 12 | Manifest reconciliation | Restricted archive desk / Railway archives | connect | None |
| 13 | Incident chronology | Restricted archive desk / Railway archives | order | None |
| 14 | Conflicting testimony | Restricted archive desk / Railway archives | toggle | Incident chronology |
| 15 | Semaphore alignment | Observation signal cabinet / Observation carriage | rotate | None |
| 16 | Window beacon | Observation signal cabinet / Observation carriage | toggle | Semaphore alignment; 35 s optional timer |
| 17 | Mirror compass | Mirror optics table / Mirror compartment | rotate | reflection reality |
| 18 | Memory fragments | Mirror optics table / Mirror compartment | order | Mirror compass; memory reality |
| 19 | Medical transfer codes | Hospital records trolley / Medical carriage | dial | None |
| 20 | The impossible transfer | Hospital records trolley / Medical carriage | connect | Manifest reconciliation; Memory fragments; Medical transfer codes |

## Developer solutions — spoilers

Numeric states are represented by digits; rotation uses North/East/South/West; toggles use ON/OFF.

### Emergency circuit

- Clue: Four circuits must be active. B and E are damaged and must remain isolated.
- Solution: A: ON; B: OFF; C: ON; D: ON; E: OFF; F: ON
- Reward: Emergency feed restored; a protected relay powers the engineering desk.

### Bridge the relay

- Clue: Route Battery to Fuse, Fuse to Lamp, Lamp to Return, and Return back to Battery.
- Solution: Battery → Fuse; Fuse → Lamp; Lamp → Return; Return → Battery
- Reward: The relay label reveals that the railway ran on a closed circuit.

### Pressure governor

- Clue: The intake is twice the return; return is three. The safety valve must be two.
- Solution: Intake: 6; Return: 3; Safety: 2
- Reward: The governor maintains pressure despite the idle locomotive.

### Emergency bypass

- Clue: Use exactly one feed (primary OR backup). Both isolation and grounding must be engaged.
- Solution: Primary: ON; Backup: OFF; Isolate: ON; Ground: ON
- Solution: Primary: OFF; Backup: ON; Isolate: ON; Ground: ON
- Reward: Either protected feed unlocks an emergency equipment drawer. Adds one battery supply.

### Gear alignment

- Clue: The drive arrow points east, the idler west, and the output south.
- Solution: Drive: East; Idler: West; Output: South
- Reward: An unusual gear tooth carries the initials of the missing mechanic.

### Tool chest combination

- Clue: The manufacturer stamped the chest with the year 1927.
- Solution: I: 1; II: 9; III: 2; IV: 7
- Reward: A spare brass tool and maintenance note lie inside. Adds one decoy supply.

### Escapement assembly

- Clue: The spring supports the wheel; the pallet sits above the wheel; the cover is fitted last.
- Solution: 1: Spring; 2: Wheel; 3: Pallet; 4: Cover
- Reward: The escapement records an impossible extra minute.

### Brake interlock

- Clue: Keep the vent open; disengage clutch and lock before opening release.
- Solution: Vent: ON; Clutch: OFF; Release: ON; Lock: OFF
- Reward: A maintenance report confirms that the train cannot stop normally.

### Dispatch sequence

- Clue: Inspect before setting the route; clear the signal only after the route is set; depart last.
- Solution: 1: Inspect track; 2: Set route; 3: Clear signal; 4: Depart
- Reward: The old dispatcher approved a route that no longer exists.

### Receiver pulse code

- Clue: The recording is also transcribed: low tone, high tone, middle tone, silence.
- Solution: 1: Low; 2: High; 3: Middle; 4: Pause
- Reward: The receiver repeats a call from a station removed from the timetable.

### Reversed announcement

- Clue: The tape reads: Board, Wait, Leave, Return. Rewind and arrange the words in reverse playback order.
- Solution: 1: Return; 2: Leave; 3: Wait; 4: Board
- Reward: The reversed announcement tells a traveller to return before boarding.

### Manifest reconciliation

- Clue: Seat column in order: 04, 09, 13, 18. Rowan has 13; Mara 04; Vale 18; Lena 09.
- Solution: Rowan → 13; Mara → 04; Vale → 18; Lena → 09
- Reward: The corrected list shows a second entry for seat 13.

### Incident chronology

- Clue: Departure 23:57; signal failure 23:59; passenger missing 00:00; arrival due 00:03.
- Solution: 1: Departure; 2: Signal failure; 3: Passenger missing; 4: Arrival due
- Reward: The incident took place during the missing minute.

### Conflicting testimony

- Clue: The question is which witnesses report departure at 23:57, not arrival or an unrelated time.
- Solution: Vale: 23:57: ON; Mara: 00:03: OFF; Rowan: 23:57: ON; Clerk: 01:00: OFF
- Reward: Two independent witnesses remember the original departure.

### Semaphore alignment

- Clue: The western arm points south, central east, eastern west.
- Solution: West signal: South; Central signal: East; East signal: West
- Reward: The signal arrangement points toward a hidden siding.

### Window beacon

- Clue: The lookout marked only the near and far lamps. Keep the middle and roof lamps dark.
- Solution: Near: ON; Middle: OFF; Far: ON; Roof: OFF
- Reward: The windows reveal a repeated station silhouette.

### Mirror compass

- Clue: The ordinary diagram reads east, north, west. In a horizontal reflection east and west exchange places.
- Solution: Left: West; Centre: North; Right: East
- Reward: A reversed compass reveals a route through the mirror.

### Memory fragments

- Clue: First the platform, then the ticket, then the carriage, finally midnight.
- Solution: 1: Platform; 2: Ticket; 3: Carriage; 4: Midnight
- Reward: A memory of the first journey is recovered.

### Medical transfer codes

- Clue: Transfer order: Ward 07, patient 03, carriage 08. Enter the final digit of each identifier.
- Solution: Ward: 7; Patient: 3; Carriage: 8
- Reward: The transfer register names the same passenger in two wards. Adds one med supply.

### The impossible transfer

- Clue: Ordinary: arrival report. Reflection: mirrored identity. Memory: departure report. Match these to the three document headings.
- Solution: Ordinary record → Arrival; Reflection record → Identity; Memory record → Departure
- Reward: The three versions agree on one traveller, but disagree on when they boarded.

## Secret workshop locker

Complete Emergency bypass and Escapement assembly. Interact with the concealed maintenance locker at the far right of the engineering workshop. The locker can be claimed once per journey; it awards two batteries, one medical supply, two decoys and an additional lore note.
