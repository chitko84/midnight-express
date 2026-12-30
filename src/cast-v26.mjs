// V26: one design per person, shared by dialogue portraits and the animated in-world figures.
import {AVATARS} from './avatars.mjs';
const p=(skin,hair,coat,trim,style,more={})=>Object.freeze({skin,hair,coat,trim,style,...more});
export const CAST26=Object.freeze({
 hero:p('#c9a48a','#2a2528','#333b4d','#8d3f45','swept'),
 'avatar-ellis':p('#9a6d52','#231b1d','#3f5a4b','#c0a46a','side',{glasses:true}),
 'avatar-julian':p('#dcb299','#7a4329','#74404a','#d8c79c','swept'),
 'avatar-noah':p('#7f523c','#1b181c','#43587a','#c9a765','curls'),
 'avatar-iris':p('#caa28a','#33222c','#79424f','#d9b98a','long',{female:true}),
 'avatar-selene':p('#cfae98','#b9b7c2','#3b5070','#b7c7de','bob',{female:true}),
 'avatar-amara':p('#8a5c46','#221a22','#596445','#d0a765','braid',{female:true}),
 'avatar-violet':p('#e2bca4','#87492f','#634c70','#d8b3cf','waves',{female:true}),
 vale:p('#c79f86','#aaa69c','#5b6044','#c9b27a','receding',{glasses:true,beard:'short',age:2}),
 mara:p('#cda287','#2b1f22','#3a4a69','#b98a52','bob',{female:true,strap:true}),
 rowan:p('#cf9f7e','#4b2f22','#87512f','#d9b98a','swept',{scarf:'#5a3a2c'}),
 lena:p('#d9b199','#2e2026','#7d3547','#c03a45','fringe',{female:true,child:true,ribbon:true}),
 conductor:p('#a9a59f','#4a4a50','#26314a','#d0a95c','short',{hat:'cap',uniform:true,pale:true,age:1}),
 evelyn:p('#d3a990','#b7adbd','#5e3f68','#d7b476','updo',{female:true,age:2,earrings:true}),
 clara:p('#d6ac90','#5b3826','#4d7479','#dfe8e6','updo',{female:true,hat:'nurse'}),
 vane:p('#d0ab97','#8f8d94','#5c6c80','#d6d2c2','bun',{female:true,glasses:true,age:1,labcoat:true}),
 wycliffe:p('#c79f83','#9c9994','#222c44','#dcb35c','short',{hat:'cap',uniform:true,beard:'full',age:2}),
 arthur:p('#9f6e58','#2a2223','#3d2f33','#b5904e','short',{hat:'cap',uniform:true,age:1}),
 elena:p('#cda68e','#1f2b28','#2f6262','#c7b27a','long',{female:true}),
 silas:p('#b89a84','#a7a8a4','#4d5450','#b7a26a','receding',{age:2}),
 beatrice:p('#d6a68a','#4c2a2d','#6a3b3d','#d8bd7e','bun',{female:true,glasses:true}),
 edmund:p('#c39a78','#d3c08e','#4c6558','#d0b372','short',{beard:'full',age:1}),
 thomas:p('#c69a78','#3c3029','#3f647a','#c5a767','short',{hat:'cap'}),
 keeper:p('#cfc3bd','#d9d6de','#4b3a66','#c9a765','long',{pale:true,age:2}),
 locke:p('#b58b70','#2f2a2a','#3e566c','#b89a5c','side'),
 stranger:p('#9b98a6','#17151d','#2f2b41','#6f6a8a','long',{female:true,pale:true}),
 seven:p('#a9a4a4','#1c1a20','#2b2a34','#9a3a42','swept',{pale:true}),
 eleanor:p('#cfa78f','#a5a1a0','#33363d','#e2e0da','bun',{female:true,hat:'nurse',age:2}),
 ashford:p('#c99f84','#4a3a30','#777168','#e6e0d2','side',{labcoat:true,age:1,glasses:true}),
 patient:p('#c4b2a6','#51474a','#b8b2a6','#8c8f92','long',{pale:true,gown:true,female:true}),
 bell:p('#c99c80','#c9c6bf','#273246','#d9b05c','short',{hat:'cap',uniform:true,beard:'moustache',age:2}),
 thorne:p('#cfa58a','#9d9690','#6b4a34','#c79a54','bun',{female:true,age:1}),
 mercer:p('#cda085','#241f24','#38475e','#b98f5a','swept',{scarf:'#51434a'}),
 crowe:p('#d7ab93','#5a2f28','#6c2f39','#d8b160','updo',{female:true,hat:'cap',uniform:true}),
 blackwood:p('#caa187','#aaa196','#4e382f','#c2a266','receding',{glasses:true,age:2}),
 finch:p('#dab197','#3b2224','#2c5f58','#cfae73','updo',{female:true}),
 hargreaves:p('#7d553f','#231c1c','#333849','#cda95b','short',{beard:'goatee'}),
 unregistered:p('#bfa79a','#2a2830','#77777a','#a3a3a3','side',{pale:true}),
 helena:p('#d3a78d','#6a4a35','#45527e','#d9d3c0','bun',{female:true,glasses:true,labcoat:true}),
 wren:p('#c59a7c','#8b7a64','#6a4a30','#cba768','curls',{strap:true}),
 witness:p('#cfaea4','#39293a','#75628a','#c5b2d4','long',{female:true,pale:true}),
 harrow:p('#c4977b','#8f8b84','#66492f','#c79d58','short',{glasses:true,beard:'full',age:2}),
 ashbourne:p('#d6ab90','#2f2226','#2f4568','#d4ae62','updo',{female:true,uniform:true}),
 ainsworth:p('#c79d80','#bdb7a8','#55603f','#d4b266','short',{hat:'cap',beard:'short',age:2}),
 holloway:p('#d6ab93','#c1bcb4','#4f7046','#d3bd86','updo',{female:true,age:2})
});
const ALIAS={prof:'vale',detective:'mara',girl:'lena',vane17:'vane',witness20:'witness'};
export function castId26(id){
 const raw=String(id??'').replace(/^c\d+-npc-/,'');if(CAST26[raw])return raw;
 const k=raw.replace(/\d+$/,'');const a=ALIAS[raw]??ALIAS[k]??k;return CAST26[a]?a:null;
}
export const castOf26=id=>CAST26[castId26(id)]??null;
export const isPlayer26=id=>AVATARS.some(a=>a.id===id);
/** Portrait sheet cell for a person, or null when no portrait exists. */
export function portraitPath26(id,expression=0){const k=castId26(id);return k?`assets/v26/cast/${k}-${Math.max(0,Math.min(7,Math.trunc(Number(expression)||0)))}.webp`:null;}
