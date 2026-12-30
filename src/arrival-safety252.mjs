// Guard callbacks against detached UI and superseded journeys. No save schema changes.
export function activeArrivalView252(canvas,modalOpen,currentState,originalState,run){
 return !!(canvas?.isConnected&&modalOpen&&currentState===originalState&&currentState?.progress23?.endingRun===run&&!run.done);
}
export function guardedArrivalAction252(isActive,fn){
 return (...args)=>isActive()?fn(...args):false;
}
// Refined portraits are derived from actual existing conversation atlases, not new paintings.
export const EPILOGUE_ATLAS252=Object.freeze({rowan:'rowan',mara:'detective',vale:'prof',lena:'girl',evelyn:'evelyn'});
export function epiloguePortraitPaths252(person,expression,refined){
 const expr=Math.max(0,Math.min(7,Math.floor(Number(expression)||0)));
 const legacy=`assets/v24/portrait-${person}-${expr}.webp`;
 return {primary:refined&&Object.hasOwn(EPILOGUE_ATLAS252,person)?`assets/v252-dev14/epilogue-${person}-${expr}.webp`:legacy,legacy};
}
export function saveFeedback252(result){return result?.ok===true?'Arrival completion saved locally.':'Arrival completion has not been confirmed in storage. Retry saving or export a backup before leaving.';}
// Treat the controller as a discrete menu input while a puzzle is open. A held
// confirm/back button is latched on entry, so it cannot skip the next panel.
export function arrivalPadSample252(pad){
 const axes=pad?.axes??[],buttons=pad?.buttons??[];
 const pressed=i=>buttons[i]?.pressed===true;
 const l=pressed(14),r=pressed(15),u=pressed(12),d=pressed(13);
 const x=Number(axes[0])||0,y=Number(axes[1])||0;
 const axis=Math.abs(x)>=Math.abs(y)?x:y;
 const direction=(l||r||u||d)?Math.sign(Number(r)+Number(d)-Number(l)-Number(u)):Math.abs(axis)>=.55?Math.sign(axis):0;
 return {confirm:pressed(0),back:pressed(1),direction};
}
export function arrivalPadEdges252(previous,pad){
 const next=arrivalPadSample252(pad),prev=previous??next;
 return {next,confirm:next.confirm&&!prev.confirm,back:next.back&&!prev.back,direction:next.direction!==prev.direction?next.direction:0};
}
export function nextArrivalChoice252(index,count,direction){
 if(!Number.isInteger(count)||count<=0)return -1;
 if(!Number.isInteger(index)||index<0||index>=count)return direction<0?count-1:0;
 return (index+Math.sign(direction)+count)%count;
}
