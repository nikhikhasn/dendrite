# Dendrite

A site for learning AI and machine learning and remembering it: lessons, a dictionary of what you've learned, saved research papers with notes, flashcards you answer in your own words, and real-life scenarios. The home page is a network that grows as you learn.

It's plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Run it

```
python3 -m http.server
```

Run this in the project folder, then open http://localhost:8000. Everything works right away: progress is saved in your browser, and answers are marked by keywords.

## What's optional

| Part | Without it | How to add it |
| --- | --- | --- |
| Accounts | Progress stays in one browser. The log-in pages are a preview that logs nobody in. | [docs/BACKEND.md](docs/BACKEND.md) |
| AI | Typed answers are marked by keywords, new posts can't be written, and paper search only covers papers already on the site. | [docs/AI.md](docs/AI.md) |
| Hosting | The site runs on your computer. | [docs/HOSTING.md](docs/HOSTING.md) |

## Status

- The site works without any accounts or keys.
- The Supabase adapter was tested with the real Supabase library against a stand-in server, and the database rules on a real Postgres database. It hasn't been connected to a real Supabase project yet.
- The AI code was tested with stand-in replies. It hasn't been used with a real key yet.

## More documentation

- [How it works](docs/HOW-IT-WORKS.md): pages, review schedule, marking, and where progress is kept
- [Writing lessons](docs/CONTENT.md): the shape of a post and how to add one

## Files

| File | What it holds |
| --- | --- |
| `index.html`, `styles.css` | The page frame and the design |
| `app.js` | Pages, review schedule, saving, log-in |
| `config.js` | Settings. Public, so no secrets |
| `ai.js` | The optional AI, one shape for every provider |
| `marking.js` | Marking by keywords |
| `network.js`, `figures.js` | The home page network and the interactive figures |
| `lessons*.js` | All 130 posts, with their flashcards and scenarios |
| `examples/` | A Supabase adapter, its database setup, and a server function for AI |
