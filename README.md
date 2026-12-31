# Dendrite

A site for learning AI and machine learning and remembering it: lessons, a dictionary of what you've learned, saved research papers with notes, flashcards you answer in your own words, and real-life scenarios. The home page is a network that grows as you learn.

It's plain HTML, CSS and JavaScript. There is no build step and nothing to install. `package.json` is only for the reminder emails.

## Run it

```
python3 -m http.server
```

Run this in the project folder, then open http://localhost:8000. You can look around before logging in with Google. To log in on your own computer, that address has to be [allowed in Supabase](docs/BACKEND.md). Answers are marked by keywords.

## What's optional

| Part | Without it | How to add it |
| --- | --- | --- |
| Accounts | The log-in page is a preview that lets anyone in, and progress stays in one browser. | Connected to Supabase. [docs/BACKEND.md](docs/BACKEND.md) |
| AI | Typed answers are marked by keywords, new posts can't be written, and paper search only covers papers already on the site. | [docs/AI.md](docs/AI.md) |
| Reminder emails | Nobody gets an email. | [docs/REMINDERS.md](docs/REMINDERS.md) |
| Hosting | The site runs on your computer. | [docs/HOSTING.md](docs/HOSTING.md) |

## Status

- The site is hosted on Vercel, and logging in with Google works.
- The reminder emails are on. They were tested with a stand-in database and mail server, and a real one hasn't been confirmed yet.
- The AI code was tested with stand-in replies. It hasn't been used with a real key yet.

## More documentation

- [How it works](docs/HOW-IT-WORKS.md): pages, review schedule, marking, and where progress is kept
- [Writing lessons](docs/CONTENT.md): the shape of a post and how to add one

## Files

```
index.html          the page itself, which loads everything else
privacy.html        what the site saves about people, readable without logging in
css/styles.css      the design. The colors are at the top
media/              the intro video, wide and upright, with its pictures and subtitles
js/
  app.js            pages, review schedule, saving, log-in, stats
  network.js        the home page network and the map
  figures.js        the interactive figures in the lessons
  marking.js        marking by keywords
  ai.js             the optional AI, one shape for every provider
  theme.js          light or dark mode
  config.js         settings. Public, so no secrets
  backend.js        the connection to Supabase: log-in and saved progress
  count.js          anonymous counts of visits and log-ins
  vendor/           the Supabase library, unchanged
lessons/            all 130 posts, with their flashcards and scenarios
  lessons.js        the advanced lessons
  basics/           the fundamentals and their subtopics
  advanced/         parent topics, and subtopics of the advanced lessons
api/                the daily reminder emails, and deleting an account
docs/               the guides
examples/           the database setup for Supabase, and a server function for AI
```
