/* Optional AI for the hosted site. Every source has the same shape, so app.js doesn't care which one it gets:
     json(prompt, { small, webSearch }) -> the JSON the model answered with
   A failed call throws an error with a code: "bad_key", "rate_limited" or "failed". */
{
const conf = () => window.DENDRITE?.ai || {};
const fail = (code, detail) => Object.assign(new Error(detail || code), { code });
/* models sometimes wrap JSON in text or a code block */
function parse(text) {
  const t = String(text || "").replace(/^[\s\S]*?```(?:json)?\s*([\s\S]*?)```[\s\S]*$/, "$1"), at = t.search(/[[{]/);
  if (at < 0) throw fail("failed", "No JSON in the answer");
  for (let end = Math.max(t.lastIndexOf("}"), t.lastIndexOf("]")); end > at; end = Math.max(t.lastIndexOf("}", end - 1), t.lastIndexOf("]", end - 1))) try { return JSON.parse(t.slice(at, end + 1)); } catch { /* try a shorter piece */ }
  throw fail("failed", "The answer wasn't valid JSON");
}
async function post(url, headers, body) {
  let r;
  try { r = await fetch(url, { method: "POST", headers: { "content-type": "application/json", ...headers }, body: JSON.stringify(body) }); } catch (e) { throw fail("failed", e.message); }
  if (r.ok) return r.json();
  const detail = (await r.text().catch(() => "")).slice(0, 300);
  /* Gemini answers 400 when the key itself is wrong */
  throw fail(r.status === 401 || r.status === 403 || (r.status === 400 && /api.?key/i.test(detail)) ? "bad_key" : r.status === 429 || r.status === 529 ? "rate_limited" : "failed", `${r.status} ${detail}`);
}
const tail = "\n\nAnswer with the JSON only, without any other text.";

const PROVIDERS = {
  claude: {
    name: "Claude", site: "https://platform.claude.com/settings/keys", hint: "sk-ant-…",
    async ask(key, model, prompt, web, small) {
      const body = { model, max_tokens: 16000, output_config: { effort: small ? "low" : "medium" }, messages: [{ role: "user", content: prompt }], ...(web ? { tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 8 }] } : {}) };
      const head = { "x-api-key": key, "anthropic-version": "2026-10-21", "anthropic-dangerous-direct-browser-access": "true" };
      let text = "";
      /* a long search can pause; sending the answer back unchanged lets it carry on */
      for (let i = 0; i < 6; i++) {
        const r = await post("https://api.anthropic.com/v1/messages", head, body);
        text += (r.content || []).filter(b => b.type === "text").map(b => b.text).join("");
        if (r.stop_reason !== "pause_turn") { if (r.stop_reason === "refusal") throw fail("failed", "The model declined"); return text; }
        body.messages.push({ role: "assistant", content: r.content }); if (r.container?.id) body.container = r.container.id;
      }
      throw fail("failed", "The search took too long");
    }
  },
  openai: {
    name: "OpenAI", site: "https://platform.openai.com/api-keys", hint: "sk-…",
    async ask(key, model, prompt, web) {
      const r = await post("https://api.openai.com/v1/responses", { authorization: "Bearer " + key }, { model, input: prompt, ...(web ? { tools: [{ type: "web_search" }] } : {}) });
      return (r.output || []).filter(x => x.type === "message").flatMap(x => x.content || []).filter(c => c.type === "output_text").map(c => c.text).join("");
    }
  },
  gemini: {
    name: "Gemini", site: "https://aistudio.google.com/apikey", hint: "AIza…",
    async ask(key, model, prompt, web) {
      const r = await post(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { "x-goog-api-key": key }, { contents: [{ role: "user", parts: [{ text: prompt }] }], ...(web ? { tools: [{ google_search: {} }] } : {}) });
      return (r.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || "").join("");
    }
  }
};

/* a person's own key, sent straight from their browser to the provider */
const own = (id, key) => PROVIDERS[id] && key ? { from: "own", json: async (prompt, { small, webSearch } = {}) => parse(await PROVIDERS[id].ask(key, conf().models?.[id]?.[small ? "small" : "large"], prompt + tail, webSearch, small)) } : null;
/* the site's own server function, which holds the key. token() proves who is asking */
const site = token => conf().siteUrl ? { from: "site", json: async (prompt, { small, webSearch } = {}) => {
  const t = await token?.(), r = await post(conf().siteUrl, t ? { authorization: "Bearer " + t } : {}, { prompt: prompt + tail, small: !!small, webSearch: !!webSearch })
    .catch(e => { throw e.code === "bad_key" ? fail("failed", e.message) : e; }); // the visitor has no key of their own here, so don't tell them it's wrong
  return parse(r.text);
} } : null;
window.dendriteAI = { PROVIDERS, own, site, parse };
}
