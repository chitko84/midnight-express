// Full source / optional premium pack. Standard player distribution replaces this flag.
export const PREMIUM_TEXTURES_AVAILABLE=false;
export function textureTier25(tier,premium=PREMIUM_TEXTURES_AVAILABLE){
 return !premium && ['high','ultra'].includes(tier)?'medium':tier;
}
