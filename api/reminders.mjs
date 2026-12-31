/* Sends the reminder emails, once a day (the schedule is in vercel.json). How to set it up: docs/REMINDERS.md.
   It does nothing until these environment variables are set in Vercel:
     SUPABASE_URL, SUPABASE_SECRET_KEY, CRON_SECRET, MAIL_USER (a Gmail address), MAIL_PASSWORD (its app password) */
import { createHmac, timingSafeEqual } from "node:crypto";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import nodemailer from "nodemailer";
import { reminder } from "./_reminder.mjs";

const E = process.env, NEEDS = ["SUPABASE_URL", "SUPABASE_SECRET_KEY", "CRON_SECRET", "MAIL_USER", "MAIL_PASSWORD"];
const ready = () => NEEDS.every(k => E[k]);
const same = (a, b) => { a = Buffer.from(String(a)); b = Buffer.from(String(b)); return a.length === b.length && timingSafeEqual(a, b); };
/* proves that a link came from an email to this person, so nobody can turn off someone else's reminders */
const sign = id => createHmac("sha256", E.CRON_SECRET).update("reminders-off:" + id).digest("hex");

/* the secret key can read everyone's progress, so it stays in this function */
async function supabase(path, options = {}) {
  const r = await fetch(E.SUPABASE_URL.replace(/\/$/, "") + path, { ...options, headers: { apikey: E.SUPABASE_SECRET_KEY, "content-type": "application/json", ...options.headers } });
  if (!r.ok) throw new Error(`Supabase answered ${r.status}`);
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
async function rows(query) {
  const all = [], size = 1000; // Supabase returns at most 1,000 at a time
  for (;;) { const page = await supabase(`/rest/v1/docs?${query}&limit=${size}&offset=${all.length}`); all.push(...page); if (page.length < size) return all; }
}

/* the same lesson files the site uses, in the order index.html loads them */
function lessons() {
  const root = new URL("../", import.meta.url), page = vm.createContext({}); page.window = page;
  for (const [, file] of readFileSync(new URL("index.html", root), "utf8").matchAll(/src="(lessons\/[^"]+)"/g)) vm.runInContext(readFileSync(new URL(file, root), "utf8"), page);
  return vm.runInContext("LESSONS", page);
}
const dateIn = zone => { try { return new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(); } catch { return new Date().toISOString().slice(0, 10); } };

async function remind(id, settings, since, all, site, post) {
  const docs = Object.fromEntries((await rows(`select=key,value&user_id=eq.${id}&or=(key.like.state-*,key.like.post-*,key.like.lesson-*,key.eq.profile,key.eq.reminded)&order=key`)).map(r => [r.key, r.value]));
  /* only the scores of whole rounds, never the answers people wrote */
  for (const r of await rows(`select=key,rounds:value->rounds&user_id=eq.${id}&key=like.hist-*&order=key`)) docs[r.key] = { rounds: r.rounds || [] };
  docs.reminders = settings;
  const own = Object.keys(docs).filter(k => k.startsWith("lesson-")).map(k => docs[k]).sort((a, b) => (a.made || 0) - (b.made || 0));
  const today = dateIn(settings?.zone), sent = docs.reminded?.days || [docs.reminded?.on].filter(Boolean), off = `${site}api/reminders?off=${id}&key=${sign(id)}`;
  const mail = reminder({ name: docs.profile?.name, docs, lessons: [...all, ...own], today, site, sent, since, off });
  if (!mail) return false;
  const { email } = await supabase("/auth/v1/admin/users/" + id);
  if (!email) return false;
  if (!await claim(id, today, sent)) return false;
  await post.sendMail({ from: E.MAIL_FROM || `Dendrite <${E.MAIL_USER}>`, to: email, subject: mail.subject, html: page(mail.html, mail.preview), text: mail.text, list: { unsubscribe: { url: off } }, headers: { "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" } });
  return true;
}
/* The schedule can fire twice. The first run of the day writes down the date, and only that one sends. */
async function claim(id, today, sent) {
  const value = { on: today, days: [...sent, today].slice(-3) }, back = { prefer: "return=representation" };
  const moved = await supabase(`/rest/v1/docs?user_id=eq.${id}&key=eq.reminded&value->>on=neq.${today}`, { method: "PATCH", headers: back, body: JSON.stringify({ value, updated_at: new Date().toISOString() }) });
  if (moved.length) return true;
  const made = await supabase("/rest/v1/docs?on_conflict=user_id,key", { method: "POST", headers: { prefer: "return=representation,resolution=ignore-duplicates" }, body: JSON.stringify({ user_id: id, key: "reminded", value }) });
  return made.length > 0;
}
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const page = (body, preview = "") => `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>Dendrite</title></head><body bgcolor="#ffffff" style="margin:0;background-color:#ffffff">${preview ? `<div style="display:none;max-height:0;overflow:hidden">${esc(preview)}</div>` : ""}${body}</body></html>`;
const answer = (inner, status = 200) => new Response(page(`<div style="max-width:440px;margin:12vh auto;padding:0 20px;font:17px/1.55 system-ui,sans-serif;color:#17120a">${inner}</div>`), { status, headers: { "content-type": "text/html; charset=utf-8", "referrer-policy": "no-referrer" } });

/* the person a "turn off" link belongs to, or null */
function who(request) {
  const q = new URL(request.url).searchParams, id = q.get("off") || "";
  return /^[0-9a-f-]{36}$/.test(id) && same(q.get("key") || "", sign(id)) ? id : null;
}

export async function GET(request) {
  if (!ready()) return Response.json({ status: "Reminder emails are not set up" });
  if (new URL(request.url).searchParams.has("off")) {
    /* mail programs open links to check them, so opening this one changes nothing until the button is pressed */
    return who(request) ? answer(`<h1 style="font-size:26px;line-height:1.2">Turn off reminder emails?</h1><p>You can turn them on again in Settings.</p><form method="post"><button style="font:700 16px system-ui,sans-serif;padding:13px 22px;border:0;border-radius:6px;background:#17120a;color:#fff;cursor:pointer">Turn off</button></form>`)
      : answer("<p>This link doesn't work. You can turn reminders off in Settings.</p>", 400);
  }
  if (!same(request.headers.get("authorization") || "", "Bearer " + E.CRON_SECRET)) return new Response("Not allowed", { status: 401 });

  const site = E.SITE_URL ? E.SITE_URL.replace(/\/*$/, "/") : `https://${E.VERCEL_PROJECT_PRODUCTION_URL}/`, all = lessons(), count = { sent: 0, quiet: 0, failed: 0 };
  /* Gmail unless MAIL_HOST names another mail server */
  const post = nodemailer.createTransport({ pool: true, maxConnections: 3, host: E.MAIL_HOST || "smtp.gmail.com", port: 465, secure: true, auth: { user: E.MAIL_LOGIN || E.MAIL_USER, pass: E.MAIL_PASSWORD.replace(/ /g, "") }, connectionTimeout: 15000 });
  /* Gmail allows about 500 emails a day, and Vercel stops this function after five minutes. When there are too many people for one day,
     the random order means it isn't always the same ones who miss out. */
  const people = (await rows("select=user_id,value,updated_at&key=eq.reminders&order=user_id")).filter(p => p.value?.on !== false).map(p => [Math.random(), p]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
  const limit = Number(E.MAIL_LIMIT) || 400, end = Date.now() + 270000; let full = false, going = 0;
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (people.length && !full && count.sent + going < limit && Date.now() < end) {
      const { user_id, value, updated_at } = people.pop(); going++;
      try { count[await remind(user_id, value, Date.parse(updated_at) || 0, all, site, post) ? "sent" : "quiet"]++; }
      catch (e) { console.error("One reminder failed:", e.message); count.failed++; full ||= e.code === "EAUTH" || /sending limit|5\.4\.5/i.test(e.message); } // the others still go out, unless the mailbox itself refuses
      going--;
    }
  }));
  post.close();
  return Response.json({ ...count, left: people.length });
}

export async function POST(request) {
  if (!ready()) return new Response("Not set up", { status: 404 });
  const id = who(request); if (!id) return answer("<p>This link doesn't work. You can turn reminders off in Settings.</p>", 400);
  const [now] = await rows(`select=value&user_id=eq.${id}&key=eq.reminders`);
  if (now) await supabase(`/rest/v1/docs?user_id=eq.${id}&key=eq.reminders`, { method: "PATCH", body: JSON.stringify({ value: { ...now.value, on: false }, updated_at: new Date().toISOString() }) });
  return answer(`<h1 style="font-size:26px;line-height:1.2">Reminders are off</h1><p>You won't get any more of these emails. You can turn them on again in Settings.</p>`);
}
