import {puzzleAct22,REQUIRE22} from './campaign-v22.mjs';
import {puzzleAct21,REQUIRE21} from './campaign-v21.mjs';
import {puzzleAct20,REQUIRE20} from './campaign-v20.mjs';
import {puzzleAct19} from './campaign-v19.mjs';
// Additive, offline puzzle engine. Definition records are chapter-ready and contain no executable content.
import {realityId} from './reality.mjs';
const def=(id,title,station,type,labels,start,solutions,clue,reward,extra={})=>({id,title,chapter:1,station,type,labels,start,solutions,clue,reward,requires:[],realms:[],...extra});
export const STATIONS=[
{"id": "c16-entry", "room": 14, "x": 660, "title": "Reflection entrance"},{"id": "c16-optics", "room": 14, "x": 950, "title": "Mirror optics"},{"id": "c16-identity", "room": 15, "x": 660, "title": "Identity archive"},{"id": "c16-voice", "room": 15, "x": 950, "title": "Inverted controls"},{"id": "c16-shards", "room": 14, "x": 1150, "title": "Fractured frames"},{"id": "c16-archive", "room": 15, "x": 1180, "title": "Confidential archive"},
{id:'ledger',room:4,x:1230,title:'Restricted archive desk'},
{id:'optics',room:6,x:1040,title:'Mirror optics table'},
{id:'signals',room:5,x:1020,title:'Observation signal cabinet'},
{id:'ward',room:7,x:1180,title:'Hospital records trolley'},
{id:'power',room:8,x:320,title:'Emergency power bench'},
{id:'mechanics',room:8,x:660,title:'Mechanical workbench'},
{id:'dispatch',room:8,x:1030,title:'Dispatch and radio desk'},
{id:'c13-ticket',room:9,x:620,title:'Station ticket punch'},
{id:'c13-clock',room:0,x:555,title:'Vale’s master watch'},
{id:'c13-wiring',room:1,x:750,title:'Departure relay panel'},
{id:'c13-cabin',room:2,x:1230,title:'Cabin 07 brass seal'},
{"id": "c15-entry", "room": 12, "x": 520, "title": "Entrance inspection bench"},{"id": "c15-clock", "room": 12, "x": 830, "title": "Clock workbench"},{"id": "c15-depot", "room": 13, "x": 550, "title": "Depot controls"},{"id": "c15-memory", "room": 13, "x": 780, "title": "Historical coupling"},{"id": "c15-audio", "room": 12, "x": 1020, "title": "Recording desk"},{"id": "c15-archive", "room": 13, "x": 1020, "title": "Historical archive"},
{id:'c14-seat',room:0,x:1100,title:'Reservation copies'}, {id:'c14-dining',room:10,x:690,title:'Dining service desk'}, {id:'c14-witness',room:10,x:1100,title:'Witness reconstruction desk'}, {id:'c14-glass',room:6,x:950,title:'Reflection instruments'}, {id:'c14-identity',room:10,x:1320,title:'Authenticity test'}, {id:'c14-office',room:11,x:710,title:'Restricted register'},
{id:'c17-ward',room:16,x:1040,title:'Ward 05 admission and bedside mechanisms'},
{id:'c17-archive',room:17,x:1080,title:'Medical records archive desk'},
{id:'c17-lab',room:18,x:1040,title:'Memory resonance and research instruments'},
{id:'c17-staff',room:19,x:1020,title:'Staff quarters evidence station'},
{id:'c18-terminal',room:20,x:1040,title:'Station terminal mechanisms'},
{id:'c18-platforms',room:21,x:1040,title:'Platform mechanisms'},
{id:'c18-tower',room:22,x:1040,title:'Clockwork tower mechanisms'}, {id:'c19-archive',room:23,x:1040,title:'Archive mechanisms'}, {id:'c19-office',room:24,x:1040,title:'Identity registration mechanisms'}, {id:'c19-vault',room:25,x:1040,title:'Vault mechanisms'}, {id:'c20-theatre',room:26,x:1040,title:'Memory theatre'}, {id:'c20-private',room:27,x:1040,title:'Private compartment'}, {id:'c20-realm',room:28,x:1040,title:'Fragmented realm'}];
export const ADVANCED_PUZZLES=[
 def('circuit','Emergency circuit','power','toggle',['A','B','C','D','E','F'],[0,0,0,0,0,0],[[1,0,1,1,0,1]],'Four circuits must be active. B and E are damaged and must remain isolated.','Emergency feed restored; a protected relay powers the engineering desk.'),
 def('relay','Bridge the relay','power','connect',['Battery','Fuse','Lamp','Return'],[-1,-1,-1,-1],[[1,2,3,0]],'Route Battery to Fuse, Fuse to Lamp, Lamp to Return, and Return back to Battery.','The relay label reveals that the railway ran on a closed circuit.',{requires:['circuit']}),
 def('pressure','Pressure governor','power','dial',['Intake','Return','Safety'],[0,0,0],[[6,3,2]],'The intake is twice the return; return is three. The safety valve must be two.','The governor maintains pressure despite the idle locomotive.',{requires:['relay']}),
 def('bypass','Emergency bypass','power','toggle',['Primary','Backup','Isolate','Ground'],[0,0,0,0],[[1,0,1,1],[0,1,1,1]],'Use exactly one feed (primary OR backup). Both isolation and grounding must be engaged.','Either protected feed unlocks an emergency equipment drawer.',{requires:['circuit'],rewardSupply:'battery'}),
 def('gear','Gear alignment','mechanics','rotate',['Drive','Idler','Output'],[0,0,0],[[1,3,2]],'The drive arrow points east, the idler west, and the output south.','An unusual gear tooth carries the initials of the missing mechanic.'),
 def('lock','Tool chest combination','mechanics','dial',['I','II','III','IV'],[0,0,0,0],[[1,9,2,7]],'The manufacturer stamped the chest with the year 1927.','A spare brass tool and maintenance note lie inside.',{requires:['gear'],rewardSupply:'decoy'}),
 def('assembly','Escapement assembly','mechanics','order',['Spring','Wheel','Pallet','Cover'],[3,1,0,2],[[0,1,2,3]],'The spring supports the wheel; the pallet sits above the wheel; the cover is fitted last.','The escapement records an impossible extra minute.',{requires:['gear']}),
 def('brake','Brake interlock','mechanics','toggle',['Vent','Clutch','Release','Lock'],[1,1,0,1],[[1,0,1,0]],'Keep the vent open; disengage clutch and lock before opening release.','A maintenance report confirms that the train cannot stop normally.',{requires:['pressure'],timed:45}),
 def('dispatch','Dispatch sequence','dispatch','order',['Inspect track','Set route','Clear signal','Depart'],[2,0,3,1],[[0,1,2,3]],'Inspect before setting the route; clear the signal only after the route is set; depart last.','The old dispatcher approved a route that no longer exists.',{requires:['relay']}),
 def('radio','Receiver pulse code','dispatch','order',['Low','Middle','High','Pause'],[2,0,3,1],[[0,2,1,3]],'The recording is also transcribed: low tone, high tone, middle tone, silence.','The receiver repeats a call from a station removed from the timetable.',{audio:[0,2,1,3]}),
 def('reverse','Reversed announcement','dispatch','order',['Board','Wait','Leave','Return'],[0,2,3,1],[[3,2,1,0]],'The tape reads: Board, Wait, Leave, Return. Rewind and arrange the words in reverse playback order.','The reversed announcement tells a traveller to return before boarding.',{requires:['radio'],audio:[0,1,2,3]}),
 def('manifest12','Manifest reconciliation','ledger','connect',['Rowan','Mara','Vale','Lena'],[-1,-1,-1,-1],[[2,0,3,1]],'Seat column in order: 04, 09, 13, 18. Rowan has 13; Mara 04; Vale 18; Lena 09.','The corrected list shows a second entry for seat 13.',{targets:['04','09','13','18']}),
 def('timeline12','Incident chronology','ledger','order',['Departure','Signal failure','Passenger missing','Arrival due'],[3,2,0,1],[[0,1,2,3]],'Departure 23:57; signal failure 23:59; passenger missing 00:00; arrival due 00:03.','The incident took place during the missing minute.'),
 def('testimony','Conflicting testimony','ledger','toggle',['Vale: 23:57','Mara: 00:03','Rowan: 23:57','Clerk: 01:00'],[0,0,0,0],[[1,0,1,0]],'The question is which witnesses report departure at 23:57, not arrival or an unrelated time.','Two independent witnesses remember the original departure.',{requires:['timeline12']}),
 def('signal12','Semaphore alignment','signals','rotate',['West signal','Central signal','East signal'],[0,0,0],[[2,1,3]],'The western arm points south, central east, eastern west.','The signal arrangement points toward a hidden siding.'),
 def('light12','Window beacon','signals','toggle',['Near','Middle','Far','Roof'],[0,0,0,0],[[1,0,1,0]],'The lookout marked only the near and far lamps. Keep the middle and roof lamps dark.','The windows reveal a repeated station silhouette.',{requires:['signal12'],timed:35}),
 def('mirror12','Mirror compass','optics','rotate',['Left','Centre','Right'],[0,0,0],[[3,0,1]],'The ordinary diagram reads east, north, west. In a horizontal reflection east and west exchange places.','A reversed compass reveals a route through the mirror.',{realms:['reflection']}),
 def('memory12','Memory fragments','optics','order',['Platform','Ticket','Carriage','Midnight'],[2,3,0,1],[[0,1,2,3]],'First the platform, then the ticket, then the carriage, finally midnight.','A memory of the first journey is recovered.',{realms:['memory'],requires:['mirror12']}),
 def('ward12','Medical transfer codes','ward','dial',['Ward','Patient','Carriage'],[0,0,0],[[7,3,8]],'Transfer order: Ward 07, patient 03, carriage 08. Enter the final digit of each identifier.','The transfer register names the same passenger in two wards.',{rewardSupply:'med'}),
 def('paradox12','The impossible transfer','ward','connect',['Ordinary record','Reflection record','Memory record'],[-1,-1,-1],[[1,2,0]],'Ordinary: arrival report. Reflection: mirrored identity. Memory: departure report. Match these to the three document headings.','The three versions agree on one traveller, but disagree on when they boarded.',{targets:['Departure','Arrival','Identity'],requires:['manifest12','memory12','ward12']}),
 def('c13-punch','Punch the departure ticket','c13-ticket','toggle',['First','Second','Third','Fourth'],[0,0,0,0],[[1,0,1,1]],'The ticket stub marks first, third and fourth. Leave the second position blank.','The punched ticket opens the last departure gate.'),
 def('c13-watch','Align the master watch','c13-clock','rotate',['Hour','Minute','Small dial'],[0,2,0],[[1,0,3]],'Vale’s envelope and station notice read east, north, west. Align the three pointers.','Vale’s master watch is aligned to the time before midnight.'),
 def('c13-signal','Restore the departure relay','c13-wiring','connect',['Platform','Relay','Bell'],[-1,-1,-1],[[0,1,2]],'Connect Platform to Relay, Relay to Bell, and Bell to Return as shown on the diagram.','The signal reaches the last carriage; the clock is ready.',{targets:['Relay','Bell','Return']}),
 def('c13-seal','Assemble the cabin seal','c13-cabin','order',['Rail','Bell','Eye'],[2,0,1],[[0,1,2]],'The diagram shows rail at the hinge, bell at centre, eye at the glass. Arrange them in that order.','The cabin seal releases the original brass latch.'),
 def("c15-entrance","The Abandoned Entrance","c15-entry","toggle",["Outer", "Alarm", "Inner"],[0, 0, 0],[[1, 0, 1]],"Outer and inner engaged; alarm off.","Historical mechanism restored: The Abandoned Entrance",{"chapter": 3, "requires": []}),
 def("c15-photo","Eleven Years Earlier","c15-entry","order",["Clock", "Rowan", "Traveller"],[2, 0, 1],[[0, 1, 2]],"Clock, Rowan, traveller.","Historical mechanism restored: Eleven Years Earlier",{"chapter": 3, "requires": ["c15-entrance"]}),
 def("c15-clock","The Broken Railway Clock","c15-clock","rotate",["First", "Second", "Third"],[1, 1, 1],[[0, 3, 2]],"North, west, south.","Historical mechanism restored: The Broken Railway Clock",{"chapter": 3, "requires": ["c15-photo"]}),
 def("c15-warning","The Engineer’s Warning","c15-clock","dial",["Brake", "Signal", "Reserve"],[0, 0, 0],[[4, 0, 2]],"Pressure 4, integrity 0, reserve 2.","Historical mechanism restored: The Engineer’s Warning",{"chapter": 3, "requires": ["c15-clock"]}),
 def("c15-signal","The Forgotten Signal","c15-depot","rotate",["Approach", "Stop", "Departure"],[0, 1, 0],[[1, 0, 3]],"East, north, west.","Historical mechanism restored: The Forgotten Signal",{"chapter": 3, "requires": ["c15-warning"]}),
 def("c15-generator","The Depot Generator","c15-depot","connect",["Feed", "Return", "Control"],[-1, -1, -1],[[1, 2, 0]],"Feed to fuse, return to earth, control to relay.","Historical mechanism restored: The Depot Generator",{"chapter": 3, "targets": ["Relay", "Fuse", "Earth"], "requires": ["c15-signal"]}),
 def("c15-brake","The Emergency Brake","c15-depot","dial",["Reservoir", "Cylinder", "Release"],[0, 0, 0],[[4, 2, 0]],"Reservoir 4, cylinder 2, release 0.","Historical mechanism restored: The Emergency Brake",{"chapter": 3, "requires": ["c15-generator"]}),
 def("c15-echo","The Passenger Echoes","c15-memory","connect",["Edmund", "Thomas", "Beatrice"],[-1, -1, -1],[[2, 0, 1]],"Edmund brake, Thomas signal, Beatrice register.","Historical mechanism restored: The Passenger Echoes",{"chapter": 3, "targets": ["Signal", "Register", "Brake"], "realms": ["memory"], "requires": ["c15-brake"]}),
 def("c15-coupling","The Rusted Mechanism","c15-memory","toggle",["First", "Middle", "Third"],[0, 0, 0],[[1, 0, 1]],"First and third pins engaged.","Historical mechanism restored: The Rusted Mechanism",{"chapter": 3, "realms": ["memory"], "requires": ["c15-echo"]}),
 def("c15-audio","The Last Recorded Departure","c15-audio","order",["Warning bell", "Silence", "Whistle"],[2, 1, 0],[[0, 1, 2]],"Warning bell, silence, whistle.","Historical mechanism restored: The Last Recorded Departure",{"chapter": 3, "requires": ["c15-coupling"]}),
 def("c15-timeline","The Erased Timeline","c15-archive","order",["Warning", "Signal failure", "Departure", "Alteration"],[3, 0, 2, 1],[[0, 1, 2, 3]],"22:40, 23:48, 23:57, 00:03.","Historical mechanism restored: The Erased Timeline",{"chapter": 3, "requires": ["c15-audio"]}),
 def("c15-manifest","The Original Manifest","c15-archive","connect",["Rowan", "Traveller", "Engineer"],[-1, -1, -1],[[1, 2, 0]],"Rowan seat 13, traveller 07, engineer unsigned certificate.","Historical mechanism restored: The Original Manifest",{"chapter": 3, "targets": ["Unsigned certificate", "Seat 13", "Passenger 07"], "requires": ["c15-timeline"]}),
 def("c14-reservation","The Empty Reservation","c14-seat","order",["Rowan", "Struck-through name", "Vacant"],[2, 0, 1],[[0, 1, 2]],"The carbon copy gives Rowan, struck-through name, vacant.","The reservation was erased.",{"chapter": 2, "requires": []}),
 def("c14-seating","Dinner for Thirteen","c14-dining","order",["Seat 1", "Seat 2", "Seat 3", "Seat 4"],[0, 1, 2, 3],[[1, 0, 3, 2]],"Read the plan from the kitchen: 2, 1, 4, 3.","The fourth setting belonged to Rowan.",{"chapter": 2, "requires": ["c14-reservation"]}),
 def("c14-orders","The Steward’s Ledger","c14-dining","dial",["Soup", "Fish", "Tea"],[0, 0, 0],[[2, 1, 0]],"The ledger counts two soups, one fish, no tea.","The missing meal was cancelled.",{"chapter": 2, "requires": ["c14-seating"]}),
 def("c14-interview","The Missing Interview","c14-witness","order",["Station", "Witness", "Meal", "Disappearance"],[2, 0, 3, 1],[[0, 1, 2, 3]],"Elena numbered station, witness, meal, disappearance.","The witness sequence contradicts the register.",{"chapter": 2, "requires": ["c14-orders"]}),
 def("c14-chronology","The Journalist’s Notebook","c14-witness","order",["Vanished meal", "Mirror knock", "Black register"],[1, 2, 0],[[0, 1, 2]],"Tomorrow’s entry lists vanished meal, mirror knock, black register.","The next incident has already been recorded.",{"chapter": 2, "requires": ["c14-interview"]}),
 def("c14-compass","A Photograph Without Rowan","c14-glass","rotate",["First", "Second", "Third"],[0, 0, 0],[[3, 2, 0]],"East, south, north becomes west, south, north in the reflection.","The hidden negative aligns.",{"chapter": 2, "requires": ["c14-chronology"], "realms": ["reflection"]}),
 def("c14-voice","Voices Through the Glass","c14-glass","order",["Knock twice", "Pause", "Bell once"],[2, 1, 0],[[0, 1, 2]],"The transcript of the genuine voice is two knocks, pause, one bell.","Rowan’s true signal is isolated.",{"chapter": 2, "requires": ["c14-compass"], "realms": ["reflection"]}),
 def("c14-identity","The False Passenger","c14-identity","connect",["Scarf", "Station", "Promise"],[-1, -1, -1],[[1, 2, 0]],"The real Rowan recalls the blue scarf, Blackwater and being remembered.","The imitation cannot answer the three questions.",{"chapter": 2, "requires": ["c14-voice"], "targets": ["Remember me", "Blue", "Blackwater"]}),
 def("c14-cipher","The Conductor’s Cipher","c14-office","dial",["Passenger", "Seat", "Witnesses"],[0, 0, 0],[[7, 3, 3]],"The cipher card gives 7, 3, 3.","The restricted register unlocks.",{"chapter": 2, "requires": ["c14-identity"]}),
 def("c14-register","The Forgotten Manifest","c14-office","connect",["Departure copy", "Arrival copy", "Reflection copy"],[-1, -1, -1],[[1, 0, 2]],"Departure names Rowan; arrival is vacant; reflection shows Passenger 07.","The current timeline does not contain Rowan.",{"chapter": 2, "requires": ["c14-cipher"], "targets": ["Vacant", "Rowan", "Passenger 07"]}),
 def("c16-gesture","The Unmoving Reflection","c16-entry","order",["Hand", "Step", "Blink"],[2, 0, 1],[[0, 1, 2]],"Hand, step, blink.","Reflection discovery: The Unmoving Reflection",{"chapter": 4, "requires": []}),
 def("c16-entrance","The Mirror Entrance","c16-entry","rotate",["Left", "Right", "Crown"],[0, 0, 1],[[1, 3, 0]],"East, west, north.","Reflection discovery: The Mirror Entrance",{"chapter": 4, "requires": ["c16-gesture"]}),
 def("c16-beam","The Fractured Light","c16-optics","rotate",["A", "B", "C"],[0, 0, 0],[[1, 1, 2]],"Use the optical tracing to guide the beam.","Reflection discovery: The Fractured Light",{"chapter": 4, "requires": ["c16-entrance"], "realms": ["reflection"]}),
 def("c16-route","The Impossible Corridor","c16-optics","order",["Gallery", "Ceiling door", "Return arch", "Inverted carriage"],[2, 0, 3, 1],[[0, 1, 2, 3]],"Follow the corridor diagram.","Reflection discovery: The Impossible Corridor",{"chapter": 4, "requires": ["c16-beam"]}),
 def("c16-identity","The Reversed Passenger","c16-identity","connect",["Rowan", "Mara", "Vale"],[-1, -1, -1],[[1, 2, 0]],"Rowan recalls station, Mara archive, Vale clock.","Reflection discovery: The Reversed Passenger",{"chapter": 4, "requires": ["c16-route"], "targets": ["Clock", "Station", "Archive"]}),
 def("c16-photo","The Photograph Behind Glass","c16-identity","connect",["Station", "Empty seat", "Outer bolt"],[-1, -1, -1],[[1, 2, 0]],"Match platform, occupied seat, inner bolt.","Reflection discovery: The Photograph Behind Glass",{"chapter": 4, "requires": ["c16-identity"], "targets": ["Inner bolt", "Platform", "Occupied seat"], "realms": ["reflection"]}),
 def("c16-voice","The Voice That Lies","c16-voice","order",["Knock", "Silence", "Name"],[2, 0, 1],[[0, 1, 2]],"Knock, silence, name.","Reflection discovery: The Voice That Lies",{"chapter": 4, "requires": ["c16-photo"], "audio": [0, 3, 2], "realms": ["reflection"]}),
 def("c16-inverse","The Inverted Mechanism","c16-voice","rotate",["A", "B", "C"],[0, 1, 0],[[3, 2, 1]],"West, south, east.","Reflection discovery: The Inverted Mechanism",{"chapter": 4, "requires": ["c16-voice"]}),
 def("c16-versions","Two Versions of Rowan","c16-shards","connect",["Original", "Reflected", "Shared number"],[-1, -1, -1],[[2, 0, 1]],"Scarf, return ticket, Passenger 07.","Reflection discovery: Two Versions of Rowan",{"chapter": 4, "requires": ["c16-inverse"], "targets": ["Return ticket", "Passenger 07", "Blue scarf"]}),
 def("c16-shards","The Shattered Passage","c16-shards","rotate",["First", "Second", "Third"],[1, 1, 0],[[0, 2, 1]],"North, south, east.","Reflection discovery: The Shattered Passage",{"chapter": 4, "requires": ["c16-versions"]}),
 def("c16-reconstruct","Passenger 07 Reconstructed","c16-archive","order",["Station", "Warning", "Erased name", "Ward"],[3, 1, 0, 2],[[0, 1, 2, 3]],"Station, warning, erased name, ward.","Reflection discovery: Passenger 07 Reconstructed",{"chapter": 4, "requires": ["c16-shards"]}),
 def("c16-medical","The Physician’s Confidential Record","c16-archive","connect",["Passenger 07", "Rowan", "Physician"],[-1, -1, -1],[[1, 2, 0]],"Ward 05, return ticket, memory receipt.","Reflection discovery: The Physician’s Confidential Record",{"chapter": 4, "requires": ["c16-reconstruct"], "targets": ["Memory receipt", "Ward 05", "Return ticket"]})
];

// Chapter V — Ward 05: fifteen persistent, data-driven medical and memory puzzles.
ADVANCED_PUZZLES.push(
 def('c17-admission-lock','Admission Lock 007','c17-ward','dial',['Patient','Bed','Ward'],[0,0,0],[[7,7,5]],'The card reads Patient 007, Bed 07, Ward 05. Enter the three identifying numbers.','The intake drawer opens and reveals the patient token.',{chapter:5}),
 def('c17-bedside-sequence','Bedside Signal Sequence','c17-ward','order',['Bell','Monitor','Curtain','Lamp'],[2,0,3,1],[[0,1,2,3]],'The nurse log says: ring the bell, confirm the monitor, close the curtain, then dim the lamp.', 'The bedside cabinet releases a hidden observation key.',{chapter:5,requires:['c17-admission-lock']}),
 def('c17-medication-cabinet','Medication Cabinet','c17-ward','connect',['Chart A','Chart B','Chart C','Chart D'],[-1,-1,-1,-1],[[2,0,3,1]],'Chart A: C. Bennett; Chart B: E. Whitlock; Chart C: C. Vane; Chart D: S. Ashford. Match each chart to its signature.', 'The cabinet contains a sealed archive key.',{chapter:5,requires:['c17-bedside-sequence'],targets:['E. Whitlock','S. Ashford','C. Bennett','C. Vane']}),
 def('c17-observation-shutter','Observation Shutter','c17-ward','rotate',['Left shutter','Centre shutter','Right shutter'],[0,0,0],[[1,3,2]],'The scratch marks show east, west, south. Align the three shutters to reveal the hidden stair.', 'The observation window exposes the basement entrance.',{chapter:5,requires:['c17-medication-cabinet']}),
 def('c17-archive-cipher','Basement Archive Cipher','c17-archive','dial',['Patient','Copy','Year','Drawer'],[0,0,0,0],[[7,3,1,1]],'The index says Patient 07, third copy, first trial year, first drawer.', 'The duplicate register is released.',{chapter:5,requires:['c17-observation-shutter']}),
 def('c17-patient-timeline','Patient Timeline Reconstruction','c17-archive','order',['First trial','Observation','Transfer','Departure'],[3,1,0,2],[[0,1,2,3]],'The carbon copy dates the trial first, observation second, transfer third and railway departure last.', 'A chronological timeline appears in Clara’s second index.',{chapter:5,requires:['c17-archive-cipher']}),
 def('c17-cylinder-sequence','Wax Cylinder Sequence','c17-archive','order',['Bell','Pause','Heartbeat','Physician'],[2,0,3,1],[[0,1,2,3]],'The transcript gives: bell, silence, two heartbeats, then the physician speaks.', 'The recording cylinder identifies the second heartbeat as delayed.',{chapter:5,requires:['c17-patient-timeline'],audio:[0,3,1,2]}),
 def('c17-resonance-calibration','Memory Resonance Calibration','c17-lab','rotate',['Object trace','Audio trace','Witness trace'],[0,0,0],[[2,1,3]],'The manual says align the object trace south, audio trace east and witness trace west.', 'The Memory Resonance Device is calibrated.',{chapter:5,requires:['c17-cylinder-sequence'],realms:['memory']}),
 def('c17-memory-order','Fragments of Arrival','c17-lab','connect',['Platform','Observation','Arrival','Voice'],[-1,-1,-1,-1],[[0,1,2,3]],'Match each recovered fragment to its corresponding resonance channel in the order shown by the manual.', 'Two memories can now be reconstructed without overwriting the original evidence.',{chapter:5,requires:['c17-resonance-calibration'],targets:['Platform trace','Observation trace','Arrival trace','Voice trace']}),
 def('c17-ward-circuit','Isolation Ward Circuit','c17-lab','toggle',['Relay A','Relay B','Glass feed','Alarm feed','Ground'],[0,0,0,0,0],[[1,0,1,0,1]],'Power the relay and glass feed, isolate the alarm feed and ground the panel.', 'The isolation shutter can be operated safely.',{chapter:5,requires:['c17-memory-order'],rewardSupply:'battery'}),
 def('c17-isolation-protocol','Isolation Protocol','c17-lab','order',['Interrupt relay','Authenticate voice','Close shutter','Confirm silence'],[2,0,3,1],[[0,1,2,3]],'Ashford’s procedure requires the relay to be interrupted before voice authentication; close the shutter and confirm silence last.', 'The restricted observation chamber opens.',{chapter:5,requires:['c17-ward-circuit']}),
 def('c17-transfer-dossier','Transfer Dossier','c17-staff','connect',['Hospital copy','Railway copy','Patient copy'],[-1,-1,-1],[[2,0,1]],'The hospital copy is the treatment record, the railway copy is the departure record and the patient copy is the identity record.', 'The sealed transfer envelope is authenticated.',{chapter:5,requires:['c17-isolation-protocol'],targets:['Departure record','Identity record','Treatment record']}),
 def('c17-identity-matrix','Identity Matrix 007','c17-staff','connect',['Number','Name','Memory','Witness'],[-1,-1,-1,-1],[[0,1,3,2]],'Match the number to the patient number, the name to the arrival name, the memory to the memory trace, and the witness to the original witness.', 'The identity matrix reveals a missing signature, not a missing person.',{chapter:5,requires:['c17-transfer-dossier'],targets:['Patient number','Arrival name','Original witness','Memory trace']}),
 def('c17-arrival-reconstruction','The Unrecorded Arrival','c17-staff','order',['Platform','Admission','Observation','Departure'],[3,2,0,1],[[0,1,2,3]],'The platform trace precedes admission; observation follows admission; the railway departure is last.', 'The missing arrival is reconstructed as an event without a recorded destination.',{chapter:5,requires:['c17-identity-matrix']}),
 def('c17-final-file','The Empty Ward Final File','c17-staff','connect',['Patient 07','Rowan','Celeste','Ward 05'],[-1,-1,-1,-1],[[0,1,2,3]],'Match Passenger 07 to Ward 05, Rowan to the earlier ticket, Celeste to the signed protocol and the ward to the closure report.', 'The final file opens. The next destination is the Impossible Station.',{chapter:5,requires:['c17-arrival-reconstruction'],targets:['Ward 05','Earlier ticket','Signed protocol','Closure report']}),
 def("c18-arrival","The Impossible Arrival","c18-terminal","order",[
 "Inspection",
 "Admission",
 "Departure",
 "Return"
],[
 2,
 0,
 3,
 1
],[
 [
  0,
  1,
  2,
  3
 ]
],"Inspection precedes admission; departure follows, then return.","The station records the resolved mechanism.",{
 "chapter": 6,
 "requires": []
}),
 def("c18-ticket","The Ticket Without a Date","c18-terminal","dial",[
 "First punch",
 "Second punch",
 "Third punch"
],[
 0,
 0,
 0
],[
 [
  0,
  7,
  3
 ]
],"The undated ticket reads 0, 7, 3.","The station records the resolved mechanism.",{
 "chapter": 6,
 "requires": [
  "c18-arrival"
 ]
}),
 def("c18-clocks","The Thousand Clocks","c18-terminal","rotate",[
 "West",
 "Centre",
 "East"
],[
 2,
 0,
 0
],[
 [
  0,
  1,
  2
 ]
],"North, east, south in that order.","The station records the resolved mechanism.",{
 "chapter": 6,
 "requires": [
  "c18-ticket"
 ]
}),
 def("c18-register","The Stationmaster’s Register","c18-terminal","connect",[
 "Bell",
 "Thorne",
 "Crowe"
],[
 -1,
 -1,
 -1
],[
 [
  1,
  2,
  0
 ]
],"Bell records number, Thorne time, Crowe ticket.","The station records the resolved mechanism.",{
 "chapter": 6,
 "targets": [
  "Ticket",
  "Number",
  "Time"
 ],
 "requires": [
  "c18-clocks"
 ]
}),
 def("c18-platform","The Missing Platform","c18-platforms","order",[
 "North arch",
 "East stair",
 "Outer platform"
],[
 2,
 0,
 1
],[
 [
  0,
  1,
  2
 ]
],"Follow north arch, east stair, outer platform.","The station records the resolved mechanism.",{
 "chapter": 6,
 "requires": [
  "c18-register"
 ]
}),
 def("c18-gate","The Broken Departure Gate","c18-platforms","toggle",[
 "Pin A",
 "Pin B",
 "Pin C"
],[
 0,
 0,
 0
],[
 [
  1,
  0,
  1
 ]
],"Engage A and C; isolate B. Solve in Past.","The station records the resolved mechanism.",{
 "chapter": 6,
 "era": "Past",
 "requires": [
  "c18-platform"
 ]
}),
 def("c18-announcement","The Reversed Announcement","c18-platforms","order",[
 "Bell",
 "Pause",
 "Knock",
 "Voice"
],[
 3,
 1,
 0,
 2
],[
 [
  0,
  1,
  2,
  3
 ]
],"The transcript reads bell, pause, knock, voice.","The station records the resolved mechanism.",{
 "chapter": 6,
 "audio": [
  0,
  3,
  1,
  2
 ],
 "requires": [
  "c18-gate"
 ]
}),
 def("c18-timetable","The Infinite Timetable","c18-platforms","order",[
 "Inspection",
 "Admission",
 "Departure",
 "Return"
],[
 3,
 2,
 1,
 0
],[
 [
  0,
  1,
  2,
  3
 ]
],"Inspection, admission, departure, return.","The station records the resolved mechanism.",{
 "chapter": 6,
 "requires": [
  "c18-announcement"
 ]
}),
 def("c18-traveller","The Lost Traveller’s Journey","c18-platforms","connect",[
 "Undated ticket",
 "Luggage tag",
 "Future letter"
],[
 -1,
 -1,
 -1
],[
 [
  0,
  2,
  1
 ]
],"Ticket is permission; luggage is return serial; letter is future consequence.","The station records the resolved mechanism.",{
 "chapter": 6,
 "targets": [
  "Permission",
  "Future consequence",
  "Return serial"
 ],
 "requires": [
  "c18-timetable"
 ]
}),
 def("c18-pendulum","The Clockwork Pendulum","c18-tower","rotate",[
 "Slow",
 "Balance",
 "Fast"
],[
 0,
 1,
 0
],[
 [
  3,
  0,
  1
 ]
],"West, north, east in that order.","The station records the resolved mechanism.",{
 "chapter": 6,
 "requires": [
  "c18-traveller"
 ]
}),
 def("c18-signal","The Frozen Signal","c18-tower","toggle",[
 "Lamp",
 "Reverse feed",
 "Ground"
],[
 0,
 0,
 0
],[
 [
  1,
  0,
  1
 ]
],"Enable lamp and ground; isolate reverse feed.","The station records the resolved mechanism.",{
 "chapter": 6,
 "requires": [
  "c18-pendulum"
 ]
}),
 def("c18-memory","Ward 05 Revisited","c18-tower","connect",[
 "Platform",
 "Observation",
 "Voice"
],[
 -1,
 -1,
 -1
],[
 [
  1,
  2,
  0
 ]
],"Platform matches arrival; observation receiver; voice bell.","The station records the resolved mechanism.",{
 "chapter": 6,
 "targets": [
  "Bell",
  "Arrival trace",
  "Receiver"
 ],
 "requires": [
  "c18-signal"
 ]
}),
 def("c18-loop","The Repeating Departure","c18-tower","order",[
 "Warning",
 "Inspection",
 "Departure",
 "Reset"
],[
 3,
 2,
 0,
 1
],[
 [
  0,
  1,
  2,
  3
 ]
],"Warning, inspection, departure, reset.","The station records the resolved mechanism.",{
 "chapter": 6,
 "requires": [
  "c18-memory"
 ]
}),
 def("c18-chronarch","The Chronarch’s Mechanism","c18-tower","toggle",[
 "Reset feed",
 "Exit lamp",
 "Ground"
],[
 1,
 0,
 0
],[
 [
  0,
  1,
  1
 ]
],"Disconnect reset feed, enable exit lamp and ground.","The station records the resolved mechanism.",{
 "chapter": 6,
 "requires": [
  "c18-loop"
 ]
}),
 def("c18-manifest","The Hidden Manifest","c18-tower","connect",[
 "Patient",
 "Ticket",
 "Clock"
],[
 -1,
 -1,
 -1
],[
 [
  2,
  0,
  1
 ]
],"Patient maps to observation; ticket permission; clock repeat cycle.","The station records the resolved mechanism.",{
 "chapter": 6,
 "targets": [
  "Permission",
  "Repeat cycle",
  "Observation"
 ],
 "requires": [
  "c18-chronarch"
 ]
})
);

ADVANCED_PUZZLES.push(def("c19-manifest","The Hidden Manifest","c19-archive","order",["Crescent", "Locomotive", "Key"],[0, 1, 2],[[1, 2, 0]],"The seal rubbing shows locomotive, key, crescent.","Authenticated mechanism: The Hidden Manifest",{"chapter": 7, "requires": []}));
ADVANCED_PUZZLES.push(def("c19-lock","The Registrar’s Lock","c19-archive","dial",["Shelf", "Drawer", "Folio"],[0, 0, 0],[[4, 0, 7]],"Index slip: shelf 4, drawer 0, folio 7.","Authenticated mechanism: The Registrar’s Lock",{"chapter": 7, "requires": ["c19-manifest"]}));
ADVANCED_PUZZLES.push(def("c19-alias","A Name Written Twice","c19-archive","connect",["R. Hale", "P07", "Witness 0713"],[-1, -1, -1],[[1, 0, 2]],"Alias index: R. Hale is Rowan; P07 is Passenger 07; 0713 is the unregistered witness.","Authenticated mechanism: A Name Written Twice",{"chapter": 7, "requires": ["c19-lock"], "targets": ["Passenger 07", "Rowan", "Unregistered"]}));
ADVANCED_PUZZLES.push(def("c19-photo","The Missing Photograph","c19-archive","order",["Seal", "Portrait", "Date"],[0, 1, 2],[[1, 2, 0]],"Camera slip: portrait, date, seal.","Authenticated mechanism: The Missing Photograph",{"chapter": 7, "requires": ["c19-alias"]}));
ADVANCED_PUZZLES.push(def("c19-signature","The Altered Signature","c19-archive","toggle",["Open loop", "Double underline", "Left terminal", "Closed loop"],[0, 0, 0, 0],[[1, 1, 1, 0]],"Specimen: open loop, double underline, left terminal; reject closed loop.","Authenticated mechanism: The Altered Signature",{"chapter": 7, "requires": ["c19-photo"]}));
ADVANCED_PUZZLES.push(def("c19-ticket","The Unregistered Ticket","c19-archive","dial",["I", "II", "III", "IV"],[0, 0, 0, 0],[[0, 7, 1, 3]],"Counterfoil serial 0713.","Authenticated mechanism: The Unregistered Ticket",{"chapter": 7, "requires": ["c19-signature"]}));
ADVANCED_PUZZLES.push(def("c19-registration","The Original Registration","c19-office","connect",["Original", "Amended", "Blank ticket"],[-1, -1, -1],[[1, 2, 0]],"Original witness; amended passenger; blank ticket unnamed.","Authenticated mechanism: The Original Registration",{"chapter": 7, "requires": ["c19-ticket"], "targets": ["Unnamed", "Witness", "Passenger"]}));
ADVANCED_PUZZLES.push(def("c19-family","A Family Before Midnight","c19-office","connect",["Rowan", "Lena", "Vale"],[-1, -1, -1],[[2, 0, 1]],"Rowan knew Passenger 07; Eleanor escorted Lena; Vale loaned Celeste the clock.","Authenticated mechanism: A Family Before Midnight",{"chapter": 7, "requires": ["c19-registration"], "targets": ["Eleanor", "Celeste", "Passenger 07"]}));
ADVANCED_PUZZLES.push(def("c19-testimony","The Witness Who Lied","c19-office","toggle",["Seat 13", "Seat 09", "Original carbon", "False witness"],[0, 0, 0, 0],[[1, 0, 1, 0]],"Use seat 13 and original carbon; reject seat 09 and false witness.","Authenticated mechanism: The Witness Who Lied",{"chapter": 7, "requires": ["c19-family"]}));
ADVANCED_PUZZLES.push(def("c19-history","The Rewritten History","c19-office","order",["Transfer", "Departure", "Selection", "Meeting"],[0, 1, 2, 3],[[2, 3, 0, 1]],"Chronology strip: selection, meeting, transfer, departure.","Authenticated mechanism: The Rewritten History",{"chapter": 7, "requires": ["c19-testimony"]}));
ADVANCED_PUZZLES.push(def("c19-ward","Ward 05 Patient Connections","c19-office","connect",["Observation", "Resonance", "Copy"],[-1, -1, -1],[[2, 0, 1]],"Observation is meeting; resonance is voices; copy is independent carbon.","Authenticated mechanism: Ward 05 Patient Connections",{"chapter": 7, "requires": ["c19-history"], "targets": ["Voices", "Carbon", "Meeting"]}));
ADVANCED_PUZZLES.push(def("c19-agreement","The Forgotten Agreement","c19-office","toggle",["Preserve list", "Erase all names", "Limited consent"],[0, 0, 0],[[1, 0, 1]],"Agreement preserves the list; consent is limited; no erasure of all names.","Authenticated mechanism: The Forgotten Agreement",{"chapter": 7, "requires": ["c19-ward"]}));
ADVANCED_PUZZLES.push(def("c19-erased","The Erased Archive","c19-vault","toggle",["Original seal", "Backup carbon", "Destroy original"],[0, 0, 0],[[1, 1, 0]],"Preserve original seal and backup carbon; reject destruction.","Authenticated mechanism: The Erased Archive",{"chapter": 7, "requires": ["c19-agreement"]}));
ADVANCED_PUZZLES.push(def("c19-nameless","The Nameless Record","c19-vault","order",["Compare voice", "Confirm identity", "Inspect ticket"],[0, 1, 2],[[2, 0, 1]],"Inspect ticket, compare voice, then confirm identity.","Authenticated mechanism: The Nameless Record",{"chapter": 7, "requires": ["c19-erased"]}));
ADVANCED_PUZZLES.push(def("c19-vault","The Sealed Vault","c19-vault","toggle",["Isolation", "Alarm feed", "Grounding"],[0, 0, 0],[[1, 0, 1]],"Vault notice: isolation and grounding on; alarm feed off.","Authenticated mechanism: The Sealed Vault",{"chapter": 7, "requires": ["c19-nameless"]}));
ADVANCED_PUZZLES.push(def("c19-impostor","The Passenger Who Wasn’t There","c19-vault","connect",["Authentic voice", "Impostor", "True seat"],[-1, -1, -1],[[1, 2, 0]],"Authentic voice recalls promise; impostor repeats time; true seat is 13.","Authenticated mechanism: The Passenger Who Wasn’t There",{"chapter": 7, "requires": ["c19-vault"], "targets": ["13", "Promise", "Time"]}));
ADVANCED_PUZZLES.push(def("c19-network","The Original Passenger Network","c19-vault","connect",["Rowan", "Mara", "Vale", "Lena"],[-1, -1, -1, -1],[[1, 2, 3, 0]],"Rowan—Passenger 07; Mara—Rowan; Vale—Celeste; Lena—Eleanor.","Authenticated mechanism: The Original Passenger Network",{"chapter": 7, "requires": ["c19-impostor"], "targets": ["Eleanor", "Passenger 07", "Rowan", "Celeste"]}));
ADVANCED_PUZZLES.push(def("c19-signature-final","Passenger 07’s Signature","c19-vault","order",["Close vault", "Authenticate carbon", "Restore original", "Secure witness list"],[0, 1, 2, 3],[[2, 1, 3, 0]],"Restoration plan: restore original, authenticate carbon, secure witness list, close vault.","Authenticated mechanism: Passenger 07’s Signature",{"chapter": 7, "requires": ["c19-network"]}));
const evidenceRequirements19={"manifest": ["ledger", "seal"], "lock": ["index"], "alias": ["alias"], "photo": ["photo-left", "photo-right", "camera"], "signature": ["signature", "forgery"], "ticket": ["ticket", "counterfoil"], "registration": ["register", "amendment"], "family": ["rowan-letter", "lena", "nurse", "vale", "celeste"], "testimony": ["false", "true"], "history": ["timeline"], "ward": ["ward", "resonance", "copy"], "agreement": ["agreement", "consent"], "erased": ["duplicate", "eraser"], "nameless": ["voice", "nameless"], "vault": ["relay"], "impostor": ["true", "false", "voice", "nameless"], "network": ["vault", "witness"], "signature-final": ["sequence", "authorization", "scope"]};
ADVANCED_PUZZLES.push(def("c20-price","The Price of the Manifest","c20-theatre","toggle",["Keep record", "Destroy record", "Preserve testimony"],[0, 0, 0],[[1, 0, 1]],"Keep the record and preserve testimony; reject destruction.","Memory mechanism: The Price of the Manifest",{"chapter": 8, "requires": []}));
ADVANCED_PUZZLES.push(def("c20-projector","The Silent Projector","c20-theatre","toggle",["Lamp", "Ground", "Shutter", "Bypass"],[0, 0, 0, 0],[[1, 1, 1, 0]],"Lamp, ground and shutter on; bypass off.","Memory mechanism: The Silent Projector",{"chapter": 8, "requires": ["c20-price"]}));
ADVANCED_PUZZLES.push(def("c20-photo","A Photograph in Pieces","c20-theatre","order",["Witness", "Window", "Rowan"],[0, 1, 2],[[1, 2, 0]],"Window left, Rowan centre, witness right.","Memory mechanism: A Photograph in Pieces",{"chapter": 8, "requires": ["c20-projector"]}));
ADVANCED_PUZZLES.push(def("c20-agreement","The Night of the Agreement","c20-theatre","order",["Departure", "Amendment", "Meeting", "Agreement"],[0, 1, 2, 3],[[2, 3, 1, 0]],"Meeting 18:20, agreement 19:05, amendment 21:40, departure 23:57.","Memory mechanism: The Night of the Agreement",{"chapter": 8, "requires": ["c20-photo"]}));
ADVANCED_PUZZLES.push(def("c20-audio","The Voice Behind the Recording","c20-theatre","order",["Bell", "Voice", "Knock", "Pause"],[0, 1, 2, 3],[[2, 3, 1, 0]],"Knock, pause, voice, bell.","Memory mechanism: The Voice Behind the Recording",{"chapter": 8, "requires": ["c20-agreement"]}));
ADVANCED_PUZZLES.push(def("c20-promise","Rowan’s Forgotten Promise","c20-private","connect",["Promise", "Letter"],[-1, -1],[[1, 0]],"Promise identifies protection; letter confirms witnesses.","Memory mechanism: Rowan’s Forgotten Promise",{"chapter": 8, "requires": ["c20-audio"], "targets": ["Witnesses", "Protection"]}));
ADVANCED_PUZZLES.push(def("c20-compartment","The Private Compartment","c20-private","dial",["I", "II", "III", "IV"],[0, 0, 0, 0],[[0, 7, 1, 3]],"The key is stamped 0713.","Memory mechanism: The Private Compartment",{"chapter": 8, "requires": ["c20-promise"]}));
ADVANCED_PUZZLES.push(def("c20-perspective","Someone Else’s Perspective","c20-private","connect",["Camera", "Patient"],[-1, -1],[[1, 0]],"Camera is doorway; patient beside Rowan.","Memory mechanism: Someone Else’s Perspective",{"chapter": 8, "requires": ["c20-compartment"], "targets": ["Beside Rowan", "Doorway"]}));
ADVANCED_PUZZLES.push(def("c20-changed","The Memory That Changed","c20-realm","connect",["Past", "Future"],[-1, -1],[[1, 0]],"Past is witness; Future is patient.","Memory mechanism: The Memory That Changed",{"chapter": 8, "requires": ["c20-perspective"], "targets": ["Patient", "Witness"]}));
ADVANCED_PUZZLES.push(def("c20-manufactured","The Manufactured Scene","c20-realm","toggle",["Original exposure", "Midnight clock", "Dusk window"],[0, 0, 0],[[1, 0, 1]],"Trust original exposure and dusk window; reject midnight clock.","Memory mechanism: The Manufactured Scene",{"chapter": 8, "requires": ["c20-changed"]}));
ADVANCED_PUZZLES.push(def("c20-ward","Ward 05’s Original Observation","c20-realm","connect",["Observation", "Resonance"],[-1, -1],[[1, 0]],"Observation corroborates photograph; resonance corroborates voices.","Memory mechanism: Ward 05’s Original Observation",{"chapter": 8, "requires": ["c20-manufactured"], "targets": ["Voices", "Photograph"]}));
ADVANCED_PUZZLES.push(def("c20-familiar","The False Familiar","c20-realm","toggle",["Protect witnesses", "Erase everyone", "Original recording"],[0, 0, 0],[[1, 0, 1]],"Protect witnesses and use original recording, reject erasure.","Memory mechanism: The False Familiar",{"chapter": 8, "requires": ["c20-ward"]}));
ADVANCED_PUZZLES.push(def("c20-witness","The Missing Witness","c20-realm","connect",["Statement", "Carbon"],[-1, -1],[[1, 0]],"Statement dates amendment; carbon confirms unsigned.","Memory mechanism: The Missing Witness",{"chapter": 8, "requires": ["c20-familiar"], "targets": ["Unsigned", "Amendment"]}));
ADVANCED_PUZZLES.push(def("c20-buried","The Buried Agreement","c20-realm","toggle",["One memory", "Preserve list", "Unlimited consent", "Keep carbon"],[0, 0, 0, 0],[[1, 1, 0, 1]],"One memory, preserve list, keep carbon; no unlimited consent.","Memory mechanism: The Buried Agreement",{"chapter": 8, "requires": ["c20-witness"]}));
ADVANCED_PUZZLES.push(def("c20-forget","Why I Chose to Forget","c20-realm","order",["Reveal route", "Reject amendment", "Restore original", "Preserve carbon"],[0, 1, 2, 3],[[2, 3, 1, 0]],"Restore original, preserve carbon, reject amendment, reveal route.","Memory mechanism: Why I Chose to Forget",{"chapter": 8, "requires": ["c20-buried"]}));
STATIONS.push({"id": "c21-engine", "room": 29, "x": 1040, "title": "Engine mechanisms"});
STATIONS.push({"id": "c21-office", "room": 30, "x": 1040, "title": "Office mechanisms"});
STATIONS.push({"id": "c21-control", "room": 31, "x": 1040, "title": "Control mechanisms"});
ADVANCED_PUZZLES.push(def("c21-summons","The Conductor's Summons","c21-engine","connect",["Summons", "Register"],[-1, -1],[[1, 0]],"Summons bears seal; register names superintendent.","Conductor mechanism: The Conductor's Summons",{"chapter": 9, "requires": [], "targets": ["Superintendent", "Seal"]}));
ADVANCED_PUZZLES.push(def("c21-lock","The Locked Locomotive","c21-engine","dial",["I", "II", "III", "IV"],[0, 0, 0, 0],[[2, 3, 5, 7]],"Key stamped 2357.","Conductor mechanism: The Locked Locomotive",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-engine","The Engine That Never Stops","c21-engine","toggle",["Lamp", "Anchor", "Gate", "Bypass"],[0, 0, 0, 0],[[1, 1, 1, 0]],"Lamp, anchor, gate on; bypass off.","Conductor mechanism: The Engine That Never Stops",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-plan","The Original Engineering Plan","c21-engine","order",["Gate", "Anchor", "Lamp"],[0, 1, 2],[[2, 1, 0]],"Lamp, anchor, gate.","Conductor mechanism: The Original Engineering Plan",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-photo","The Conductor's Photograph","c21-office","connect",["Wycliffe", "Harrow", "Ashbourne"],[-1, -1, -1],[[2, 0, 1]],"Wycliffe superintendent, Harrow engineer, Ashbourne director.","Conductor mechanism: The Conductor's Photograph",{"chapter": 9, "requires": [], "targets": ["Engineer", "Director", "Superintendent"]}));
ADVANCED_PUZZLES.push(def("c21-letter","The Letter Never Sent","c21-office","order",["Regret", "Family letter", "Return circuit"],[0, 1, 2],[[1, 2, 0]],"Family letter before return circuit, regret after.","Conductor mechanism: The Letter Never Sent",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-departure","The First Departure","c21-control","order",["Departure", "Amendment", "Meeting", "Agreement"],[0, 1, 2, 3],[[2, 3, 1, 0]],"Meeting, agreement, amendment, departure.","Conductor mechanism: The First Departure",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-promise","Rowan's Final Promise","c21-control","toggle",["Protect witnesses", "Erase names", "Preserve consent"],[0, 0, 0],[[1, 0, 1]],"Protect witnesses and preserve consent; never erase names.","Conductor mechanism: Rowan's Final Promise",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-instruction","The Original Instruction","c21-control","connect",["Original scope", "Amendment"],[-1, -1],[[1, 0]],"Original scope is one memory; amendment unsigned.","Conductor mechanism: The Original Instruction",{"chapter": 9, "requires": [], "targets": ["Unsigned", "One memory"]}));
ADVANCED_PUZZLES.push(def("c21-purpose","The Railway's Hidden Purpose","c21-control","connect",["Ward 05", "Passenger selection"],[-1, -1],[[1, 0]],"Ward 05 received memory trace; selection identifies witnesses.","Conductor mechanism: The Railway's Hidden Purpose",{"chapter": 9, "requires": [], "targets": ["Witnesses", "Memory trace"]}));
ADVANCED_PUZZLES.push(def("c21-sentinel","The Sentinel's Passage","c21-engine","dial",["A", "B", "C"],[0, 0, 0],[[2, 4, 1]],"Symbolic archive indices 2, 4, 1.","Conductor mechanism: The Sentinel's Passage",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-second","The Last Second","c21-control","order",["Future gate", "Past anchor", "Present relay"],[0, 1, 2],[[1, 2, 0]],"Past anchor, Present relay, Future gate.","Conductor mechanism: The Last Second",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-repeat","The Repeating Engine","c21-control","toggle",["Restore anchor", "Authorise release", "Indefinite repetition", "Open gate"],[0, 0, 0, 0],[[1, 1, 0, 1]],"Restore anchor, authorise release, open gate; no indefinite repetition.","Conductor mechanism: The Repeating Engine",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-testimony","The Conductor's Testimony","c21-control","connect",["Scope carbon", "Termination order", "Original booking"],[-1, -1, -1],[[1, 2, 0]],"Scope limits consent, order limits repetition, booking establishes prior acquaintance.","Conductor mechanism: The Conductor's Testimony",{"chapter": 9, "requires": [], "targets": ["Prior acquaintance", "Limited consent", "Termination"]}));
ADVANCED_PUZZLES.push(def("c21-unending","The Unending Journey","c21-control","toggle",["Original voice", "Fabricated echo", "Witness carbon"],[0, 0, 0],[[1, 0, 1]],"Original voice and witness carbon; reject echo.","Conductor mechanism: The Unending Journey",{"chapter": 9, "requires": []}));
ADVANCED_PUZZLES.push(def("c21-final","The Final Departure Order","c21-control","toggle",["Keep witnesses", "Indefinite repetition", "Preserve consent", "Permit departure"],[0, 0, 0, 0],[[1, 0, 1, 1]],"Keep witnesses, preserve consent, permit departure; reject indefinite repetition.","Conductor mechanism: The Final Departure Order",{"chapter": 9, "requires": []}));
STATIONS.push({"id": "c22-threshold", "room": 32, "x": 1040, "title": "Threshold mechanisms"});
STATIONS.push({"id": "c22-terminal", "room": 33, "x": 1040, "title": "Terminal mechanisms"});
STATIONS.push({"id": "c22-garden", "room": 34, "x": 1040, "title": "Garden mechanisms"});
ADVANCED_PUZZLES.push(def("c22-door","Beyond the Conductor’s Door","c22-threshold","connect",["Summons", "Watch"],[-1, -1],[[1, 0]],"Summons opens threshold; watch advances.","Last Arrival mechanism: Beyond the Conductor’s Door",{"chapter": 10, "requires": [], "targets": ["Time advances", "Threshold opens"]}));
ADVANCED_PUZZLES.push(def("c22-ticket","The Ticket to Nowhere","c22-threshold","connect",["Ticket", "Register"],[-1, -1],[[1, 0]],"Ticket names Ashbridge; register expects 00:01.","Last Arrival mechanism: The Ticket to Nowhere",{"chapter": 10, "requires": [], "targets": ["00:01", "Ashbridge"]}));
ADVANCED_PUZZLES.push(def("c22-bell","The Arrival Bell","c22-threshold","order",["Gate", "Witness", "Anchor"],[0, 1, 2],[[1, 2, 0]],"Witness, anchor, gate.","Last Arrival mechanism: The Arrival Bell",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-names","The Forgotten Passenger List","c22-threshold","connect",["Original list", "Alias register"],[-1, -1],[[1, 0]],"List identifies witnesses; alias register links altered names.","Last Arrival mechanism: The Forgotten Passenger List",{"chapter": 10, "requires": [], "targets": ["Altered names", "Witnesses"]}));
ADVANCED_PUZZLES.push(def("c22-promise","Rowan’s Last Promise","c22-threshold","toggle",["Protect witnesses", "Erase identities", "Honour consent"],[0, 0, 0],[[1, 0, 1]],"Protect witnesses and honour consent; do not erase identities.","Last Arrival mechanism: Rowan’s Last Promise",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-threshold","The Threshold Passage","c22-threshold","toggle",["Left lamp", "Right lamp", "Decoy lamp"],[0, 0, 0],[[1, 1, 0]],"Both route lamps on, decoy off.","Last Arrival mechanism: The Threshold Passage",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-incident","The Night of the Incident","c22-terminal","order",["Departure", "Amendment", "Meeting", "Agreement", "Arrival expected"],[0, 1, 2, 3, 4],[[2, 3, 1, 0, 4]],"Meeting, agreement, amendment, departure, expected arrival.","Last Arrival mechanism: The Night of the Incident",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-ward","Ward 05’s Final Observation","c22-terminal","connect",["Medical receipt", "Memory trace"],[-1, -1],[[1, 0]],"Receipt is not consent; trace shows interrupted process.","Last Arrival mechanism: Ward 05’s Final Observation",{"chapter": 10, "requires": [], "targets": ["Interrupted process", "Not consent"]}));
ADVANCED_PUZZLES.push(def("c22-order","The Original Emergency Order","c22-terminal","connect",["Original scope", "Amendment"],[-1, -1],[[1, 0]],"Original one memory; amendment unsigned.","Last Arrival mechanism: The Original Emergency Order",{"chapter": 10, "requires": [], "targets": ["Unsigned", "One memory"]}));
ADVANCED_PUZZLES.push(def("c22-disaster","The Greater Disaster","c22-terminal","toggle",["Historical failure", "Warning ignored", "Dream only", "Premature preservation"],[0, 0, 0, 0],[[1, 1, 0, 1]],"Failure, ignored warning and premature preservation; not a dream.","Last Arrival mechanism: The Greater Disaster",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-station","The Station That Waited","c22-terminal","order",["Garden", "Return platform", "Terminal"],[0, 1, 2],[[2, 0, 1]],"Terminal, garden, then mark the old return platform as not an exit.","Last Arrival mechanism: The Station That Waited",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-condition","The Missing Termination Condition","c22-terminal","dial",["Hour", "Tens", "Minute"],[0, 1, 0],[[0, 0, 1]],"Symbolic index 001.","Last Arrival mechanism: The Missing Termination Condition",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-hour","The Final Hour","c22-terminal","order",["Future gate", "Present relay", "Past anchor"],[0, 1, 2],[[2, 1, 0]],"Past anchor, Present relay, Future gate.","Last Arrival mechanism: The Final Hour",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-passenger","The Passenger’s Choice","c22-terminal","connect",["Rowan", "Mara", "Lena"],[-1, -1, -1],[[2, 0, 1]],"Rowan freedom, Mara accountability, Lena privacy.","Last Arrival mechanism: The Passenger’s Choice",{"chapter": 10, "requires": [], "targets": ["Accountability", "Privacy", "Freedom"]}));
ADVANCED_PUZZLES.push(def("c22-responsibility","The Conductor’s Last Responsibility","c22-terminal","connect",["Routing order", "Expanded consent"],[-1, -1],[[1, 0]],"Wycliffe signed route; expanded consent unsigned.","Last Arrival mechanism: The Conductor’s Last Responsibility",{"chapter": 10, "requires": [], "targets": ["Not authenticated", "Wycliffe"]}));
ADVANCED_PUZZLES.push(def("c22-circuit","The Final Return Circuit","c22-terminal","toggle",["Anchor", "Relay", "Gate", "Forced repetition"],[0, 0, 0, 0],[[1, 1, 1, 0]],"Anchor relay gate on; forced repetition off.","Last Arrival mechanism: The Final Return Circuit",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-midnight","The Midnight Itself","c22-terminal","toggle",["Original promise", "False voice", "Witness choice"],[0, 0, 0],[[1, 0, 1]],"Original promise and witness choice; reject false voice.","Last Arrival mechanism: The Midnight Itself",{"chapter": 10, "requires": []}));
ADVANCED_PUZZLES.push(def("c22-arrival","The Last Arrival","c22-garden","toggle",["Freedom", "Consent", "Evidence", "Forced return"],[0, 0, 0, 0],[[1, 1, 1, 0]],"Freedom consent evidence; no forced return.","Last Arrival mechanism: The Last Arrival",{"chapter": 10, "requires": []}));
const lookup=new Map(ADVANCED_PUZZLES.map(p=>[p.id,p]));
const same=(a,b)=>Array.isArray(a)&&a.length===b.length&&a.every((v,i)=>v===b[i]);
const count=p=>p.type==='dial'?10:p.type==='rotate'?4:p.type==='toggle'?2:p.labels.length;
function validValues(p,values){return Array.isArray(values)&&values.length===p.start.length&&values.every(v=>Number.isInteger(v)&&v>=(p.type==='connect'?-1:0)&&v<count(p))&&(p.type!=='order'||new Set(values).size===values.length);}
const clamp=(v,hi)=>Math.max(0,Math.min(hi,Math.floor(Number(v)||0)));
export function ensurePuzzles(s){let raw=s.puzzles12;if(!raw||typeof raw!=='object'||Array.isArray(raw))raw={};let n={records:{},rewards:[],notes:[],cacheClaimed:!!raw.cacheClaimed};for(const p of ADVANCED_PUZZLES){let r=Object.hasOwn(raw.records||{},p.id)?raw.records[p.id]:null;if(!r||typeof r!=='object')continue;n.records[p.id]={values:validValues(p,r.values)?[...r.values]:[...p.start],found:!!r.found,solved:!!r.solved&&p.solutions.some(v=>same(v,r.values)),attempts:clamp(r.attempts,9999),hints:clamp(r.hints,4),elapsed:clamp(r.elapsed,86400),timed:!!r.timed,timedOut:!!r.timedOut,best:clamp(r.best,86400)};}n.rewards=ADVANCED_PUZZLES.filter(p=>n.records[p.id]?.solved).map(p=>p.id);n.notes=n.rewards.map(id=>lookup.get(id).reward);s.puzzles12=n;return n;}
export function puzzleById(id){return lookup.get(id);}
export function puzzleRecord(s,id){return ensurePuzzles(s).records[id]||null;}
export function gate(s,id){const p=lookup.get(id);if(!p)return 'Unknown mechanism.';let n=ensurePuzzles(s);if(!p.requires.every(x=>n.records[x]?.solved))return 'First resolve: '+p.requires.filter(x=>!n.records[x]?.solved).map(x=>lookup.get(x).title).join(', ');if(p.chapter===10){if(!s.campaign22||!s.campaign21?.completed)return "Complete Chapter IX first.";if(s.campaign22.act<puzzleAct22(id))return "Advance Chapter X first.";const missing=(REQUIRE22[id.slice(4)]||[]).filter(k=>!s.campaign22.records?.includes("c22-"+k));if(missing.length)return "Recover evidence: "+missing.join(", ");}if(p.chapter===9){if(!s.campaign21||!s.campaign20?.completed)return "Complete Chapter VIII first.";if(s.campaign21.act<puzzleAct21(id))return "Advance Chapter IX first.";const missing=(REQUIRE21[id.slice(4)]||[]).filter(k=>!s.campaign21.records?.includes("c21-"+k));if(missing.length)return "Recover evidence: "+missing.join(", ");}if(p.chapter===8){if(!s.campaign20||!s.campaign19?.completed)return "Complete Chapter VII first.";if(s.campaign20.act<puzzleAct20(id))return "Advance Chapter VIII first.";const missing=(REQUIRE20[id.slice(4)]||[]).filter(k=>!s.campaign20.records?.includes("c20-"+k));if(missing.length)return "Recover evidence: "+missing.join(", ");}if(p.chapter===7){if(!s.campaign19||!s.campaign18?.completed)return 'Complete Chapter VI first.';if(s.campaign19.act<puzzleAct19(id))return 'Advance Chapter VII first.';const missing=(evidenceRequirements19[id.slice(4)]||[]).filter(k=>!s.campaign19.records?.includes('c19-'+k));if(missing.length)return 'Recover evidence: '+missing.join(', ');if(id==='c19-registration'&&s.campaign19.era!=='Present')return 'Compare the registration in Present.';}if(p.chapter===6&&(!s.campaign18||!s.campaign17?.completed))return 'Complete Chapter V first.';if(p.id==='c18-gate'&&s.campaign18?.era!=='Past')return 'Select Past using the Temporal Compass.';if(p.realms.length&&!p.realms.includes(realityId(s)))return 'Available in '+p.realms.join(' or ')+' reality.';return '';}
export function discoverPuzzle(s,id){let p=lookup.get(id);if(!p||STATIONS.find(x=>x.id===p.station).room!==s.room)return false;let n=ensurePuzzles(s);n.records[id]??={values:[...p.start],found:true,solved:false,attempts:0,hints:0,elapsed:0,timed:false,timedOut:false,best:0};n.records[id].found=true;return true;}
export function manipulate(s,id,i,j){let p=lookup.get(id),r=puzzleRecord(s,id);if(!p||!r?.found||r.solved||gate(s,id)||!Number.isInteger(i)||i<0||i>=p.start.length)return false;r=s.puzzles12.records[id];if(p.type==='order'){if(!Number.isInteger(j)||j<0||j>=p.start.length)return false;[r.values[i],r.values[j]]=[r.values[j],r.values[i]];}else if(p.type==='connect'){if(!Number.isInteger(j)||j<0||j>=p.labels.length)return false;r.values[i]=j;}else{r.values[i]=(r.values[i]+(j===-1?count(p)-1:1))%count(p);}return true;}
export function resetPuzzle(s,id){let p=lookup.get(id),r=puzzleRecord(s,id);if(!p||!r||r.solved)return false;r.values=[...p.start];r.elapsed=0;r.timedOut=false;return true;}
export function toggleTimer(s,id,on){let p=lookup.get(id),r=puzzleRecord(s,id);if(!p?.timed||!r||r.solved)return false;r.timed=!!on;r.elapsed=0;r.timedOut=false;return true;}
export function tickPuzzle(s,id,seconds){let r=s.puzzles12?.records?.[id],p=lookup.get(id);if(!r||!p||r.solved||!Number.isFinite(seconds)||seconds<=0)return;r.elapsed=Math.min(86400,r.elapsed+seconds);if(r.timed&&p.timed&&r.elapsed>=p.timed){r.timedOut=true;r.timed=false;}}
export function submitPuzzle(s,id){let p=lookup.get(id),r=puzzleRecord(s,id);if(!p||!r?.found)return {ok:false,text:'Discover the mechanism first.'};if(r.solved)return {ok:true,text:'Already resolved.'};let blocked=gate(s,id);if(blocked)return {ok:false,text:blocked};r=s.puzzles12.records[id];r.attempts++;if(!p.solutions.some(v=>same(v,r.values)))return {ok:false,text:'The mechanism refuses this arrangement. Review the clue or request a hint.'};r.solved=true;r.best=r.elapsed;r.timed=false;ensurePuzzles(s);return {ok:true,newlySolved:true,text:p.reward,rewardSupply:p.rewardSupply};}
export function requestHint(s,id){let r=puzzleRecord(s,id);if(!r?.found)return '';r.hints=Math.min(4,r.hints+1);return currentHint(s,id);}
export function currentHint(s,id){let p=lookup.get(id),r=puzzleRecord(s,id);if(!p||!r?.hints)return '';let a=p.solutions[0];let mismatch=r.values.findIndex((v,i)=>v!==a[i]);let format=(v)=>p.type==='toggle'?(v?'ON':'OFF'):p.type==='rotate'?['North','East','South','West'][v]:p.type==='order'?p.labels[v]:p.type==='connect'?(p.targets||p.labels)[v]:String(v);return [(p.type==='order'?'Look for an event or component that must be first or last.':p.type==='connect'?'Read the labels on both sets of terminals.':p.type==='rotate'?'Check the direction or orientation specified in the note.':p.type==='dial'?'Extract the digits or relationships from the mechanism note.':'Separate required controls from forbidden ones.'),'Start with '+(p.type==='order'?'the first position':p.labels[0])+'. '+p.clue,mismatch<0?'Your current arrangement matches a supported solution.':`Inspect position ${mismatch+1}: ${format(a[mismatch])} is one supported value.`,a.map((v,i)=>`${p.type==='order'?i+1:p.labels[i]}: ${format(v)}`).join(' · ')][r.hints-1];}
export function assistance(s,id,mode='Standard'){let r=puzzleRecord(s,id);return !!r&&!r.solved&&(r.attempts>=(mode==='Story'?2:mode==='Nightmare'?5:3)||r.elapsed>=(mode==='Story'?45:mode==='Nightmare'?150:90));}

export function cacheAvailable(s){const n=ensurePuzzles(s);return n.rewards.includes('bypass')&&n.rewards.includes('assembly');}
export function claimWorkshopCache(s){if(s.room!==8||!cacheAvailable(s)||s.puzzles12.cacheClaimed)return false;s.puzzles12.cacheClaimed=true;return true;}
