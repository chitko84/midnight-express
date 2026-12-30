// Second-stage challenges: saved progress, no change to original eligibility or rewards.
export const ARRIVAL_CHALLENGES252=Object.freeze({
 beginning:{title:'Release the witness register',steps:[
 ['The public authorization belongs in which file?','Public orders','Private interviews'],
 ['A witness requests confidentiality. What do you preserve?','Sealed testimony','Published personal names'],
 ['Who chooses the next destination?','The passenger','The railway']]},
 farewell:{title:'Preserve the memorial',steps:[
 ['What belongs at the memorial?','The preserved photograph','An invented reunion'],
 ['How should Rowan’s choice be recorded?','His independent decision','A compulsory return'],
 ['What may the traveller carry away?','The unsent letter','A new boarding order']]},
 truth:{title:'Authenticate the public account',steps:[
 ['Which record establishes authorization?','Original signed orders','Rumour'],
 ['Which account should accompany the evidence?','The witness statement','An unsigned substitute'],
 ['Who receives the authenticated public file?','Mara','The return circuit']]},
 eternal:{title:'Record the repeating minute',steps:[
 ['Which time begins the return?','23:57','00:01'],
 ['What must survive the next circuit?','Witness objections','A blank ledger'],
 ['How should another cycle be described?','A repetition','A witnessed final arrival']]},
 beyond:{title:'Separate memory from the return',steps:[
 ['What may remain after release?','Archived memories','Compulsory passage'],
 ['Who authorizes a passenger’s crossing?','That passenger','The conductor alone'],
 ['What must the alternate path avoid?','Reactivating the return circuit','Preserving voluntary choices']]}
});
export function enableArrivalChallenge252(run){
 if(!run||!ARRIVAL_CHALLENGES252[run.id])return false;
 // Older saves that already passed the checkpoint remain valid.
 if(!run.challenge252||run.challenge252.id!==run.id){
  run.challenge252={id:run.id,step:run.visited?.includes(3)?3:0};
 }
 const v=Number(run.challenge252.step);
 run.challenge252.step=run.visited?.includes(3)?3:Number.isFinite(v)?Math.max(0,Math.min(3,Math.floor(v))):0;
 return true;
}
export function arrivalChallengePending252(run){
 return !!run?.challenge252&&run.challenge252.id===run.id&&run.visited?.length===2&&run.challenge252.step<3;
}
export function answerArrivalChallenge252(run,answer){
 if(!run||run.done||run.x!==3||!arrivalChallengePending252(run))return false;
 const q=ARRIVAL_CHALLENGES252[run.id]?.steps[run.challenge252.step];
 if(!q||answer!==q[1])return false;
 run.challenge252.step++;return true;
}
