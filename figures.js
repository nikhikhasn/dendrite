/* One interactive figure per built-in lesson. Each function fills the element it is given. */
{
const bars = (rows, max) => `<div class="bars">${rows.map(([n, v, t]) => `<div><span>${n}</span><i style="width:${Math.max(0.5, 100 * v / max)}%"></i><b>${t}</b></div>`).join("")}</div>`;
const range = (id, label, min, max, val, step = 1) => `<label for="${id}">${label}: <output id="${id}-o"></output></label><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}">`;
const live = (el, ids, draw) => { ids.forEach(i => el.querySelector("#" + i).addEventListener("input", draw)); draw(); };
const val = (el, id) => +el.querySelector("#" + id).value;
const out = (el, id, t) => { el.querySelector("#" + id + "-o").textContent = t; };
const gb = x => x >= 100 ? Math.round(x) + " GB" : x >= 10 ? x.toFixed(1).replace(".0", "") + " GB" : x.toFixed(x < 1 ? 2 : 1).replace(/\.0$/, "") + " GB";

window.FIGURES = {
  "linear-regression"(el) {
    const X = [30, 50, 70, 90], Y = [700, 900, 1150, 1250], x = v => 40 + (v - 20) * 5, y = v => 230 - (v - 400) * .2;
    el.innerHTML = `<h3>Find the best line yourself</h3>${range("lr-w", "Slope, dollars per m²", 0, 20, 4, .5)}${range("lr-b", "Intercept, dollars", 0, 1000, 700, 10)}<svg viewBox="0 0 440 260" style="display:block;width:100%;max-width:520px;margin:14px 0" role="img" aria-label="Four flats by size and rent, with your line and the gap to each flat"></svg><p id="lr-t" role="status" style="margin:0"></p><figcaption>Size on the horizontal axis (20 to 100 m²), rent on the vertical one. Red lines are the errors. The best possible line has a typical error of $34.</figcaption>`;
    live(el, ["lr-w", "lr-b"], () => {
      const w = val(el, "lr-w"), b = val(el, "lr-b"), p = X.map(v => w * v + b), e = Math.sqrt(p.reduce((a, q, i) => a + (q - Y[i]) ** 2, 0) / 4); out(el, "lr-w", w); out(el, "lr-b", b);
      const lim = v => Math.max(6, Math.min(254, y(v)));
      el.querySelector("svg").innerHTML = `<path d="M40 6V230H440" fill="none" stroke="var(--line)" stroke-width="1.5"/>` + X.map((v, i) => `<line x1="${x(v)}" x2="${x(v)}" y1="${y(Y[i])}" y2="${lim(p[i])}" stroke="var(--bad)" stroke-width="2"/>`).join("") + `<clipPath id="lr-c"><rect x="40" y="6" width="400" height="224"/></clipPath><line clip-path="url(#lr-c)" x1="40" x2="440" y1="${y(w * 20 + b)}" y2="${y(w * 100 + b)}" stroke="var(--blue)" stroke-width="3"/>` + X.map((v, i) => `<circle cx="${x(v)}" cy="${y(Y[i])}" r="6.5" fill="var(--ink)"/>`).join("");
      el.querySelector("#lr-t").innerHTML = `Typical error: <strong>$${Math.round(e)}</strong>. ${e < 36 ? "That's as good as a straight line gets here." : e < 80 ? "Close. Try small changes to both." : "Move both sliders to bring it down."}`;
    });
  },
  "gradient-descent"(el) {
    const x = v => 220 + (v - 3) * 42, y = L => 220 - L * 8;
    el.innerHTML = `<h3>Choose a learning rate</h3>${range("gd-r", "Learning rate", .02, 1.1, .1, .02)}<svg viewBox="0 0 440 236" style="display:block;width:100%;max-width:520px;margin:14px 0" role="img" aria-label="The loss curve with the first steps on it"></svg><p id="gd-t" role="status" style="margin:0"></p><figcaption>The loss is (w − 3)², as in the example. The dots are the start at w = 0 and the next 12 steps.</figcaption>`;
    live(el, ["gd-r"], () => {
      const r = val(el, "gd-r"), W = [0]; out(el, "gd-r", r.toFixed(2)); for (let i = 0; i < 12; i++) W.push(W.at(-1) - r * 2 * (W.at(-1) - 3));
      const curve = Array.from({ length: 61 }, (_, i) => { const v = -2.1 + i * .17; return `${i ? "L" : "M"}${x(v).toFixed(1)} ${y((v - 3) ** 2).toFixed(1)}`; }).join(""), P = W.map(v => [x(v), y((v - 3) ** 2)]), inside = P.filter(p => p[1] > 0);
      el.querySelector("svg").innerHTML = `<path d="${curve}" fill="none" stroke="var(--soft)" stroke-width="2"/><polyline points="${P.map(p => p.map(n => n.toFixed(1))).join(" ")}" fill="none" stroke="var(--blue)" stroke-width="1.5" stroke-dasharray="3 4"/>` + inside.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${i ? 5 : 7}" fill="var(${i ? "--blue" : "--ink"})"/>`).join("");
      const gap = Math.abs(W[12] - 3); el.querySelector("#gd-t").innerHTML = `After 12 steps w is <strong>${Math.abs(W[12]) > 999 ? "far away" : W[12].toFixed(2)}</strong>, and the best value is 3. ${r > 1 ? "Every step overshoots further than the last." : r === 1 ? "It jumps back and forth forever." : gap < .02 ? "It has arrived." : r > .5 ? "It overshoots, but each jump is smaller." : "It's still on its way."}`;
    });
  },
  "logistic-regression"(el) {
    const S = [.02, .05, .08, .1, .15, .22, .3, .42, .55, .7], T = [.35, .5, .62, .78, .85, .9, .93, .97];
    el.innerHTML = `<h3>Move the threshold</h3>${range("lg-t", "Call it spam from", 1, 99, 50)}<div id="lg-m" class="toks" style="margin:16px 0"></div><div id="lg-r"></div><figcaption>18 emails, each with the probability the model gave it. A thick border means it really is spam. Blue means your threshold marks it. Precision counts the marked emails that are spam, and recall the spam that was found.</figcaption>`;
    live(el, ["lg-t"], () => {
      const t = val(el, "lg-t") / 100; out(el, "lg-t", Math.round(t * 100) + "%");
      const all = [...S.map(p => [p, 0]), ...T.map(p => [p, 1])].sort((a, b) => a[0] - b[0]), M = all.filter(a => a[0] >= t), hit = M.filter(a => a[1]).length;
      el.querySelector("#lg-m").innerHTML = all.map(([p, s]) => `<span style="padding:6px 9px;border-radius:6px;font:600 14px var(--ui);border:${s ? "3px solid var(--ink)" : "1px solid var(--line)"};${p >= t ? "background:var(--blue);color:var(--onblue)" : ""}">${Math.round(p * 100)}%<span class="sr">${s ? " spam" : " harmless"}${p >= t ? ", marked" : ""}</span></span>`).join("");
      el.querySelector("#lg-r").innerHTML = bars([["Precision", M.length ? hit / M.length : 0, M.length ? `${hit} of ${M.length}` : "none"], ["Recall", hit / T.length, `${hit} of ${T.length}`]], 1);
    });
  },
  "k-means"(el) {
    const R = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(77), P = [[90, 80], [310, 70], [210, 190]].flatMap(c => Array.from({ length: 14 }, () => [c[0] + (R() + R() - 1) * 75, c[1] + (R() + R() - 1) * 60])), COL = ["var(--blue)", "var(--good)", "var(--bad)"], SH = [(x, y) => `<circle cx="${x}" cy="${y}" r="5"/>`, (x, y) => `<rect x="${x - 4.5}" y="${y - 4.5}" width="9" height="9"/>`, (x, y) => `<path d="M${x} ${y - 6}l6 10.5h-12z"/>`];
    el.innerHTML = `<h3>Watch the centres move</h3><svg viewBox="0 0 400 260" style="display:block;width:100%;max-width:520px;margin:14px 0" role="img" aria-label="Points in three clouds with three centres"></svg><p id="km-t" role="status" style="min-height:3em"></p><p class="row"><button type="button" data-s>Next step</button><button type="button" class="quiet" data-n>New start</button></p><figcaption>42 points and k = 3. Large rings are the centres. Try several starts, since some of them end badly.</figcaption>`;
    let C, G, turn, n;
    const near = () => P.map(p => C.map(c => (c[0] - p[0]) ** 2 + (c[1] - p[1]) ** 2)).map(d => d.indexOf(Math.min(...d)));
    const draw = t => { el.querySelector("svg").innerHTML = P.map((p, i) => `<g fill="${G ? COL[G[i]] : "var(--soft)"}">${(G ? SH[G[i]] : SH[0])(+p[0].toFixed(1), +p[1].toFixed(1))}</g>`).join("") + C.map((c, k) => `<g fill="none" stroke="var(--ink)" stroke-width="6"><circle cx="${c[0]}" cy="${c[1]}" r="12"/></g><circle fill="none" stroke="${COL[k]}" stroke-width="3" cx="${c[0]}" cy="${c[1]}" r="12"/>`).join(""); el.querySelector("#km-t").textContent = t; };
    const start = () => { C = [...P].sort(() => Math.random() - .5).slice(0, 3).map(p => [...p]); G = null; turn = 0; n = 0; el.querySelector("[data-s]").disabled = false; draw("Three points were picked at random as centres."); };
    el.querySelector("[data-n]").onclick = start;
    el.querySelector("[data-s]").onclick = () => {
      if (!turn) { const g = near(), same = G && g.every((x, i) => x === G[i]); G = g; if (same) { el.querySelector("[data-s]").disabled = true; return draw(`Nothing changes any more, so it's finished after ${n} round${n === 1 ? "" : "s"}. ${Math.max(...C.map((c, k) => G.filter(x => x === k).length)) > 18 ? "But two clouds ended up as one group. That was a bad start." : "It found the three clouds."}`); } draw("Assign: every point goes to its nearest centre."); }
      else { n++; C = C.map((c, k) => { const m = P.filter((_, i) => G[i] === k); return m.length ? [0, 1].map(a => m.reduce((s, p) => s + p[a], 0) / m.length) : c; }); draw(`Move: every centre goes to the middle of its points. That was round ${n}.`); }
      turn = !turn;
    };
    start();
  },
  "query-key-value"(el) {
    const W = ["bank", "raised", "rates"], Q = [[1, 2], [1, 1], [2, 2]], K = [[2, 1], [2, 0], [4, 0]];
    el.innerHTML = `<h3>Pick the word that asks</h3><div class="toks">${W.map((w, i) => `<button type="button" data-i="${i}">${w}</button>`).join("")}</div><div id="qkv" role="status" style="margin-top:16px"></div><figcaption>The numbers from the example above. The bars show attention weights. Compare how “bank” scores “rates” with how “rates” scores “bank”.</figcaption>`;
    const show = i => {
      const s = K.map(k => k[0] * Q[i][0] + k[1] * Q[i][1]), e = s.map(x => Math.exp(x / Math.SQRT2)), t = e.reduce((a, b) => a + b, 0);
      el.querySelectorAll("button").forEach((b, j) => { b.setAttribute("aria-pressed", i === j); b.style.background = i === j ? "var(--stain)" : ""; b.style.color = i === j ? "var(--on)" : ""; });
      el.querySelector("#qkv").innerHTML = `<p>“${W[i]}” asks with the query [${Q[i].join(", ")}].</p>` + bars(W.map((w, j) => [`${w}, score ${s[j]}`, e[j] / t, Math.round(e[j] / t * 100) + "%"]), 1);
    };
    el.addEventListener("click", e => e.target.dataset.i && show(+e.target.dataset.i)); show(0);
  },
  "scaled-dot-product"(el) {
    el.innerHTML = `<h3>What the division does</h3>${range("sd", "Size of each key", 0, 12, 9)}<div id="sd-r"></div><figcaption>Three tokens with a good, an average and a poor match, at the typical size of score for that key size.</figcaption>`;
    live(el, ["sd"], () => {
      const d = 2 ** val(el, "sd"), r = Math.sqrt(d); out(el, "sd", d.toLocaleString("en") + " numbers");
      const w = k => { const e = [0, -k, -2 * k].map(Math.exp), t = e.reduce((a, b) => a + b, 0); return e.map(x => x / t); }, pc = x => x > .9995 ? "100%" : x < .0005 ? "0%" : (x * 100).toFixed(1) + "%";
      const rows = v => bars(["Good match", "Average match", "Poor match"].map((n, i) => [n, v[i], pc(v[i])]), 1);
      el.querySelector("#sd-r").innerHTML = `<h4 style="margin:16px 0 0">Not scaled</h4>${rows(w(r))}<h4 style="margin:16px 0 0">Divided by √${d.toLocaleString("en")}</h4>${rows(w(1))}`;
    });
  },
  "quadratic-cost"(el) {
    el.innerHTML = `<h3>Pairs of tokens to compare</h3>${range("qc", "Length of the input", 0, 8, 4)}<div id="qc-r"></div><figcaption>The window here is 4,096 tokens. Bars share one scale, set by 1 million tokens with full attention, so shorter inputs look tiny. That is the point of a square.</figcaption>`;
    const N = [4000, 8000, 16000, 32000, 64000, 128000, 256000, 512000, 1000000], big = x => x >= 1e12 ? (x / 1e12).toFixed(1).replace(".0", "") + " trillion" : x >= 1e9 ? (x / 1e9).toFixed(1).replace(".0", "") + " billion" : Math.round(x / 1e6) + " million";
    live(el, ["qc"], () => { const n = N[val(el, "qc")], w = n * Math.min(n, 4096); out(el, "qc", n.toLocaleString("en") + " tokens"); el.querySelector("#qc-r").innerHTML = bars([["Full attention", n * n, big(n * n)], ["Sliding window", w, big(w)]], 1e12) + `<p>${n > 4096 ? `The window needs ${(n * n / w).toFixed(n * n / w < 10 ? 1 : 0)} times fewer comparisons.` : "The input fits in one window, so there is nothing to save."}</p>`; });
  },
  "causal-mask"(el) {
    const W = ["the", "cat", "sat", "on", "the", "warm", "mat"];
    el.innerHTML = `<h3>Pick a word to see what it may look at</h3><div class="toks">${W.map((w, i) => `<button type="button" data-i="${i}">${w}</button>`).join("")}</div><p id="cm" role="status" style="margin:16px 0 0"></p><figcaption>Blue words are visible. Crossed-out words are hidden by the mask.</figcaption>`;
    const show = i => {
      el.querySelectorAll("button").forEach((b, j) => { b.setAttribute("aria-pressed", i === j); b.style.background = j <= i ? "var(--blue)" : ""; b.style.color = j <= i ? "var(--onblue)" : ""; b.style.textDecoration = j > i ? "line-through" : ""; });
      el.querySelector("#cm").innerHTML = `This row sees ${i + 1} of ${W.length} words and has to predict ${i < W.length - 1 ? `“<strong>${W[i + 1]}</strong>”` : "whatever comes next"}.`;
    };
    el.addEventListener("click", e => e.target.dataset.i && show(+e.target.dataset.i)); show(1);
  },
  "multi-head-attention"(el) {
    const W = "Maria gave Tom her old laptop because he needed one".split(" "), H = [["Who is “he”?", 7, { 2: .72, 0: .14 }], ["What is “one”?", 9, { 5: .74, 4: .12 }], ["Who “needed”?", 8, { 7: .6, 2: .24 }], ["What was given?", 1, { 5: .66, 2: .16 }]];
    el.innerHTML = `<h3>Pick a head</h3><div class="toks" id="mh">${H.map((h, i) => `<button type="button" data-i="${i}" style="border-color:var(--ink)">${h[0]}</button>`).join("")}</div><div class="toks" id="mh-w" style="margin-top:18px">${W.map(w => `<span style="padding:6px 9px;border-radius:6px;display:inline-block">${w}</span>`).join("")}</div><p id="mh-t" role="status" style="margin:12px 0 0"></p><figcaption>Illustrative weights with no mask. Real heads are rarely this tidy.</figcaption>`;
    const show = i => {
      const [, from, w] = H[i], top = Object.entries(w).sort((a, b) => b[1] - a[1])[0];
      el.querySelectorAll("#mh button").forEach((b, j) => { b.setAttribute("aria-pressed", i === j); b.style.background = i === j ? "var(--stain)" : ""; b.style.color = i === j ? "var(--on)" : ""; });
      el.querySelectorAll("#mh-w span").forEach((s, j) => { const v = w[j] || 0; s.style.background = v ? `color-mix(in srgb, var(--blue) ${v > .3 ? 95 : 30}%, transparent)` : ""; s.style.color = v > .3 ? "var(--onblue)" : ""; s.style.outline = j === from ? "2px solid var(--ink)" : ""; });
      el.querySelector("#mh-t").innerHTML = `“${W[from]}” (outlined) gives ${Math.round(top[1] * 100)}% of its attention in this head to “<strong>${W[top[0]]}</strong>”.`;
    };
    el.querySelector("#mh").addEventListener("click", e => e.target.dataset.i && show(+e.target.dataset.i)); show(0);
  },
  "positional-encoding"(el) {
    el.innerHTML = `<h3>Move two words and watch the score</h3>${range("pa", "Position of the first word", 0, 12, 3)}${range("pb", "Position of the second word", 0, 12, 1)}<svg viewBox="-110 -110 220 220" style="display:block;width:210px;margin:18px auto" role="img" aria-label="Two arrows, one for each word, turned by their positions"></svg><p id="pe" role="status" style="text-align:center"></p><figcaption>One pair of numbers at 30° per position. Move both words by the same amount: the arrows turn, but the score stays the same.</figcaption>`;
    live(el, ["pa", "pb"], () => {
      const a = val(el, "pa"), b = val(el, "pb"); out(el, "pa", a); out(el, "pb", b);
      const arrow = (p, col, w, dash) => { const t = p * Math.PI / 6, x = 92 * Math.cos(t), y = -92 * Math.sin(t); return `<line x1="0" y1="0" x2="${x}" y2="${y}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" ${dash ? 'stroke-dasharray="2 9"' : ""}/><circle cx="${x}" cy="${y}" r="7" fill="${col}"/>`; };
      el.querySelector("svg").innerHTML = `<circle r="92" fill="none" stroke="var(--line)" stroke-width="1.5"/>` + arrow(a, "var(--blue)", 5) + arrow(b, "var(--ink)", 4, true);
      const s = Math.cos((a - b) * Math.PI / 6); el.querySelector("#pe").innerHTML = `Distance ${Math.abs(a - b)}, score <strong>${(Math.abs(s) < .005 ? 0 : s).toFixed(2)}</strong>. Blue solid: first word. Dotted: second word.`;
    });
  },
  attention(el) {
    const words = "The trophy didn't fit in the suitcase because it was too big".split(" ");
    const W = { 1: { 1: .5, 0: .15, 3: .15 }, 3: { 1: .3, 6: .28, 2: .18, 3: .14 }, 6: { 6: .48, 4: .17, 5: .13, 3: .12 }, 8: { 1: .52, 6: .15, 8: .12, 3: .1 }, 11: { 1: .3, 8: .22, 10: .2, 11: .14, 6: .06 } };
    el.innerHTML = `<h3>Pick a word to see what it attends to</h3><div class="toks">${words.map((w, i) => `<button type="button" data-i="${i}">${w}</button>`).join("")}</div><p id="att-t" style="margin:16px 0 0" role="status"></p><figcaption>Darker blue means more weight. Weights are illustrative, not from a real model, and assume no causal mask.</figcaption>`;
    const show = i => {
      const w = W[i] || { [i]: .5, [Math.max(0, i - 1)]: .2, [Math.min(11, i + 1)]: .2 };
      const rest = (1 - Object.values(w).reduce((a, b) => a + b, 0)) / (12 - Object.keys(w).length);
      el.querySelectorAll("button").forEach((b, j) => {
        const v = w[j] ?? rest;
        b.style.background = `color-mix(in srgb, var(--blue) ${Math.min(95, v * 170)}%, transparent)`;
        b.style.color = v > .28 ? "var(--onblue)" : "var(--ink)";
        b.setAttribute("aria-pressed", j === i);
      });
      const top = Object.entries(w).filter(([j]) => +j !== i).sort((a, b) => b[1] - a[1])[0];
      el.querySelector("#att-t").innerHTML = `“${words[i]}” looks most at “<strong>${words[top[0]]}</strong>” (${Math.round(top[1] * 100)}% of its attention)${i === 8 ? ", which is how the model knows what “it” means" : ""}.`;
    };
    el.addEventListener("click", e => e.target.dataset.i && show(+e.target.dataset.i));
    show(8);
  },
  embeddings(el) {
    const pts = [["no power", 20, 22], ["won't start", 33, 12], ["battery dead", 19, 40], ["screen is black", 44, 45], ["refund request", 78, 20], ["money back", 84, 38], ["cancel order", 66, 50], ["reset password", 24, 80], ["can't log in", 42, 68], ["locked account", 18, 64], ["parcel is late", 80, 66], ["track delivery", 68, 84]];
    const qs = [["laptop won't turn on", 27, 27], ["I want my cash back", 77, 29], ["forgot my login", 29, 71]];
    el.innerHTML = `<h3>Ask a question and see its three nearest neighbours</h3><div class="toks">${qs.map((q, i) => `<button type="button" data-i="${i}" style="border-color:var(--ink)">${q[0]}</button>`).join("")}</div><div class="map"></div><figcaption>Real embeddings have hundreds of dimensions. This flat map is a simplified sketch.</figcaption>`;
    const show = i => {
      const q = qs[i], near = pts.map((p, j) => [Math.hypot((p[1] - q[1]) * 1.8, p[2] - q[2]), j]).sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1]);
      el.querySelectorAll("button").forEach((b, j) => { b.setAttribute("aria-pressed", i === j); b.style.background = i === j ? "var(--stain)" : ""; b.style.color = i === j ? "var(--on)" : ""; });
      el.querySelector(".map").innerHTML = `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${near.map(j => `<line x1="${q[1]}" y1="${q[2]}" x2="${pts[j][1]}" y2="${pts[j][2]}" stroke="var(--blue)" stroke-width="2" vector-effect="non-scaling-stroke"/>`).join("")}</svg>` + pts.map((p, j) => `<span class="${near.includes(j) ? "hit" : ""}" style="left:${p[1]}%;top:${p[2]}%">${p[0]}</span>`).join("") + `<span class="query" style="left:${q[1]}%;top:${q[2]}%">?</span>`;
    };
    el.addEventListener("click", e => e.target.dataset.i && show(+e.target.dataset.i));
    show(0);
  },
  rag(el) {
    el.innerHTML = `<h3>One question, from start to finish</h3><ol class="steps">${[["Question", "“Can I carry holiday over to next year?”"], ["Retrieve", "Vector and keyword search return 50 chunks from the HR handbook"], ["Rerank", "A cross-encoder keeps the best 4. Top one: “Up to 5 unused days may be carried into Q1.”"], ["Prompt", "Question + 4 chunks + “Answer only from these sources and cite them.”"], ["Answer", "“Yes, up to 5 days, if you use them by the end of March. [Handbook, section 4.2]”"]].map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join("")}</ol><figcaption>If the answer is wrong, look at the rerank step first. Was the right chunk there?</figcaption>`;
  },
  evals(el) {
    el.innerHTML = `<h3>How sure can you be of a pass rate?</h3>${range("ev-n", "Test cases", 20, 1000, 50, 10)}${range("ev-p", "Pass rate", 50, 95, 80)}<p class="big" id="ev-r"></p><p id="ev-t" style="margin:8px 0 0"></p><figcaption>95% margin of error, normal approximation: 1.96 × √(p(1 − p) / n).</figcaption>`;
    live(el, ["ev-n", "ev-p"], () => {
      const n = val(el, "ev-n"), p = val(el, "ev-p") / 100, m = 196 * Math.sqrt(p * (1 - p) / n);
      out(el, "ev-n", n); out(el, "ev-p", Math.round(p * 100) + "%");
      el.querySelector("#ev-r").textContent = `${Math.round(p * 100)}% ± ${m.toFixed(1)} points`;
      el.querySelector("#ev-t").textContent = `The true rate is probably between ${Math.max(0, p * 100 - m).toFixed(0)}% and ${Math.min(100, p * 100 + m).toFixed(0)}%.`;
    });
  },
  agents(el) {
    el.innerHTML = `<h3>How quickly do small errors add up?</h3>${range("ag-p", "Each step works", 80, 99, 95)}${range("ag-n", "Number of steps", 1, 50, 20)}<p class="big" id="ag-r"></p><p style="margin:8px 0 0">of runs finish with no mistake.</p><figcaption>Assumes steps are independent and the agent never notices its own errors. Checks between steps are how you beat this curve.</figcaption>`;
    live(el, ["ag-p", "ag-n"], () => {
      const p = val(el, "ag-p"), n = val(el, "ag-n");
      out(el, "ag-p", p + "%"); out(el, "ag-n", n);
      el.querySelector("#ag-r").textContent = (100 * (p / 100) ** n).toFixed(0) + "%";
    });
  },
  "kv-cache"(el) {
    el.innerHTML = `<h3>Cache memory for one chat</h3>${range("kv-c", "Context length", 1, 128, 8)}<div id="kv-r"></div><figcaption>For 32 layers, head size 128 and 16-bit numbers. Multiply by the number of people chatting at once.</figcaption>`;
    live(el, ["kv-c"], () => {
      const c = val(el, "kv-c"), g = h => 2 * 32 * h * 128 * 2 * c * 1024 / 2 ** 30;
      out(el, "kv-c", (c * 1024).toLocaleString("en") + " tokens");
      el.querySelector("#kv-r").innerHTML = bars([["32 KV heads", g(32), gb(g(32))], ["8 (grouped)", g(8), gb(g(8))], ["1 (multi-query)", g(1), gb(g(1))]], g(32));
    });
  },
  quantization(el) {
    el.innerHTML = `<h3>Memory for the weights</h3>${range("qu-s", "Model size", 1, 70, 7)}<div id="qu-r"></div><figcaption>Weights only. The KV cache and working memory come on top.</figcaption>`;
    live(el, ["qu-s"], () => {
      const s = val(el, "qu-s"); out(el, "qu-s", s + " billion parameters");
      el.querySelector("#qu-r").innerHTML = bars([16, 8, 4, 2].map(b => [b + "-bit", b, gb(s * b / 8)]), 16);
    });
  },
  lora(el) {
    el.innerHTML = `<h3>How small is the update?</h3>${range("lo-r", "Rank", 1, 128, 8)}<p class="big" id="lo-t"></p><p style="margin:8px 0 0">of the 16,777,216 numbers in one 4,096 × 4,096 matrix.</p><div id="lo-b"></div><figcaption>LoRA parameters = 2 × 4,096 × rank.</figcaption>`;
    live(el, ["lo-r"], () => {
      const r = val(el, "lo-r"), n = 8192 * r, p = 100 * n / 4096 ** 2;
      out(el, "lo-r", r);
      el.querySelector("#lo-t").textContent = `${n.toLocaleString("en")} (${p.toFixed(p < 1 ? 2 : 1)}%)`;
      el.querySelector("#lo-b").innerHTML = bars([["Full training", 100, "100%"], ["LoRA", p, p.toFixed(p < 1 ? 2 : 1) + "%"]], 100);
    });
  },
  distillation(el) {
    el.innerHTML = `<h3>Turn up the temperature to reveal what the teacher knows</h3>${range("di-t", "Temperature", 1, 8, 1, .5)}<div id="di-r"></div><figcaption>A picture of a cat. At T = 1 the student sees little more than “cat”. Higher up, it learns that foxes resemble cats and cars don't. Made-up teacher scores.</figcaption>`;
    live(el, ["di-t"], () => {
      const T = val(el, "di-t"), z = [["cat", 9], ["fox", 6.5], ["dog", 5], ["car", 0]], e = z.map(x => Math.exp(x[1] / T)), s = e.reduce((a, b) => a + b);
      out(el, "di-t", T);
      el.querySelector("#di-r").innerHTML = bars(z.map((x, i) => [x[0], e[i] / s, (100 * e[i] / s).toFixed(1) + "%"]), 1);
    });
  },
  moe(el) {
    const T = { "def": [1, 6], "total": [1, 3], "(": [4, 6], "prices": [3, 7], ")": [4, 6], ":": [4, 0], "return": [1, 2], "sum": [2, 3] };
    el.innerHTML = `<h3>Pick a token and see where the router sends it</h3><div class="toks">${Object.keys(T).map(t => `<button type="button" data-t="${t}"><code>${t}</code></button>`).join("")}</div><div class="experts"></div><p id="moe-t" style="margin:14px 0 0" role="status"></p><figcaption>Illustrative routing: 8 experts, 2 used for each token. All 8 stay in memory.</figcaption>`;
    const show = t => {
      el.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === t));
      el.querySelector(".experts").innerHTML = Array.from({ length: 8 }, (_, i) => `<div class="${T[t].includes(i) ? "on" : ""}">Expert ${i + 1}</div>`).join("");
      el.querySelector("#moe-t").textContent = `“${t}” goes to experts ${T[t].map(i => i + 1).sort((a, b) => a - b).join(" and ")}. The other six do no work.`;
    };
    el.addEventListener("click", e => { const b = e.target.closest("[data-t]"); if (b) show(b.dataset.t); });
    show("(");
  },
  reasoning(el) {
    el.innerHTML = `<h3>What does a majority vote buy you?</h3>${range("re-p", "One answer is right", 30, 90, 65)}${range("re-n", "Answers sampled", 1, 41, 11, 2)}<div id="re-r"></div><p id="re-t" style="margin:14px 0 0"></p><figcaption>Assumes independent answers to a yes or no question. Real samples share mistakes, so gains are smaller.</figcaption>`;
    live(el, ["re-p", "re-n"], () => {
      const p = val(el, "re-p") / 100, n = val(el, "re-n"); let c = p ** 0 * (1 - p) ** n, s = 0;
      for (let k = 0; k <= n; k++) { if (k > n / 2) s += c; c = c * (n - k) / (k + 1) * p / (1 - p); }
      out(el, "re-p", Math.round(p * 100) + "% of the time"); out(el, "re-n", n);
      el.querySelector("#re-r").innerHTML = bars([["One answer", p, Math.round(p * 100) + "%"], ["Majority", s, Math.round(s * 100) + "%"]], 1);
      el.querySelector("#re-t").textContent = p < .5 ? "Below 50%, voting makes it worse. More thinking can't replace missing knowledge." : p === .5 ? "At exactly 50%, voting changes nothing." : "Above 50%, each extra vote helps, but by less and less.";
    });
  }
};
}
