# Midnight Express V18 — Chapter VI: The Impossible Station

## Fifteen mechanism solutions (spoilers)

All 15 solutions were exercised through the existing puzzle APIs. Internal detents and indices are zero-based. Use the written clue and labels in the game. Clock detents 0, 1, 2, 3 correspond to north, east, south, west.

### The Impossible Arrival

- ID: `c18-arrival`
- Type: order
- Controls: Inspection, Admission, Departure, Return
- Initial: `[2, 0, 3, 1]`
- Accepted: `[0, 1, 2, 3]`
- Clue: Inspection precedes admission; departure follows, then return.

### The Ticket Without a Date

- ID: `c18-ticket`
- Type: dial
- Controls: First punch, Second punch, Third punch
- Initial: `[0, 0, 0]`
- Accepted: `[0, 7, 3]`
- Clue: The undated ticket reads 0, 7, 3.

### The Thousand Clocks

- ID: `c18-clocks`
- Type: rotate
- Controls: West, Centre, East
- Initial: `[2, 0, 0]`
- Accepted: `[0, 1, 2]`
- Clue: North, east, south in that order.

### The Stationmaster’s Register

- ID: `c18-register`
- Type: connect
- Controls: Bell, Thorne, Crowe
- Initial: `[-1, -1, -1]`
- Accepted: `[1, 2, 0]`
- Clue: Bell records number, Thorne time, Crowe ticket.
- Connections: Bell → Number, Thorne → Time, Crowe → Ticket

### The Missing Platform

- ID: `c18-platform`
- Type: order
- Controls: North arch, East stair, Outer platform
- Initial: `[2, 0, 1]`
- Accepted: `[0, 1, 2]`
- Clue: Follow north arch, east stair, outer platform.

### The Broken Departure Gate

- ID: `c18-gate`
- Type: toggle
- Controls: Pin A, Pin B, Pin C
- Initial: `[0, 0, 0]`
- Accepted: `[1, 0, 1]`
- Clue: Engage A and C; isolate B. Solve in Past.
- Required time state: Past

### The Reversed Announcement

- ID: `c18-announcement`
- Type: order
- Controls: Bell, Pause, Knock, Voice
- Initial: `[3, 1, 0, 2]`
- Accepted: `[0, 1, 2, 3]`
- Clue: The transcript reads bell, pause, knock, voice.

### The Infinite Timetable

- ID: `c18-timetable`
- Type: order
- Controls: Inspection, Admission, Departure, Return
- Initial: `[3, 2, 1, 0]`
- Accepted: `[0, 1, 2, 3]`
- Clue: Inspection, admission, departure, return.

### The Lost Traveller’s Journey

- ID: `c18-traveller`
- Type: connect
- Controls: Undated ticket, Luggage tag, Future letter
- Initial: `[-1, -1, -1]`
- Accepted: `[0, 2, 1]`
- Clue: Ticket is permission; luggage is return serial; letter is future consequence.
- Connections: Undated ticket → Permission, Luggage tag → Return serial, Future letter → Future consequence

### The Clockwork Pendulum

- ID: `c18-pendulum`
- Type: rotate
- Controls: Slow, Balance, Fast
- Initial: `[0, 1, 0]`
- Accepted: `[3, 0, 1]`
- Clue: West, north, east in that order.

### The Frozen Signal

- ID: `c18-signal`
- Type: toggle
- Controls: Lamp, Reverse feed, Ground
- Initial: `[0, 0, 0]`
- Accepted: `[1, 0, 1]`
- Clue: Enable lamp and ground; isolate reverse feed.

### Ward 05 Revisited

- ID: `c18-memory`
- Type: connect
- Controls: Platform, Observation, Voice
- Initial: `[-1, -1, -1]`
- Accepted: `[1, 2, 0]`
- Clue: Platform matches arrival; observation receiver; voice bell.
- Connections: Platform → Arrival trace, Observation → Receiver, Voice → Bell

### The Repeating Departure

- ID: `c18-loop`
- Type: order
- Controls: Warning, Inspection, Departure, Reset
- Initial: `[3, 2, 0, 1]`
- Accepted: `[0, 1, 2, 3]`
- Clue: Warning, inspection, departure, reset.

### The Chronarch’s Mechanism

- ID: `c18-chronarch`
- Type: toggle
- Controls: Reset feed, Exit lamp, Ground
- Initial: `[1, 0, 0]`
- Accepted: `[0, 1, 1]`
- Clue: Disconnect reset feed, enable exit lamp and ground.

### The Hidden Manifest

- ID: `c18-manifest`
- Type: connect
- Controls: Patient, Ticket, Clock
- Initial: `[-1, -1, -1]`
- Accepted: `[2, 0, 1]`
- Clue: Patient maps to observation; ticket permission; clock repeat cycle.
- Connections: Patient → Observation, Ticket → Permission, Clock → Repeat cycle


