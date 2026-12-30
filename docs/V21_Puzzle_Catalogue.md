# V21 puzzle catalogue and solutions

Solutions below use engine indices and fictional rules only. All sixteen mechanisms use the existing five interaction types; the three custom encounters add independent state transitions.

## 1. The Conductor's Summons

Act 1; room 30; type `connect`. Evidence: summons, seal.

Labels: Summons, Register. Initial: `[-1, -1]`. Accepted: `[1, 0]`. Summons bears seal; register names superintendent.

Targets: Superintendent, Seal.

## 2. The Locked Locomotive

Act 1; room 30; type `dial`. Evidence: lock.

Labels: I, II, III, IV. Initial: `[0, 0, 0, 0]`. Accepted: `[2, 3, 5, 7]`. Key stamped 2357.

## 3. The Engine That Never Stops

Act 1; room 30; type `toggle`. Evidence: engine-plan, lamp.

Labels: Lamp, Anchor, Gate, Bypass. Initial: `[0, 0, 0, 0]`. Accepted: `[1, 1, 1, 0]`. Lamp, anchor, gate on; bypass off.

## 4. The Original Engineering Plan

Act 2; room 30; type `order`. Evidence: engine-log.

Labels: Gate, Anchor, Lamp. Initial: `[0, 1, 2]`. Accepted: `[2, 1, 0]`. Lamp, anchor, gate.

## 5. The Conductor's Photograph

Act 3; room 31; type `connect`. Evidence: portrait, appointment, plate.

Labels: Wycliffe, Harrow, Ashbourne. Initial: `[-1, -1, -1]`. Accepted: `[2, 0, 1]`. Wycliffe superintendent, Harrow engineer, Ashbourne director.

Targets: Engineer, Director, Superintendent.

## 6. The Letter Never Sent

Act 3; room 31; type `order`. Evidence: letter, family, reply.

Labels: Regret, Family letter, Return circuit. Initial: `[0, 1, 2]`. Accepted: `[1, 2, 0]`. Family letter before return circuit, regret after.

## 7. The First Departure

Act 4; room 32; type `order`. Evidence: departure, incident, clock.

Labels: Departure, Amendment, Meeting, Agreement. Initial: `[0, 1, 2, 3]`. Accepted: `[2, 3, 1, 0]`. Meeting, agreement, amendment, departure.

## 8. Rowan's Final Promise

Act 4; room 32; type `toggle`. Evidence: promise, booking.

Labels: Protect witnesses, Erase names, Preserve consent. Initial: `[0, 0, 0]`. Accepted: `[1, 0, 1]`. Protect witnesses and preserve consent; never erase names.

## 9. The Original Instruction

Act 4; room 32; type `connect`. Evidence: scope, amendment.

Labels: Original scope, Amendment. Initial: `[-1, -1]`. Accepted: `[1, 0]`. Original scope is one memory; amendment unsigned.

Targets: Unsigned, One memory.

## 10. The Railway's Hidden Purpose

Act 5; room 32; type `connect`. Evidence: ward, selection.

Labels: Ward 05, Passenger selection. Initial: `[-1, -1]`. Accepted: `[1, 0]`. Ward 05 received memory trace; selection identifies witnesses.

Targets: Witnesses, Memory trace.

## 11. The Sentinel's Passage

Act 2; room 30; type `dial`. Evidence: engine-warning, engine-carbon, rail.

Labels: A, B, C. Initial: `[0, 0, 0]`. Accepted: `[2, 4, 1]`. Symbolic archive indices 2, 4, 1.

## 12. The Last Second

Act 4; room 32; type `order`. Evidence: past, relay, future.

Labels: Future gate, Past anchor, Present relay. Initial: `[0, 1, 2]`. Accepted: `[1, 2, 0]`. Past anchor, Present relay, Future gate.

## 13. The Repeating Engine

Act 5; room 32; type `toggle`. Evidence: design, termination.

Labels: Restore anchor, Authorise release, Indefinite repetition, Open gate. Initial: `[0, 0, 0, 0]`. Accepted: `[1, 1, 0, 1]`. Restore anchor, authorise release, open gate; no indefinite repetition.

## 14. The Conductor's Testimony

Act 5; room 32; type `connect`. Evidence: scope, termination, booking, testimony.

Labels: Scope carbon, Termination order, Original booking. Initial: `[-1, -1, -1]`. Accepted: `[1, 2, 0]`. Scope limits consent, order limits repetition, booking establishes prior acquaintance.

Targets: Prior acquaintance, Limited consent, Termination.

## 15. The Unending Journey

Act 5; room 32; type `toggle`. Evidence: echo, voice, witness, signal.

Labels: Original voice, Fabricated echo, Witness carbon. Initial: `[0, 0, 0]`. Accepted: `[1, 0, 1]`. Original voice and witness carbon; reject echo.

## 16. The Final Departure Order

Act 6; room 32; type `toggle`. Evidence: proposal, cost, final.

Labels: Keep witnesses, Indefinite repetition, Preserve consent, Permit departure. Initial: `[0, 0, 0, 0]`. Accepted: `[1, 0, 1, 1]`. Keep witnesses, preserve consent, permit departure; reject indefinite repetition.

