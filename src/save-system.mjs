import {mergeProfile23,normalizeProfile23,loadProfile23,persistProfile23} from './progression-v23.mjs';
/**
 * Midnight Express V10 local save manager.
 * IndexedDB is the primary store. localStorage is used only as a compatibility
 * bridge/fallback and for the anonymous installation identifier.
 */
export const SAVE_DB_NAME = 'midnight-express-local';
export const SAVE_DB_VERSION = 1;
export const SAVE_SCHEMA_VERSION = 2;
export const SAVE_SLOTS = Object.freeze(['slot-1', 'slot-2', 'slot-3']);
export const LEGACY_SAVE_KEY = 'midnight-express-v1-save';
export const INSTALLATION_KEY = 'midnight-express-installation-id';
export const ACTIVE_SLOT_KEY = 'midnight-express-active-slot';
export const FALLBACK_PREFIX = 'midnight-express-local-save:';
export const LIFETIME_RECORD_ID = 'lifetime-profile-v252';

const clone = value => {
  if (typeof structuredClone === 'function') return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
};
const isObject = value => !!value && typeof value === 'object' && !Array.isArray(value);

export function normalizeSlotId(value) {
  return SAVE_SLOTS.includes(value) ? value : 'slot-1';
}

export function createLocalInstallationId(storage = globalThis.localStorage, cryptoApi = globalThis.crypto) {
  try {
    const existing = storage?.getItem(INSTALLATION_KEY);
    if (existing && /^ME-[A-F0-9-]{12,40}$/i.test(existing)) return existing;
  } catch { /* storage may be unavailable */ }
  let token = '';
  try {
    if (cryptoApi?.randomUUID) token = cryptoApi.randomUUID().replaceAll('-', '').slice(0, 20).toUpperCase();
    else if (cryptoApi?.getRandomValues) {
      const bytes = new Uint8Array(10); cryptoApi.getRandomValues(bytes);
      token = [...bytes].map(x => x.toString(16).padStart(2, '0')).join('').toUpperCase();
    }
  } catch { /* use non-identifying random fallback */ }
  if (!token) token = Array.from({ length: 20 }, () => Math.floor(Math.random() * 16).toString(16)).join('').toUpperCase();
  const id = `ME-${token}`;
  try { storage?.setItem(INSTALLATION_KEY, id); } catch { /* private browsing can block storage */ }
  return id;
}

export function makeSaveEnvelope(slotId, state, installationId, now = Date.now()) {
  const id = normalizeSlotId(slotId);
  const safeState = clone(state);
  const reality = safeState?.reality9?.current || (safeState?.midnight ? 'corrupted' : 'ordinary');
  return {
    format: 'midnight-express-save',
    schemaVersion: SAVE_SCHEMA_VERSION,
    id,
    installationId: String(installationId || 'ME-LOCAL-UNAVAILABLE'),
    createdAt: Number(safeState?.saveMeta?.createdAt) || now,
    updatedAt: now,
    summary: {
      playerName: String(safeState?.playerName || 'Traveller').slice(0, 32),
      avatar: String(safeState?.avatar || 'hero'),
      chapter: safeState?.campaign22 ? 'Chapter X — The Last Arrival' : safeState?.campaign21 ? 'Chapter IX — The Final Conductor' : safeState?.campaign20 ? 'Chapter VIII — Fragments of Memory' : safeState?.campaign19 ? 'Chapter VII — The Passenger Manifest' : safeState?.campaign18 ? 'Chapter VI — The Impossible Station' : safeState?.campaign17 ? 'Chapter V — The Empty Ward' : safeState?.campaign16 ? 'Chapter IV — Behind the Reflection' : safeState?.campaign15 ? 'Chapter III — The Forgotten Train' : safeState?.campaign14 ? 'Chapter II — The Missing Passenger' : 'Chapter I — The Last Departure',
      room: Number.isInteger(safeState?.room) ? safeState.room : 0,
      reality,
      elapsedSeconds: Math.max(0, Math.floor(Number(safeState?.campaign22?.elapsed ?? safeState?.campaign21?.elapsed ?? safeState?.campaign20?.elapsed ?? safeState?.campaign19?.elapsed ?? safeState?.campaign18?.elapsed ?? safeState?.campaign17?.elapsed ?? safeState?.campaign16?.elapsed ?? safeState?.campaign15?.elapsed ?? safeState?.campaign14?.elapsed ?? safeState?.elapsed) || 0)),
      finished: !!safeState?.finished
    },
    state: safeState
  };
}

export function validateSaveEnvelope(value) {
  if (!isObject(value) || value.format !== 'midnight-express-save') return { ok: false, reason: 'This is not a Midnight Express save file.' };
  if (![1, SAVE_SCHEMA_VERSION].includes(Number(value.schemaVersion))) return { ok: false, reason: 'This save file uses an unsupported version.' };
  if (!isObject(value.state)) return { ok: false, reason: 'The save file does not contain a valid player state.' };
  const s = value.state;
  if (s.version !== 1 || !Number.isFinite(s.x) || !Number.isInteger(s.room) || s.room < 0 || (s.room > 34 || s.room >= 32 && (!s.campaign21?.completed || s.campaign22?.version !== 1) || s.room >= 29 && (!s.campaign20?.completed || s.campaign21?.version !== 1) || s.room >= 26 && (!s.campaign19?.completed || s.campaign20?.version !== 1) || s.room >= 23 && (!s.campaign18?.completed || s.campaign19?.version !== 1) || s.room >= 20 && (!s.campaign17?.completed || s.campaign18?.version !== 1) || s.room >= 16 && (!s.campaign16?.completed || s.campaign17?.version !== 1) || s.room >= 14 && (!s.campaign15?.completed || s.campaign16?.version !== 1) || s.room >= 12 && (!s.campaign14?.completed || s.campaign15?.version !== 1) || s.room === 9 && s.campaign13?.version !== 1 || s.room >= 10 && (!s.campaign13?.completed || s.campaign14?.version !== 1))) return { ok: false, reason: 'The save file contains an invalid train position.' };
  if (!['clues', 'items', 'talked', 'solved'].every(k => Array.isArray(s[k]))) return { ok: false, reason: 'The save file is missing required progress records.' };
  return { ok: true, value: { ...value, id: normalizeSlotId(value.id), schemaVersion: SAVE_SCHEMA_VERSION } };
}

function requestResult(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error('IndexedDB request failed'));
  });
}
function transactionDone(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error || new Error('IndexedDB transaction failed'));
    tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
  });
}

const databasePromises = new WeakMap();
export function openSaveDatabase(indexedDBApi = globalThis.indexedDB) {
  if (!indexedDBApi) return Promise.resolve(null);
  if (databasePromises.has(indexedDBApi)) return databasePromises.get(indexedDBApi);
  const dbPromise = new Promise((resolve, reject) => {
    const request = indexedDBApi.open(SAVE_DB_NAME, SAVE_DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains('saves')) db.createObjectStore('saves', { keyPath: 'id' });
      if (!db.objectStoreNames.contains('meta')) db.createObjectStore('meta', { keyPath: 'key' });
    };
    request.onsuccess = () => { const db=request.result; db.onversionchange=()=>{db.close?.();databasePromises.delete(indexedDBApi);}; resolve(db); };
    request.onerror = () => reject(request.error || new Error('Could not open local save database'));
    request.onblocked = () => reject(new Error('Local save database is busy in another tab'));
  }).catch(() => { databasePromises.delete(indexedDBApi); return null; });
  databasePromises.set(indexedDBApi,dbPromise);
  return dbPromise;
}

function fallbackGet(slotId, storage = globalThis.localStorage) {
  try {
    const raw = storage?.getItem(FALLBACK_PREFIX + slotId);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}
function fallbackPut(envelope, storage = globalThis.localStorage) {
  try { if (!storage) return false; storage.setItem(FALLBACK_PREFIX + envelope.id, JSON.stringify(envelope)); return true; }
  catch { return false; }
}

// Synchronous per-slot mirror for pagehide and interrupted asynchronous writes.
export function mirrorSaveSlot(slotId,state,options={}) {
 const storage=options.storage ?? globalThis.localStorage;
 const envelope=makeSaveEnvelope(slotId,state,options.installationId||createLocalInstallationId(storage),options.now??Date.now());
 if(options.lifetime23) envelope.lifetime23=normalizeProfile23(options.lifetime23);
 if(!validateSaveEnvelope(envelope).ok)return false;
 const previous=fallbackGet(envelope.id,storage);
 if(validateSaveEnvelope(previous).ok && previous.updatedAt>envelope.updatedAt)return false;
 if(previous?.lifetime23)envelope.lifetime23=mergeProfile23(previous.lifetime23,envelope.lifetime23);
 if(validateSaveEnvelope(previous).ok && previous.updatedAt<envelope.updatedAt)fallbackPut({...previous,id:'prior-'+envelope.id},storage);
 return fallbackPut(envelope,storage);
}
const saveTime=r=>Number.isFinite(r?.updatedAt)?r.updatedAt:0;
function newestValid(...records){return records.filter(r=>validateSaveEnvelope(r).ok).sort((a,b)=>saveTime(b)-saveTime(a))[0]||null;}
function localLifetime(storage){
 let profile=loadProfile23(storage);
 for(const id of [...SAVE_SLOTS,...SAVE_SLOTS.map(x=>'prior-'+x),'recovery']){
  const record=fallbackGet(id,storage);
  if(validateSaveEnvelope(record).ok)profile=mergeProfile23(profile,record.lifetime23);
 }
 return profile;
}
function mergeStoredLifetime(profile,records){
 for(const record of records){
  if(record?.id===LIFETIME_RECORD_ID)profile=mergeProfile23(profile,record.profile);
  else if(validateSaveEnvelope(record).ok)profile=mergeProfile23(profile,record.lifetime23);
 }
 return profile;
}
export async function readLifetimeProfile(options={}){
 const storage=options.storage??globalThis.localStorage;
 let profile=localLifetime(storage);
 const db=await openSaveDatabase(options.indexedDBApi === undefined ? globalThis.indexedDB : options.indexedDBApi);
 if(db){try{const tx=db.transaction('saves','readonly'),done=transactionDone(tx);
  const records=await requestResult(tx.objectStore('saves').getAll());await done;
  profile=mergeStoredLifetime(profile,records);
 }catch{/* Local recovery remains available. */}}
 return profile;
}
export async function writeSaveSlot(slotId, state, options = {}) {
  const storage = options.storage ?? globalThis.localStorage;
  const installationId = options.installationId || createLocalInstallationId(storage, options.cryptoApi);
  const envelope = makeSaveEnvelope(slotId, state, installationId, options.now ?? Date.now());
  if(options.lifetime23)envelope.lifetime23=normalizeProfile23(options.lifetime23);
  if(!validateSaveEnvelope(envelope).ok)return {ok:false,warning:'Invalid save state.'};
  const db = await openSaveDatabase(options.indexedDBApi === undefined ? globalThis.indexedDB : options.indexedDBApi);
  if (db) {
    try {
      const tx = db.transaction('saves', 'readwrite');
      const done=transactionDone(tx);
      const store = tx.objectStore('saves');
      const req=store.getAll();
      let stale=false;
      req.onsuccess=()=>{
        const records=req.result||[];
        const previous=records.find(r=>r.id===envelope.id);
        const mirrored=fallbackGet(envelope.id,storage);
        const newest=newestValid(previous,mirrored);
        if(newest && saveTime(newest)>saveTime(envelope)){stale=true;return;}
        if(validateSaveEnvelope(previous).ok && saveTime(previous)<saveTime(envelope))store.put({...previous,id:'prior-'+envelope.id});
        // Profile and slot are committed in the same IndexedDB transaction.
        // The compatibility mirror is intentionally NOT called transactional.
        envelope.lifetime23=mergeProfile23(mergeStoredLifetime(localLifetime(storage),records),envelope.lifetime23);
        store.put(envelope);
        store.put({id:LIFETIME_RECORD_ID,profile:envelope.lifetime23});
        const recovery=records.find(r=>r.id==='recovery');
        if(!validateSaveEnvelope(recovery).ok||saveTime(recovery)<=saveTime(envelope))
          store.put({ ...envelope, id: 'recovery', recoveredFrom: envelope.id });
      };
      await done;
      if(stale)return {ok:false,warning:'A newer save already exists in this slot.'};
      if (!newestValid(fallbackGet(envelope.id,storage))||saveTime(fallbackGet(envelope.id,storage))<=saveTime(envelope)) fallbackPut(envelope, storage);
      if(!newestValid(fallbackGet('recovery',storage))||saveTime(fallbackGet('recovery',storage))<=saveTime(envelope))
        fallbackPut({ ...envelope, id: 'recovery', recoveredFrom: envelope.id }, storage);
      persistProfile23(envelope.lifetime23,storage);
      return { ok: true, backend: 'IndexedDB', envelope };
    } catch { /* use local fallback below */ }
  }
  const previous=fallbackGet(envelope.id,storage);
  if(validateSaveEnvelope(previous).ok && previous.updatedAt>envelope.updatedAt)return {ok:false,warning:'A newer save already exists in this slot.'};
  if(validateSaveEnvelope(previous).ok && previous.updatedAt<envelope.updatedAt)fallbackPut({...previous,id:'prior-'+envelope.id},storage);
  envelope.lifetime23=mergeProfile23(localLifetime(storage),envelope.lifetime23);
  const ok = fallbackPut(envelope, storage);
  if (ok) {
    if(!newestValid(fallbackGet('recovery',storage))||saveTime(fallbackGet('recovery',storage))<=saveTime(envelope))fallbackPut({ ...envelope, id: 'recovery', recoveredFrom: envelope.id }, storage);
    persistProfile23(envelope.lifetime23,storage);
  }
  return { ok, backend: 'LocalStorage fallback', envelope, warning: ok ? 'IndexedDB is unavailable; the browser local-storage fallback is active.' : 'Browser storage is unavailable.' };
}

export async function readSaveSlot(slotId, options = {}) {
  const id = normalizeSlotId(slotId);
  const db = await openSaveDatabase(options.indexedDBApi === undefined ? globalThis.indexedDB : options.indexedDBApi);
  if (db) {
    try {
      const tx = db.transaction('saves', 'readonly');
      const done = transactionDone(tx);
      const result = await requestResult(tx.objectStore('saves').get(id));
      await done;
      const primary=newestValid(result,fallbackGet(id,options.storage ?? globalThis.localStorage));
      if(primary)return primary;
      const backupTx=db.transaction('saves','readonly'), backupDone=transactionDone(backupTx);
      const backup=await requestResult(backupTx.objectStore('saves').get('prior-'+id));await backupDone;
      const bestBackup=newestValid(backup,fallbackGet('prior-'+id,options.storage??globalThis.localStorage));if(bestBackup)return {...bestBackup,id};
    } catch { /* check fallback */ }
  }
  const storage=options.storage ?? globalThis.localStorage;
  const primary=newestValid(fallbackGet(id,storage));
  const prior=fallbackGet('prior-'+id,storage);
  return primary||(validateSaveEnvelope(prior).ok?{...prior,id}:null);
}

export async function listSaveSlots(options = {}) {
  const db = await openSaveDatabase(options.indexedDBApi === undefined ? globalThis.indexedDB : options.indexedDBApi);
  let records = [];
  if (db) {
    try {
      const tx = db.transaction('saves', 'readonly');
      const done = transactionDone(tx);
      records = await requestResult(tx.objectStore('saves').getAll());
      await done;
    } catch { records = []; }
  }
  const byId = new Map(records.filter(x => SAVE_SLOTS.includes(x.id)).map(x => [x.id, x]));
  for (const id of SAVE_SLOTS){
    const storage=options.storage ?? globalThis.localStorage;
    const primary=newestValid(byId.get(id),fallbackGet(id,storage));
    const backup=newestValid(records.find(x=>x.id==='prior-'+id),fallbackGet('prior-'+id,storage));
    byId.set(id,primary||(backup?{...backup,id}:null));
  }
  return SAVE_SLOTS.map(id => byId.get(id) || null);
}

export async function deleteSaveSlot(slotId, options = {}) {
  const id = normalizeSlotId(slotId);
  const db = await openSaveDatabase(options.indexedDBApi === undefined ? globalThis.indexedDB : options.indexedDBApi);
  let dbOk = true;
  if (db) {
    try {
      const tx = db.transaction('saves', 'readwrite');
      const done = transactionDone(tx);
      const store = tx.objectStore('saves');
      const all=store.getAll();
      all.onsuccess=()=>{
        const records=all.result||[];
        const profile=mergeStoredLifetime(localLifetime(options.storage??globalThis.localStorage),records);
        store.put({id:LIFETIME_RECORD_ID,profile});
        store.delete(id);store.delete('prior-'+id);
        if(records.find(r=>r.id==='recovery')?.recoveredFrom===id)store.delete('recovery');
      };
      await done;
    } catch { dbOk = false; }
  }
  if(!dbOk)return false;
  try { const storage=options.storage ?? globalThis.localStorage;persistProfile23(localLifetime(storage),storage);storage?.removeItem(FALLBACK_PREFIX + id);storage?.removeItem(FALLBACK_PREFIX+'prior-'+id);const recovery=fallbackGet('recovery',storage);if(recovery?.recoveredFrom===id)storage?.removeItem(FALLBACK_PREFIX+'recovery'); } catch { dbOk=false; }
  return dbOk;
}

export async function migrateLegacySave(raw, options = {}) {
  if (!raw) return { migrated: false, reason: 'No legacy save found.' };
  let state;
  try { state = typeof raw === 'string' ? JSON.parse(raw) : raw; } catch { return { migrated: false, reason: 'Legacy save could not be parsed.' }; }
  if (!validateSaveEnvelope(makeSaveEnvelope('slot-1',state,'ME-LOCAL')).ok) return { migrated: false, reason: 'Legacy save is incomplete.' };
  const existing = await readSaveSlot('slot-1', options);
  if (existing?.state) return { migrated: false, reason: 'A V10 slot already exists.' };
  const result = await writeSaveSlot('slot-1', state, options);
  return { migrated: result.ok, backend: result.backend, reason: result.warning || 'Legacy V1–V9 checkpoint migrated to V10 slot 1.' };
}

export function exportSaveEnvelope(envelope) {
  const checked = validateSaveEnvelope(envelope);
  if (!checked.ok) throw new Error(checked.reason);
  return JSON.stringify({ ...checked.value, exportedAt: new Date().toISOString() }, null, 2);
}

export function parseImportedSave(text) {
  let parsed;
  try { parsed = JSON.parse(text); } catch { return { ok: false, reason: 'The selected file is not valid JSON.' }; }
  const checked = validateSaveEnvelope(parsed);
  if (!checked.ok) return checked;
  return { ok: true, envelope: checked.value };
}

export async function importSaveEnvelope(envelope, targetSlot, options = {}) {
  const checked = validateSaveEnvelope(envelope);
  if (!checked.ok) return checked;
  const slot = normalizeSlotId(targetSlot || checked.value.id);
  const result = await writeSaveSlot(slot, checked.value.state, { ...options, lifetime23:checked.value.lifetime23??options.lifetime23, installationId: options.installationId || createLocalInstallationId(options.storage ?? globalThis.localStorage) });
  return { ok: result.ok, backend: result.backend, slot, warning: result.warning };
}

export async function readRecoverySave(options = {}) {
  const db = await openSaveDatabase(options.indexedDBApi === undefined ? globalThis.indexedDB : options.indexedDBApi);
  let result=null;
  if (db) {
    try { const tx = db.transaction('saves', 'readonly'); const done = transactionDone(tx); result = await requestResult(tx.objectStore('saves').get('recovery')); await done; } catch { /* fallback */ }
  }
  const fallback = fallbackGet('recovery', options.storage ?? globalThis.localStorage);
  const slots = await listSaveSlots(options);
  return newestValid(result,fallback,...slots);
}
