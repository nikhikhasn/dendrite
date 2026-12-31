/* The site's own AI function, for Vercel. It holds the key, so visitors never see it. How to use it: docs/AI.md.
   Copy it to api/ai.mjs, run `npm install @anthropic-ai/sdk`, and set these environment variables in Vercel:
     ANTHROPIC_API_KEY, SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY
   The prompt comes from the browser, so a signed-in person could send any prompt.
   That is why every call is counted against the daily limits in examples/supabase.sql. */
import Anthropic from "@anthropic-ai/sdk";

export const config = { maxDuration: 300 };
const MODELS = { small: "claude-haiku-5-5", large: "claude-sonnet-5-6" };
const no = (status, error) => Response.json({ error }, { status });

/* asks Supabase, as this person, whether they may make one more call today */
async function allowed(token) {
  const r = await fetch(process.env.SUPABASE_URL + "/rest/v1/rpc/take_ai_call", {
    method: "POST", body: "{}",
    headers: { "content-type": "application/json", apikey: process.env.SUPABASE_PUBLISHABLE_KEY, authorization: "Bearer " + token }
  });
  if (r.status === 401 || r.status === 403) return null; // not signed in
  if (!r.ok) throw new Error("Supabase answered " + r.status);
  return await r.json() === true;
}

export async function POST(request) {
  const token = (request.headers.get("authorization") || "").replace(/^Bearer /i, "");
  if (!token) return no(401, "Log in first");
  const { prompt, small, webSearch } = await request.json().catch(() => ({}));
  if (typeof prompt !== "string" || !prompt || prompt.length > 60000) return no(400, "Bad prompt");
  try {
    const may = await allowed(token);
    if (may === null) return no(401, "Log in first");
    if (!may) return no(429, "Daily limit reached");

    const client = new Anthropic({ maxRetries: 1 }), messages = [{ role: "user", content: prompt }];
    const ask = {
      model: small ? MODELS.small : MODELS.large, max_tokens: 16000, output_config: { effort: small ? "low" : "medium" }, messages,
      ...(webSearch ? { tools: [{ type: "web_search_20260318", name: "web_search", max_uses: 8 }] } : {})
    };
    let text = "";
    /* a long search can pause; sending the answer back unchanged lets it carry on */
    for (let i = 0; i < 6; i++) {
      const r = await client.messages.create(ask);
      text += r.content.filter(b => b.type === "text").map(b => b.text).join("");
      if (r.stop_reason === "refusal") return no(502, "The model declined");
      if (r.stop_reason !== "pause_turn") return Response.json({ text });
      messages.push({ role: "assistant", content: r.content });
      if (r.container?.id) ask.container = r.container.id;
    }
    return no(504, "The search took too long");
  } catch (e) {
    console.error(e);
    return no(e?.status === 429 || e?.status === 529 ? 429 : 502, "The AI call failed");
  }
}
