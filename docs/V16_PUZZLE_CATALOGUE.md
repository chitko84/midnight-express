# Midnight Express V16 — Chapter IV: Behind the Reflection

## Puzzle catalogue and solutions (spoilers)

Values are zero-based internal detents/indices. For ordering and connections, labels are shown in the definition order; refer to the in-game clue for the intended mapping. All twelve mechanisms were solved through the public puzzle API during testing.

### The Unmoving Reflection

- ID: `c16-gesture`
- Station: `c16-entry`
- Type: order
- Labels: Hand, Step, Blink
- Initial: `[2, 0, 1]`
- Accepted solutions: `[[0, 1, 2]]`
- Requirements: None
- Realities: Any available
- Clue: Hand, step, blink.

### The Mirror Entrance

- ID: `c16-entrance`
- Station: `c16-entry`
- Type: rotate
- Labels: Left, Right, Crown
- Initial: `[0, 0, 1]`
- Accepted solutions: `[[1, 3, 0]]`
- Requirements: c16-gesture
- Realities: Any available
- Clue: East, west, north.

### The Fractured Light

- ID: `c16-beam`
- Station: `c16-optics`
- Type: rotate
- Labels: A, B, C
- Initial: `[0, 0, 0]`
- Accepted solutions: `[[1, 1, 2]]`
- Requirements: c16-entrance
- Realities: reflection
- Clue: Use the optical tracing to guide the beam.

### The Impossible Corridor

- ID: `c16-route`
- Station: `c16-optics`
- Type: order
- Labels: Gallery, Ceiling door, Return arch, Inverted carriage
- Initial: `[2, 0, 3, 1]`
- Accepted solutions: `[[0, 1, 2, 3]]`
- Requirements: c16-beam
- Realities: Any available
- Clue: Follow the corridor diagram.

### The Reversed Passenger

- ID: `c16-identity`
- Station: `c16-identity`
- Type: connect
- Labels: Rowan, Mara, Vale
- Initial: `[-1, -1, -1]`
- Accepted solutions: `[[1, 2, 0]]`
- Requirements: c16-route
- Realities: Any available
- Clue: Rowan recalls station, Mara archive, Vale clock.

### The Photograph Behind Glass

- ID: `c16-photo`
- Station: `c16-identity`
- Type: connect
- Labels: Station, Empty seat, Outer bolt
- Initial: `[-1, -1, -1]`
- Accepted solutions: `[[1, 2, 0]]`
- Requirements: c16-identity
- Realities: reflection
- Clue: Match platform, occupied seat, inner bolt.

### The Voice That Lies

- ID: `c16-voice`
- Station: `c16-voice`
- Type: order
- Labels: Knock, Silence, Name
- Initial: `[2, 0, 1]`
- Accepted solutions: `[[0, 1, 2]]`
- Requirements: c16-photo
- Realities: reflection
- Clue: Knock, silence, name.

### The Inverted Mechanism

- ID: `c16-inverse`
- Station: `c16-voice`
- Type: rotate
- Labels: A, B, C
- Initial: `[0, 1, 0]`
- Accepted solutions: `[[3, 2, 1]]`
- Requirements: c16-voice
- Realities: Any available
- Clue: West, south, east.

### Two Versions of Rowan

- ID: `c16-versions`
- Station: `c16-shards`
- Type: connect
- Labels: Original, Reflected, Shared number
- Initial: `[-1, -1, -1]`
- Accepted solutions: `[[2, 0, 1]]`
- Requirements: c16-inverse
- Realities: Any available
- Clue: Scarf, return ticket, Passenger 07.

### The Shattered Passage

- ID: `c16-shards`
- Station: `c16-shards`
- Type: rotate
- Labels: First, Second, Third
- Initial: `[1, 1, 0]`
- Accepted solutions: `[[0, 2, 1]]`
- Requirements: c16-versions
- Realities: Any available
- Clue: North, south, east.

### Passenger 07 Reconstructed

- ID: `c16-reconstruct`
- Station: `c16-archive`
- Type: order
- Labels: Station, Warning, Erased name, Ward
- Initial: `[3, 1, 0, 2]`
- Accepted solutions: `[[0, 1, 2, 3]]`
- Requirements: c16-shards
- Realities: Any available
- Clue: Station, warning, erased name, ward.

### The Physician’s Confidential Record

- ID: `c16-medical`
- Station: `c16-archive`
- Type: connect
- Labels: Passenger 07, Rowan, Physician
- Initial: `[-1, -1, -1]`
- Accepted solutions: `[[1, 2, 0]]`
- Requirements: c16-reconstruct
- Realities: Any available
- Clue: Ward 05, return ticket, memory receipt.
