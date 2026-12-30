# Midnight Express V17 — Chapter V: The Empty Ward

## Solutions and prerequisites (spoilers)

Indices are zero-based. For order puzzles, the solution lists the original label indices in the required order. Dials are numeric; rotations use north/east/south/west = 0/1/2/3. Connections map each left label to a target index. Toggle values are off/on = 0/1.

### Admission Lock 007

- ID: `c17-admission-lock`
- Interaction: dial
- Labels: Patient, Bed, Ward
- Target labels: Not applicable
- Accepted solution(s): `[[7, 7, 5]]`
- Prerequisites: None
- Realities: Any available
- Clue: The card reads Patient 007, Bed 07, Ward 05. Enter the three identifying numbers.
- Result: The intake drawer opens and reveals the patient token.

### Bedside Signal Sequence

- ID: `c17-bedside-sequence`
- Interaction: order
- Labels: Bell, Monitor, Curtain, Lamp
- Target labels: Not applicable
- Accepted solution(s): `[[0, 1, 2, 3]]`
- Prerequisites: c17-admission-lock
- Realities: Any available
- Clue: The nurse log says: ring the bell, confirm the monitor, close the curtain, then dim the lamp.
- Result: The bedside cabinet releases a hidden observation key.

### Medication Cabinet

- ID: `c17-medication-cabinet`
- Interaction: connect
- Labels: Chart A, Chart B, Chart C, Chart D
- Target labels: E. Whitlock, S. Ashford, C. Bennett, C. Vane
- Accepted solution(s): `[[2, 0, 3, 1]]`
- Prerequisites: c17-bedside-sequence
- Realities: Any available
- Clue: Chart A: C. Bennett; Chart B: E. Whitlock; Chart C: C. Vane; Chart D: S. Ashford. Match each chart to its signature.
- Result: The cabinet contains a sealed archive key.

### Observation Shutter

- ID: `c17-observation-shutter`
- Interaction: rotate
- Labels: Left shutter, Centre shutter, Right shutter
- Target labels: Not applicable
- Accepted solution(s): `[[1, 3, 2]]`
- Prerequisites: c17-medication-cabinet
- Realities: Any available
- Clue: The scratch marks show east, west, south. Align the three shutters to reveal the hidden stair.
- Result: The observation window exposes the basement entrance.

### Basement Archive Cipher

- ID: `c17-archive-cipher`
- Interaction: dial
- Labels: Patient, Copy, Year, Drawer
- Target labels: Not applicable
- Accepted solution(s): `[[7, 3, 1, 1]]`
- Prerequisites: c17-observation-shutter
- Realities: Any available
- Clue: The index says Patient 07, third copy, first trial year, first drawer.
- Result: The duplicate register is released.

### Patient Timeline Reconstruction

- ID: `c17-patient-timeline`
- Interaction: order
- Labels: First trial, Observation, Transfer, Departure
- Target labels: Not applicable
- Accepted solution(s): `[[0, 1, 2, 3]]`
- Prerequisites: c17-archive-cipher
- Realities: Any available
- Clue: The carbon copy dates the trial first, observation second, transfer third and railway departure last.
- Result: A chronological timeline appears in Clara’s second index.

### Wax Cylinder Sequence

- ID: `c17-cylinder-sequence`
- Interaction: order
- Labels: Bell, Pause, Heartbeat, Physician
- Target labels: Not applicable
- Accepted solution(s): `[[0, 1, 2, 3]]`
- Prerequisites: c17-patient-timeline
- Realities: Any available
- Clue: The transcript gives: bell, silence, two heartbeats, then the physician speaks.
- Result: The recording cylinder identifies the second heartbeat as delayed.

### Memory Resonance Calibration

- ID: `c17-resonance-calibration`
- Interaction: rotate
- Labels: Object trace, Audio trace, Witness trace
- Target labels: Not applicable
- Accepted solution(s): `[[2, 1, 3]]`
- Prerequisites: c17-cylinder-sequence
- Realities: memory
- Clue: The manual says align the object trace south, audio trace east and witness trace west.
- Result: The Memory Resonance Device is calibrated.

### Fragments of Arrival

- ID: `c17-memory-order`
- Interaction: connect
- Labels: Platform, Observation, Arrival, Voice
- Target labels: Platform trace, Observation trace, Arrival trace, Voice trace
- Accepted solution(s): `[[0, 1, 2, 3]]`
- Prerequisites: c17-resonance-calibration
- Realities: Any available
- Clue: Match each recovered fragment to its corresponding resonance channel in the order shown by the manual.
- Result: Two memories can now be reconstructed without overwriting the original evidence.

### Isolation Ward Circuit

- ID: `c17-ward-circuit`
- Interaction: toggle
- Labels: Relay A, Relay B, Glass feed, Alarm feed, Ground
- Target labels: Not applicable
- Accepted solution(s): `[[1, 0, 1, 0, 1]]`
- Prerequisites: c17-memory-order
- Realities: Any available
- Clue: Power the relay and glass feed, isolate the alarm feed and ground the panel.
- Result: The isolation shutter can be operated safely.

### Isolation Protocol

- ID: `c17-isolation-protocol`
- Interaction: order
- Labels: Interrupt relay, Authenticate voice, Close shutter, Confirm silence
- Target labels: Not applicable
- Accepted solution(s): `[[0, 1, 2, 3]]`
- Prerequisites: c17-ward-circuit
- Realities: Any available
- Clue: Ashford’s procedure requires the relay to be interrupted before voice authentication; close the shutter and confirm silence last.
- Result: The restricted observation chamber opens.

### Transfer Dossier

- ID: `c17-transfer-dossier`
- Interaction: connect
- Labels: Hospital copy, Railway copy, Patient copy
- Target labels: Departure record, Identity record, Treatment record
- Accepted solution(s): `[[2, 0, 1]]`
- Prerequisites: c17-isolation-protocol
- Realities: Any available
- Clue: The hospital copy is the treatment record, the railway copy is the departure record and the patient copy is the identity record.
- Result: The sealed transfer envelope is authenticated.

### Identity Matrix 007

- ID: `c17-identity-matrix`
- Interaction: connect
- Labels: Number, Name, Memory, Witness
- Target labels: Patient number, Arrival name, Original witness, Memory trace
- Accepted solution(s): `[[0, 1, 3, 2]]`
- Prerequisites: c17-transfer-dossier
- Realities: Any available
- Clue: Match the number to the patient number, the name to the arrival name, the memory to the memory trace, and the witness to the original witness.
- Result: The identity matrix reveals a missing signature, not a missing person.

### The Unrecorded Arrival

- ID: `c17-arrival-reconstruction`
- Interaction: order
- Labels: Platform, Admission, Observation, Departure
- Target labels: Not applicable
- Accepted solution(s): `[[0, 1, 2, 3]]`
- Prerequisites: c17-identity-matrix
- Realities: Any available
- Clue: The platform trace precedes admission; observation follows admission; the railway departure is last.
- Result: The missing arrival is reconstructed as an event without a recorded destination.

### The Empty Ward Final File

- ID: `c17-final-file`
- Interaction: connect
- Labels: Patient 07, Rowan, Celeste, Ward 05
- Target labels: Ward 05, Earlier ticket, Signed protocol, Closure report
- Accepted solution(s): `[[0, 1, 2, 3]]`
- Prerequisites: c17-arrival-reconstruction
- Realities: Any available
- Clue: Match Passenger 07 to Ward 05, Rowan to the earlier ticket, Celeste to the signed protocol and the ward to the closure report.
- Result: The final file opens. The next destination is the Impossible Station.
