/* Writes one reminder email from a person's saved progress. Fixed wording, no AI.
   reminder({ name, docs, lessons, today, site, off }) gives { kind, subject, preview, html, text }, or null when nothing is worth an email.
   docs: the person's saved documents by key ("state-attention", "try-…"). lessons: window.LESSONS.
   today: "YYYY-MM-DD" where the person lives. site: the address of the site. off: the link that turns reminders off.
   The _ in the file name keeps Vercel from making it a function of its own. */
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
const daysTo = (a, b) => Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
const mins = l => Math.max(3, Math.round(JSON.stringify([l.intro, l.sections, l.uses, l.cases || [], l.research || [], l.bench || 0]).split(/\s+/).length / 150));
const names = a => a.length < 3 ? a.join(" and ") : `${a[0]}, ${a[1]} and ${plural(a.length - 2, "more topic")}`;

/* the order of the Learn page, as inOrder in js/app.js: a parent topic comes right before the first of its lessons */
function inOrder(L) {
  const own = L.filter(l => !L.some(x => x.id === l.under)), hub = l => own.find(x => x.hub && x.parent === l.parent), done = new Set();
  return own.filter(l => !l.hub || !own.some(x => !x.hub && hub(x) === l)).flatMap(l => { const h = !l.hub && hub(l), first = h && !done.has(h); if (first) done.add(h); return [...(first ? [h] : []), l]; });
}

/* which questions are this person's flashcards, as deckOf in js/app.js */
const deckOf = (l, s) => [...l.cards.map((c, i) => ({ ...c, s: s.cards[i], i })).filter(c => l.quiz || !s.skip?.includes(c.i)), ...Object.keys(s.quiz || {}).filter(k => l.quiz?.[k]).map(k => ({ ...l.quiz[k], s: s.quiz[k] }))];
export function waiting({ docs, lessons, today }) {
  const read = lessons.filter(l => docs["state-" + l.id]);
  /* flashcards whose review date has come, the topic with the most of them first */
  const cards = read.map(l => ({ l, due: deckOf(l, docs["state-" + l.id]).filter(c => (c.s?.due || today) <= today) }))
    .filter(x => x.due.length).sort((a, b) => b.due.length - a.due.length);
  /* the first post on the Learn page that isn't read yet. Optional subtopics are never pushed. */
  const post = inOrder(lessons).find(l => !docs["state-" + l.id]);
  /* a scenario that went badly at least a week ago and hasn't gone better since */
  const last = {};
  for (const k in docs) if (k.startsWith("try-")) { const t = docs[k]; if (!(last[t.q]?.at > t.at)) last[t.q] = t; }
  const scenario = Object.values(last).filter(t => t.score < 70 && daysTo(new Date(t.at).toISOString().slice(0, 10), today) >= 7).sort((a, b) => a.score - b.score)
    .map(t => { const l = read.find(l => l.scenarios.some(s => s.q === t.q)); return l && { l, n: l.scenarios.findIndex(s => s.q === t.q), q: t.q, score: t.score }; }).find(Boolean);
  const lastSeen = Object.keys(docs).filter(k => k.startsWith("state-")).map(k => docs[k]).flatMap(s => [s.on, ...s.cards.map(c => c.seen), ...Object.values(s.quiz || {}).map(c => c.seen)]).filter(Boolean).sort().at(-1);
  const late = read.flatMap(l => deckOf(l, docs["state-" + l.id])).map(c => daysTo(c.s?.due || today, today)).filter(d => d >= 0);
  return { cards, post, scenario, late, away: lastSeen ? daysTo(lastSeen, today) : 99 };
}

export function reminder({ name, docs, lessons, today, site, off = site + "#account" }) {
  const w = waiting({ docs, lessons, today }), short = l => l.short || l.title, n = w.cards.reduce((a, x) => a + x.due.length, 0);
  const parts = {
    cards: n && (() => { const top = w.cards[0], one = w.cards.length === 1; return {
      subject: one ? `${plural(n, "flashcard")} on ${short(top.l)} ${n === 1 ? "is" : "are"} waiting` : `${plural(n, "flashcard")} waiting: ${names(w.cards.map(x => short(x.l)))}`,
      title: one ? `${plural(n, "flashcard")} on ${short(top.l)}` : `${plural(n, "flashcard")} to review`,
      note: one ? "Can you still answer this one?" : `${w.cards.slice(0, 4).map(x => `${short(x.l)} (${x.due.length})`).join(", ")}${w.cards.length > 4 ? " and more" : ""}. Can you still answer this one?`,
      quote: top.due[0].q, button: "Review flashcards", href: one ? `test-cards-${top.l.id}` : "test-cards" }; })(),
    scenario: w.scenario && (() => { const l = w.scenario.l; return {
      subject: `Try this ${short(l)} scenario again`, title: `Scenario to retry: ${short(l)}`, note: `You got ${Math.round(w.scenario.score)}% on it last time. What would you say now?`, quote: w.scenario.q, button: "Try it again", href: `test-retry-${l.id}-${w.scenario.n}` }; })(),
    post: w.post && { subject: `Your next lesson is ready: ${w.post.title}`, title: w.post.title, note: `${w.post.summary} A ${mins(w.post)} minute read.`, button: "Read the lesson", href: "lesson-" + w.post.id, next: true } };
  /* Cards come first because their date matters: an email on the day one is due, then once a week while it waits.
     Without any, an email after two days away, then once a week. */
  const order = parts.cards ? w.late.some(d => d % 7 === 0) ? ["cards", "scenario", "post"] : [] : w.away % 7 === 2 ? ["scenario", "post"] : [];
  const [kind, ...rest] = order.filter(k => parts[k]);
  if (!kind) return null;
  const lead = parts[kind], more = rest.map(k => parts[k]), url = h => esc(`${site}#${h}`), hi = name ? `Hi ${name},` : "Hi,";
  const intro = { cards: "a short review now keeps these from fading.", scenario: "time to give this one a second go.", post: "here's what comes next for you." }[kind];
  const sans = "font-family:'Schibsted Grotesk',-apple-system,'Segoe UI',Helvetica,Arial,sans-serif", serif = "font-family:'Source Serif 4',Georgia,serif";
  const html = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ffffff;color:#17120a;${sans}"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;text-align:left">
<tr><td style="background:#f8a234;padding:26px 30px 34px"><p style="margin:0 0 30px;font-size:17px;font-weight:800;color:#17120a">Dendrite</p>
<p style="margin:0 0 6px;font-size:16px;line-height:1.5;color:#17120a">${esc(hi)} ${esc(intro)}</p>
<h1 style="margin:0;font-size:30px;line-height:1.15;font-weight:800;letter-spacing:-.4px;color:#17120a">${esc(lead.title)}</h1></td></tr>
<tr><td style="padding:28px 30px 34px"><p style="margin:0;font-size:16px;line-height:1.55;color:#17120a">${esc(lead.note)}</p>
${lead.quote ? `<p style="margin:16px 0 0;font-size:20px;line-height:1.45;color:#17120a;${serif}">${esc(lead.quote)}</p>` : ""}
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:24px"><tr><td style="background:#17120a;border-radius:6px"><a href="${url(lead.href)}" style="display:inline-block;padding:13px 22px;font-size:16px;font-weight:700;color:#ffffff;text-decoration:none">${esc(lead.button)}</a></td></tr></table></td></tr>
${more.map(m => `<tr><td style="padding:0 30px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td style="border-top:1px solid #e4dac4;padding:20px 0"><p style="margin:0 0 4px;font-size:17px;font-weight:700;color:#17120a">${m.next ? "Next lesson: " : ""}${esc(m.title)}</p><p style="margin:0 0 8px;font-size:15px;line-height:1.5;color:#5d5544">${esc(m.note)}</p><a href="${url(m.href)}" style="font-size:15px;font-weight:700;color:#1b3fc4">${esc(m.button)}</a></td></tr></table></td></tr>`).join("\n")}
<tr><td style="padding:22px 30px 30px;border-top:1px solid #e4dac4"><p style="margin:0;font-size:13px;line-height:1.6;color:#5d5544">You get at most one email a day, and none when nothing is waiting. <a href="${esc(off)}" data-off style="color:#5d5544">Turn off reminders</a></p></td></tr>
</table></td></tr></table>`;
  const text = [`${hi} ${intro}`, lead.title, lead.note, lead.quote, `${lead.button}: ${site}#${lead.href}`, ...more.map(m => `${m.next ? "Next lesson: " : ""}${m.title}\n${m.note}\n${m.button}: ${site}#${m.href}`), `Turn off reminders: ${off}`].filter(Boolean).join("\n\n");
  return { kind, subject: lead.subject, preview: lead.quote || lead.note, html, text };
}
