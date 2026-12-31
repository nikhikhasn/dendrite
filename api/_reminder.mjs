/* Writes one reminder email from a person's saved progress. Fixed wording, no AI.
   reminder({ name, docs, lessons, today, site, off }) gives { kind, subject, preview, html, text }, or null when nothing is worth an email.
   docs: the person's saved documents by key ("state-attention", "hist-attention", "reminders"). lessons: window.LESSONS.
   today: "YYYY-MM-DD" where the person lives. site: the address of the site. off: the link that turns reminders off.
   The _ in the file name keeps Vercel from making it a function of its own. */
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const daysTo = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const mins = l => Math.max(3, Math.round(JSON.stringify([l.intro, l.sections, l.uses, l.cases || [], l.research || [], l.bench || 0]).split(/\s+/).length / 150));
const names = a => a.length < 3 ? a.join(" and ") : a.length === 3 ? `${a[0]}, ${a[1]} and ${a[2]}` : `${a[0]}, ${a[1]} and ${a.length - 2} more`;

/* the order of the Learn page, as inOrder in js/app.js: a parent topic comes right before the first of its lessons */
function inOrder(L) {
  const own = L.filter(l => !L.some(x => x.id === l.under)), hub = l => own.find(x => x.hub && x.parent === l.parent), done = new Set();
  return own.filter(l => !l.hub || !own.some(x => !x.hub && hub(x) === l)).flatMap(l => { const h = !l.hub && hub(l), first = h && !done.has(h); if (first) done.add(h); return [...(first ? [h] : []), l]; });
}

/* which questions are this person's flashcards, as deckOf in js/app.js */
const deckOf = (l, s) => [...l.cards.map((c, i) => ({ ...c, s: s.cards[i], i })).filter(c => l.quiz || !s.skip?.includes(c.i)), ...Object.keys(s.quiz || {}).filter(k => l.quiz?.[k]).map(k => ({ ...l.quiz[k], s: s.quiz[k] }))];

/* when a lesson's flashcards come back, as repeatOf in js/app.js: three times in the week after it was learned, then every `every` days */
const REPEATS = [1, 3, 6], plus = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
function repeatOf(s, rounds, every, zone) {
  const local = at => { try { return new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(at); } catch { return new Date(at).toISOString().slice(0, 10); } };
  let n = 0, due = plus(s.on, REPEATS[0]);
  for (const x of rounds.filter(x => x.at >= s.at)) { const d = local(x.at); if (!due || d < due) continue; n++; const a = plus(s.on, REPEATS[n] ?? 0), b = plus(d, n < 3 ? REPEATS[n] - REPEATS[n - 1] : every); due = n < 3 ? a > b ? a : b : every ? b : null; }
  return { n, due };
}
export function waiting({ docs, lessons, today }) {
  const { every = 30, zone } = docs.reminders || {};
  const topics = lessons.filter(l => docs["state-" + l.id]).map(l => { const s = docs["state-" + l.id], D = deckOf(l, s); let R = (docs["hist-" + l.id]?.rounds || []).filter(x => x.at >= s.at); if (!R.length && D.length && D.every(c => c.s?.seen)) R = [{ at: Date.parse(D.map(c => c.s.seen).sort().at(-1) + "T17:00Z") }]; // reviewed before rounds were kept
    return { l, cards: D.length, last: R.at(-1)?.v, ...repeatOf(s, R, every, zone) }; })
    .filter(x => x.due && x.due <= today).sort((a, b) => a.due < b.due ? -1 : 1);
  /* the first post on the Learn page that isn't learned yet. Optional subtopics are never pushed. */
  return { topics, post: inOrder(lessons).find(l => !docs["state-" + l.id]) };
}
/* At most three emails in any seven days, and never two days in a row. sent: the days of the last ones.
   The next lesson alone is worth one only after three quiet days, without an email or a visit that left a trace.
   Someone away for two weeks gets one a week. */
const mayWrite = (sent, today, wait) => sent.filter(d => daysTo(d, today) < 7).length < 3 && !sent.some(d => daysTo(d, today) < wait);
/* days since they last opened or learned a lesson, or finished a round. since: when they joined, as a time */
function quiet(docs, today, since = 0) {
  const last = Math.max(since, ...Object.entries(docs).flatMap(([k, v]) => k.startsWith("state-") ? [v.at] : k.startsWith("post-") ? [v.at, v.quiz?.at] : k.startsWith("hist-") ? (v.rounds || []).map(x => x.at) : []).filter(Number.isFinite));
  return last ? daysTo(new Date(last).toISOString().slice(0, 10), today) : 99;
}

export function reminder({ name, docs, lessons, today, site, sent = [], since, off = site + "#account" }) {
  const { topics: T, post } = waiting({ docs, lessons, today }), short = l => l.short || l.title;
  const away = quiet(docs, today, since);
  if (!T.length && (!post || away < 3) || !mayWrite(sent, today, away >= 14 ? 7 : T.length ? 2 : 3)) return null;
  const url = h => esc(`${site}#${h}`), hi = name ? `Hi ${name},` : "Hi,", first = T[0], shown = T.slice(0, 6), more = T.length - shown.length;
  const title = !T.length ? post.title : T.length === 1 ? `Your ${short(first.l)} flashcards are waiting` : `Flashcards for ${T.length} topics are waiting`;
  const subject = !T.length ? `Your next lesson: ${post.title}` : `Flashcards waiting: ${names(T.map(x => short(x.l)))}`;
  const intro = T.length ? "a quick repeat now helps these stick." : "your next lesson is ready.";
  const lead = T.length ? { button: T.length === 1 ? "Start flashcards" : `Start with ${short(first.l)}`, href: "test-cards-" + first.l.id } : { button: "Read the lesson", href: "lesson-" + post.id };
  const nth = x => [`${plural(x.cards, "flashcard")}`, x.n < 3 ? `repeat ${x.n + 1} of 3` : "another round", x.last == null ? "" : `last time ${x.last}%`].filter(Boolean).join(" · ");
  const sans = "font-family:'Schibsted Grotesk',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
  /* mail programs may drop colours: each one is set twice, and all text stays readable without them */
  const button = `<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:26px"><tr><td bgcolor="#f8a234" style="background-color:#f8a234;border:2px solid #17120a;border-radius:6px"><a href="${url(lead.href)}" style="display:inline-block;padding:11px 20px;font-size:16px;font-weight:700;color:#17120a;text-decoration:none">${esc(lead.button)}</a></td></tr></table>`;
  const row = x => `<tr><td style="border-bottom:1px solid #e4dac4;padding:14px 0"><a href="${url("test-cards-" + x.l.id)}" style="font-size:17px;font-weight:700;color:#17120a;text-decoration:none">${esc(short(x.l))}</a><br><span style="font-size:14px;line-height:1.6;color:#5d5544">${esc(nth(x))}</span></td><td align="right" style="border-bottom:1px solid #e4dac4;padding:14px 0 14px 18px"><a href="${url("test-cards-" + x.l.id)}" style="font-size:15px;font-weight:700;color:#1b3fc4;text-decoration:none">Start</a></td></tr>`;
  const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="background-color:#ffffff;color:#17120a;${sans}"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;text-align:left">
<tr><td bgcolor="#f8a234" style="background-color:#f8a234;padding:26px 30px 34px"><p style="margin:0 0 30px;font-size:17px;font-weight:800;color:#17120a">Dendrite</p>
<p style="margin:0 0 6px;font-size:16px;line-height:1.5;color:#17120a">${esc(hi)} ${esc(intro)}</p>
<h1 style="margin:0;font-size:30px;line-height:1.15;font-weight:800;letter-spacing:-.4px;color:#17120a">${esc(title)}</h1></td></tr>
<tr><td style="padding:${T.length ? 14 : 28}px 30px 34px">${T.length ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${shown.map(row).join("")}</table>${more > 0 ? `<p style="margin:14px 0 0;font-size:14px;color:#5d5544">and ${plural(more, "more topic")}</p>` : ""}` : `<p style="margin:0;font-size:16px;line-height:1.55;color:#17120a">${esc(post.summary)} A ${mins(post)} minute read.</p>`}${button}</td></tr>
${T.length && post ? `<tr><td bgcolor="#fcecd7" style="background-color:#fcecd7;padding:22px 30px 24px"><p style="margin:0 0 4px;font-size:14px;color:#5d5544">Your next lesson</p><p style="margin:0 0 6px;font-size:18px;font-weight:700;color:#17120a">${esc(post.title)}</p><a href="${url("lesson-" + post.id)}" style="font-size:15px;font-weight:700;color:#1b3fc4">Read it in ${mins(post)} minutes</a></td></tr>` : ""}
<tr><td style="padding:22px 30px 30px"><p style="margin:0;font-size:13px;line-height:1.6;color:#5d5544">At most three emails a week, and none when nothing is waiting. <a href="${url("account")}" style="color:#5d5544">Change how often</a> or <a href="${esc(off)}" data-off style="color:#5d5544">turn off reminders</a></p></td></tr>
</table></td></tr></table>`;
  const text = [`${hi} ${intro}`, title, ...shown.map(x => `${short(x.l)}\n${nth(x)}\n${site}#test-cards-${x.l.id}`), more > 0 && `and ${plural(more, "more topic")}`, post && `${T.length ? "Your next lesson: " + post.title : post.summary}\n${site}#lesson-${post.id}`, `Turn off reminders: ${off}`].filter(Boolean).join("\n\n");
  return { kind: T.length ? "cards" : "post", subject, preview: T.length ? "A quick repeat now helps these stick." : post.summary, html, text };
}
