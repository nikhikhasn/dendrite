/* The picture on the home page and in the map on the Learn page: a neuron that grows into a network.
   centre > parent topics > lessons > the posts under a lesson, plus blue links between related lessons.
   Home draws what has been read and the posts it hangs from; the map draws everything. Unread dots are hollow. seen (0 to 1) is how bold
   it is: at 0 it is thin and pale. strength (0 to 1) makes a branch bolder.
   drawNetwork(svg, tree, { onPick, open }) where open means that a click leaves the page, and tree is
   { hubs: [{ id, name, strength, seen, rel, lessons: [{ id, name, strength, seen, rel, kids: [{ id, name, strength, seen, rel }] }] }] } */
{
const hash = s => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) % 2147483647; return h || 1; };
const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
const f = n => n.toFixed(1);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* a wobbly branch that narrows from w1 to w2 */
function limb(a, b, w1, w2, seed, bend = .12) {
  const r = rng(hash(seed)), dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
  const n = 7, c1 = (r() - .5) * 2 * bend * len, c2 = (r() - .5) * bend * len, L = [], R = [], mid = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, off = Math.sin(Math.PI * t) * c1 + Math.sin(2 * Math.PI * t) * c2, x = a.x + dx * t + nx * off, y = a.y + dy * t + ny * off;
    const w = (w2 + (w1 - w2) * (1 - t) ** 1.6) / 2 * (1 + (i % n ? (r() - .5) * .22 : 0));
    L.push([x + nx * w, y + ny * w]); R.unshift([x - nx * w, y - ny * w]); mid.push({ x, y });
  }
  const curve = P => P.slice(1).map((p, i) => { const q = P[i]; return `Q${f(q[0])} ${f(q[1])} ${f((q[0] + p[0]) / 2)} ${f((q[1] + p[1]) / 2)}`; }).join("") + `L${f(P.at(-1)[0])} ${f(P.at(-1)[1])}`;
  return { d: `M${f(L[0][0])} ${f(L[0][1])}${curve(L)}L${f(R[0][0])} ${f(R[0][1])}${curve(R)}Z`, mid };
}
function soma(p, r, seed) {
  const q = rng(hash(seed)), P = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * Math.PI * 2, k = r * (.88 + q() * .26); return [p.x + Math.cos(a) * k, p.y + Math.sin(a) * k]; });
  const m = (a, b) => `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`;
  return `M${m(P[8], P[0])}${P.map((a, i) => `Q${f(a[0])} ${f(a[1])} ${m(a, P[(i + 1) % 9])}`).join("")}Z`;
}
/* little side shoots, so that learned branches look alive */
function shoots(mid, seed, n, size) {
  const r = rng(hash(seed + "s")); let d = "";
  for (let i = 0; i < n; i++) {
    const k = 1 + Math.floor(r() * (mid.length - 2)), a = mid[k], b = mid[k + 1], ang = Math.atan2(b.y - a.y, b.x - a.x) + (r() < .5 ? -1 : 1) * (.6 + r() * .5), l = size * (.6 + r() * .7);
    const e = { x: a.x + Math.cos(ang) * l, y: a.y + Math.sin(ang) * l }; d += limb(a, e, 3, .7, seed + i).d;
    for (const t of [-.5, .45]) d += limb(e, { x: e.x + Math.cos(ang + t) * l * .55, y: e.y + Math.sin(ang + t) * l * .55 }, 1.3, .5, seed + i + t).d;
  }
  return d;
}

function layout(tree, aspect) {
  const weight = l => Math.max(3, l.kids.length), heavy = h => Math.max(3, h.lessons.reduce((b, l) => b + weight(l), 0)), W = tree.hubs.reduce((a, h) => a + heavy(h), 0) || 1;
  const k = Math.max(1, W / 42), sx = Math.sqrt(Math.min(1.7, Math.max(.7, aspect))), sy = 1 / sx, at = (a, r) => ({ x: Math.cos(a) * r * sx, y: Math.sin(a) * r * sy });
  let a = -Math.PI / 2 - .35;
  for (const h of tree.hubs) {
    const span = heavy(h) / W * Math.PI * 2;
    h.p = at(a + span / 2, 135 * k); let b = a; a += span;
    h.lessons.forEach((l, i) => {
      const s = weight(l) / W * Math.PI * 2, dir = b + s / 2; b += s;
      l.p = at(dir, (h.lessons.length > 2 && i % 2 ? 300 : 265) * k);
      const out = Math.atan2(l.p.y, l.p.x), n = l.kids.length, fan = Math.min(2.5, .5 * n);
      l.kids.forEach((u, j) => { const t = out + (n > 1 ? (j / (n - 1) - .5) * fan : 0), d = j % 2 ? 128 : 98; u.p = { x: l.p.x + Math.cos(t) * d, y: l.p.y + Math.sin(t) * d }; u.a = t; });
    });
  }
}

/* one topic by itself: the cell, the branches the topic hangs from, and its own branch, of which p (0 to 1) has grown and
   g (0 to 1) is bold. from: the p and g to start from. ups: [{ id, read, bold }], from the centre outwards */
window.drawBranch = (el, ups, top, from) => {
  const S = [], dots = [], flat = matchMedia("(max-width:820px)").matches, P = [[0, 0]];
  const seg = (a, ang, len, w, r, o) => { const t = ang + (r() - .5) * .3, b = { x: a.x + Math.cos(t) * len, y: a.y + Math.sin(t) * len }, k = (r() - .5) * len * .3; P.push([b.x, b.y]); S.push({ ...o, w, d: `M${f(a.x)} ${f(a.y)}Q${f((a.x + b.x) / 2 - Math.sin(t) * k)} ${f((a.y + b.y) / 2 + Math.cos(t) * k)} ${f(b.x)} ${f(b.y)}` }); return { b, t }; };
  const twig = (a, ang, len, w, n, r, o, at) => { if (!n) return; const { b, t } = seg(a, ang, len, w, r, { ...o, a: at, b: at + len }); twig(b, t + .28 + r() * .3, len * .78, w * .68, n - 1, r, o, at + len); twig(b, t - .28 - r() * .3, len * .74, w * .64, n - 1, r, o, at + len); };
  let at = { x: 0, y: 0 }, ang = -Math.PI / 2;
  ups.forEach((u, i) => {
    const r = rng(hash(u.id)), o = { p: 1, g: u.bold, cls: u.read ? "" : "un" }, s = seg(at, ang + (i % 2 ? -.35 : .35), 62, 6 - i, r, { ...o, a: 0, b: 1 });
    dots.push({ ...s.b, r: 6 - i, cls: u.read ? "" : "un", g: u.bold, p: 1 }); at = s.b;
  });
  const r = rng(hash(top.id)), own = { own: true }, s = seg(at, ang, 40, 5, r, { ...own, a: 0, b: 40 });
  dots.push({ ...s.b, r: 6, own: true, at: 40 });
  for (const t of [-.62, .02, .62]) twig(s.b, s.t + t, 40, 3.2, 4, r, own, 40);
  const far = Math.max(...S.filter(x => x.own).map(x => x.b)), reach = q => q ** .75 * far, part = (x, q) => Math.max(0, Math.min(1, (reach(q) - x.a) / (x.b - x.a)));
  const X = P.map(p => p[0]), Y = P.map(p => p[1]), x1 = Math.min(...X, -22) - 6, y1 = Math.min(...Y) - 6, w = Math.max(...X, 22) + 6 - x1, h = 30 - y1;
  let stubs = ""; for (let i = 0; i < 7; i++) { const t = i * .9 + .3, d = 20 + i * 5 % 9; stubs += limb({ x: Math.cos(t) * 8, y: Math.sin(t) * 8 }, { x: Math.cos(t) * d, y: Math.sin(t) * d }, 5, .8, "s" + i).d; }
  const line = (x, bold) => `<path class="${bold ? "b" : x.cls || ""}" pathLength="1" d="${x.d}" style="stroke-width:${f(bold ? x.w * 1.9 + .6 : x.w * .8)}px"/>`;
  el.innerHTML = `<svg viewBox="${(flat ? [-30, x1, h, w] : [x1, y1, w, h]).map(f).join(" ")}" role="img"><g${flat ? ' transform="rotate(90)"' : ""}>${S.map(x => line(x)).join("")}${S.map(x => line(x, true)).join("")}${dots.map(d => `<circle class="${d.cls || ""}" cx="${f(d.x)}" cy="${f(d.y)}" r="${d.r}"/>`).join("")}<path class="cell" d="${stubs}${soma({ x: 0, y: 0 }, 13, "root")}"/></g></svg><p>${esc(top.name)}</p>`;
  const svg = el.firstChild, L = [...svg.querySelectorAll("[pathLength]")], C = [...svg.querySelectorAll("circle")];
  const set = (p, g) => {
    [...S, ...S].forEach((x, i) => { const q = i < S.length ? x.own ? part(x, p) : 1 : x.own ? Math.min(part(x, g), part(x, p)) : x.g; L[i].style.strokeDashoffset = 1 - q; L[i].style.opacity = q ? 1 : 0; });
    dots.forEach((d, i) => { const q = d.own ? g : d.g; C[i].classList.toggle("b", d.own ? reach(q) >= d.at : q >= 1); C[i].style.transform = `scale(${d.own && reach(p) < d.at ? 0 : 1})`; });
    svg.setAttribute("aria-label", `${top.name}: ${g ? `${Math.round(g * 100)}% bold` : `${Math.round(p * 100)}% grown`}`);
  };
  if (from && (from.p !== top.p || from.g !== top.g)) { el.classList.add("still"); set(from.p, from.g); svg.getBoundingClientRect(); el.classList.remove("still"); }
  set(top.p, top.g);
};

window.drawNetwork = (svg, tree, { onPick, open }) => {
  const O = { x: 0, y: 0 }, tops = tree.hubs.filter(h => !h.bare), lessons = tree.hubs.flatMap(h => h.lessons.map(l => Object.assign(l, { top: h }))), kids = lessons.flatMap(l => l.kids.map(k => Object.assign(k, { up: l }))), nodes = [...tops, ...lessons, ...kids], find = id => nodes.find(l => l.id === id);
  let v = { s: 1, x: 0, y: 0 }, fitS = 1, W = 1, H = 1, sel = null, over = null, frame = 0;
  svg.classList.toggle("open", !!open); svg.innerHTML = `<g class="world"></g><g class="names"></g>`;
  const world = svg.querySelector(".world"), names = svg.querySelector(".names");

  function body() {
    let solid = "", pale = "", faint = "", partly = "", links = "", dots = "";
    /* between learned and bold, the shade is in between too */
    const shade = n => n.seen > 0 && n.seen < 1 ? ` style="fill:color-mix(in srgb,var(--on) ${Math.round(50 + 40 * n.seen)}%,var(--stain))"` : "", mid = (n, a, b) => a + (b - a) * n.seen;
    const add = (n, d) => { if (shade(n)) partly += `<path d="${d}"${shade(n)}/>`; else if (n.seen) solid += d; else if (n.read) pale += d; else faint += d; }, dot = (n, r) => { dots += `<path class="dot ${n.seen ? "full" : n.read ? "half" : "none"}"${shade(n)} data-dot="${esc(n.id)}" d="${soma(n.p, r, n.id)}"/>`; };
    const seen = new Set();
    for (const l of nodes) for (const id of l.rel) {
      const m = find(id), key = [l.id, id].sort().join();
      if (!m || m === l.up || l === m.up || m === l.top || l === m.top || (l.up && l.up === m.up) || seen.has(key) || (!open && !(l.read && m.read))) continue; seen.add(key);
      const c = { x: (l.p.x + m.p.x) / 2 * .55, y: (l.p.y + m.p.y) / 2 * .55 };
      links += `<path data-ends="${esc(l.id)} ${esc(m.id)}" d="M${f(l.p.x)} ${f(l.p.y)}Q${f(c.x)} ${f(c.y)} ${f(m.p.x)} ${f(m.p.y)}"/>`;
    }
    /* short stubs, so that the cell looks alive before anything is learned */
    for (let i = 0; i < 9; i++) { const t = i * .7 + .2, d = 50 + (i * 37 % 17); solid += limb({ x: Math.cos(t) * 20, y: Math.sin(t) * 20 }, { x: Math.cos(t) * d, y: Math.sin(t) * d }, 9, 1, "stub" + i).d; }
    for (const h of tree.hubs) {
      if (!h.bare) {
        const n = h.lessons.length, g = h.strength, on = h.seen, b = limb(O, h.p, mid(h, 3, 10 + Math.min(6, n) + g * 14), mid(h, 1.8, 5 + g * 5), h.name, .1);
        add(h, b.d + (on ? shoots(b.mid, h.name, 1 + n, 24) : "")); dot(h, mid(h, h.read && open ? 11 : 7.5, 10 + Math.min(4, n) + g * 6));
      }
      for (const l of h.lessons) {
        const on = l.seen, e = limb(h.bare ? O : h.p, l.p, mid(l, 2.5, 7 + l.strength * 14), mid(l, 1.5, 3.2 + l.strength * 7), l.id);
        add(l, e.d + (on ? shoots(e.mid, l.id, 1 + Math.round(l.strength * 3), 20) : "")); dot(l, mid(l, open && l.read ? 10 : 6, 10 + l.strength * 11));
        for (const u of l.kids) {
          const t = limb(l.p, u.p, mid(u, 2, 5.5 + u.strength * 11), mid(u, 1.1, 2.2 + u.strength * 4), u.id, .16);
          add(u, t.d + (u.seen ? shoots(t.mid, u.id, 1 + Math.round(u.strength * 2), 13) : "")); dot(u, mid(u, open && u.read ? 7.5 : 4.5, 6.5 + u.strength * 6));
        }
      }
    }
    world.innerHTML = `<g class="links">${links}</g>${[["faint", faint], ["pale", pale], ["solid", solid + soma(O, 31, "root")]].map(([k, d]) => `<g class="${k}">${d.split(/(?=M)/).map(x => `<path d="${x}"/>`).join("")}</g>`).join("")}<g>${partly}</g><circle class="core" cx="3" cy="-2" r="9"/>${dots}`
      + tops.map(l => `<circle class="hit" cx="${f(l.p.x)}" cy="${f(l.p.y)}" r="32" data-id="${esc(l.id)}"/>`).join("") + lessons.map(l => `<circle class="hit" cx="${f(l.p.x)}" cy="${f(l.p.y)}" r="30" data-id="${esc(l.id)}"/>`).join("") + kids.map(u => `<circle class="hit" cx="${f(u.p.x)}" cy="${f(u.p.y)}" r="20" data-id="${esc(u.id)}"/>`).join("");
  }
  /* names keep one size at any zoom, except a little smaller when the map is zoomed out past the whole network.
     When two would collide the more important one stays. */
  function label() {
    const boxes = [], out = [], full = W < 520 ? 13 : 15, fs = Math.max(Math.min(full, 11.5), full * Math.min(1, v.s / fitS)), at = p => ({ x: p.x * v.s + v.x, y: p.y * v.s + v.y });
    const put = (text, p, a, o = {}) => {
      if (!text) return;
      const q = at(p), size = o.size || fs, w = text.length * size * .56 + 8, c = Math.cos(a), gap = (o.gap || 14) * Math.min(1.3, v.s) + 4;
      const spots = [[c, Math.sin(a)], [1, 0], [-1, 0], [0, 1], [0, -1]];
      for (const [cx, cy] of spots) {
        const side = cx > .35 ? 0 : cx < -.35 ? 1 : .5, x = q.x + cx * gap - w * side, y = q.y + cy * (gap + size * .4);
        const b = [x, y - size * .7, x + w, y + size * .6];
        if (b[0] < 2 || b[2] > W - 2 || b[1] < 2 || b[3] > H - 2 || boxes.some(k => b[0] < k[2] && b[2] > k[0] && b[1] < k[3] && b[3] > k[1])) continue;
        boxes.push(b);
        out.push(`<text x="${f(x + w * side)}" y="${f(y + size * .33)}" font-size="${size}" text-anchor="${["start", "middle", "end"][side * 2]}" class="${o.cls || ""}" style="transform-origin:${["left", "center", "right"][side * 2]} center" ${o.seen === undefined ? "" : `font-weight="${Math.round(430 + 370 * o.seen)}"`} ${o.id ? `data-id="${esc(o.id)}"` : ""}>${esc(text)}</text>`);
        return;
      }
    };
    const core = at(O); boxes.push([core.x - 30 * v.s, core.y - 30 * v.s, core.x + 30 * v.s, core.y + 30 * v.s]);
    const ang = p => Math.atan2(p.y, p.x), L = l => put(l.name, l.p, ang(l.p) + Math.PI, { cls: l === sel ? "sel" : "", seen: l.seen, id: l.id, gap: 18 });
    const T = h => put(h.name, h.p, ang(h.p) + 1.5, { cls: "hub" + (h === sel ? " sel" : ""), seen: h.seen, gap: 20, size: fs - 1, id: h.id }), K = u => put(u.name, u.p, u.a, { cls: u === sel ? "sel" : "", seen: u.seen, gap: 11, size: fs - 1, id: u.id });
    if (open) for (const n of nodes) { const q = at(n.p); boxes.push([q.x - 4, q.y - 4, q.x + 4, q.y + 4]); }
    const one = n => n.up ? K(n) : n.lessons ? T(n) : L(n), rest = n => n !== sel;
    if (sel) { one(sel); if (!sel.lessons) (sel.up || sel).kids.filter(rest).forEach(K); }
    if (open) tops.filter(rest).forEach(T);
    lessons.filter(rest).forEach(L);
    if (!open) tops.filter(rest).forEach(T);
    if (!sel) kids.filter(rest).forEach(K);
    names.innerHTML = out.join(""); mark();
  }
  /* pointing at a topic restyles its name where it is: if names moved, the pointer would lose them and flicker.
     A topic whose name had no room gets one on top, and the names behind it fade. */
  function mark() {
    const all = [...names.querySelectorAll("text[data-id]")]; let own = null;
    names.querySelector(".extra")?.remove();
    for (const t of all) { const on = !!over && t.dataset.id === over.id; t.classList.toggle("over", on); t.classList.remove("back"); if (on) own = t; }
    if (!over) return;
    if (!own) {
      const x = over.p.x * v.s + v.x, y = over.p.y * v.s + v.y, end = x > W * .6; if (x < 0 || y < 0 || x > W || y > H) return;
      own = document.createElementNS("http://www.w3.org/2000/svg", "text"); own.setAttribute("class", "extra over"); own.setAttribute("x", f(x + (end ? -16 : 16))); own.setAttribute("y", f(y + 5)); own.setAttribute("font-size", W < 520 ? 13 : 15); own.setAttribute("text-anchor", end ? "end" : "start"); own.style.transformOrigin = `${end ? "right" : "left"} center`; own.textContent = over.name; names.append(own);
    }
    const a = own.getBBox(), pad = a.width * .22, l = own.getAttribute("text-anchor"), x1 = a.x - (l === "start" ? 0 : pad), x2 = a.x + a.width + (l === "end" ? 0 : pad);
    for (const t of all) if (t !== own) { const b = t.getBBox(); t.classList.toggle("back", b.x < x2 && b.x + b.width > x1 && b.y < a.y + a.height && b.y + b.height > a.y); }
  }
  /* the view glides from v to goal; scale and position move together, so the point under the pointer stays put */
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let goal = v;
  /* all the links at once would be a tangle, so only those of the topic pointed at show, and on Home also those of the open one, for phones */
  const tie = () => { const ids = open ? [over?.id] : [over?.id, sel?.id]; world.querySelectorAll(".links path").forEach(p => p.classList.toggle("on", p.dataset.ends.split(" ").some(x => ids.includes(x)))); };
  const point = n => { over = n; world.querySelectorAll(".dot").forEach(p => p.classList.toggle("up", !!n && p.dataset.dot === n.id)); tie(); mark(); };
  const draw = () => { world.setAttribute("transform", `translate(${f(v.x)} ${f(v.y)}) scale(${v.s.toFixed(4)})`); label(); svg.classList.toggle("zoomed", v.s > fitS * 1.02); };
  const step = () => {
    const near = Math.abs(goal.s - v.s) < .001 && Math.hypot(goal.x - v.x, goal.y - v.y) < .4;
    v = near || calm.matches ? goal : { s: v.s + (goal.s - v.s) * .2, x: v.x + (goal.x - v.x) * .2, y: v.y + (goal.y - v.y) * .2 };
    draw(); frame = v === goal ? 0 : requestAnimationFrame(step);
  };
  const go = (to, now) => { goal = to; if (now) { cancelAnimationFrame(frame); frame = 0; v = to; draw(); } else if (!frame) frame = requestAnimationFrame(step); };
  const box = (P, pad, max) => {
    const X = P.map(p => p.x), Y = P.map(p => p.y), x1 = Math.min(...X), x2 = Math.max(...X), y1 = Math.min(...Y), y2 = Math.max(...Y);
    const s = Math.max(.12, Math.min(max, (W - pad * 2) / (x2 - x1 || 1), (H - 64) / (y2 - y1 || 1)));
    return { s, x: W / 2 - (x1 + x2) / 2 * s, y: H / 2 - (y1 + y2) / 2 * s };
  };
  const whole = () => { const b = box([O, ...tree.hubs.map(h => h.p), ...lessons.flatMap(l => [l.p, ...l.kids.map(u => u.p)])], W < 520 ? 34 : 76, 1.25); fitS = b.s; return b; };
  /* zooming out settles on the whole network and closes the open topic. The map on the Learn page goes a little further out than that. */
  const least = () => fitS * (open ? .75 : 1), around = s => { const b = whole(); return { s, x: W / 2 + (b.x - W / 2) * s / b.s, y: H / 2 + (b.y - H / 2) * s / b.s }; };
  const zoom = (k, cx = W / 2, cy = H / 2, now) => {
    const s = Math.min(3.5, goal.s * k);
    if (k < 1 && s <= fitS * 1.01) return sel ? onPick(null) : go(around(Math.max(least(), s)), now);
    if (s < fitS) return go(around(s), now);
    go({ s, x: cx - (cx - goal.x) * s / goal.s, y: cy - (cy - goal.y) * s / goal.s }, now);
  };
  const pick = (id, now) => { const all = whole(); sel = id ? find(id) || null : null; tie(); go(sel ? box(sel.lessons ? [O, sel.p, ...sel.lessons.map(l => l.p)] : sel.up ? [sel.up.p, sel.p] : sel.kids.length ? [sel.p, ...sel.kids.map(u => u.p)] : [O, sel.p], W < 520 ? 70 : 130, 1.5) : all, now); if (!frame) label(); };

  /* drag to move, scroll or pinch to zoom; a plain click picks a topic */
  const touch = new Map(); let moved = 0, gapWas = 0;
  svg.onpointerdown = e => { touch.set(e.pointerId, [e.clientX, e.clientY]); if (touch.size === 1) moved = 0; gapWas = 0; };
  svg.onpointermove = e => {
    const p = touch.get(e.pointerId); if (!p) return;
    const dx = e.clientX - p[0], dy = e.clientY - p[1]; touch.set(e.pointerId, [e.clientX, e.clientY]); moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 6 && !svg.hasPointerCapture(e.pointerId)) svg.setPointerCapture(e.pointerId);
    if (touch.size === 2) { const [a, b] = [...touch.values()], g = Math.hypot(a[0] - b[0], a[1] - b[1]), r = svg.getBoundingClientRect(); if (gapWas) zoom(g / gapWas, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top, true); gapWas = g; }
    else if (moved > 6) go({ ...v, x: v.x + dx, y: v.y + dy }, true);
  };
  svg.onpointerup = svg.onpointercancel = e => { touch.delete(e.pointerId); gapWas = 0; };
  /* a name picks its own topic; between dots, the closest one to the pointer wins */
  const under = e => {
    const id = e.target.dataset?.id; if (!id || e.target.tagName === "text") return find(id);
    const r = svg.getBoundingClientRect(), x = (e.clientX - r.left - v.x) / v.s, y = (e.clientY - r.top - v.y) / v.s, far = n => Math.hypot(n.p.x - x, n.p.y - y);
    return nodes.reduce((a, n) => far(n) < far(a) ? n : a);
  };
  svg.onclick = e => {
    const n = under(e), id = n?.id; if (moved > 6 || !n) return;
    /* on a touch screen, a dot too small to show its name is brought closer first */
    if (open && e.pointerType === "touch" && ![...names.children].some(t => t.dataset.id === id)) { const u = n.up || n; point(n); return go(box([u.p, n.p, ...(u.kids || []).map(k => k.p)], W < 520 ? 70 : 130, 1.5)); }
    onPick(id);
  };
  /* the name of whatever the mouse is on always shows */
  svg.addEventListener("pointermove", e => { if (e.pointerType === "touch" || touch.size) return; const n = under(e) || null; if (n !== over) point(n); });
  svg.onpointerleave = e => { if (over && e.pointerType !== "touch") point(null); };
  svg.addEventListener("touchmove", e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  /* scroll up zooms in, scroll down zooms out. Once it can't go further out, or while the bottom of the map is still off the screen,
     scrolling down moves the page as usual, and scrolling back up returns to the top before it zooms. One gesture never does both. */
  let last = 0, dir = 0, zooming = false;
  svg.addEventListener("wheel", e => {
    const d = e.deltaY * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1), pinch = e.ctrlKey || e.metaKey; if (!d) return;
    const low = svg.getBoundingClientRect().bottom > innerHeight + 2, fits = goal.s <= fitS * 1.02 && !sel;
    const page = d > 0 ? fits && (low || goal.s <= least() * 1.02) : fits && goal.s > fitS * .98 && scrollY > 60;
    if (e.timeStamp - last > 220 || Math.sign(d) !== dir) zooming = pinch || !page;
    last = e.timeStamp; dir = Math.sign(d); if (!zooming) return;
    e.preventDefault(); const r = svg.getBoundingClientRect();
    zoom(Math.exp(-Math.max(-150, Math.min(150, d)) * (pinch ? .01 : .0022)), e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  svg.onkeydown = e => { const k = { "+": 1.35, "=": 1.35, "-": .74, "0": 1 }[e.key]; if (k && !e.ctrlKey && !e.metaKey) { e.preventDefault(); if (k !== 1) zoom(k); else if (sel) onPick(null); else go(whole()); } };

  const size = () => { const w = svg.clientWidth, h = svg.clientHeight; if (!w || !h || (w === W && h === H)) return; W = w; H = h; layout(tree, W / H); body(); pick(sel?.id, true); };
  const sizeWatch = new ResizeObserver(size); sizeWatch.observe(svg); size();
  return { pick, has: id => !!find(id), stop: () => { sizeWatch.disconnect(); cancelAnimationFrame(frame); } };
};
}
