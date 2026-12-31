/* Connects Dendrite to Supabase: Google sign-in, and each person's progress in a table only they can read.
   How it's set up: docs/BACKEND.md. The address and the key below are meant to be public.
   Never put the secret key (sb_secret_…) in a file the browser loads.
   Inside Claude the site saves with Claude instead, so this file does nothing there. */
if (!window.claude) {
const URL_ = "https://xfzehldghcvoehgtpvfq.supabase.co", KEY_ = "sb_publishable_uz5oeFREcDY6Dm-ReLPh-g_dIdgOLU2";
const GOOGLE = "344834626448-b1ff08l8uvqscl1fnbodcp3khbobe9kb.apps.googleusercontent.com"; // the Google client ID, public too
const db = window.supabase.createClient(URL_, KEY_, { auth: { flowType: "pkce" } }); // pkce answers with ?code=, because the site uses the # part for its pages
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
  window.google.accounts.id.initialize({ client_id: GOOGLE, nonce: hashed, callback: async r => {
    now.started();
    try { ok(await db.auth.signInWithIdToken({ provider: "google", token: r.credential, nonce })); } catch (e) { now.failed(e); }
  } });
})().catch(e => { google = null; throw e; });

window.DENDRITE.backend = {
  /* Tells the site who is signed in, now and whenever it changes. The setTimeout matters:
     Supabase can lock up if its own functions are called inside this callback. */
  onUser(cb) {
    let last;
    db.auth.onAuthStateChange((event, session) => {
      const u = session?.user, id = u?.id || null;
      if (id === last && event !== "TOKEN_REFRESHED") return; // Supabase often repeats itself, and each call loads the progress again
      last = id;
      setTimeout(() => cb(u ? { id: u.id, name: u.user_metadata?.full_name || u.email, email: u.email } : null));
    });
  },
  /* draws Google's button in the box. started() runs once the person has chosen an account, failed(error) if that didn't work */
  async googleButton(box, on) {
    now = on; await loadGoogle(); if (!box.isConnected) return;
    const dark = matchMedia("(prefers-color-scheme: dark)").matches;
    window.google.accounts.id.renderButton(box, { theme: dark ? "filled_black" : "outline", size: "large", text: "continue_with", logo_alignment: "center", width: Math.min(400, Math.floor(box.clientWidth)) });
  },
  /* the way round if that button can't load. Google's page then shows Supabase's address */
  async signIn() { ok(await db.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } })); },
  async signOut() { ok(await db.auth.signOut({ scope: "local" })); }, // this browser only

  /* the server works out whose account it is from the log-in, see api/account.mjs */
  async deleteAccount() {
    const token = ok(await db.auth.getSession()).session?.access_token, r = await fetch("api/account", { method: "DELETE", headers: { authorization: "Bearer " + token } });
    if (!r.ok) throw new Error("The server answered " + r.status);
    await db.auth.signOut({ scope: "local" }).catch(() => {});
    Object.keys(localStorage).filter(k => k.startsWith("sb-")).forEach(k => localStorage.removeItem(k)); // the log-in, in case signing out couldn't reach Supabase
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
