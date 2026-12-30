// Resolves any inherited illustration path to the finished V26 artwork; records, items and endings pass through.
import {castId26,portraitPath26} from './cast-v26.mjs';
import {sceneArt26} from './scene-v26.mjs';
import {FOES26} from './foes-v26.mjs';
const ENDINGS={beginning:['32-ordinary','33-memory','33-ordinary','34-ordinary'],beyond:['33-reflection','34-memory','33-memory','34-reflection'],eternal:['32-reflection','31-corrupted','32-corrupted','0-corrupted'],farewell:['33-ordinary','34-memory','34-ordinary','34-ordinary'],truth:['30-ordinary','23-ordinary','30-memory','33-ordinary']};
const EPILOGUE=[0,1,3,4];
export function illustration26(path){
 if(typeof path!=='string')return path;
 const end=/^assets\/v23\/([a-z]+)-([0-3])\.jpg$/.exec(path);if(end&&ENDINGS[end[1]])return `assets/v26/rooms/${ENDINGS[end[1]][end[2]]}.webp`;
 const ep=/^assets\/v252-dev14\/epilogue-([a-z]+)-(\d)\./.exec(path);if(ep&&castId26(ep[1]))return portraitPath26(ep[1],EPILOGUE[ep[2]]??0);
 const foe=/^assets\/v10\/([a-z-]+)-portrait\.png$/.exec(path);if(foe)return FOES26[foe[1]]?`assets/v26/foes/${foe[1]}.webp`:path;
 const m=/^assets\/v\d+\/(?:portrait-([a-z]+)-(\d)|([a-z0-9-]+?)-(?:portrait|avatar))\.(?:webp|png)$/.exec(path),id=m&&(m[1]||m[3]);
 return id&&castId26(id)?portraitPath26(id,m[2]||0):sceneArt26(path);
}
