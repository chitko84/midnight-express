// Display resolution is independent of world coordinates and source texture dimensions.
export const QUALITY_ORDER251=Object.freeze(['low','medium','high','ultra','maximum']);
const CAPS={low:1280,medium:1920,high:2560,ultra:3840,maximum:5760};
const LEGACY={low:960,medium:960,high:1440,ultra:3840,maximum:5760};
export function renderSize251(width,height,dpr=1,quality='high',scale=1,adaptive=1){
 const cap=CAPS[quality]??CAPS.high;
 const w=Number(width),h=Number(height);
 const d=Math.max(.75,Math.min(4,Number(dpr)||1));
 const s=Math.max(.5,Math.min(1.5,Number(scale)||1));
 const a=Math.max(.5,Math.min(1,Number(adaptive)||1));
 const fit=w>0&&h>0?Math.min(w,h*2):0;
 // Preserve the 2:1 viewport; avoid exceeding ~16.6M canvas pixels even in Maximum.
 const requested=fit?fit*d*s*a:(LEGACY[quality]??LEGACY.high)*s*a;
 const result=Math.max(320,Math.min(cap,Math.round(requested/2)*2));
 return {width:result,height:result/2,displayWidth:fit,devicePixelRatio:d};
}
export function canvasSize251(canvas,settings={}){
 const size=renderSize251(canvas.clientWidth,canvas.clientHeight,globalThis.devicePixelRatio??1,settings.quality,settings.renderScale251,settings.adaptiveScale251);
 // Set BOTH dimensions; existing canvases may have stale heights even when width matches.
 if(canvas.width!==size.width||canvas.height!==size.height){canvas.width=size.width;canvas.height=size.height;}
 return size;
}
export function effectiveQuality251(quality,cap){
 const r=QUALITY_ORDER251.indexOf(quality),c=QUALITY_ORDER251.indexOf(cap);
 return QUALITY_ORDER251[Math.min(r<0?2:r,c<0?4:c)];
}
export function textureQuality251(quality){return quality==='maximum'?'ultra':quality;}
export function fitPointer251(rect,x,y){
 const scale=Math.min(rect.width/960,rect.height/480);
 if(!(scale>0))return null;
 const left=rect.left+(rect.width-960*scale)/2,top=rect.top+(rect.height-480*scale)/2;
 if(x<left||x>left+960*scale||y<top||y>top+480*scale)return null;
 return {x:(x-left)/scale,y:(y-top)/scale};
}

export const REALMS251=Object.freeze(['ordinary','corrupted','reflection','forgotten','memory']);
export function illustratedPath251(room,realm,quality,premium=true){
 const location=({0:'passenger',9:'blackwater'})[room];if(!location||!REALMS251.includes(realm))return null;
 let tier=textureQuality251(quality);
 if(!['low','medium','high','ultra'].includes(tier))tier='medium';
 if(tier==='ultra'&&!premium)tier='high';
 return `assets/v251/${location}-${realm}-${tier}.jpg`;
}
