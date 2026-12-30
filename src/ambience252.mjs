// Distinct mix by physical environment. Values are gain targets, not measured loudness.
const platform=new Set([9,20,21,33]),engineering=new Set([8,13,22,29,31]),ward=new Set([7,16,17,18,19]),quiet=new Set([4,11,23,24,25,26,27,28,30,34]);
export function ambienceMix252(room,realm,intensity=.35,wind=.25){
 const clamp=v=>Math.max(0,Math.min(1,Number.isFinite(v)?v:0));
 let mix=platform.has(room)?{rail:.045,rain:.17,wind:.16,engine:.04,interval:2.4}:engineering.has(room)?{rail:.16,rain:.035,wind:.045,engine:.26,interval:.73}:ward.has(room)?{rail:.025,rain:.04,wind:.045,engine:.025,interval:4.2}:quiet.has(room)?{rail:.025,rain:.06,wind:.09,engine:.02,interval:5.2}:{rail:.26,rain:.10,wind:.10,engine:.13,interval:.47};
 mix.rain*=clamp(intensity);mix.wind*=clamp(wind);
 if(realm==='memory'){mix.rail*=.22;mix.engine*=.20;mix.rain*=.15;}
 if(realm==='reflection'){mix.rail*=.42;mix.engine*=.55;}
 if(realm==='forgotten'){mix.rail*=.12;mix.engine*=.15;mix.wind*=1.25;}
 return mix;
}
