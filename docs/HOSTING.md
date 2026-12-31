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

## Keep secrets out

This repository should never contain a key or password. Put them in Vercel's environment variables. For testing on your computer, use a `.env` file, which `.gitignore` leaves out.
