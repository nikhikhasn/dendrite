# Connecting accounts and saved progress

The site can use any backend. It only needs a small adapter, set as `window.DENDRITE.backend`. `js/backend.js` is the one in use. It connects to Supabase, with Google sign-in.

## With Supabase

The free plan is enough for a small group. It pauses a project after a week without use, and you can start it again from the dashboard. Progress also stays in each person's browser meanwhile.

1. **Create a project** at [supabase.com](https://supabase.com).
2. **Create the tables.** Paste `examples/supabase.sql` into the SQL editor and run it once. Then do the same with `examples/supabase-limits.sql`, which stops one person from filling the database.
3. **Set up Google sign-in.**
   - In Supabase, open the Google provider under Authentication and copy the callback URL shown there.
   - In the [Google Cloud console](https://console.cloud.google.com), create a project and fill in the consent screen, with "External" as the audience. The site only asks for name and email, so Google needs no review. Then create an OAuth client of type "Web application".
   - Add your site's address as an authorized JavaScript origin, and the callback URL as an authorized redirect URI.
   - Paste the client ID and client secret into the Google provider in Supabase, and turn it on.
4. **Allow your site's address.** In Supabase, under Authentication > URL Configuration, set the Site URL to your site, such as `https://your-site.vercel.app/`, and add the same address to the redirect URLs, with the `/` at the end. Add `http://localhost:8000/**` to test on your computer.
5. **Point the site at your project.** In `js/backend.js`, fill in the project URL, the publishable key (`sb_publishable_…`), which you'll find under Settings > API Keys, and the Google client ID.

`index.html` loads the Supabase library from `js/vendor/supabase.js` (version 2.121.0), then `js/backend.js`. To run the site without accounts, remove those two lines. The log-in page then becomes a preview that lets anyone in.

The log-in page uses Google's own button, so Google's screen names your site. If that button can't load, the site falls back to Supabase's log-in, and Google's screen then shows the `supabase.co` address.

### Open it to everyone

1. In Google's console, under Branding, fill in the app name, support email, home page and privacy page (`/privacy.html` on your site). Uploading a logo starts a review by Google.
2. Under Audience, press "Publish app".
3. In `js/config.js`, set `contact` to an address people can write to. The privacy page shows it.
4. In Supabase, turn off the Email provider under Authentication, so Google is the only way in.

The free Supabase plan holds [500 MB](https://supabase.com/pricing), and each person can use up to 5 MB. People can delete their own account in Settings. For someone who can't log in, delete them under Authentication > Users. Their progress goes with them.

"Delete account" uses `api/account.mjs`, which needs `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in Vercel's environment variables. They're the same two the [reminder emails](REMINDERS.md) use.

**About the keys:** the project URL, the publishable key and the Google client ID are meant to be public, because the database rules decide who can see what. The secret key (`sb_secret_…`), the Google client secret and the database password are not. Never put those in this repository.

### Check that it works

- Log in, choose a name, and look for a `profile` row in the `docs` table. Mark a post as learned, and a `state-…` row appears.
- After a few minutes there's a `log-…` row too. That's the time and answers behind the Stats page, so stats need no table of their own.
- Log in from a second browser. The same post should be there.
- Log in as someone else. None of the first person's progress should be there.

As the owner of the project, you can see everyone's rows in the Supabase dashboard, including their time and answers. Tell the people who use your site.

## With something else

Write an object with these functions. All except `onUser` return a promise and throw an error if something fails.

| Function | What it does |
| --- | --- |
| `onUser(cb)` | Calls `cb({ id, name, email })` for a signed-in person and `cb(null)` for nobody. Once at the start, then on every change |
| `googleButton(box, { started, failed })` | Optional. Draws Google's button in the box |
| `signIn()` | Starts sign-in. It may leave the page |
| `signOut()` | Ends it |
| `deleteAccount()` | Optional. Deletes the person's account and everything in it, and logs them out |
| `ready`, `onIdle(cb)`, `idle()`, `forget()`, `keep(on)`, `saveLast(rows)`, `oneTap(on)` | Optional: when a log-in ends by itself, and Google's one-tap prompt. See `js/backend.js` |
| `load()` | Gives everything the person has saved, as `{ key: value }` |
| `save(key, value)` | Creates or replaces one document |
| `remove(key)` | Deletes one document |
| `token()` | Optional. A token that proves who is asking, for the site's AI function |

The server must check on every request that people reach only their own documents. The documents are listed in [How it works](HOW-IT-WORKS.md).
