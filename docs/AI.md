# The optional AI key

AI does four things: it marks typed answers by meaning, writes extra scenarios, writes new posts, and searches arXiv. Without it the site still works (see [How it works](HOW-IT-WORKS.md)).

## What happens without it

| Where | With AI | Without |
| --- | --- | --- |
| Typed flashcard answers | Marked by meaning | Marked by keywords, or you compare it yourself |
| Scenario answers | Score and feedback | Key ideas found by keywords, and you tick the rest |
| New scenarios | Can write brand-new ones | The 260 written ones |
| Research search | Searches arXiv | Searches the papers on the site, with a link to arXiv |
| New posts ("Add a topic") | Writes one | Hidden |

If an AI call fails, marking and paper search fall back to the version without it.

People can turn AI off with the "Use AI" switch in Settings. The site then makes no AI calls and hides everything that needs one. Settings still says what a key adds, for people without one. Without a key it starts off, and turning it on shows the key form.

There are two ways to add it, and you can use both. If someone has added their own key, it's used instead of the site's.

**None of this has been used with a real key yet.** Try one answer, one paper search and one new post first.

## 1. People bring their own key

This is already on. Anyone can add a Claude, OpenAI or Gemini key right after logging in, or later in Settings.

- The key is kept in that browser and sent only to the chosen provider. It never reaches your backend, and logging out deletes it.
- That person pays the provider for what they use.
- Any script that runs on the page could read the key, so don't add third-party scripts you don't trust. Suggest a key with a low spending limit.

To turn this off, set `ownKeys: false` in `js/config.js`.

## 2. One key for the whole site

You pay, and people don't need a key. It has to live on a server, never in `js/config.js` or any other file the browser loads. You need [accounts](BACKEND.md) first, so the server knows who is asking.

1. Run the second half of `examples/supabase.sql` in Supabase, if you haven't yet. It counts calls and stops at 40 a day for each person and 150 for the whole site. Both numbers are in the file.
2. Copy `examples/api-ai.mjs` to `api/ai.mjs`.
3. Run `npm install @anthropic-ai/sdk` in the project folder. Commit `package.json` and `package-lock.json`.
4. In Vercel, under your project's environment variables, add `ANTHROPIC_API_KEY`, `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY`.
5. In `js/config.js`, set `siteUrl: "/api/ai"`, then deploy again.

**Set a monthly spending limit** in the [Claude Console](https://platform.claude.com) too. The prompts come from the browser, so a signed-in person could send any prompt they like. The daily limits cap the number of calls, and the spending limit caps the bill. Once everyone you want has joined, you can also turn off new sign-ups in Supabase.

The example uses Claude. For another provider, keep the same agreement: the function receives `{ prompt, small, webSearch }` with `Authorization: Bearer <token>`, and answers `{ "text": "…" }`. Answer 429 when a limit is reached.

## Models

Own keys use the models in `js/config.js`, and the site's key uses the ones at the top of `api/ai.mjs`. `small` marks answers. `large` writes posts and searches papers. Model names change over time, so check them if calls start to fail.
