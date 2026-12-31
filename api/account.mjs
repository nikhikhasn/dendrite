/* Deletes the account of the person who asks, with everything saved in it. Called by "Delete account" in Settings.
   Uses SUPABASE_URL and SUPABASE_SECRET_KEY from Vercel's settings, like the reminder emails.
   Supabase itself says whose log-in this is. Nothing else in the request is read, so nobody can name someone else's account. */
const answer = (status, said) => Response.json({ status: said }, { status, headers: { "cache-control": "no-store" } });

export async function DELETE(request) {
  const { SUPABASE_URL: url, SUPABASE_SECRET_KEY: secret } = process.env, login = request.headers.get("authorization") || "";
  if (!url || !secret) return answer(503, "Deleting accounts is not set up");
  if (!/^Bearer [\w-]+\.[\w-]+\.[\w-]+$/.test(login)) return answer(401, "Log in first");
  const auth = url.replace(/\/+$/, "") + "/auth/v1/";
  try {
    const asked = await fetch(auth + "user", { headers: { apikey: secret, authorization: login } });
    if (asked.status >= 500) throw new Error(`Supabase answered ${asked.status}`);
    const id = asked.ok && (await asked.json()).id;
    if (!/^[0-9a-f-]{36}$/.test(id || "")) return answer(401, "Log in first");
    /* the database removes the person's progress together with the account (on delete cascade in supabase.sql) */
    const gone = await fetch(auth + "admin/users/" + id, { method: "DELETE", headers: { apikey: secret } });
    if (!gone.ok) throw new Error(`Supabase answered ${gone.status}`);
    return answer(200, "Deleted");
  } catch (e) { console.error("Deleting an account failed:", e.message); return answer(502, "That didn't work"); }
}
