// Ending-only exploration. All anchors use the existing stage-two world coordinates.
// Old saves that passed the final checkpoint remain valid. No new campaign IDs or rewards.
export const ARRIVAL_TRAILS252=Object.freeze(Object.fromEntries(Object.entries({
 beginning:[[760,'Witness register','Seal the voluntary witness record.'],[1150,'Departure consent','Record the passenger’s own destination.'],[1000,'Public order','Return the signed order to the public file.']],
 farewell:[[1120,'Memorial photograph','Place the recovered photograph.'],[710,'Unsent letter','Preserve the letter without changing Rowan’s choice.'],[1055,'Remembrance lantern','Light the memorial lantern.']],
 truth:[[680,'Signed authorization','Recover the signed railway order.'],[1165,'Witness statement','Corroborate the public account.'],[830,'Public file','Prepare the authenticated file for Mara.']],
 eternal:[[1110,'Repeating clock','Record the repeating minute, 23:57.'],[740,'Passenger objection','Preserve the objection across the return.'],[1180,'Return ledger','Record another cycle without claiming release.']],
 beyond:[[820,'Memory archive','Preserve the memory independently of the circuit.'],[1155,'Voluntary passage','Record consent to cross.'],[690,'Independent route','Separate the passage from the return circuit.']]
}).map(([id,items])=>[id,Object.freeze(items.map(([x,label,text])=>Object.freeze({x,label,text})))])));
export function enableArrivalTrail252(run){
 if(!run||!ARRIVAL_TRAILS252[run.id])return false;
 const old=run.trail252,finished=run.done||run.visited?.includes(4);
 const count=old?.id===run.id&&Number.isFinite(old.count)?Math.floor(old.count):0;
 run.trail252={id:run.id,count:finished?3:Math.max(0,Math.min(3,count))};return true;
}
export function activeArrivalTrail252(run){
 if(!run||run.done||run.visited?.length!==3||run.trail252?.id!==run.id)return null;
 return ARRIVAL_TRAILS252[run.id]?.[run.trail252.count]??null;
}
export function atArrivalTrail252(run){const item=activeArrivalTrail252(run);return !!item&&Number.isFinite(run.position24)&&Math.abs(run.position24-item.x)<=24;}
export function collectArrivalTrail252(run){if(!atArrivalTrail252(run))return null;const item=activeArrivalTrail252(run);run.position24=item.x;run.trail252.count++;return item;}
