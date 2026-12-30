// Builds release/Midnight_Express: the playable game without source masters and superseded artwork.
// Usage: node tools/build-release.mjs
import {cpSync,mkdirSync,readdirSync,rmSync,statSync,existsSync} from 'node:fs';
import {join,dirname,relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {illustration26} from '../src/illustration-v26.mjs';
const root=join(dirname(fileURLToPath(import.meta.url)),'..'),out=join(root,'release','Midnight_Express');
/** Artwork only the retired renderer used. Anything here must be remapped by illustration26 or never requested. */
const RETIRED=[/-master\.png$/,/^assets\/(v2|v3|v4|v9|v24|v251|v252-modular|v252-dev10|v252-dev11|v252-accelerated)\//,/^assets\/v252-dev12\/(?!blackwater-)/,/^assets\/v252-dev14\/epilogue-/,/-(sprite|overlay|body|sheet|sheet-compact|creature)\.(png|svg|webp)$/,/^assets\/v\d+\/(realm|room)-\d/,/^assets\/v252[a-z0-9-]*\/prop-/,/^assets\/poster\.png$/];
export const retired=p=>RETIRED.some(r=>r.test(p))||illustration26(p)!==p;
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(d,e.name)):[join(d,e.name)]);
if(process.argv[1]===fileURLToPath(import.meta.url)){
 rmSync(out,{recursive:true,force:true});mkdirSync(out,{recursive:true});let n=0,b=0;
 const files=['index.html','game.html','style.css','v26.css','home.css','server.mjs','package.json','README.md','START HERE.txt','START WINDOWS.bat','STOP WINDOWS.bat','.nojekyll'].map(f=>join(root,f)).filter(existsSync).concat(walk(join(root,'src')),walk(join(root,'assets')));
 for(const f of files){const r=relative(root,f).replaceAll('\\','/');if(retired(r))continue;const to=join(out,r);mkdirSync(dirname(to),{recursive:true});cpSync(f,to);n++;b+=statSync(f).size;}
 console.log(`${n} files, ${(b/1048576).toFixed(1)} MB -> ${relative(root,out)}`);
}
