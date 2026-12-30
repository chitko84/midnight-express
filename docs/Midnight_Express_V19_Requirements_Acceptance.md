# V19 — 93-requirement acceptance matrix

Source-level implementation is not proof of actual live gameplay, premium visuals or public-release readiness. Partial means some approved scope remains unfinished. Unverified means acceptance needs actual testing; outstanding means not delivered.

44 partial, 43 implemented, 5 unverified, 1 outstanding.

| # | Requirement | Status | Evidence / limitation |
|---:|---|---|---|
| 1 | Overall artistic quality | Partial | Illustrated archive substantially improved; office, vault, sprites and many objects remain simple procedural art. |
| 2 | Environment resolution | Partial | 15 full files at 7680×2560; archive illustrated source is 2112×704 and composited/upscaled; other rooms drawn at target size. |
| 3 | Art production approach | Implemented | Original generated archive image is bundled and rendered; remaining artwork generated procedurally. |
| 4 | Gameplay artwork priority | Partial | Illustrated archive used in gameplay; other backgrounds, sprites and props not comprehensively redesigned. |
| 5 | Chapter duration | Unverified | 45–70 minute first-time target not measured; direct path could be shorter. |
| 6 | Chapter continuity | Implemented | Additive Chapter VII campaign; old chapter state and decisions retained in source and API tests. |
| 7 | Opening cinematic | Partial | Eight 18-second illustrated panels, skip, next, replay, optional recap; no fully animated film or measured playback. |
| 8 | Story structure | Implemented | Six authored acts with tested objective gates. |
| 9 | Narrative direction | Implemented | Erased identities, selection and altered consent central to story. |
| 10 | Primary location | Implemented | Archive background, interaction objects and dedicated navigation. |
| 11 | Second location | Implemented | Office room and records/mechanisms; visual quality procedural. |
| 12 | Third location | Implemented | Vault room and records/mechanisms; visual quality procedural. |
| 13 | Archive navigation | Partial | Three connected rooms and gated entrances; no maze/hidden route simulation. |
| 14 | Environmental interactions | Partial | Authored interactable record and mechanism markers; not all objects physically manipulated. |
| 15 | Reality variations | Partial | Five full and compact variants per room; chiefly color/composition overlays, not five distinct layouts. |
| 16 | Temporal exploration | Implemented | Local time state, past and future record acquisition and Present comparison. |
| 17 | Environmental storytelling | Partial | 58 original record cards; photographic/belonging visuals simplified. |
| 18 | Passenger 07’s identity | Implemented | Witness and altered-consent connection revealed; motive unresolved. |
| 19 | Rowan’s storyline | Implemented | Meeting, letters and shared promise; contradictory perspectives. |
| 20 | The original railway incident | Implemented | Selection circular and printer records reveal deliberate recruitment. |
| 21 | Returning characters | Partial | Six returning witness roles and 60 associated topics; not every earlier witness expanded. |
| 22 | New characters | Implemented | Four new named/unnamed witness identities, dialogue and procedural assets. |
| 23 | Dialogue quantity | Partial | 100 topics, 200 branches; 50 specifically authored motive topics plus 50 evidence-based topics, some repeated response structures. |
| 24 | Dialogue quality | Partial | Distinct motive dialogue; evidence topics still use templates. |
| 25 | Previous decisions | Partial | Earlier promise/alliance trust, prior-record references and register recovery route; not all decisions have consequences. |
| 26 | Passenger secrets | Implemented | Central network of historical connections and secrets established. |
| 27 | NPC identity intelligence | Partial | Time/reality evidence and dialogue contradictions; no autonomous alternative NPC identities. |
| 28 | Companion gameplay | Partial | Trust-gated companion selection and clue assistance; no active physical companion simulation. |
| 29 | Narrative choices | Implemented | Three preservation choices persisted for future use. |
| 30 | Playable avatars | Partial | Eight avatars retained; garment overlays only, no comprehensive anatomy or animation overhaul. |
| 31 | Character customisation | Implemented | 16 outfits total including two distinct new garment overlays. |
| 32 | Character portraits | Partial | Four new individually drawn procedural portraits, not premium illustrated character portraits or multiple expressions. |
| 33 | Character animation | Outstanding | Inherited avatar animation sheets retained; new NPCs use bobbed procedural sprites. |
| 34 | Passenger Manifest system | Implemented | Searchable profiles, evidence and supported graph in source. |
| 35 | Passenger profiles | Partial | 27 significant profiles, unknown when evidence unavailable; not exhaustive detailed biographies/travel records. |
| 36 | Relationship network | Implemented | SVG graph updates on supported deductions; profile and evidence buttons provide interaction. |
| 37 | Identity reconstruction | Partial | Identity reconstruction via authored evidence matches and mechanisms, not freeform document/photograph analysis. |
| 38 | Contradiction detection | Implemented | Wrong pairs rejected; supported contradiction text shown. |
| 39 | Evidence provenance | Implemented | Record provenance retains source, reality, era, reliability and person, with original register alternate. |
| 40 | Identity confidence | Implemented | Qualitative unknown/documented/disputed/supported status; no misleading probability. |
| 41 | Cross-chapter evidence integration | Partial | Six earlier record references, one alternate seat-record route and actual V17 memory prerequisite; not broad alternate evidence graph. |
| 42 | Temporal Compass integration | Implemented | Past/Present/Future registration comparison is required. |
| 43 | Memory Resonance integration | Implemented | Required earlier identity reconstruction and two Chapter VII records. |
| 44 | Investigation fairness | Implemented | Evidence gates, no optional record in mandatory deductions, mandatory-only API tests pass. |
| 45 | Mandatory story puzzles | Implemented | 18 linked mechanisms, all solved through public APIs; depth/variety limited. |
| 46 | Puzzle originality | Partial | New evidence-gated manifest graph; puzzles reuse five interaction types. |
| 47 | Photograph reconstruction | Partial | Ordering picture components, not freeform visual alignment. |
| 48 | Document authentication | Partial | Signature and archival comparisons via controls and explicit clues; no genuine image analysis. |
| 49 | Relationship deduction puzzles | Implemented | 12 supported pairs require two recovered records. |
| 50 | Historical timeline puzzles | Implemented | Authored chronology and historical ordering mechanism. |
| 51 | Evidence quantity | Implemented | 58 records, 48 required and 10 optional. |
| 52 | Investigation board | Implemented | Dedicated manifest case with twelve deductions. |
| 53 | Optional investigations | Partial | Ten optional single-record investigations saved; future ending effects not developed. |
| 54 | Progressive investigation assistance | Partial | Four progressive hints retained, deductions supply conclusion text; no dedicated four-level graph assistance. |
| 55 | Investigation completion rewards | Partial | Act and route unlocks; most rewards are authored discoveries and persistent flags. |
| 56 | Supernatural population | Implemented | 30 entity definitions, 27 inherited plus 3 new. |
| 57 | Creature artwork | Partial | 3 original procedural silhouettes and six-state frame sheets; premium anatomy not achieved. |
| 58 | Major encounters | Partial | Three prepared concealment encounters and identity confrontation; repeated survival objective. |
| 59 | Identity-based enemy intelligence | Partial | Existing enemy styles; evidence preparation rather than sophisticated falsification AI. |
| 60 | Supernatural impersonation | Partial | Scripted false witness challenge, not active NPC impersonation simulation. |
| 61 | Stealth and survival | Partial | Existing hiding/noise, survival and environmental preparation; actual balancing unverified. |
| 62 | Environmental hazards | Partial | Warned shelf injury zone; no fully animated collapsing shelves/walkways/electrical simulations. |
| 63 | Psychological effects | Partial | Narrative altered names and false testimony; existing effects retained, no extensive new hallucination engine. |
| 64 | Horror intensity | Partial | Authored slow-burn tone, actual player response unverified. |
| 65 | Cinematic quality | Partial | Illustrated panels and inherited motion styling; no full layered animation. |
| 66 | Cinematic quantity | Partial | Seven scene assets plus eight-shot opening; encounter cut-in shared, not seven fully animated cinematics. |
| 67 | Soundtrack | Implemented | Four original synthesized MP3 themes and adaptive source selection. |
| 68 | Character voices | Partial | Inherited local speech synthesis/voice cues; no new recorded historical voices. |
| 69 | Chapter ending | Implemented | Altered scope and possible voluntary consent cliffhanger. |
| 70 | Future ending preparation | Partial | Three moral choices and other flags saved; future ending resolution not yet developed. |
| 71 | Campaign progression | Implemented | Unlock through completed VI; subsequent chapters locked. |
| 72 | Chapter replay | Partial | Isolated replay path added; browser isolation not interactively verified. |
| 73 | Manual saving | Partial | Inherited manual save/exit controls, safe snapshot tested; actual browser saving unverified. |
| 74 | Automatic saving | Partial | Inherited periodic/event autosave; actual browser execution unverified. |
| 75 | Identity investigation persistence | Implemented | Additive persisted records, graph deductions, era, provenance, puzzle drafts, choices; roundtrip API test. |
| 76 | Save compatibility | Partial | Legacy and inherited regression fixtures pass; no live migration from every historical real-player save. |
| 77 | Local storage and privacy | Implemented | Existing three slots, IndexedDB/LocalStorage/JSON and anonymous local ID retained; no external tracking source. |
| 78 | Chapter completion screen | Implemented | Chapter VII summary reports active time, records, deductions, mysteries, decision; limited additional metrics. |
| 79 | Homepage and main menu | Implemented | Seven-chapter selector and chapter showcase; original poster retained. |
| 80 | Investigation interface | Partial | Searchable profiles and evidence selection with accessible buttons; no comprehensive filtering or draggable graph. |
| 81 | Difficulty and accessibility | Partial | Inherited modes, hints, subtitles and effect controls; live accessibility audit not done. |
| 82 | Mobile experience | Unverified | Responsive existing interface and buttons; actual touch/mobile verification unavailable. |
| 83 | Controller support | Unverified | Existing controller support retained; no physical controller test or full new-menu navigation verification. |
| 84 | Performance | Partial | On-demand renderer cache retained, four presets and 60 mock render combinations; no real profiling. |
| 85 | Regression testing | Implemented | 311 tests pass including 20 dedicated Chapter VII tests; API simulation, not human gameplay. |
| 86 | Cross-chapter verification | Implemented | Trust benefit and original register alternate verified; mandatory-only route does not require optional mysteries. |
| 87 | Live gameplay verification | Unverified | System Chromium returns ERR_BLOCKED_BY_ADMINISTRATOR; Playwright-managed browsers absent. |
| 88 | Playtime validation | Unverified | No measured first-time playthrough or measured active duration. |
| 89 | Artwork acceptance | Implemented | Actual environment gallery inspected; marked quality gap rather than claiming uniform improvement. |
| 90 | Technical debt | Implemented | Fixed inherited enemy cleanup across room ranges and save summary active chapter time; no exhaustive debt audit. |
| 91 | Release acceptance | Implemented | 93-row status matrix with limitations. |
| 92 | Development budget | Implemented | Offline runtime; no paid APIs/hosted database or npm dependencies. |
| 93 | Final deliverables | Implemented | Source archive, previews, docs, launcher, checklist and verification report delivered; source not public-release accepted. |
