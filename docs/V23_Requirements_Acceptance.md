# Midnight Express V23 — 130-requirement acceptance matrix

Assessment of approved 130 requirements. Implemented means source-level implementation, not live acceptance. Partial includes simplified scope and remaining work. Unverified denotes an acceptance condition that could not be tested. No V24 development started.

Totals: 76 implemented; 48 partial; 6 unverified; 0 outstanding. No standalone requirement is wholly absent; substantial subrequirements remain outstanding within partial rows.

## A — Foundation
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 1 | Source foundation | Implemented (source-level) | V22 directory and ZIP inspected, baseline 365 tests passed. |
| 2 | Campaign preservation | Implemented (source-level) | All ten chapters and sixty acts retained. |
| 3 | Artwork preservation | Implemented (source-level) | 1,920 inherited artwork/preview files byte-identical. |
| 4 | Gameplay preservation | Implemented (source-level) | Original 35 rooms, 175 variants, 155 puzzles and 39 entities retained; inherited regression passes. |
| 5 | Investigation preservation | Implemented (source-level) | Inherited six investigation systems retained. |
| 6 | Player preservation | Implemented (source-level) | Eight avatars, custom names and 22 original outfits retained. |
| 7 | Decision preservation | Implemented (source-level) | V22 narrative fields retained; additions separate. |
| 8 | Survival preservation | Implemented (source-level) | Inherited survival mechanics retained and regression-tested. |
| 9 | Visual consistency | Partial | Dark railway UI and new art; no live visual acceptance. |
| 10 | Quality-first development | Partial | Distinct interaction rules and source-level improvements, but premium polish and live test incomplete. |

## B — Five endings
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 11 | A New Beginning | Partial | Four stations, consent challenge and closing; simplified modal not full world sequence. |
| 12 | The Last Farewell | Partial | Four stations, keepsake order and closing; simplified modal. |
| 13 | The Truth at a Cost | Partial | Four stations, document classification and closing; simplified modal. |
| 14 | The Eternal Midnight | Partial | Four stations, loop testimony challenge and closing; simplified modal. |
| 15 | Beyond the Last Arrival | Partial | Four stations, causal sequence challenge and closing; simplified modal. |
| 16 | Unique cinematics | Partial | 20 distinct procedural panels, not fully animated cinematic production. |
| 17 | Playable ending sequences | Partial | Ordered movement/interaction lane and three choices each; not independent side-scrolling worlds. |
| 18 | Narrative differentiation | Implemented (source-level) | Five distinct scripts and stations, differing characters and outcomes. |
| 19 | Ending continuity | Partial | V22 eligibility and historical facts preserved; full human narrative review pending. |
| 20 | Ending duration | Unverified | 5–10 minutes each not measured; compact interaction sequences may be shorter. |

## C — Epilogues
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 21 | Five dedicated epilogues | Implemented (source-level) | Five independently authored sets of passages and closing text. |
| 22 | Rowan | Implemented (source-level) | Five authored passages and additional truth/reunion variant. |
| 23 | Mara | Implemented (source-level) | Five passages and privacy-specific variant. |
| 24 | Vale | Partial | Five authored passages plus recorded outcome, no extra authored relationship branches. |
| 25 | Lena | Partial | Five passages plus recorded outcome, limited variation beyond ending. |
| 26 | Celeste | Partial | Five passages plus recorded outcome, limited variation beyond ending. |
| 27 | Evelyn | Partial | Five passages plus recorded outcome, limited variation beyond ending. |
| 28 | Wycliffe | Implemented (source-level) | Five passages and cooperation/opposition/alternative variant outside eternal. |
| 29 | Dynamic individual outcomes | Partial | All seven actual outcome strings displayed; three characters get additional conditional prose. |
| 30 | Emotional writing | Implemented (source-level) | 35 independently written passages; no shared generic epilogue template. |

## D — Eligibility
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 31 | Eligibility preservation | Implemented (source-level) | Original eligibility22 unchanged. |
| 32 | Deterministic resolution | Implemented (source-level) | V22 model tests retained and all five tested again. |
| 33 | Previous decisions | Partial | Major previous routes used; no new consequence for every chapter flag. |
| 34 | Relationship integration | Implemented (source-level) | Existing reunion/consent conditions reused, no arbitrary morality score. |
| 35 | Secret ending conditions | Implemented (source-level) | V22 evidence, route and reunion requirements preserved. |
| 36 | Ending fairness | Implemented (source-level) | Normal paths do not require optional findings. |
| 37 | Unsupported actions | Implemented (source-level) | V22 validation retained; invalid ending state rejected. |
| 38 | Spoiler protection | Partial | Locked gallery and hidden achievements masked; no dedicated advanced secret hint system. |
| 39 | Checkpoint recovery | Implemented (source-level) | Clone branch uses original rewind22; isolated save path. |
| 40 | Ending records | Implemented (source-level) | Unique ending records include outcomes, routes, evidence and available statistics. |

## E — Achievements
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 41 | Achievement architecture | Implemented (source-level) | 60 predicate definitions and persisted local unlock timestamps. |
| 42 | Story achievements | Implemented (source-level) | Ten chapter predicates tied to completion flags. |
| 43 | Ending achievements | Implemented (source-level) | Five validated completion unlocks. |
| 44 | Investigation achievements | Implemented (source-level) | Case and evidence predicates. |
| 45 | Exploration achievements | Partial | Room/reality/time/discovery counters; some advanced triggers need live validation. |
| 46 | Survival achievements | Partial | Encounter and challenge predicates; live reachability not certified. |
| 47 | Puzzle achievements | Partial | Solved mechanism and hint predicates; live mastery reachability not certified. |
| 48 | Secret achievements | Implemented (source-level) | Three hidden catalogue entries masked. |
| 49 | Achievement presentation | Partial | List and unlock feedback; no complete bespoke artwork/tier/audio treatment. |
| 50 | Achievement integrity | Partial | Idempotent conditions and eligibility validation; local imports are not tamper-proof. |

## F — Gallery
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 51 | Ending gallery | Implemented (source-level) | Main and completion access wired. |
| 52 | Locked endings | Implemented (source-level) | Sealed undiscovered entries. |
| 53 | Cinematic replay | Implemented (source-level) | Read-only saved-record panel/epilogue viewer. |
| 54 | Ending collection | Implemented (source-level) | Records with difficulty and journey details. |
| 55 | Passenger archive | Implemented (source-level) | Seven outcome strings and epilogue passages shown. |
| 56 | Artwork gallery | Implemented (source-level) | 20 unlockable original procedural panels. |
| 57 | Soundtrack collection | Implemented (source-level) | Five local synthesized tracks, unlocked by endings. |
| 58 | Achievement collection | Implemented (source-level) | Category and text filtering; unlocked status. |
| 59 | Collection statistics | Implemented (source-level) | Ending, achievement, art and reward counts. |
| 60 | Gallery accessibility | Unverified | Keyboard/touch UI elements present; real controller/mobile accessibility unverified. |

## G — New Game+
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 61 | New Game+ unlock | Implemented (source-level) | Requires recorded valid completion. |
| 62 | Three journey modes | Implemented (source-level) | Three selectable mode IDs and distinct discovery rules. |
| 63 | Retained rewards | Implemented (source-level) | Lifetime collection separate from journey state. |
| 64 | Narrative reset | Implemented (source-level) | Fresh original initial state, new ID and mode. |
| 65 | Avatar customisation | Implemented (source-level) | Avatar/name/outfit/difficulty configuration. |
| 66 | Journey cycles | Implemented (source-level) | Cycle and journey IDs recorded. |
| 67 | Replay discoveries | Implemented (source-level) | 25 distinct authored records and questions. |
| 68 | Gameplay variations | Partial | Mirrored placements, questions, crouch/stamina, limited enemy boost; no broad puzzle redesign. |
| 69 | Difficulty independence | Implemented (source-level) | Three original difficulties selectable separately. |
| 70 | Save isolation | Implemented (source-level) | Destination slot selection and explicit overwrite confirmation. |

## H — Replay and rewards
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 71 | Chapter replay | Implemented (source-level) | Existing ten chapter replay paths retained. |
| 72 | Context-aware replay | Partial | Inherited reconstruction retained; all historical contexts not exhaustively verified. |
| 73 | Narrative isolation | Implemented (source-level) | Replay save guard retained; branch tested at model level. |
| 74 | Eligible replay rewards | Partial | Ending branch earns legitimate rewards; ordinary chapter replay excluded from profile updates. |
| 75 | Decision exploration | Partial | Existing replay routes available; live alternative path testing pending. |
| 76 | Ending experimentation | Implemented (source-level) | Protected cloned pre-ending checkpoint. |
| 77 | New outfits | Implemented (source-level) | Six distinct overlays and earned selection gate. |
| 78 | Collectible rewards | Implemented (source-level) | Panels, themes, discovery archive and cosmetics. |
| 79 | No artificial grinding | Implemented (source-level) | No required grinding added to main campaign. |
| 80 | Reward fairness | Implemented (source-level) | No rewards required for mandatory story. |

## I — Statistics
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 81 | Chapter playtime | Partial | Visible/unpaused 90-second idle heuristic; ending modal time incomplete. |
| 82 | Campaign playtime | Partial | Tracked totals across recorded chapter/journey data; historical and modal gaps. |
| 83 | Puzzle statistics | Partial | Counters drawn from available inherited records, incomplete historical fields. |
| 84 | Investigation statistics | Implemented (source-level) | Evidence, deductions, optional counters use campaign state. |
| 85 | Exploration statistics | Implemented (source-level) | Tracks visited rooms, realities and eras globally and per chapter. |
| 86 | Survival statistics | Partial | Encounter counts and recovery events; no complete fine-grained telemetry. |
| 87 | Decision history | Partial | Recorded decisions shown where existing schema exposes them. |
| 88 | Chapter reports | Implemented (source-level) | Ten report rows with available statistics. |
| 89 | Campaign report | Implemented (source-level) | Persistent journey and ending summary with outcomes and difficulty. |
| 90 | Historical-save accuracy | Implemented (source-level) | Unknown active timing retained as null; legacy timer separate. |

## J — Art and audio
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 91 | Ending artwork | Implemented (source-level) | 20 original procedural pixel-art panels bundled and used. |
| 92 | Gameplay backgrounds | Partial | Three ordinary final rooms redrawn; other variants unchanged; enlarged sources. |
| 93 | Avatar anatomy | Partial | Eight revised articulated side-facing sprite sheets; not premium anatomy. |
| 94 | Character animation | Partial | New movement frames integrated; live animation quality and full hiding actions unverified. |
| 95 | Character portraits | Partial | Seven procedural portrait sets, not individually hand-painted illustrations. |
| 96 | Emotional expressions | Partial | 56 expression images, some differences subtle; not all exercised in live scenes. |
| 97 | Outfit artwork | Partial | Six distinct overlays; live fit across every animation/avatar unverified. |
| 98 | Ending soundtrack | Implemented (source-level) | Five unique synthesized 28-second local tracks. |
| 99 | Audio improvements | Partial | Local music replay and existing captions; no full adaptive cinematic audio or narration upgrade. |
| 100 | Inherited artwork comparison | Implemented (source-level) | Actual previews inspected and all original art hashes retained. |

## K — Persistence and UI
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 101 | Main menu | Implemented (source-level) | Collection, achievements, stats and NG+ access added. |
| 102 | Lifetime profile | Implemented (source-level) | Separate localStorage profile with merge and dedupe. |
| 103 | Independent save slots | Implemented (source-level) | Three existing slots retained; explicit destination. |
| 104 | Save migration | Partial | Legacy fixtures and completed V22 migration tested; all historical real saves not tested. |
| 105 | Manual and automatic saving | Implemented (source-level) | Inherited save paths maintained and regression-tested. |
| 106 | Backup compatibility | Implemented (source-level) | Optional lifetime23 data merged after slot import. |
| 107 | Persistence integrity | Partial | Single-key write and dedupe, not atomic across stores or tested for concurrent tabs. |
| 108 | Privacy and offline | Implemented (source-level) | No hosted backend or account; all assets local. |
| 109 | Accessibility | Unverified | Existing settings retained; new interactions not verified on physical devices. |
| 110 | Performance | Unverified | HTTP integrity checked, not frame rate, GPU memory or device performance. |

## L — Verification
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 111 | Campaign regression | Implemented (source-level) | 365 inherited tests passed after expansion-related assertions updated. |
| 112 | Ending reachability | Implemented (source-level) | All five V22 model pathways exercised. |
| 113 | Ending presentation | Partial | Panel/task/resource logic tested; actual live display blocked. |
| 114 | Achievement testing | Partial | 60 predicates exercised on model fixtures; not every real-world trigger. |
| 115 | New Game+ testing | Partial | 25×3 model discovery cases, fresh reset and mode rules; no full live journeys. |
| 116 | Replay isolation | Implemented (source-level) | Clone and profile guard tested at source/model level. |
| 117 | Save compatibility testing | Partial | Fixtures, merge and slot logic checked; real IndexedDB unavailable. |
| 118 | Statistics testing | Partial | Model checks for timing, idle, counters and unknown values; real timing unverified. |
| 119 | Genuine gameplay testing | Unverified | Chromium navigation blocked by administrator; no interactive runs. |
| 120 | Artwork and performance verification | Partial | Preview inspection and resource check complete; performance unmeasured. |

## M — Release
| # | Requirement | Status | Evidence or limitation |
|---:|---|---|---|
| 121 | Technical debt | Partial | Targeted save/progression integration fixes; full inherited debt not resolved. |
| 122 | Progression safety | Partial | Mandatory eligibility and recoverable task tests pass; live soft-lock testing pending. |
| 123 | Resource integrity | Implemented (source-level) | 1,789 HTTP resources byte-identical to local files. |
| 124 | Artwork provenance | Implemented (source-level) | Procedural/enlarged/synthesized assets explicitly documented. |
| 125 | Playtime validation | Unverified | No human gameplay duration measured. |
| 126 | Acceptance matrix | Implemented (source-level) | 130 item status matrix supplied. |
| 127 | Development budget | Implemented (source-level) | No paid APIs, backend or tracking introduced. |
| 128 | Documentation | Implemented (source-level) | Source-derived catalogues, guides and manual checklist bundled. |
| 129 | Release package | Implemented (source-level) | Source, artwork and documentation archives packaged; integrity checked before delivery. |
| 130 | Development boundary | Implemented (source-level) | V24 not started. |
