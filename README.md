# Dendrite

A site for learning AI and machine learning and remembering it: lessons, a dictionary of what you've learned, saved research papers with notes, flashcards you answer in your own words, and real-life scenarios. The home page is a network that grows as you learn.

It's plain HTML, CSS and JavaScript. There is no build step and nothing to install. `package.json` is only for the reminder emails.

## Run it

```
python3 -m http.server
```

Run this in the project folder, then open http://localhost:8000. Everyone needs to log in, so you'll see the log-in page first. Until you connect accounts it's a preview: "Continue with Google" lets you in with an example account. Progress is saved in your browser, and answers are marked by keywords.

## What's optional

| Part | Without it | How to add it |
| --- | --- | --- |
| Accounts | The log-in page is a preview that lets anyone in, and progress stays in one browser. | [docs/BACKEND.md](docs/BACKEND.md) |
| AI | Typed answers are marked by keywords, new posts can't be written, and paper search only covers papers already on the site. | [docs/AI.md](docs/AI.md) |
| Reminder emails | Nobody gets an email. | [docs/REMINDERS.md](docs/REMINDERS.md) |
| Hosting | The site runs on your computer. | [docs/HOSTING.md](docs/HOSTING.md) |

## Status

- The site works before you connect accounts or a key.
- The Supabase adapter was tested with the real Supabase library against a stand-in server, and the database rules on a real Postgres database. It hasn't been connected to a real Supabase project yet.
- The reminder emails were tested with a stand-in database and mail server. They haven't been sent through Gmail or run on Vercel yet.
- The AI code was tested with stand-in replies. It hasn't been used with a real key yet.

## More documentation

- [How it works](docs/HOW-IT-WORKS.md): pages, review schedule, marking, and where progress is kept
- [Writing lessons](docs/CONTENT.md): the shape of a post and how to add one

## Files

```
index.html          the page itself, which loads everything else
css/styles.css      the design. The colors are at the top
js/
  app.js            pages, review schedule, saving, log-in, stats
  network.js        the home page network and the map
  figures.js        the interactive figures in the lessons
  marking.js        marking by keywords
  ai.js             the optional AI, one shape for every provider
  config.js         settings. Public, so no secrets
lessons/            all 130 posts, with their flashcards and scenarios
  lessons.js        the advanced lessons
  basics/           the fundamentals and their subtopics
  advanced/         parent topics, and subtopics of the advanced lessons
api/                the daily reminder emails, off until you set them up
docs/               the guides
examples/           a Supabase adapter, its database setup, and a server function for AI
```
