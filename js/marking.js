/* Marks typed answers without AI: by keywords, and on purpose as forgiving as it can be.
   It accepts other word endings, British or American spelling, common synonyms, unfinished words, small typing mistakes and numbers as words.
   window.marking.card(card, text)      -> { r: 2 right | 1 partly | null nothing matched }
   window.marking.scenario(scene, text) -> { hit: [ideas mentioned], miss: [ideas not found] }
   null never means "wrong". The page then shows the answer and lets the person judge. */
{
const NUM = Object.fromEntries("zero one two three four five six seven eight nine ten eleven twelve".split(" ").map((w, i) => [w, String(i)]));
const STOP = new Set("a an the and or but of to in on at by for from with as is are was were be been it its it's this that these those they them their you your we our i my he she his her so if then than there here do does did has have had can could would should will may might must just very more most much many some any all each every into out up down about also only what which who how when where why because".split(" "));
/* words that mean about the same in these lessons */
const SAME = `big large huge great giant long
small little tiny short
fewer less smaller lower reduce decrease shrink drop fall cut
higher bigger larger greater increase raise grow rise
fast quick speed rapid faster quicker
slow slower lag latency
wrong error mistake incorrect false fault
right correct true accurate
same equal identical alike unchanged similar
different differ vary vari separate distinct
sure confident certain
unsure uncertain doubt unclear
cheap cheaper inexpensive save
expensive cost price money costly pay
random chance luck arbitrary
check test verify validate evaluate measure
compare versus against
new unseen fresh recent
old earlier previous last past
hard difficult tricky challenging
easy simple straightforward basic
common frequent popular usual often typical
rare uncommon unusual seldom
important matter relevant key useful
useless pointless worthless irrelevant
answer reply response output
question query prompt
example sample case instance
remove delete drop discard exclude
add include append insert plus
keep retain preserve store save
change update modify adjust alter edit
average mean
spread variance variation vary
close near nearby nearest closest neighbour
far distant away
combine merge join mix blend together
split divide separate partition
choose pick select decide
stop end halt finish
start begin initial first
document text file page passage
person human people user someone
memorise memorize remember overfit
forget lose lost
hidden unseen mask hide
guess predict estimate forecast
once single one
twice two double
always every
no not never none cannot can't don't doesn't isn't won't without
yes yeah true
gpu hardware chip
memory ram vram
weight parameter
token word
show display
repeat again redo
need require
improve better help
worse worsen harm hurt degrade
limit cap maximum threshold
reason cause why
teach train learn
teacher large
meaning semantic sense`.split("\n").map(l => l.split(" "));

const plain = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’‘`]/g, "'").replace(/(\d),(?=\d{3})/g, "$1").replace(/(\d)\.(\d)/g, "$1·$2").replace(/%/g, " percent ").replace(/n't\b/g, "n't");
const words = s => (plain(s).match(/[a-z0-9·]+(?:'[a-z]+)?/g) || []).map(w => NUM[w] || w.replace(/^(\d+)(st|nd|rd|th)$/, "$1"));
const stem = w => {
  w = w.replace(/'s?$/, "").replace(/isation/, "ization").replace(/is(e|es|ed|ing)$/, "iz$1").replace(/our/, "or");
  for (const e of ["izations", "ization", "ations", "ation", "ments", "ment", "ness", "ingly", "ing", "edly", "ied", "ies", "ed", "es", "ly", "er", "s", "e", "y"]) if (w.endsWith(e) && w.length - e.length >= 3) { w = w.slice(0, -e.length); break; }
  return w.replace(/(.)\1$/, "$1");
};
const GROUPS = new Map(); // stem -> stems of the same meaning
for (const g of SAME) { const S = g.map(stem); for (const s of S) GROUPS.set(s, new Set([...(GROUPS.get(s) || []), ...S])); }

/* how many letters must change to turn a into b; swapping two neighbours counts as one */
function typos(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  let p2, p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(p[j] + 1, row[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], p2[j - 2] + 1);
    }
    p2 = p; p = row;
  }
  return p[b.length];
}
const isNumber = w => /\d/.test(w);
/* does the word somebody typed (have) stand for the word we look for (need)? */
function fits(need, have) {
  if (need === have) return true;
  if (isNumber(need) || isNumber(have)) return have === need + "000";
  const a = stem(need), b = stem(have);
  if (a === b || GROUPS.get(a)?.has(b)) return true;
  if (need.length >= 3 && have.startsWith(need) && have.length <= need.length + (need.length < 5 ? 3 : 9)) return true;
  if (have.length >= 4 && need.startsWith(have) && have.length >= need.length / 2) return true;
  if (a.length < 4 || b.length < 4 || need[0] !== have[0]) return false;
  return typos(need, have) <= (Math.min(need.length, have.length) >= 8 ? 2 : Math.min(need.length, have.length) >= 5 ? 1 : 0);
}
const content = s => { const all = [...new Set(words(s))], c = all.filter(w => !STOP.has(w)); return c.length ? c : all; };
const has = (need, T) => T.some(t => fits(need, t));
/* a phrase counts when all its main words appear, in any order */
const phrase = (p, T) => { const W = content(p); return W.length > 0 && W.every(w => has(w, T)); };
const cover = (s, T) => { const W = content(s); return W.length ? W.filter(w => has(w, T)).length / W.length : 0; };
/* how alike two short texts are, word for word */
const alike = (a, b) => { const A = content(a).map(stem), B = content(b).map(stem), n = A.filter(w => B.includes(w)).length; return A.length + B.length ? 2 * n / (A.length + B.length) : 0; };
const UNKNOWN = /^\W*(i\s+)?(really\s+)?(have\s+)?(no (idea|clue)|(do not|don'?t|dont) (know|remember)|idk|dunno|not sure|unsure|no answer|pass|skip)\W*$/i;
const side = s => /^\s*(no|not|never|nope)\b/i.test(s) ? "no" : /^\s*(yes|yeah|yep)\b/i.test(s) ? "yes" : "";

function card(c, text) {
  const T = words(text), O = c.o || []; if (!T.length || UNKNOWN.test(plain(text))) return { r: null };
  /* someone who types one of the wrong options hasn't got it, however many words match */
  const good = Math.max(alike(text, c.a), alike(text, O[0] || "")), bad = Math.max(0, ...O.slice(1).map(o => alike(text, o)));
  if (bad >= .75 && bad > good) return { r: null };
  const yes = side(O[0] || c.a), mine = side(text); if (yes && mine && yes !== mine) return { r: null };
  const need = c.m?.length ? c.m : content(c.a).slice(0, 6), got = need.filter(g => g.split("|").some(w => phrase(w, T))).length;
  /* most of the right answer in their own order of words is right as well */
  const said = Math.max(content(O[0]).length > 1 ? cover(O[0], T) : 0, cover(c.a, T));
  if (got >= need.length / 2 || said >= .6) return { r: 2, all: got === need.length };
  return { r: got || said >= .34 ? 1 : null };
}
function scenario(s, text) {
  const T = words(text), hit = s.points.filter(p => p.m.some(m => phrase(m, T)) || (content(p.k).length > 1 && cover(p.k, T) >= .5));
  return { hit, miss: s.points.filter(p => !hit.includes(p)) };
}
window.marking = { card, scenario, fits };
}
