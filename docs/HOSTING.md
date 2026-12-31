# Hosting

The site is a folder of static files, so any web host will do. These are the steps for Vercel, whose free Hobby plan is for personal, non-commercial sites.

1. Sign in to [Vercel](https://vercel.com). Add a new project, connect GitHub if it asks, and import this repository.
2. Choose "Other" as the framework. Leave the build command and output folder empty.
3. Deploy. The site works right away, but the log-in page is still a preview that lets anyone in, and progress stays in each browser. Connect accounts before you share the address.

From then on, every push to `main` updates the site. `.vercelignore` keeps the documentation and examples off it.

## Next steps, in this order

1. Connect [accounts](BACKEND.md). Use the address Vercel gives you as the site address in Supabase and Google.
2. Add an [AI key](AI.md) if you want one.
3. Turn on [reminder emails](REMINDERS.md) if you want them.
4. Add your own domain in Vercel if you want one, then add it in Supabase and Google too.

## Count visitors

`js/count.js` uses Vercel Web Analytics, which is free up to 50,000 page views a month and sets no cookies. To switch it on, open the project in Vercel, choose Analytics, then Enable, and deploy again. Until then the counting does nothing. On dendrite-zeta.vercel.app it has been on since December 31, 2026.

The free plan has no custom events, so each step is sent as a page with a made-up address. In Analytics, look at Visitors by page:

- `/guest`: opened the site without being logged in. Log-ins end when Dendrite is closed, so this includes people with an account who log in a moment later
- `/sign-in-popup`: saw the "Log in to keep going" pop-up
- `/signed-in`: logged in, new and returning people alike
- `/new-account`: logged in for the first time ever
- `/member`: opened or reloaded the site while still logged in

Lessons, names and answers are never sent. Vercel recognises a visitor for one day only, so someone who comes back tomorrow counts again. The free plan shows the last month. To stop counting, set `count: false` in `js/config.js` and update `privacy.html`.

## Keep secrets out

This repository should never contain a key or password. Put them in Vercel's environment variables. For testing on your computer, use a `.env` file, which `.gitignore` leaves out.
