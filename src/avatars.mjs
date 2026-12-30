// Appearance only: all avatars share the protagonist's story and gameplay abilities.
export const AVATARS=Object.freeze([
{id:'hero',name:'Adrian',group:'Male',detail:'Charcoal travelling coat · original look',coat:'#343b4b',skin:'#c6a58b',hair:'#27232a'},
{id:'avatar-ellis',name:'Ellis',group:'Male',detail:'Forest wool coat · swept hair',coat:'#435e50',skin:'#9c7258',hair:'#241c20'},
{id:'avatar-julian',name:'Julian',group:'Male',detail:'Burgundy waistcoat · auburn hair',coat:'#76434c',skin:'#d9ae95',hair:'#75432c'},
{id:'avatar-noah',name:'Noah',group:'Male',detail:'Indigo overcoat · dark curls',coat:'#465a78',skin:'#80533d',hair:'#201d22'},
{id:'avatar-iris',name:'Iris',group:'Female',detail:'Burgundy travel coat · long dark hair',coat:'#794653',skin:'#c8a28a',hair:'#30212c'},
{id:'avatar-selene',name:'Selene',group:'Female',detail:'Midnight-blue coat · silver bob',coat:'#3e526e',skin:'#c7a68f',hair:'#a8a6ae'},
{id:'avatar-amara',name:'Amara',group:'Female',detail:'Olive jacket · braided hair',coat:'#5c6547',skin:'#8c604b',hair:'#251c25'},
{id:'avatar-violet',name:'Violet',group:'Female',detail:'Plum coat · auburn waves',coat:'#665071',skin:'#e0b9a0',hair:'#814a36'}
].map(Object.freeze));
export const DEFAULT_AVATAR='hero';
export function avatarId(id){return AVATARS.some(a=>a.id===id)?id:DEFAULT_AVATAR;}
export function avatarOf(id){return AVATARS.find(a=>a.id===avatarId(id));}
export function selectAvatar(state,id){state.avatar=avatarId(id);return state;}
