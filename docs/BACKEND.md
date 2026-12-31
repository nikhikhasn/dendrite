# Connecting accounts and saved progress

The site can use any backend. It only needs a small adapter, set as `window.DENDRITE.backend`. `examples/backend-supabase.js` is one for Supabase, with Google sign-in.

## With Supabase

The free plan is enough for a small group. It pauses a project after a week without use, and you can start it again from the dashboard. Progress also stays in each person's browser meanwhile.

1. **Create a project** at [supabase.com](https://supabase.com).
2. **Create the tables.** Paste `examples/supabase.sql` into the SQL editor and run it once.
3. **Set up Google sign-in.**
   - In Supabase, open the Google provider under Authentication and copy the callback URL shown there.
   - In the [Google Cloud console](https://console.cloud.google.com), create a project and fill in the consent screen, with "External" as the audience. The site only asks for name and email, so Google needs no review. Then create an OAuth client of type "Web application".
   - Add your site's address as an authorized JavaScript origin, and the callback URL as an authorized redirect URI.
   - Paste the client ID and client secret into the Google provider in Supabase, and turn it on.
4. **Allow your site's address.** In Supabase, under Authentication > URL Configuration, set the Site URL to your site, such as `https://your-site.vercel.app/`, and add the same address to the redirect URLs, with the `/` at the end. Add `http://localhost:8000/**` to test on your computer.
5. **Add the adapter.** Copy `examples/backend-supabase.js` to `js/backend.js`. Fill in the project URL and the publishable key (`sb_publishable_…`), which you'll find under Settings > API Keys.
6. **Load it.** In `index.html`, add these two lines right after `js/config.js`:

```html
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.121.0/dist/umd/supabase.js"></script>
<script src="js/backend.js"></script>
```

**About the keys:** the project URL and the publishable key are meant to be public, because the database rules decide who can see what. The secret key (`sb_secret_…`), the Google client secret and the database password are not. Never put those in this repository.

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
| `signIn()` | Starts sign-in. It may leave the page |
| `signOut()` | Ends it |
| `load()` | Gives everything the person has saved, as `{ key: value }` |
| `save(key, value)` | Creates or replaces one document |
| `remove(key)` | Deletes one document |
| `token()` | Optional. A token that proves who is asking, for the site's AI function |

The server must check on every request that people reach only their own documents. The documents are listed in [How it works](HOW-IT-WORKS.md).
