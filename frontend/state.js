import {cleanEvents, validEvent} from './learning.js';

const LEGACY = 'english-mastery.v1';
const CURRENT = 'english-mastery.session';
const LANGUAGE = 'english-mastery.language';

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback; } catch { return fallback; }
}
function cache(key,data) {
  try { localStorage.setItem(key,JSON.stringify(data)); return true; } catch { return false; }
}

const blankSession = {profile:null,hasProfiles:false,legacyAvailable:false};
let identity = read(CURRENT,blankSession);
let currentKey = storageKey(identity);
let events = loadEvents(currentKey);
let syncTimer;
let syncTask;
let repeat = false;
let connected = false;
let storageError = false;
let serverIds = new Set();
let epoch = 0;

function storageKey(data) {
  if (data.profile?.id !== undefined) return 'english-mastery.v2.profile.'+String(data.profile.id);
  return data.hasProfiles ? null : LEGACY;
}
function loadEvents(key) {
  const values = key ? read(key,[]) : [];
  return Array.isArray(values) ? cleanEvents(values) : [];
}
function adopt(data) {
  const next = storageKey(data);
  identity = data;
  cache(CURRENT,data);
  if (next===currentKey) return;
  clearTimeout(syncTimer);
  epoch++;
  currentKey = next;
  events = loadEvents(next);
  serverIds = new Set();
  connected = false;
}
export const session = () => identity;
export const canRecord = () => currentKey !== null;
export const activeScope = () => epoch;
export const language = () => (list('setting').findLast(event=>event.data.language)?.data.language || read(LANGUAGE,'fr'))==='en'?'en':'fr';
export function setPreferredLanguage(lang) {
  const value = lang==='en'?'en':'fr';
  cache(LANGUAGE,value);
  if (currentKey) record('setting',{language:value});
}
export const all = () => events;
export const list = kind => events.filter(event => event.kind === kind);
export const latest = (kind, key) => list(kind).findLast(event => key === undefined || event.data.key === key)?.data;
export const settings = () => ({
  theme:'light', scale:100, target:6.5, minutes:45, days:5, duration:60, exam:'',
  focus:'', ...Object.assign({}, ...list('setting').map(event => event.data))
});
export const isOnline = () => connected;
export const storageOK = () => !storageError;

function persist() {
  if (currentKey) storageError = !cache(currentKey,events);
}

export async function refreshSession() {
  try {
    const response = await fetch('/api/session',{cache:'no-store',signal:AbortSignal.timeout(3500)});
    if (!response.ok) return;
    const data = await response.json();
    if (typeof data.hasProfiles==='boolean' && 'profile' in data) adopt(data);
  } catch { /* Resume the locally cached profile when offline. */ }
}

export async function authenticate(mode, payload) {
  if (syncTask) await syncTask;
  if (mode==='logout' || payload.claimLegacy) {
    await sync();
    if (events.some(event=>!serverIds.has(event.id))) throw Error('La sauvegarde est en attente. Rétablis la connexion au serveur avant de continuer.');
  }
  const response = await fetch('/api/'+mode,{
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify(payload), signal:AbortSignal.timeout(6000)
  }).catch(()=>null);
  if (!response) throw Error('Le serveur local est inaccessible.');
  const data = await response.json().catch(()=>({}));
  if (!response.ok) throw Error(data.error || 'Impossible de terminer cette action.');
  const prior= currentKey;
  adopt(data);
  if (mode==='logout' && prior && prior!==LEGACY) {
    try { localStorage.removeItem(prior); } catch { /* Server copy is authoritative. */ }
  }
  if (payload.claimLegacy && data.profile) {
    try { localStorage.removeItem(LEGACY); } catch { /* SQLite still owns the migrated events. */ }
  }
  await sync();
  return data;
}
async function transfer(owner) {
  if (!currentKey) return;
  const pending = events.filter(event => !serverIds.has(event.id));
  const headers = {'X-English-Profile':String(identity.profile?.id ?? 'legacy')};
  const options = pending.length ? {
    method:'POST', headers:{...headers,'Content-Type':'application/json'},
    body:JSON.stringify({version:1, events:pending})
  } : {cache:'no-store',headers};
  try {
    const response = await fetch('/api/progress',{...options,signal:AbortSignal.timeout(5500)});
    if (owner !== epoch) return;
    if (response.status===401 || response.status===409) {
      await refreshSession();
      connected=false;
      document.dispatchEvent(new Event('learn:scope'));
      return;
    }
    if (!response.ok) throw Error('Progression indisponible');
    const result = await response.json();
    if (owner !== epoch) return;
    if (result.version !== 1 || !Array.isArray(result.events)) throw Error('Sauvegarde invalide');
    serverIds = new Set(result.events.map(event => event.id));
    connected = true;
    events = cleanEvents([...result.events,...events]);
    persist();
  } catch {
    if (owner===epoch) connected = false;
  }
}
export async function sync() {
  if (!currentKey) return;
  if (syncTask) { repeat = true; return syncTask; }
  const owner = epoch;
  syncTask = transfer(owner).finally(()=>{
    syncTask = undefined;
    document.dispatchEvent(new Event('learn:sync'));
    if (repeat) {repeat = false;schedule();}
  });
  await syncTask;
}

function schedule() {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(sync, 250);
}

export function record(kind, data) {
  if (!currentKey) return null;
  const id = globalThis.crypto?.randomUUID?.() || Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  const event = {id,at:new Date().toISOString(),kind,data};
  events = cleanEvents([...events,event]);
  persist();
  schedule();
  return event;
}

export function importProgress(packageData) {
  if (!currentKey) throw Error('Connecte-toi pour importer une sauvegarde.');
  if (packageData?.version !== 1 || !Array.isArray(packageData.events) ||
      packageData.events.length > 50000 || !packageData.events.every(validEvent)) {
    throw Error('Choisis un export JSON créé par English Mastery.');
  }
  const reset = events.findLast(event => event.kind === 'reset');
  const imported = cleanEvents(packageData.events).filter(event => event.kind !== 'reset');
  events = cleanEvents([...events,...imported.map((event,index) => reset && event.at <= reset.at
    ? {...event, at: new Date(Date.parse(reset.at) + index + 1).toISOString(), data:{...event.data, originalDate:event.at}}
    : event)]);
  persist();
  schedule();
}
window.addEventListener('online',async()=>{await refreshSession();await sync();});
window.addEventListener('storage', event => {
  if (event.key===CURRENT) {
    const prior = epoch;
    const next = read(CURRENT,blankSession);
    if (JSON.stringify(next)!==JSON.stringify(identity)) {
      adopt(next);
      if (epoch!==prior) {
        document.dispatchEvent(new Event('learn:scope'));
        schedule();
      }
    }
    return;
  }
  if (!currentKey || event.key !== currentKey || !event.newValue) return;
  try { events = cleanEvents([...events,...JSON.parse(event.newValue)]); } catch { return; }
  schedule();
  document.dispatchEvent(new Event('learn:sync'));
});
