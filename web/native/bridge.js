// Gives the web app the same "native" calls it had before, on top of Capacitor and the Solace server.
import { Capacitor, registerPlugin } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { Keyboard } from '@capacitor/keyboard';
import { Preferences } from '@capacitor/preferences';

const C = window.SOLACE_CONFIG, platform = Capacitor.getPlatform(), android = platform === 'android';
const Solace = registerPlugin('Solace');   // Android only: lock-screen timer, widgets, friend alerts
const ls = { get: k => { try { return localStorage.getItem(k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } };

// ---------- the person's sign-in for the AI server (anonymous, separate from Friends) ----------
let session = null; try { session = JSON.parse(ls.get('solace.ai')) } catch {}
async function auth(path, body) {
  const r = await fetch(C.supabaseUrl + path, { method: 'POST', headers: { apikey: C.supabaseKey, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  return { status: r.status, json: await r.json().catch(() => ({})) };
}
let signing = null;
function token() {
  return signing || (signing = (async () => {
    const now = Date.now() / 1000;
    if (session && session.exp > now + 60) return session.at;
    let r = null;
    if (session?.rt) r = await auth('/auth/v1/token?grant_type=refresh_token', { refresh_token: session.rt });
    if (!r || [400, 401, 403].includes(r.status)) r = await auth('/auth/v1/signup', { data: {} });
    if (!r.json.access_token) throw new Error('Could not reach Sprout. Please try again in a moment');
    session = { at: r.json.access_token, rt: r.json.refresh_token, exp: now + (r.json.expires_in || 3600) };
    ls.set('solace.ai', JSON.stringify(session));
    return session.at;
  })().finally(() => { signing = null }));
}
async function rpc(fn, args) {
  const r = await fetch(C.supabaseUrl + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: C.supabaseKey, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' }, body: JSON.stringify(args || {}) });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).message || 'Request failed');
}

const running = {};
async function server(op, payload, signal) {
  const r = await fetch(C.supabaseUrl + '/functions/v1/ai', { method: 'POST', signal, headers: { apikey: C.supabaseKey, Authorization: 'Bearer ' + await token(), 'Content-Type': 'application/json' }, body: JSON.stringify({ op, payload }) });
  if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || 'Sprout could not answer (' + r.status + ')');
  return r;
}
async function stream(m) {
  const ctl = new AbortController(); running[m.id] = ctl;
  const res = await server('chatStream', m.payload, ctl.signal);
  (async () => {
    let err = null;
    try {
      const reader = res.body.getReader(), dec = new TextDecoder(); let buf = '';
      for (;;) {
        const { done, value } = await reader.read(); if (done) break;
        buf += dec.decode(value, { stream: true });
        let i; while ((i = buf.indexOf('\n')) >= 0) {
          const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
          if (!line.startsWith('data:') || line === 'data: [DONE]') continue;
          try { const t = JSON.parse(line.slice(5)).choices?.[0]?.delta?.content; if (t) window.__aiChunk(m.id, t) } catch {}
        }
      }
    } catch (e) { if (e.name !== 'AbortError') err = 'The connection was interrupted' }
    delete running[m.id]; window.__aiEnd(m.id, err);
  })();
}

const consented = () => !!ls.get('solace.consent');
async function handle(m) {
  if (m.op === 'hasKey') return consented();
  if (m.op === 'setKey') return true;
  if (m.op === 'nudges') { await nudges(m.list || []); return true }
  if (m.op === 'http') {                                            // Friends: only ever our own database
    if (!m.url.startsWith(C.supabaseUrl + '/')) throw new Error('Blocked');
    const r = await fetch(m.url, { method: m.method, headers: m.headers, body: m.body || undefined });
    return JSON.stringify({ status: r.status, body: await r.text() });
  }
  if (m.op === 'chatCancel') { running[m.id]?.abort(); return true }
  // everything below sends personal text to the AI or search service, so it needs permission first
  if (!consented() && !(m.op === 'chatStream' && window.__askConsent && await window.__askConsent())) throw new Error('Turn on Sprout first (Chat tab)');
  if (m.op === 'chatStream') { await stream(m); return true }
  return await (await server(m.op, m.payload)).text();
}

// ---------- reminders and the timer ----------
let allowed = null;
async function canNotify() {
  if (allowed) return true;
  let p = await LocalNotifications.checkPermissions();
  if (p.display === 'prompt' || p.display === 'prompt-with-rationale') p = await LocalNotifications.requestPermissions();
  return (allowed = p.display === 'granted');
}
let queue = Promise.resolve();
const nudges = list => (queue = queue.then(async () => {
  await LocalNotifications.cancel({ notifications: Array.from({ length: 30 }, (_, i) => ({ id: 100 + i })) });
  const due = list.slice(0, 30).filter(x => x.at * 1000 > Date.now() + 1000);
  if (due.length && await canNotify()) await LocalNotifications.schedule({ notifications: due.map((x, i) => ({ id: 100 + i, title: 'Sprout', body: x.body, sound: 'default', schedule: { at: new Date(x.at * 1000), allowWhileIdle: true } })) });
}).catch(() => {}));
// iPhone: the screen stays on while a session is running
let lock = null, wanted = false;
async function keepAwake(on) {
  wanted = on;
  try {
    if (on && !lock && !document.hidden) { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null }) }
    else if (!on && lock) { await lock.release(); lock = null }
  } catch {}
}
if (!android) document.addEventListener('visibilitychange', () => { if (!document.hidden && wanted) keepAwake(true) });
async function timer(json) {
  const t = JSON.parse(json);
  if (t.run && !t.paused) await canNotify();
  if (android) return Solace.timer({ json });
  keepAwake(!!t.run && !t.paused);
  await LocalNotifications.cancel({ notifications: [{ id: 1 }] });
  if (t.run && !t.paused && !t.up && t.end > Date.now() + 1000 && allowed)
    await LocalNotifications.schedule({ notifications: [{ id: 1, title: 'Session complete 🍎', body: 'Come see what grew.', sound: 'default', schedule: { at: new Date(t.end) } }] });
}
function hap(k) {
  if (k === 'done' || k === 'unlock' || k === 'milestone') Haptics.notification({ type: NotificationType.Success });
  else if (k === 'insight') { Haptics.impact({ style: ImpactStyle.Medium }); setTimeout(() => Haptics.impact({ style: ImpactStyle.Light }), 90) }
  else Haptics.impact({ style: k === 'soft' ? ImpactStyle.Medium : ImpactStyle.Light });
}
async function save(name, b64) {
  try {
    const { uri } = await Filesystem.writeFile({ path: name, data: b64, directory: Directory.Cache });
    await Share.share({ title: 'Solace backup', files: [uri] });
  } catch (e) { if (!/cancel/i.test(String(e?.message))) window.toast?.('Could not save the backup') }
}

let fs_ = ls.get('solace.fs') || '';
window.AndroidAI = {
  call(id, json) { handle(JSON.parse(json)).then(v => window.__aiDone(id, true, v), e => window.__aiDone(id, false, e?.message || String(e))) },
  timer: j => { timer(j).catch(() => {}) },
  snap: j => { android && Solace.snap({ json: j }).catch(() => {}) },
  hap: k => { try { hap(k) } catch {} },
  save: (n, b) => { save(n, b) },
  fsession: j => { fs_ = j; ls.set('solace.fs', j); android && Solace.session({ json: j }).catch(() => {}) },
  getfsession: () => fs_,
  roomwatch: until => { android && Solace.roomwatch({ until }).catch(() => {}) },
};
window.SolaceNative = { platform, rpc, token, consented,
  async deleteAiAccount() { if (session) { try { await rpc('delete_account') } catch {} } session = null; try { localStorage.removeItem('solace.ai') } catch {} },
  clearMirror: () => Preferences.clear(),
  async wipeDevice() { await nudges([]); await Preferences.clear(); android && await Solace.wipe().catch(() => {}); localStorage.clear() } };

// ---------- phone behaviour ----------
if (android) {
  Solace.addListener('cmd', e => window.solaceCmd?.(e.cmd));
  // the background friend check may have renewed the sign-in while the app was closed
  const sync = () => Solace.ready().then(r => { if (r?.session) { fs_ = r.session; ls.set('solace.fs', fs_) } }).catch(() => {});
  sync(); document.addEventListener('visibilitychange', () => { if (!document.hidden) sync() });
  Solace.addListener('session', e => { fs_ = e.json; ls.set('solace.fs', e.json) });
  App.addListener('backButton', () => {
    const open = ['consent', 'legal', 'rep', 'jed', 'frp', 'achov', 'sset', 'ov', 'rc'].map(i => document.getElementById(i)).find(o => o && getComputedStyle(o).display !== 'none');
    if (open) open.style.display = 'none'; else App.minimizeApp();
  });
} else {
  Keyboard.addListener('keyboardWillShow', i => window.kb?.(i.keyboardHeight, .25)).catch(() => {});
  Keyboard.addListener('keyboardWillHide', () => window.kb?.(0, .25)).catch(() => {});
  Keyboard.setAccessoryBarVisible({ isVisible: false }).catch(() => {});
}
// the web view's storage can be cleared by the system when space is low, so keep a second copy in app preferences
let mirrored = '';
const mirror = () => { const d = ls.get('orbit.v1'); if (d && d !== mirrored) { mirrored = d; Preferences.set({ key: 'db', value: d }) } };
if (!ls.get('orbit.v1')) Preferences.get({ key: 'db' }).then(({ value }) => { if (value && !ls.get('orbit.v1')) { ls.set('orbit.v1', value); location.reload() } });
setInterval(mirror, 5000);
document.addEventListener('visibilitychange', mirror);
