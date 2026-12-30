// Transparent, authored detail layers for five existing carriage locations.
// Dimensions are logical renderer units and preserve collision and interaction geometry.
const freezeScene=(path,regions)=>Object.freeze({path:`assets/v252-accelerated/${path}.svg`,width:1440,height:480,regions:Object.freeze(regions.map(Object.freeze))});
export const RAILWAY_LAYERS252=Object.freeze({
 2:freezeScene('sleeper-detail',[{x:56,y:38,w:78,h:65},{x:288,y:38,w:78,h:65},{x:520,y:38,w:78,h:65}]),
 3:freezeScene('baggage-detail',[{x:28,y:32,w:98,h:125},{x:260,y:32,w:98,h:125},{x:492,y:32,w:98,h:125}]),
 4:freezeScene('archive-detail',[{x:28,y:38,w:94,h:123},{x:248,y:38,w:94,h:123},{x:468,y:38,w:94,h:123}]),
 5:freezeScene('observation-detail',[{x:22,y:42,w:111,h:81},{x:164,y:42,w:111,h:81},{x:306,y:42,w:111,h:81},{x:448,y:42,w:111,h:81},{x:590,y:42,w:111,h:81}]),
 6:freezeScene('mirror-detail',[{x:35,y:48,w:88,h:71},{x:177,y:48,w:88,h:71},{x:319,y:48,w:88,h:71},{x:461,y:48,w:88,h:71},{x:603,y:48,w:88,h:71}])
});
export const EXTENDED_RAILWAY252=Object.freeze({
 7:freezeScene('medical-detail',[{x:25,y:44,w:91,h:56},{x:181,y:44,w:91,h:56},{x:460,y:44,w:91,h:56}]),
 8:freezeScene('engineering-detail',[{x:108,y:44,w:125,h:92},{x:282,y:44,w:145,h:92},{x:468,y:44,w:145,h:92}]),
 10:freezeScene('dining-detail',Array.from({length:6},(_,i)=>({x:18+i*119,y:45,w:86,h:62}))),
 11:freezeScene('office-detail',[{x:125,y:43,w:112,h:84},{x:280,y:43,w:112,h:84},{x:490,y:43,w:112,h:84}]),
 13:freezeScene('depot-detail',[{x:225,y:54,w:118,h:74},{x:351,y:54,w:118,h:74},{x:478,y:54,w:118,h:74}])
});
export const FINAL_RAILWAY252=Object.freeze({
 12:Object.freeze({path:"assets/v252-dev10/abandoned-carriage-detail.svg",width:1440,height:480,regions:Object.freeze([{"x": 16, "y": 43, "w": 85, "h": 60}, {"x": 136, "y": 43, "w": 85, "h": 60}, {"x": 256, "y": 43, "w": 85, "h": 60}, {"x": 376, "y": 43, "w": 85, "h": 60}, {"x": 496, "y": 43, "w": 85, "h": 60}, {"x": 616, "y": 43, "w": 85, "h": 60}].map(Object.freeze))}),
 14:Object.freeze({path:"assets/v252-dev10/hall-reflections-detail.svg",width:1440,height:480,regions:Object.freeze([{"x": 25, "y": 50, "w": 63, "h": 96}, {"x": 130, "y": 45, "w": 77, "h": 103}, {"x": 254, "y": 50, "w": 60, "h": 96}, {"x": 365, "y": 41, "w": 88, "h": 106}, {"x": 500, "y": 50, "w": 60, "h": 96}, {"x": 607, "y": 45, "w": 77, "h": 103}].map(Object.freeze))}),
 15:Object.freeze({path:"assets/v252-dev10/inverted-carriage-detail.svg",width:1440,height:480,regions:Object.freeze([{"x": 31, "y": 100, "w": 54, "h": 39}, {"x": 147, "y": 100, "w": 54, "h": 39}, {"x": 263, "y": 100, "w": 54, "h": 39}, {"x": 379, "y": 100, "w": 54, "h": 39}, {"x": 495, "y": 100, "w": 54, "h": 39}, {"x": 611, "y": 100, "w": 54, "h": 39}].map(Object.freeze))}),
 16:Object.freeze({path:"assets/v252-dev10/ward05-detail.svg",width:1440,height:480,regions:Object.freeze([{"x": 285, "y": 40, "w": 145, "h": 32}, {"x": 270, "y": 89, "w": 25, "h": 21}, {"x": 420, "y": 89, "w": 25, "h": 21}, {"x": 568, "y": 89, "w": 25, "h": 21}].map(Object.freeze))}),
 17:Object.freeze({path:"assets/v252-dev10/records-basement-detail.svg",width:1440,height:480,regions:Object.freeze([{"x": 23, "y": 40, "w": 65, "h": 111}, {"x": 153, "y": 40, "w": 65, "h": 111}, {"x": 283, "y": 40, "w": 65, "h": 111}, {"x": 413, "y": 40, "w": 65, "h": 111}, {"x": 543, "y": 40, "w": 65, "h": 111}, {"x": 653, "y": 40, "w": 65, "h": 111}].map(Object.freeze))})
});
export const ACCELERATED_RAILWAY_DEV11=Object.freeze({
 18:Object.freeze({...{"path": "assets/v252-dev11/laboratory-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 64, "y": 38, "w": 218, "h": 102}, {"x": 323, "y": 46, "w": 170, "h": 100}, {"x": 549, "y": 46, "w": 138, "h": 92}].map(Object.freeze))}),
 19:Object.freeze({...{"path": "assets/v252-dev11/staff-quarters-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 52, "y": 48, "w": 139, "h": 81}, {"x": 252, "y": 48, "w": 139, "h": 81}, {"x": 462, "y": 48, "w": 139, "h": 81}].map(Object.freeze))}),
 20:Object.freeze({...{"path": "assets/v252-dev11/impossible-station-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 23, "y": 43, "w": 86, "h": 104}, {"x": 143, "y": 43, "w": 86, "h": 104}, {"x": 263, "y": 43, "w": 86, "h": 104}, {"x": 383, "y": 43, "w": 86, "h": 104}, {"x": 503, "y": 43, "w": 86, "h": 104}, {"x": 623, "y": 43, "w": 86, "h": 104}].map(Object.freeze))}),
 21:Object.freeze({...{"path": "assets/v252-dev11/infinite-platform-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 74, "y": 57, "w": 16, "h": 80}, {"x": 286, "y": 57, "w": 16, "h": 80}, {"x": 508, "y": 57, "w": 16, "h": 80}, {"x": 680, "y": 57, "w": 16, "h": 80}].map(Object.freeze))}),
 22:Object.freeze({...{"path": "assets/v252-dev11/clockwork-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 52, "y": 41, "w": 74, "h": 74}, {"x": 165, "y": 77, "w": 58, "h": 58}, {"x": 259, "y": 38, "w": 82, "h": 82}, {"x": 381, "y": 77, "w": 62, "h": 62}, {"x": 510, "y": 28, "w": 86, "h": 86}, {"x": 636, "y": 81, "w": 54, "h": 54}].map(Object.freeze))}),
 24:Object.freeze({...{"path": "assets/v252-dev11/identity-office-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 6, "y": 75, "w": 56, "h": 59}, {"x": 122, "y": 75, "w": 56, "h": 59}, {"x": 240, "y": 75, "w": 56, "h": 59}, {"x": 358, "y": 75, "w": 56, "h": 59}, {"x": 478, "y": 75, "w": 56, "h": 59}, {"x": 596, "y": 75, "w": 56, "h": 59}].map(Object.freeze))}),
 25:Object.freeze({...{"path": "assets/v252-dev11/passenger-vault-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 5, "y": 55, "w": 61, "h": 77}, {"x": 124, "y": 55, "w": 61, "h": 77}, {"x": 243, "y": 55, "w": 61, "h": 77}, {"x": 482, "y": 55, "w": 61, "h": 77}, {"x": 600, "y": 55, "w": 61, "h": 77}].map(Object.freeze))}),
 27:Object.freeze({...{"path": "assets/v252-dev11/private-compartment-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 34, "y": 24, "w": 100, "h": 99}, {"x": 214, "y": 24, "w": 100, "h": 99}, {"x": 394, "y": 24, "w": 100, "h": 99}, {"x": 574, "y": 24, "w": 100, "h": 99}].map(Object.freeze))}),
 28:Object.freeze({...{"path": "assets/v252-dev11/fragmented-memory-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 45, "y": 53, "w": 50, "h": 86}, {"x": 205, "y": 58, "w": 50, "h": 86}, {"x": 370, "y": 73, "w": 50, "h": 86}, {"x": 540, "y": 37, "w": 50, "h": 86}, {"x": 652, "y": 61, "w": 50, "h": 86}].map(Object.freeze))}),
 29:Object.freeze({...{"path": "assets/v252-dev11/locomotive-detail.svg", "width": 1440, "height": 480},regions:Object.freeze([{"x": 29, "y": 33, "w": 178, "h": 61}, {"x": 269, "y": 33, "w": 178, "h": 61}, {"x": 509, "y": 33, "w": 178, "h": 61}].map(Object.freeze))})
});
export function railwayLayer252(room){return RAILWAY_LAYERS252[room]??EXTENDED_RAILWAY252[room]??FINAL_RAILWAY252[room]??ACCELERATED_RAILWAY_DEV11[room]??null;}
export const ACCELERATED_RAILWAY_DEV12=Object.freeze({
 0:Object.freeze({path:"assets/v252-dev12/passenger-brass-rails.svg",width:1440,height:480,regions:Object.freeze([{"x": 18, "y": 21, "w": 92, "h": 9}, {"x": 134, "y": 21, "w": 92, "h": 9}, {"x": 250, "y": 21, "w": 92, "h": 9}, {"x": 366, "y": 21, "w": 92, "h": 9}, {"x": 482, "y": 21, "w": 92, "h": 9}, {"x": 598, "y": 21, "w": 92, "h": 9}].map(Object.freeze))}),
 1:Object.freeze({path:"assets/v252-dev12/vestibule-ceiling-fasteners.svg",width:1440,height:480,regions:Object.freeze([{"x": 110, "y": 8, "w": 56, "h": 8}, {"x": 332, "y": 8, "w": 56, "h": 8}, {"x": 554, "y": 8, "w": 56, "h": 8}].map(Object.freeze))}),
 9:Object.freeze({path:"assets/v252-dev12/station-canopy-fasteners.svg",width:1440,height:480,regions:Object.freeze([{"x": 18, "y": 5, "w": 58, "h": 10}, {"x": 220, "y": 5, "w": 58, "h": 10}, {"x": 430, "y": 5, "w": 58, "h": 10}, {"x": 628, "y": 5, "w": 58, "h": 10}].map(Object.freeze))}),
 23:Object.freeze({path:"assets/v252-dev12/archive-gallery-rail.svg",width:1440,height:480,regions:Object.freeze([{"x": 96, "y": 12, "w": 112, "h": 8}, {"x": 295, "y": 12, "w": 140, "h": 8}, {"x": 496, "y": 12, "w": 104, "h": 8}].map(Object.freeze))}),
 26:Object.freeze({path:"assets/v252-dev12/theatre-curtain-cords.svg",width:1440,height:480,regions:Object.freeze([{"x": 29, "y": 16, "w": 80, "h": 29}, {"x": 611, "y": 16, "w": 80, "h": 29}].map(Object.freeze))}),
 30:Object.freeze({path:"assets/v252-dev12/conductor-file-drawers.svg",width:1440,height:480,regions:Object.freeze([{"x": 27, "y": 104, "w": 76, "h": 63}, {"x": 209, "y": 104, "w": 76, "h": 63}, {"x": 399, "y": 104, "w": 76, "h": 63}, {"x": 579, "y": 104, "w": 76, "h": 63}].map(Object.freeze))}),
 31:Object.freeze({path:"assets/v252-dev12/control-gear-rims.svg",width:1440,height:480,regions:Object.freeze([{"x": 74, "y": 68, "w": 64, "h": 64}, {"x": 306, "y": 46, "w": 108, "h": 108}, {"x": 582, "y": 68, "w": 64, "h": 64}].map(Object.freeze))}),
 32:Object.freeze({path:"assets/v252-dev12/threshold-panel-mouldings.svg",width:1440,height:480,regions:Object.freeze([{"x": 14, "y": 116, "w": 98, "h": 51}, {"x": 134, "y": 116, "w": 98, "h": 51}, {"x": 254, "y": 116, "w": 98, "h": 51}, {"x": 374, "y": 116, "w": 98, "h": 51}, {"x": 494, "y": 116, "w": 98, "h": 51}, {"x": 614, "y": 116, "w": 98, "h": 51}].map(Object.freeze))}),
 33:Object.freeze({path:"assets/v252-dev12/arrival-bench-fittings.svg",width:1440,height:480,regions:Object.freeze([{"x": 18, "y": 144, "w": 64, "h": 28}, {"x": 258, "y": 144, "w": 64, "h": 28}, {"x": 498, "y": 144, "w": 64, "h": 28}].map(Object.freeze))}),
 34:Object.freeze({path:"assets/v252-dev12/garden-bench-fountain.svg",width:1440,height:480,regions:Object.freeze([{"x": 98, "y": 155, "w": 54, "h": 24}, {"x": 504, "y": 155, "w": 61, "h": 26}].map(Object.freeze))})
});
export function completeRailwayLayer252(room){return railwayLayer252(room)??ACCELERATED_RAILWAY_DEV12[room]??null;}
export function railwayAtmosphere252(c,room,realm,t,quality,reduced,active){
 const layer=completeRailwayLayer252(room);if(!layer||reduced||!active||!Number.isFinite(t))return;
 // A bounded layer per room; never paints on interaction or walkable floor.
 const count=Math.min(6,Math.max(0,Math.ceil((Number(quality.rain)||0)/12)));
 if(!count)return;
 for(const w of layer.regions){
  c.save();c.beginPath();c.rect(w.x,w.y,w.w,w.h);c.clip();
  if(realm==='reflection'){
   for(let i=0;i<2;i++){c.globalAlpha=.06+.03*Math.sin(t+i);c.fillStyle='#cae8fc';const x=w.x+(t*12+i*w.w/2)%w.w;c.fillRect(x,w.y,2,w.h);}
  }else if(realm==='corrupted'){
   // Interrupted glowing fissures along the protected architectural region.
   c.strokeStyle='#d53d52';c.globalAlpha=.18+.10*Math.sin(t*.7+w.x);c.lineWidth=.6;
   c.beginPath();c.moveTo(w.x,w.y+4);c.lineTo(w.x+w.w*.30,w.y+w.h*.32);c.lineTo(w.x+w.w*.15,w.y+w.h*.52);c.lineTo(w.x+w.w*.52,w.y+w.h*.78);c.stroke();
  }else{
   c.fillStyle=realm==='memory'?'#ffe4a1':realm==='forgotten'?'#c7c6ad':'#ccd9e3';
   for(let i=0;i<count;i++){
    c.globalAlpha=.10+.06*Math.sin(t+i);const x=w.x+(i*29+t*(1+i%3))%w.w,y=w.y+(i*17+t*(realm==='memory'?1.8:4))%w.h;
    c.fillRect(x,y,realm==='memory'?1.8:.8,realm==='ordinary'?3:1);
   }
  }
  c.restore();
 }
}
