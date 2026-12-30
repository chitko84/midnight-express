# Midnight Express V24 — 150-requirement acceptance matrix

**Classification:** Implemented means source/model-level implementation or verified preservation, not certified live gameplay. Partial means an identifiable delivered portion remains incomplete. Unverified means evidence was unavailable. Outstanding means the proposed substantive work was not performed. This is not a public-release acceptance certificate.

| Classification | Count |
|---|---:|
| Implemented (source/model) | 45 |
| Partial | 83 |
| Unverified | 7 |
| Outstanding | 15 |


## A — Source preservation and technical audit

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 1 | Verified source foundation | Implemented (source/model) | Actual V23 ZIP: 2,329 entries; ZIP test passed. V23 source directory used. |
| 2 | Separate development version | Implemented (source/model) | Separate V24 directory; original V23 untouched. |
| 3 | Campaign preservation | Implemented (source/model) | All inherited chapters/acts retained; baseline regression passed. |
| 4 | Content preservation | Implemented (source/model) | Inherited counts and existing definitions retained; V23/V24 tests pass. |
| 5 | Artwork preservation | Implemented (source/model) | Every inherited assets/ and previews/ file is byte-identical. |
| 6 | Save preservation | Implemented (source/model) | Inherited migration tests and partial ending round-trip pass; live storage not certified. |
| 7 | Baseline testing | Implemented (source/model) | Executed V23 baseline: 385/385. |
| 8 | Technical audit | Partial | Focused audit of renderer, endings, profile, audio and UI; not exhaustive across all systems. |
| 9 | Defect catalogue | Implemented (source/model) | Focused register delivered; remaining gaps listed. |
| 10 | Feature freeze | Implemented (source/model) | No new chapter, avatar, creature, collectible system or ending pathway. |

## B — Premium environment artwork

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 11 | Environment audit | Partial | All 35 ordinary scenes and all 175 sources processed; 55 environment comparisons; not exhaustive visual review of every variant. |
| 12 | Premium backgrounds | Partial | All variants receive secondary refinement; full architectural redraw outstanding. |
| 13 | Artistic coherence | Partial | Consistent lighting treatment; inherited differences in artwork quality persist. |
| 14 | Original source quality | Partial | Authored secondary material and reality details, based on existing compact images; illustrated-generation attempt failed. |
| 15 | Material refinement | Partial | Material grain, lighting and floor detail; no complete material-specific redesign. |
| 16 | Environmental depth | Partial | Lighting overlay and inherited depth effects; new independent parallax layers not implemented. |
| 17 | Interactive objects | Outstanding | No comprehensive object-art redraw performed. |
| 18 | Walkable environments | Implemented (source/model) | Original geometry and interaction coordinates retained; model tests pass. |
| 19 | Location identity | Implemented (source/model) | Original room artwork and layout retained, with unique inherited scene identity. |
| 20 | Renderer integration | Implemented (source/model) | 700 active paths tested in mock renderer; real-browser display unverified. |

## C — Alternate realities, lighting and atmosphere

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 21 | Reality preservation | Implemented (source/model) | All five inherited realities preserved. |
| 22 | Complete reality coverage | Partial | 175 backgrounds have secondary refinements; premium redesign remains incomplete. |
| 23 | Ordinary Reality | Partial | New illumination and material detail pass; inherited layouts unchanged. |
| 24 | Corrupted Reality | Partial | New fracture marks and lighting; major supernatural redraw not completed. |
| 25 | Reflection World | Partial | New reflective accent geometry; no full impossible-geometry redraw. |
| 26 | Forgotten Reality | Partial | Dust and deterioration accents; no full environmental redesign. |
| 27 | Memory Realm | Partial | Additional fragment motifs; no comprehensive scene reconstruction. |
| 28 | Dynamic lighting | Partial | New gradient and authored lighting; inherited flashlight and temporal lighting retained. |
| 29 | Environmental effects | Partial | Inherited effects preserved; new grain/lighting details; no comprehensive effect overhaul. |
| 30 | Visual accessibility | Implemented (source/model) | Inherited controls retained; refined-art toggle added; browser verification pending. |

## D — Eight playable avatars

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 31 | Avatar preservation | Implemented (source/model) | All eight avatar IDs retained. |
| 32 | Individual identities | Implemented (source/model) | Existing palettes, name and hair directions retained in new fitted sheets. |
| 33 | Anatomical improvement | Partial | Revised profile, face, joints and posture; premium anatomical quality remains limited. |
| 34 | Facial refinement | Partial | Profile jaw, nose, eye and hair variants refined at 64x128 source. |
| 35 | Character silhouettes | Partial | Differentiated hair, palettes and garments; similarity remains. |
| 36 | Side-facing sprites | Implemented (source/model) | Authored side-profile frame sheets integrated. |
| 37 | Clothing detail | Partial | New lapels, belts, seams, satchels and collars; simplified garment textures. |
| 38 | Scale consistency | Implemented (source/model) | Existing 36x72 rendered scale and anchor retained; source tests pass. |
| 39 | Character selection | Outstanding | No comprehensive redesign of avatar selection previews. |
| 40 | Legacy artwork | Implemented (source/model) | All old avatar files retained and original renderer selectable. |

## E — Player movement and animation

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 41 | Idle animation | Partial | Six authored idle slots; small breathing/bob motion; live review unavailable. |
| 42 | Walking animation | Partial | Eight articulated walk frames with contact/lift, inspected sample; live gait unverified. |
| 43 | Running animation | Partial | Eight distinct running poses; live cadence unverified. |
| 44 | Crouching animation | Partial | Four idle and six crouched movement slots; real-device interaction unverified. |
| 45 | Hiding animation | Partial | Four concealment poses, existing hiding mechanic preserved. |
| 46 | Survival animation | Partial | Damage, exhaustion, recovery, flashlight and interaction rows included; some state transitions not connected. |
| 47 | Animation transitions | Partial | Short cross-blend implemented; live visual quality not verified. |
| 48 | Movement responsiveness | Partial | Ending movement added; main movement model deliberately preserved rather than retuned. |
| 49 | Ground alignment | Partial | Anchored boot baseline; real movement foot-sliding not measured. |
| 50 | Animation verification | Partial | 224 sheet dimensions, frame ranges and representative images checked; not all live poses visually validated. |

## F — Twenty-eight outfits and customisation

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 51 | Outfit preservation | Implemented (source/model) | 28 labels and existing reward gates preserved. |
| 52 | Garment quality | Partial | Fitted shapes, lengths, collars and accessory variations; premium detail limited. |
| 53 | Design distinction | Partial | Multiple silhouette and garment treatments; some shared patterns. |
| 54 | Avatar compatibility | Implemented (source/model) | 224 complete fitted sheets and all path/dimension checks pass. |
| 55 | Animation compatibility | Partial | Garments drawn into all authored pose slots; browser animation unverified. |
| 56 | Clipping prevention | Partial | Eliminates detached static outfit overlay in refined path; full visual collision QA outstanding. |
| 57 | Proportional fitting | Partial | Fitted using avatar-specific width/profile rules; representative inspection only. |
| 58 | Wardrobe interface | Partial | Existing wardrobe retained with responsive collection CSS; no major preview overhaul. |
| 59 | Reward preservation | Implemented (source/model) | All six V23 unlock rules preserved; ending fixture tests exercise five rewards. |
| 60 | Cosmetic fairness | Implemented (source/model) | No changes to gameplay abilities or unlock fairness. |

## G — Thirty-nine supernatural entities

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 61 | Entity preservation | Implemented (source/model) | 39 inherited entity IDs and encounter mechanics retained. |
| 62 | Creature audit | Partial | 39 sprite sheets processed and comparison sheet generated; exhaustive behavior audit not completed. |
| 63 | Distinct anatomy | Partial | Inherited unique silhouettes preserved; no full anatomy redesign. |
| 64 | Texture refinement | Partial | Secondary rim, shading and pulse details applied to 39 sheets. |
| 65 | Idle animation | Partial | Secondary frame-level deformation; limited independent choreography. |
| 66 | Patrol animation | Partial | Small motion variation in new sheets; original movement remains. |
| 67 | Encounter animation | Partial | Phase rows retained and refined visually; no comprehensive new phase choreography. |
| 68 | Behaviour correction | Outstanding | No newly proven encounter behavior defect fixed; inherited behavior tests pass. |
| 69 | Readable horror | Partial | Existing warnings preserved; renderer change not live-tested. |
| 70 | Encounter differentiation | Partial | Existing visual and behavioral distinction retained, but full animation/audio differentiation outstanding. |

## H — Portraits and emotional expressions

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 71 | Portrait audit | Partial | Seven central sets inspected; supporting portrait audit incomplete. |
| 72 | Individual illustrations | Partial | Procedural portraits refined; premium independent illustrations not achieved. |
| 73 | Central characters | Implemented (source/model) | All seven central identities have eight new expression assets. |
| 74 | Supporting characters | Outstanding | No comprehensive supporting-character portrait redesign. |
| 75 | Expression coverage | Partial | 56 expression assets generated; not all are clearly distinct at game scale. |
| 76 | Expression differentiation | Partial | Eye shape, gaze, eyebrows and mouth variations revised; some expressions similar. |
| 77 | Context-sensitive selection | Partial | V23 existing selection reused in final conversations and epilogues; full campaign context mapping not added. |
| 78 | Dialogue presentation | Partial | Late chapter portrait replacements, focus and responsive styling; not full interface audit. |
| 79 | Character continuity | Partial | Existing identities preserved in portraits; no all-cinematic visual validation. |
| 80 | Original preservation | Implemented (source/model) | All inherited portrait assets unchanged. |

## I — Cinematics and five playable endings

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 81 | Cinematic audit | Outstanding | Comprehensive review of all ten-chapter cinematics not performed. |
| 82 | Cinematic artwork | Partial | Existing cinematic panels retained; ending scene backgrounds refined; no major cinematic artwork redraw. |
| 83 | Cinematic movement | Partial | Continuous renderer movement and short avatar blending added; layered cinematic overhaul outstanding. |
| 84 | Ending preservation | Implemented (source/model) | Five existing identifiers and eligibility retained; fixture tests pass. |
| 85 | Playable ending expansion | Partial | Continuous same-renderer movement and proximity-gated interactions implemented in modal canvas; no complete standalone ending levels. |
| 86 | Ending differentiation | Partial | Five distinct environment/reality selections and existing outcome-specific challenges; shared movement structure. |
| 87 | Dynamic epilogues | Partial | Additional Vale, Lena, Celeste and Evelyn route-specific lines; full individual outcome permutations not proven. |
| 88 | Narrative refinement | Partial | Focused epilogue refinements; widespread dialogue repetition remains. |
| 89 | Ending duration | Unverified | 5–10-minute target not measured; likely requires further content. |
| 90 | Cinematic accessibility | Partial | Inherited skip/caption settings retained; reduced motion and ending keyboard/pointer controls; full verification pending. |

## J — Soundtrack and sound design

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 91 | Audio preservation | Implemented (source/model) | Inherited audio and effects unchanged. |
| 92 | Soundtrack audit | Outstanding | No comprehensive listening audit performed. |
| 93 | Environmental ambience | Outstanding | No new environmental ambience tracks. |
| 94 | Movement audio | Partial | Surface-specific late-room footsteps; no complete movement-audio overhaul. |
| 95 | Creature audio | Outstanding | No new creature-specific sound design. |
| 96 | Adaptive music | Partial | Inherited adaptive system retained; no comprehensive new mixing. |
| 97 | Ending arrangements | Outstanding | Five V23 original tracks retained without recomposition. |
| 98 | Audio mixing | Partial | Existing independent controls retained; no comprehensive new mixing work. |
| 99 | Character audio | Outstanding | No new narration or voice cues. |
| 100 | Audio accessibility | Partial | Existing controls and captions retained; live sound testing unavailable. |

## K — UI/UX, responsive design and accessibility

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 101 | Homepage preservation | Implemented (source/model) | Original poster and menu retained byte-identically. |
| 102 | Interface consistency | Partial | Focused arrival, collection and focus styling; no full UI redesign. |
| 103 | Gameplay HUD | Outstanding | No substantial new HUD layout. |
| 104 | Investigation interfaces | Outstanding | No comprehensive interface redesign; inherited logic retained. |
| 105 | Puzzle interfaces | Outstanding | No comprehensive puzzle UI redesign. |
| 106 | Collection interfaces | Partial | Mobile collection grids, tab wrapping and focus styling improved. |
| 107 | Statistics interfaces | Partial | Ending movement timing recorded separately; existing reports retained; no complete reporting redesign. |
| 108 | Mobile responsiveness | Partial | New ending canvas and touch controls responsive CSS; physical mobile tests unavailable. |
| 109 | Controller experience | Partial | Ending left stick/A polling added; broader controller menu navigation incomplete. |
| 110 | Accessibility verification | Partial | Remapped keyboard keys, focus styles, reduced-motion CSS and inherited preferences; live accessibility review unverified. |

## L — Performance optimisation

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 111 | Baseline measurements | Partial | Actual CPU image decoding measured for selected old/new files, not runtime rendering. |
| 112 | Texture optimisation | Implemented (source/model) | Four distinct resolution tiers with measured file sizes; original assets retained. |
| 113 | Asset loading | Partial | Bounded lazy loading and compact fallback; no full preloading pipeline. |
| 114 | Memory management | Partial | LRU reference budget; browser reclamation and total memory not measured. |
| 115 | Rendering efficiency | Partial | Smaller high textures and fitted compact player sheets; real frame rates unverified. |
| 116 | Enemy simulation | Outstanding | No major enemy-simulation optimization. |
| 117 | Interface efficiency | Outstanding | No measured gallery/list performance optimization. |
| 118 | Graphics presets | Implemented (source/model) | Four texture tiers are actively selected by refined renderer; 700 mocked configurations tested. |
| 119 | Device scalability | Unverified | No actual low-power device or mobile benchmark. |
| 120 | Package efficiency | Partial | Active tiers optimized, but retained originals and all new variants significantly increase package size. |

## M — Inherited defects and persistence

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 121 | Critical defect priority | Partial | Focused save/ending and resource handling corrections; exhaustive critical defect clearance not established. |
| 122 | Campaign progression | Partial | Inherited regression and ending progression fixtures pass; no genuine entire campaign run. |
| 123 | Movement and collision | Partial | Ending movement proximity gates added; no comprehensive main campaign collision fixes. |
| 124 | Encounter recovery | Partial | Inherited recovery tests pass; new recovery artwork partial; no actual playthrough. |
| 125 | Ending consistency | Implemented (source/model) | Five deterministic ending fixtures preserve V22 eligibility and original campaign location. |
| 126 | Achievement reachability | Partial | All inherited predicate tests pass; individual gameplay reachability not established. |
| 127 | New Game+ quality | Partial | Modes and discoveries preserved; no extensive mode-specific challenge changes. |
| 128 | Replay isolation | Implemented (source/model) | Inherited isolation tests and new scene proxy tests pass; no live verification. |
| 129 | Persistence integrity | Partial | Prior valid lifetime profile backup and ending re-observation on save; not atomic across storage systems. |
| 130 | Save compatibility | Implemented (source/model) | Inherited save tests pass plus partial ending position round-trip; actual browser storage unverified. |

## N — Genuine gameplay testing

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 131 | Inherited regression | Implemented (source/model) | All 385 inherited tests pass. |
| 132 | Additional regression coverage | Implemented (source/model) | 12 V24 tests added and passed; final total 397. |
| 133 | Interactive campaign testing | Unverified | Chromium navigation blocked by administrator; no interactive campaign run. |
| 134 | Ending testing | Partial | Five complete movement/model fixture routes tested, not actual live play. |
| 135 | Achievement testing | Partial | Inherited 60 predicate fixtures and duplicate tests pass; live reachability unverified. |
| 136 | New Game+ testing | Partial | Inherited mode model tests pass; no interactive replay completed. |
| 137 | Device testing | Unverified | No genuine desktop/mobile/controller testing. |
| 138 | Persistence testing | Unverified | Real browser IndexedDB/localStorage not verified; model/fixture checks only. |
| 139 | Performance verification | Unverified | CPU decode measurements available; frame rates, frame times, total runtime memory unverified. |
| 140 | Playtime verification | Unverified | No measured gameplay or ending duration. |

## O — Acceptance and packaging

| # | Approved requirement | Status | Actual evidence / remaining limitation |
|---:|---|---|---|
| 141 | Actual artwork inspection | Partial | Actual comparison/contact sheets generated; representative visual inspection; not exhaustive all-frame audit. |
| 142 | Before-and-after comparisons | Implemented (source/model) | V23/V24 actual comparison package includes 35 ordinary scenes, selected realities, avatars, creatures and portraits. |
| 143 | Resource integrity | Implemented (source/model) | 2,810 served assets/modules/pages compared byte-for-byte; new asset dimensions checked. |
| 144 | Preservation verification | Implemented (source/model) | 2,329 inherited paths retained, 2,068 assets/preview files identical; changed code listed. |
| 145 | Limitations disclosure | Implemented (source/model) | All known limitations and blocked verification documented. |
| 146 | Acceptance matrix | Implemented (source/model) | 150 individually classified rows provided. |
| 147 | Infrastructure budget | Implemented (source/model) | Local offline Node/browser project; no paid services introduced. |
| 148 | Documentation | Implemented (source/model) | Supporting artwork, runtime, performance, defect, migration and manual-test documentation provided. |
| 149 | Release package | Implemented (source/model) | Complete source, actual previews/comparisons and supporting documentation packaged. |
| 150 | Development boundary | Implemented (source/model) | No V25 development performed; explicit approval required. |
