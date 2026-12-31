/* Connects Dendrite to Supabase: Google sign-in, and each person's progress in a table only they can read.
   How it's set up: docs/BACKEND.md. The address and the key below are meant to be public.
   Never put the secret key (sb_secret_…) in a file the browser loads.
   Inside Claude the site saves with Claude instead, so this file does nothing there. */
if (!window.claude) {
const URL_ = "https://xfzehldghcvoehgtpvfq.supabase.co", KEY_ = "sb_publishable_uz5oeFREcDY6Dm-ReLPh-g_dIdgOLU2";
const GOOGLE = "344834626448-b1ff08l8uvqscl1fnbodcp3khbobe9kb.apps.googleusercontent.com"; // the Google client ID, public too
/* ---------- how long a log-in lasts ----------
   Dendrite tabs that are open together share one log-in. It ends when the last of them closes, or after an hour in which
   nobody touched any of them, unless the person chose "Keep me logged in on this device".
   A closing tab can't be relied on to say so, least of all on phones, so this is settled when a page opens: the log-in goes on
   only if this is the same tab being reloaded, or if another tab is still logged in. Tabs show that by holding a lock,
   which the browser lets go of when they close. So a closed tab that someone reopens is logged out too. */
const HOUR = 36e5, LOGIN = "sb-xfzehldghcvoehgtpvfq-auth-token", KEEP = "dendrite-keep", ACTIVE = "dendrite-active", LEFT = "dendrite-left", OPEN = "dendrite-open";
const read = (k, box = "localStorage") => { try { return window[box].getItem(k); } catch { return null; } };
const write = (k, v, box = "localStorage") => { try { v === null ? window[box].removeItem(k) : window[box].setItem(k, v); } catch { /* storage blocked */ } };
const began = Date.now() - performance.now(), left = +read(LEFT, "sessionStorage"); write(LEFT, null, "sessionStorage");
const idle = () => !read(KEEP) && Date.now() - (+read(ACTIVE) || Date.now()) > HOUR;
async function settle() {
  if (!read(LOGIN)) { write(ACTIVE, null); return null; }
  if (read(KEEP)) return null;
  const same = left >= began - 1000 || document.wasDiscarded; // a reload leaves the old page after the new one has begun
  const others = !same && await Promise.resolve(navigator.locks?.query()).then(q => !!q?.held.some(l => l.name === OPEN)).catch(() => false);
  const why = !same && !others ? "closed" : idle() ? "idle" : null;
  if (why) forget();
  return why;
}
const forget = () => { for (const k of [LOGIN, LOGIN + "-user"]) write(k, null); if (last) last = null; hold(false); };
let last, token = null, letGo = null;
/* the lock that shows other tabs that this one is logged in */
function hold(on) {
  if (!on) { letGo?.(); letGo = null; return; }
  if (letGo) return;
  const held = new Promise(done => letGo = done); navigator.locks?.request(OPEN, { mode: "shared" }, () => held).catch(() => {});
}
addEventListener("pagehide", () => { write(LEFT, Date.now(), "sessionStorage"); hold(false); });
addEventListener("pageshow", e => {
  if (!e.persisted) return; // back from the browser's memory
  if (last && !read(LOGIN)) { location.reload(); return; }
  write(LEFT, null, "sessionStorage"); if (last) hold(true);
});
let db;
const ready = settle().then(why => { db = window.supabase.createClient(URL_, KEY_, { auth: { flowType: "pkce", storageKey: LOGIN } }); return why; }); // pkce answers with ?code=, because the site uses the # part for its pages
const ok = ({ data, error }) => { if (error) throw error; return data; };

/* Google's own button. Google then says "continue to" this site's address, not Supabase's.
   Google signs a note saying who the person is, and Supabase checks it. The nonce ties that note to this visit. */
const hex = bytes => [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, "0")).join("");
let google, now;
const loadGoogle = () => google ??= (async () => {
  await new Promise((done, fail) => {
    const s = document.createElement("script"); s.src = "https://accounts.google.com/gsi/client"; s.onload = done; s.onerror = () => fail(new Error("Google's button didn't load"));
    setTimeout(s.onerror, 6000); document.head.append(s);
  });
  const nonce = hex(crypto.getRandomValues(new Uint8Array(32))), hashed = hex(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(nonce)));
  window.google.accounts.id.initialize({ client_id: GOOGLE, nonce: hashed, auto_select: false, callback: async r => {
    now.started();
    try { await ready; ok(await db.auth.signInWithIdToken({ provider: "google", token: r.credential, nonce })); } catch (e) { now.failed(e); }
  } });
})().catch(e => { google = null; throw e; });

window.DENDRITE.backend = {
  /* Tells the site who is signed in, now and whenever it changes. The setTimeout matters:
     Supabase can lock up if its own functions are called inside this callback. */
  onUser(cb) {
    ready.then(() => db.auth.onAuthStateChange((event, session) => {
      const u = session?.user, id = u?.id || null; token = session?.access_token || null;
      if (id === last && event !== "TOKEN_REFRESHED") return; // Supabase often repeats itself, and each call loads the progress again
      if (id && (last !== undefined || !read(ACTIVE))) write(ACTIVE, Date.now()); // just logged in
      last = id; hold(!!id);
      setTimeout(() => cb(u ? { id: u.id, name: u.user_metadata?.full_name || u.email, email: u.email, fresh: Date.now() - Date.parse(u.created_at) < 6e5 } : null));
    }));
  },
  /* why the last log-in ended before this page opened: "closed", "idle" or null */
  ready,
  /* "Keep me logged in on this device": asked after logging in, and a switch in Settings */
  keep(on) { write(KEEP, on ? "1" : null); },
  kept: () => !!read(KEEP),
  idle,
  /* calls cb once nobody has touched any Dendrite tab for an hour. A playing video counts as being there. */
  onIdle(cb) {
    let noted = 0;
    const look = () => { if (last && idle()) { cb(); return true; } };
    const here = e => { if (!last || look() || Date.now() - noted < 1e4) return; if (e?.type === "timeupdate" && e.target.paused) return; noted = Date.now(); write(ACTIVE, noted); };
    for (const e of ["pointerdown", "pointermove", "keydown", "wheel", "touchmove", "scroll", "timeupdate"]) addEventListener(e, here, { passive: true, capture: true });
    for (const e of ["focus", "pageshow"]) addEventListener(e, look);
    document.addEventListener("visibilitychange", look); setInterval(look, 2e4);
  },
  /* takes the log-in out of this browser even when Supabase can't be reached */
  forget,
  /* a last try at saving while the page closes. Nobody hears whether it worked, so the browser keeps its copy too. */
  saveLast(rows) {
    const some = []; let size = 0;
    for (const r of rows) { size += new Blob([JSON.stringify(r)]).size + 60; if (size > 6e4) break; some.push({ ...r, updated_at: new Date().toISOString() }); }
    if (token && some.length) fetch(URL_ + "/rest/v1/docs?on_conflict=user_id,key", { method: "POST", keepalive: true, body: JSON.stringify(some),
      headers: { apikey: KEY_, authorization: "Bearer " + token, "content-type": "application/json", prefer: "resolution=merge-duplicates,return=minimal" } }).catch(() => {});
  },
  /* Google's small "Continue as …" prompt, in browsers that have it. It always waits for a tap. */
  async oneTap(on) { now ??= on; await loadGoogle(); if (!last) window.google.accounts.id.prompt(); },
  /* draws Google's button in the box. started() runs once the person has chosen an account, failed(error) if that didn't work */
  async googleButton(box, on) {
    now = on; await loadGoogle(); if (!box.isConnected) return;
    const dark = window.dendriteTheme.dark();
    window.google.accounts.id.renderButton(box, { theme: dark ? "filled_black" : "outline", size: "large", text: "continue_with", logo_alignment: "center", width: Math.min(400, Math.floor(box.clientWidth)) });
  },
  /* the way round if that button can't load. Google's page then shows Supabase's address */
  async signIn() { await ready; ok(await db.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } })); },
  async signOut() { ok(await db.auth.signOut({ scope: "local" })); }, // this browser only, in all its tabs

  /* the server works out whose account it is from the log-in, see api/account.mjs */
  async deleteAccount() {
    const token = ok(await db.auth.getSession()).session?.access_token, r = await fetch("api/account", { method: "DELETE", headers: { authorization: "Bearer " + token } });
    if (!r.ok) throw new Error("The server answered " + r.status);
    await db.auth.signOut({ scope: "local" }).catch(() => {});
    forget(); // in case signing out couldn't reach Supabase
  },

  /* everything the person has, as { key: value }. Supabase returns at most 1,000 rows at a time. */
  async load() {
    const all = {}, size = 1000;
    for (let from = 0; ; from += size) {
      const rows = ok(await db.from("docs").select("key,value").order("key").range(from, from + size - 1));
      for (const r of rows) all[r.key] = r.value;
      if (rows.length < size) return all;
    }
  },
  /* the database fills in user_id itself, and its rules reject anyone else's rows */
  async save(key, value) { ok(await db.from("docs").upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: "user_id,key" })); },
  async remove(key) { ok(await db.from("docs").delete().eq("key", key)); },

  /* proves who is asking to the site's own AI function (examples/api-ai.mjs) */
  async token() { return ok(await db.auth.getSession()).session?.access_token || null; }
};
}
