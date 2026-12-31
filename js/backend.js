/* Connects Dendrite to Supabase: Google sign-in, and each person's progress in a table only they can read.
   How it's set up: docs/BACKEND.md. The address and the key below are meant to be public.
   Never put the secret key (sb_secret_…) in a file the browser loads.
   Inside Claude the site saves with Claude instead, so this file does nothing there. */
if (!window.claude) {
const URL_ = "https://xfzehldghcvoehgtpvfq.supabase.co", KEY_ = "sb_publishable_uz5oeFREcDY6Dm-ReLPh-g_dIdgOLU2";
const db = window.supabase.createClient(URL_, KEY_, { auth: { flowType: "pkce" } }); // pkce answers with ?code=, because the site uses the # part for its pages
const ok = ({ data, error }) => { if (error) throw error; return data; };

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
  async signIn() { ok(await db.auth.signInWithOAuth({ provider: "google", options: { redirectTo: location.origin + location.pathname } })); },
  async signOut() { ok(await db.auth.signOut({ scope: "local" })); }, // this browser only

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
