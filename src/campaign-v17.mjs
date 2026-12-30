export const ACTS17 = [
  ['The Admission', 'Enter Ward 05, register your presence and discover why the admission ledger already knows your name.'],
  ['The Empty Patients', 'Search the patient rooms and compare the staff accounts with the beds that were never occupied.'],
  ['The Records Below', 'Descend into the medical records basement and reconstruct the first reliable patient timeline.'],
  ['The Observation Room', 'Use the Memory Resonance Device to recover fragments recorded before the Midnight Express departure.'],
  ['The Patients Who Remain', 'Survive the ward inhabitants, authenticate the real staff and enter the restricted research level.'],
  ['The Empty Ward', 'Connect the eight supported deductions and discover why Ward 05 was emptied.']
];

const rec = (id, room, x, act, title, text, kind='medical') => ({id:`c17-${id}`, room, r:room, x, act, title, label:title, text, kind:'v17', record17:true, evidenceKind:kind});
export const RECORDS17 = [
  rec('admission',16,170,0,'Admission card 007','The admission card carries the player’s chosen name in fresh ink. The date field has been scraped away. A second impression beneath it reads: “Do not restore the original identity.”','identity'),
  rec('ward-map',16,360,0,'Ward 05 floor plan','The public plan shows a single floor. Pencil marks reveal a service stair, a sealed basement and a corridor that should not fit inside the building.','map'),
  rec('empty-bed',16,550,0,'Photograph of the empty bed','The photograph shows an unmade bed beneath an observation window. The glass reflects a person standing beside it, although the room was reportedly empty.','photograph'),
  rec('nurse-log',16,740,0,'Night nurse handover','“Bed seven is prepared. No patient has arrived. The monitor continues to register a second heartbeat.” Signed E. Whitlock.','staff'),
  rec('intake-bell',16,930,0,'Intake bell instruction','Three short rings mean admission. One long ring means discharge. A pencilled note says the bell rang once before the doors opened.','audio'),
  rec('patient-photo',16,1120,0,'Patient portrait without a face','The face has been removed from the original portrait. The back bears the number 07 and the phrase “same traveller, earlier arrival.”','identity'),
  rec('bedside-note',16,1310,0,'Note beneath the pillow','“If the nurse asks whether I remember the train, say that I remember the platform. Do not say the station name.”','memory'),

  rec('medicine-chart',16,170,1,'Medication observation chart','The chart records no medication administered, yet every dose has been initialled. A: C. Bennett; B: E. Whitlock; C: C. Vane; D: S. Ashford. The surgeon’s restricted signature appears on chart D.','medical'),
  rec('curtain-mark',16,360,1,'Curtain inspection mark','A narrow cut in the curtain aligns with the observation window. It allows the corridor to be watched without revealing the watcher.','environment'),
  rec('patient-voice',16,550,1,'Patient voice transcript','A patient says: “The train arrives after the announcement, but the announcement is dated yesterday.” A second voice repeats the sentence backwards.','audio'),
  rec('bed-seven',16,740,1,'Bed seven reservation','Bed seven is reserved for a patient who has not yet been admitted. The reservation time precedes the first hospital record by eleven years.','timeline'),
  rec('staff-rotation',16,930,1,'Staff rotation sheet','Eleanor Whitlock was assigned to the night shift on every date the ward was officially closed.','staff'),
  rec('window-scratch',16,1120,1,'Observation glass scratches','The scratches form seven vertical marks and one horizontal line. Their reflection forms the number 07.','anomaly'),
  rec('patient-token',16,1310,1,'Brass patient token','The token fits the old cabinet lock. Its number is 07, but the stamped name has been filed away.','item'),

  rec('basement-index',17,160,2,'Basement index ledger','The index lists three copies of each patient record: departure, observation and return. The return copy is filed before the departure copy.','archive'),
  rec('duplicate-register',17,340,2,'Duplicate patient register','Two entries share one admission number. One is signed by Celeste Vane; the other bears a signature that resembles the player’s chosen name.','identity'),
  rec('eleven-year-file',17,520,2,'Eleven-year incident file','The incident file begins eleven years before the railway disaster. Its final page is missing, but the staple marks match a transfer envelope.','timeline'),
  rec('carbon-copy',17,700,2,'Carbon copy of the transfer','The carbon copy records a transfer to a platform, not another hospital. A handwritten correction changes “platform” to “carriage”.','document'),
  rec('archive-key',17,880,2,'Archive key envelope','The envelope is labelled “07 / memory set”. It contains a key and a note: “The original remains below the observation theatre.”','item'),
  rec('recording-cylinder',17,1060,2,'Wax cylinder transcript','A recording contains a departure bell, a pause and a physician saying: “The memory is not the patient.”','audio'),
  rec('clara-index',17,1240,2,'Archivist’s private index','Clara Bennett has been quietly maintaining a parallel index because the official records change after every midnight cycle.','staff'),

  rec('resonance-manual',18,160,3,'Memory resonance manual','The device does not retrieve objective truth. It aligns a physical trace, a recorded sound and a witness memory to expose contradictions.','device'),
  rec('glass-plate',18,340,3,'Observation glass plate','A photographic plate shows the protagonist seated in the observation theatre before the train was built.','photograph'),
  rec('waveform-07',18,520,3,'Waveform 07','The waveform contains two heartbeats. One follows the other by exactly eleven seconds.','audio'),
  rec('celeste-protocol',18,700,3,'Celeste’s protocol sheet','The protocol instructs staff to separate a patient’s memory of a journey from the patient’s memory of arriving.','medical'),
  rec('memory-reel',18,880,3,'Memory reel: platform','The recovered fragment shows a wet platform, an unlit clock and someone holding a ticket with no destination.','memory'),
  rec('memory-reel-two',18,1060,3,'Memory reel: observation','The second fragment shows the same person behind observation glass, watching a train that is not present.','memory'),
  rec('consent-form',18,1240,3,'Unsigned consent form','The consent form has a patient signature but no witness signature. The signature is dated after the treatment was completed.','document'),
  {...rec('echo-diary',16,1320,3,'Diary behind the reflected curtain','The diary is visible only after the memory echo is touched in the Memory realm and its receiver is activated in the Ordinary ward. “The room remembers both sides of the glass.”','memory'),requiresFlag:'echoReceiver'},

  rec('ward-warning',16,170,4,'Warning behind the nurses’ station','“Do not answer a patient who calls from an empty bed. The ward learns voices by listening.”','warning'),
  rec('night-nurse-note',16,390,4,'Night nurse pocket note','The Night Nurse cannot cross a lit threshold unless someone answers the intake bell.','weakness'),
  rec('bedbound-observation',16,610,4,'Bedbound observation','The entity moves only when the bed curtains conceal its lower half. Its shadow remains under the bed after it leaves.','creature'),
  rec('first-patient-file',18,830,4,'First Patient restricted file','The first patient’s number is 00. The file contains a drawing of the Midnight Express and a note: “The first journey was a rehearsal.”','creature'),
  rec('isolation-procedure',18,1050,4,'Isolation procedure','A three-stage isolation procedure: interrupt the relay, authenticate the voice and close the observation shutter.','procedure'),
  rec('research-door-code',18,1270,4,'Research door instruction','The door accepts the patient number, the bed number and the year of the original incident.','code'),

  rec('empty-ward-report',17,160,5,'Empty ward closure report','Ward 05 was emptied without a discharge list. Every bed was recorded as vacant at the same minute, but the occupancy ledger records one patient.','closure'),
  rec('transfer-envelope',17,340,5,'Sealed transfer envelope','The destination is written as “the station that arrives before departure”. The envelope is addressed to Passenger 07.','transfer'),
  rec('surgeon-confession',18,520,5,'Surgeon’s unsent confession','The surgeon writes that the procedure preserved a journey memory by removing the memory of arrival. He does not identify who authorised it.','confession'),
  rec('clara-final-index',17,700,5,'Clara’s final index','Clara’s private index confirms that the original name was stored separately from the patient number. The index is incomplete by design.','identity'),
  rec('celeste-final-note',18,880,5,'Celeste’s final note','“I treated the memory, not the person. If the person returns, do not assume the memory will recognise them.”','medical'),
  rec('rowan-ward-ticket',16,1060,5,'Rowan’s ward ticket','A ticket stub carries Rowan’s handwriting and the Ward 05 admission stamp. The date is eleven years before the train’s recorded departure.','rowan'),
  rec('original-arrival',17,1240,5,'Original arrival record','The arrival column is blank. A small annotation says: “No arrival was witnessed. The patient remembers leaving.”','timeline')
];

const witnessTopics = {
  eleanor17: {name:'Nurse Eleanor Whitlock', topics:[
    ['The intake bell','The bell rang once before the doors opened.','That was a discharge signal. Nobody was admitted that night.','The wire was cut before midnight. I heard the sound from the basement.'],
    ['Bed seven','Bed seven was always prepared.','It was kept for a patient whose name we were forbidden to write.','It was never empty. We were instructed not to look beneath it.'],
    ['The night shift','I worked nights because the day staff refused.','The day staff saw the same patients, but their charts were blank.','I stayed because someone had to remember the names.'],
    ['The missing patients','The ward was closed on paper, not in practice.','The beds were cleared after each midnight cycle.','Some patients left through the observation window.'],
    ['The portrait','The face was removed by the archive.','I remember the face, but not the name.','The portrait changes when the lights are off.'],
    ['The medicine chart','No medicine was administered.','The initials were copied from the surgeon’s ledger.','The patient was never asleep during the recorded treatment.'],
    ['The curtains','Keep the curtains open when the ward is quiet.','Close them only when the beds begin to move.','The curtains hide the patient, but not its shadow.'],
    ['The observation window','The glass is one-way only in the ordinary ward.','The reflected side shows the room eleven years earlier.','Do not stand where the glass can see your ticket.'],
    ['Celeste Vane','Celeste believed she could separate memory from identity.','She came back after the closure and asked for the original file.','She signed the protocol, but not the discharge order.'],
    ['The surgeon','Ashford was kind until he saw the duplicate chart.','He stopped entering the ward after the second bell.','He left a confession beneath the theatre floor.'],
    ['The archive','The archive changes when someone speaks a patient’s name.','Clara keeps a second index.','The basement records are safer than the digital ones.'],
    ['The Night Nurse','She wears my uniform, but the buttons are wrong.','She cannot enter a lit room without an answer.','She repeats the last thing a patient said.'],
    ['The Bedbound','Never look under the bed after the monitor stops.','The shadow stays after the body moves.','It follows the sound of a sheet being pulled.'],
    ['The First Patient','The first patient was not admitted through reception.','The file number is zero.','I heard the first patient call the train by its old name.'],
    ['The original name','I wrote it once and the ink disappeared.','The original name is stored with the arrival record.','You must decide whether a name belongs to a person or a memory.'],
    ['The discharge','No patient was discharged from Ward 05.','The ward was emptied by an instruction from outside.','The last entry was written by someone who had not arrived yet.']
  ]},
  ashford17: {name:'Dr. Samuel Ashford', topics:[
    ['The procedure','The procedure separated sensory traces from autobiographical memory.','It was designed to preserve a route, not a person.','The second stage was never authorised.'],
    ['The duplicate chart','The duplicate chart is not a clerical error.','It records the same patient in two different realities.','The signatures are genuine, but the dates are not.'],
    ['Eleven years','The first trial predates the railway incident.','The trial was called a rehearsal.','I was told the railway would provide a controlled environment.'],
    ['The consent form','The form was signed after the procedure.','The signature was copied from an earlier admission.','I refused to countersign it.'],
    ['The patient number','Seven was the seventh observation, not the seventh patient.','The number survived when the name was removed.','The zero file came before the numbered observations.'],
    ['Celeste’s protocol','Celeste wanted to preserve the patient’s memories.','She believed the journey memory could anchor identity.','She changed the protocol after the first patient spoke.'],
    ['The monitor','Two heartbeats appeared on one monitor.','One signal was delayed by eleven seconds.','The second heartbeat continued after the room was empty.'],
    ['The basement','The basement is older than the ward above it.','The corridor is not the same length in every reality.','The original instrument is still beneath the theatre.'],
    ['The Night Nurse','She is a behavioural echo of the night staff.','She learned to imitate us by listening through the vents.','She is not a patient and should not be treated as one.'],
    ['The Bedbound','The Bedbound is linked to the observation beds.','It moves when a memory is replayed incorrectly.','Do not use the monitor tone as a lure.'],
    ['The First Patient','The first patient was a volunteer.','The file says the volunteer had already experienced the journey.','I never saw the volunteer’s face.'],
    ['The confession','I wrote the confession before the ward was emptied.','I did not send it because the arrival record was missing.','The last line was added in my handwriting years later.'],
    ['The original arrival','The arrival record is not blank by accident.','The patient remembered leaving, not arriving.','The railway used that gap to repeat the journey.'],
    ['The memory device','The resonance device aligns traces; it does not prove truth.','Use three independent sources.','A memory that cannot be corroborated should remain unresolved.'],
    ['The transfer','The transfer was authorised by a department that does not appear in the hospital directory.','The envelope bears a railway seal.','I believe the patient was transferred before admission.'],
    ['The final question','I treated a memory and called it a patient.','I cannot tell you whether the patient returned.','You must decide what evidence is sufficient.']
  ]},
  clara17: {name:'Clara Bennett', topics:[
    ['The second index','I kept the second index because the first one rewrites itself.','I use carbon paper so the changes leave a trace.','The index is incomplete because some names are unsafe to preserve.'],
    ['The duplicate register','Both entries are valid in different copies.','One record belongs to the ward and one to the train.','The same patient number appears in both.'],
    ['The basement key','The key opens the drawer below the index desk.','It was returned every morning, even when the basement was locked.','The key has a second tooth hidden in the handle.'],
    ['The missing page','The missing page was removed by a staff member.','The staple marks match the transfer envelope.','I copied the page before it disappeared.'],
    ['The eleven-year file','The file begins before the train disaster.','The first page says “rehearsal”.','The last page was written in a different hand.'],
    ['The wax cylinder','The cylinder is fragile but readable.','Listen for the pause after the first bell.','The physician speaks after the patient stops breathing.'],
    ['The archive lights','The lights flicker when a record changes.','A steady lamp makes the original ink visible.','The reflection shows the erased text.'],
    ['The patient portrait','The face was removed from the paper copy.','The negative still contains the outline.','The name was cut from the frame, not the photograph.'],
    ['Eleanor’s notes','Eleanor kept the night handovers.','She wrote names on the backs of meal tickets.','Some of those tickets are in the staff quarters.'],
    ['The surgeon’s signature','The signature is consistent across three documents.','The date is not.','One signature was added eleven years later.'],
    ['The Night Nurse','She asks for a file number before she asks for a name.','Never give her both.','The authentic nurse uses the intake bell.'],
    ['The Bedbound','The bed reservation is a warning.','The room number changes when the patient is near.','The occupancy ledger is the safest clue.'],
    ['The First Patient','The zero file is kept outside the numbered cabinet.','It is indexed under “arrival”.','The file was never checked out.'],
    ['The resonance device','I found its calibration notes.','The device needs a sound, an object and a witness.','It records disagreement as a visible fracture.'],
    ['The transfer envelope','The envelope was filed before it was sealed.','The wax bears a railway crest.','The destination is not a place on the hospital map.'],
    ['The last copy','I will keep one copy of the original record.','I will not write the name until you can prove it.','The patient should decide whether the record is opened.']
  ]},
  patient17: {name:'The Unidentified Patient', topics:[
    ['The platform','I remember rain on the platform.','I remember a clock without hands.','I remember waiting for someone who was already inside.'],
    ['The train','The train arrived before the announcement.','The doors opened onto a hospital corridor.','The conductor had a nurse’s badge.'],
    ['The bed','The bed was warm before I lay down.','Someone had already left a ticket beneath the pillow.','The monitor counted two heartbeats.'],
    ['The name','My name is written on the back of the glass.','I cannot read it from this side.','The nurse says names are not safe after midnight.'],
    ['Rowan','Rowan gave me a ticket.','He said he had already used it once.','His handwriting appears in the ward register.'],
    ['The mirror','The mirror shows the room after the lights are turned off.','The reflection keeps looking at the door.','Sometimes it is the only one that remembers.'],
    ['The bell','Three rings mean I may leave.','One ring means I must stay.','The bell rang once, then the train began to move.'],
    ['The physician','The physician asked me to remember the departure.','I remembered arriving instead.','He said those were not the same memory.'],
    ['The photograph','The photograph has my coat.','The face belongs to someone else.','The number on the back is 07.'],
    ['The basement','I heard the archive drawer close below me.','The sound came from above the room.','The corridor had no stairs.'],
    ['The Night Nurse','She knows my voice but not my name.','She calls me by the number on the bed.','She stands outside the curtain when I sleep.'],
    ['The Bedbound','It waits beneath the bed.','It has the shape of an empty sheet.','It moves when I remember the wrong room.'],
    ['The First Patient','The first patient was waiting before the ward existed.','I saw the number zero on the door.','The first patient was holding my ticket.'],
    ['The memory device','It makes the room sound like the platform.','The picture comes back in pieces.','The missing piece is the person who arrived.'],
    ['The arrival','I do not remember arriving.','I remember leaving the train.','The record says I never boarded.'],
    ['The request','Please do not tell me what my name is.','Show me the evidence first.','If the record is true, let me choose what to remember.']
  ]},
  vane17: {name:'Dr. Celeste Vane', topics:[
    ['The Ward 05 protocol','I wrote the protocol to preserve a memory trace.','The second copy was authorised by someone outside the hospital.','I was told the patient had already consented.'],
    ['The railway seal','The seal arrived with the transfer envelope.','I did not know the railway was involved in the first trial.','The crest was already stamped on the original file.'],
    ['Passenger 07','The number refers to an observation sequence.','The patient chose the number after the first memory reconstruction.','The original name is not in my copy.'],
    ['Rowan','Rowan was listed as a witness, not a patient.','His ticket appears in the ward records.','I never treated him, but I signed the transfer receipt.'],
    ['The consent form','The consent form is incomplete.','I should have stopped the procedure.','The patient’s signature was copied from an earlier record.'],
    ['The memory device','It can expose a contradiction, not settle it.','Three sources are required before a reconstruction is accepted.','Do not let the device choose which memory is real.'],
    ['The First Patient','The first patient was not the person in the zero file.','The file was created to hide a missing admission.','I never saw the original patient.'],
    ['The Night Nurse','The Night Nurse is an echo of our routine.','She repeats the instructions we gave the patients.','I did not create her, but I recognise my voice.'],
    ['The Bedbound','It is a memory of a patient waiting beneath a bed.','The observation theatre recorded it before it appeared.','The ward should have been emptied earlier.'],
    ['The basement archive','The basement was sealed after the incident.','The second index should not exist.','Clara has been protecting the only reliable copy.'],
    ['The surgeon','Ashford refused to sign the discharge order.','He wrote a confession but did not send it.','I kept the original because the copy changed.'],
    ['The original arrival','The arrival record was deliberately left blank.','I was instructed to record a departure instead.','I do not know who issued the instruction.'],
    ['The platform memory','The platform memory is not a hallucination.','It is a trace from before the admission record.','The person holding the ticket is not identified.'],
    ['The altered identity','The name was removed after the observation.','I signed the record but not the removal order.','I have kept the original carbon copy.'],
    ['The transfer','The transfer was made before the patient was admitted.','The destination is recorded as a railway platform.','The hospital received a patient who had not yet arrived.'],
    ['The final instruction','Do not restore a name from a single memory.','Let the patient decide what to recover.','The next record is at the station, not in the ward.']
  ]}
};
export const TOPICS17 = Object.fromEntries(Object.entries(witnessTopics).map(([key,person])=>[key,person.topics.map((t,i)=>({id:`${key}-${i}`,title:t[0],prompt:`${person.name}: ${t[0]}.`,options:[{label:'Listen and record',text:t[1]},{label:'Ask for corroboration',text:t[2]}]}))]));
export const WITNESSES17 = Object.fromEntries(Object.entries(witnessTopics).map(([k,v])=>[k,v.name]));
export const REQUIRED17 = [
 ['c17-intake','c17-wardmap'], ['c17-medicine','c17-curtain'], ['c17-index','c17-duplicate'], ['c17-resonance','c17-glass'], ['c17-isolation','c17-bedbound'], ['c17-empty','c17-transfer']
];
export const PUZZLES17 = ['c17-admission-lock','c17-bedside-sequence','c17-medication-cabinet','c17-observation-shutter','c17-archive-cipher','c17-patient-timeline','c17-cylinder-sequence','c17-resonance-calibration','c17-memory-order','c17-ward-circuit','c17-isolation-protocol','c17-transfer-dossier','c17-identity-matrix','c17-arrival-reconstruction','c17-final-file'];
export const CASE17 = [
 ['admission','patient-photo','The admission number survived the removal of the patient’s face.'],
 ['nurse-log','bed-seven','Bed seven was reserved before the first official admission.'],
 ['eleven-year-file','carbon-copy','The medical transfer was recorded before the railway departure.'],
 ['waveform-07','recording-cylinder','The second heartbeat is a delayed memory trace, not a second recorded patient.'],
 ['resonance-manual','memory-reel','The platform fragment can be corroborated by the observation record.'],
 ['celeste-protocol','consent-form','The treatment protocol and the consent record do not share a valid timestamp.'],
 ['first-patient-file','empty-ward-report','The ward was emptied after the first patient’s file had already been sealed.'],
 ['rowan-ward-ticket','original-arrival','Rowan’s ticket links the ward to the missing arrival record.']
];
export const MYSTERIES17 = [
 ['The Bed That Was Never Occupied',['empty-bed','bed-seven']],
 ['The Nurse’s Second Shift',['nurse-log','staff-rotation']],
 ['The Portrait in the Glass',['patient-photo','window-scratch']],
 ['The Missing Carbon Page',['eleven-year-file','carbon-copy']],
 ['The Voice Beneath the Archive',['recording-cylinder','patient-voice']],
 ['The First Patient’s Shadow',['first-patient-file','bedbound-observation']],
 ['Rowan’s Earlier Ticket',['rowan-ward-ticket','transfer-envelope']]
];
export const ENCOUNTERS17 = ['the-bedbound','the-night-nurse','the-first-patient'];
export const NPCS17 = [
 {id:'eleanor17',room:16,x:280,name:'Nurse Eleanor Whitlock',sprite:'eleanor',portrait:'eleanor-portrait.webp'},
 {id:'ashford17',room:18,x:460,name:'Dr. Samuel Ashford',sprite:'ashford',portrait:'ashford-portrait.webp'},
 {id:'clara17',room:17,x:1100,name:'Clara Bennett',sprite:'clara',portrait:'clara-portrait.webp'},
 {id:'patient17',room:16,x:1190,name:'The Unidentified Patient',sprite:'patient',portrait:'patient-portrait.webp'},
 {id:'vane17',room:18,x:1080,name:'Dr. Celeste Vane',sprite:'vane',portrait:'vane-portrait.webp'}
];

const ACT_RECORDS17 = [
 ['admission','ward-map','empty-bed','nurse-log','intake-bell','patient-photo','bedside-note'],
 ['medicine-chart','curtain-mark','patient-voice','bed-seven','staff-rotation','window-scratch','patient-token'],
 ['basement-index','duplicate-register','eleven-year-file','carbon-copy','archive-key','recording-cylinder','clara-index'],
 ['resonance-manual','glass-plate','waveform-07','celeste-protocol','memory-reel','memory-reel-two','consent-form','echo-diary'],
 ['ward-warning','night-nurse-note','bedbound-observation','first-patient-file','isolation-procedure','research-door-code'],
 ['empty-ward-report','transfer-envelope','surgeon-confession','clara-final-index','celeste-final-note','rowan-ward-ticket','original-arrival']
];
const ACT_PUZZLES17 = [PUZZLES17.slice(0,2),PUZZLES17.slice(2,4),PUZZLES17.slice(4,7),PUZZLES17.slice(7,9),PUZZLES17.slice(9,11),PUZZLES17.slice(11,15)];
const actTalk = [['eleanor17'],['eleanor17','patient17'],['clara17'],['vane17'],['ashford17','patient17'],['clara17','vane17']];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):a));
const unique=(a,valid)=>Array.isArray(a)?[...new Set(a.filter(valid))]:[];
export function init17(s){if(!s.campaign16?.completed)return null;if(!s.campaign17||s.campaign17.version!==1)s.campaign17={version:1,act:0,records:[],choices:{},relationships:{},deductions:[],optional:[],encounters:{},elapsed:0,completed:false,companion:null,introSeen:false,memory:{deviceFound:false,fragments:[],reconstructions:[],calibration:0},pending:null,doorState:{},flags:{}};return normalize17(s);}
export function normalize17(s){const n=s?.campaign17;if(!n||n.version!==1||!s.campaign16?.completed)return null;n.act=Math.max(0,Math.min(5,Number.isInteger(n.act)?n.act:0));n.records=unique(n.records,id=>RECORDS17.some(r=>r.id===id));n.deductions=unique(n.deductions,i=>Number.isInteger(i)&&i>=0&&i<CASE17.length);n.optional=unique(n.optional,t=>MYSTERIES17.some(m=>m[0]===t));const valid=Object.values(TOPICS17).flat().map(t=>t.id);n.choices=Object.fromEntries(Object.entries(n.choices||{}).filter(([k,v])=>valid.includes(k)&&[0,1].includes(v)));n.relationships=Object.fromEntries(Object.entries(n.relationships||{}).filter(([k,v])=>Object.hasOwn(WITNESSES17,k)&&v&&typeof v==='object').map(([k,v])=>[k,{trust:clamp(v.trust,0,100),suspicion:clamp(v.suspicion,0,100)}]));n.encounters=Object.fromEntries(Object.entries(n.encounters||{}).filter(([k,v])=>ENCOUNTERS17.includes(k)&&v==='escaped'));n.memory=n.memory&&typeof n.memory==='object'?n.memory:{deviceFound:false,fragments:[],reconstructions:[],calibration:0};n.memory.deviceFound=!!n.memory.deviceFound;n.memory.fragments=unique(n.memory.fragments,x=>['platform','observation','arrival','voice'].includes(x));n.memory.reconstructions=unique(n.memory.reconstructions,x=>['platform','observation','arrival','identity'].includes(x));n.memory.calibration=Math.max(0,Math.min(4,Number(n.memory.calibration)||0));n.pending=ENCOUNTERS17.includes(n.pending)?n.pending:null;n.companion=Object.hasOwn(WITNESSES17,n.companion)?n.companion:null;n.elapsed=clamp(n.elapsed,0,86400*100);n.completed=!!n.completed&&n.act===5;n.introSeen=!!n.introSeen;n.doorState={...n.doorState};n.flags={...n.flags};n.flags.prepared={bell:!!n.flags.prepared?.bell,monitor:!!n.flags.prepared?.monitor,shutter:!!n.flags.prepared?.shutter};n.flags.memoryEcho=!!n.flags.memoryEcho;n.flags.echoReceiver=!!n.flags.echoReceiver;n.flags.memoryHint=!!n.flags.memoryHint;n.flags.deductionHint=Number.isInteger(n.flags.deductionHint)&&n.flags.deductionHint>=0&&n.flags.deductionHint<8?n.flags.deductionHint:null;return n;}
export const has17=(n,id)=>n.records.includes('c17-'+id);
export function collect17(s,id){const n=normalize17(s),r=RECORDS17.find(x=>x.id===id);if(!n||!r||r.act>n.act||r.room!==s.room||r.requiresFlag&&!n.flags[r.requiresFlag])return false;if(!n.records.includes(id))n.records.push(id);return true;}
export function answer17(s,id,i){const n=normalize17(s),t=Object.values(TOPICS17).flat().find(x=>x.id===id);if(!n||!t||![0,1].includes(i))return null;const fresh=!(id in n.choices);if(fresh){n.choices[id]=i;const person=id.split('-')[0],rel=n.relationships[person]||{trust:35,suspicion:25};if(i===0)rel.trust=Math.min(100,rel.trust+5);else rel.suspicion=Math.min(100,rel.suspicion+4);n.relationships[person]=rel;}return {text:t.options[n.choices[id]].text,fresh};}
export function connect17(s,a,b){const n=normalize17(s);if(!n||!has17(n,a)||!has17(n,b))return false;const i=CASE17.findIndex(([x,y])=>(x===a&&y===b)||(x===b&&y===a));if(i<0)return false;if(!n.deductions.includes(i))n.deductions.push(i);return true;}
export function optional17(s,title){const n=normalize17(s),m=MYSTERIES17.find(x=>x[0]===title);if(!n||!m||!m[1].every(x=>has17(n,x)))return false;if(!n.optional.includes(title))n.optional.push(title);return true;}
export function addMemoryFragment17(s,id){const n=normalize17(s);if(!n||!n.memory.deviceFound||!['platform','observation','arrival','voice'].includes(id))return false;if(!n.memory.fragments.includes(id))n.memory.fragments.push(id);return true;}
export function reconstructMemory17(s,id){const n=normalize17(s);if(!n||!n.memory.deviceFound||!['platform','observation','arrival','identity'].includes(id))return false;const needed={platform:['platform','voice'],observation:['observation','voice'],arrival:['arrival','platform'],identity:['platform','observation','arrival']}[id];if(!needed.every(x=>n.memory.fragments.includes(x)))return false;if(!n.memory.reconstructions.includes(id))n.memory.reconstructions.push(id);return true;}
export function objectives17(s){const n=normalize17(s);if(!n)return [];const a=n.act,records=ACT_RECORDS17[a].map(id=>[RECORDS17.find(r=>r.id==='c17-'+id).title,has17(n,id)]),puzzles=ACT_PUZZLES17[a].map(id=>['Resolve '+(id.replace('c17-','').replaceAll('-',' ')),!!s.puzzles12?.records?.[id]?.solved]);let extra=[];if(a===0)extra.push(['Question Nurse Whitlock',Object.keys(n.choices).some(k=>k.startsWith('eleanor17-'))]);if(a===1)extra.push(['Question the unidentified patient',Object.keys(n.choices).some(k=>k.startsWith('patient17-'))]);if(a===2)extra.push(['Question Clara Bennett',Object.keys(n.choices).some(k=>k.startsWith('clara17-'))]);if(a===3)extra.push(['Bridge the memory echo from Memory to Ordinary',!!n.flags.echoReceiver],['Activate the Memory Resonance Device',n.memory.deviceFound],['Reconstruct two memory fragments',n.memory.reconstructions.length>=2],['Question Dr. Vane',Object.keys(n.choices).some(k=>k.startsWith('vane17-'))]);if(a===4)extra.push(...ENCOUNTERS17.map(id=>['Survive '+id.replaceAll('-',' '),n.encounters[id]==='escaped']),['Question Dr. Ashford',Object.keys(n.choices).some(k=>k.startsWith('ashford17-'))]);if(a===5)extra.push(['Complete the patient timeline',n.memory.reconstructions.includes('identity')],['Connect all eight supported deductions',n.deductions.length===8]);return [...records,...puzzles,...extra];}
export function advance17(s){const n=normalize17(s);if(!n||n.completed||!objectives17(s).every(x=>x[1]))return false;if(n.act===5)n.completed=true;else n.act++;return true;}
export function activateDevice17(s){const n=normalize17(s);if(!n||n.act<3||!has17(n,'resonance-manual')||!has17(n,'waveform-07'))return false;n.memory.deviceFound=true;return true;}
export function setEncounter17(s,id,status){const n=normalize17(s);if(!n||!ENCOUNTERS17.includes(id)||!['escaped'].includes(status))return false;n.encounters[id]=status;n.pending=null;return true;}
export function roomAllowed17(s,room){const n=normalize17(s);return !!n&&room>=16&&room<=19&&n.act>=0;}
