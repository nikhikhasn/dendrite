# How it works

## Pages

Each page has an address after the `#`, such as `#learn` or `#lesson-attention`. `app.js` draws the page that matches, so the server only ever sends one `index.html`.

- **Home**: the network. Parent topics branch into lessons, and lessons into subtopics. A post appears once it has been read. It's light at first and gets bolder with each successful review.
- **Learn**: fundamentals first, then the advanced lessons, as a list or a map. Subtopics are optional and sit in a dropdown under their lesson.
- **Dictionary**: a short summary of every post learned.
- **Research**: saved papers by topic, with notes, and a search.
- **Test**: flashcards and real-life scenarios.
- **Log in** and **Account**: real once a backend is connected, a preview until then.

## Review schedule

Reading a post and marking it as learned makes its flashcards due the next day. After that, each card moves along these gaps, in days:

1, 3, 7, 16, 35, 90, 180

- **Right**: the next, longer gap.
- **Partly right**: the same gap again.
- **Wrong**: back to one day.

The gaps are `GAPS` in `app.js`. Extra practice never changes a review date.

## Marking

People type an answer or pick from four options. They never just flip a card and read it.

With AI, an answer is marked by meaning. Without it, `marking.js` looks for keywords and is forgiving on purpose. It accepts other word endings, British and American spelling, common synonyms, typos, unfinished words, and numbers written as words.

If nothing matches, the site doesn't say "wrong". It shows the answer and lets the person say whether they had it. Scenarios list the key ideas and let people tick the ones they put another way.

## Where progress is kept

Progress is one flat list of small documents, each with a name:

| Name | What it holds |
| --- | --- |
| `prefs` | Settings |
| `state-<lesson>` | When a post was learned, and the gap and due date of each of its cards |
| `hist-<lesson>` | Past flashcard answers |
| `try-<time>` | A past scenario answer |
| `paper-<arXiv id>` | A saved paper and its notes |
| `lesson-<id>` | A post written by AI for this person |

It's always kept in the browser first, in `localStorage` under `dendrite`, or `dendrite:<user id>` once signed in. With a backend, each change is also sent there. Changes that couldn't be sent are remembered and sent the next time the site connects.

- Progress made before logging in moves into the account. Where both have something, the account wins.
- Logging out removes that person's progress and AI key from the browser.
- Cards are saved by their position, so **never reorder or remove cards in a published lesson**.

## Inside claude.ai

The same files also run as a claude.ai artifact. There, progress is saved in the artifact's own database and AI runs on the visitor's Claude plan, so `config.js` isn't used. The site notices this by itself.

Progress made inside claude.ai doesn't move to a hosted copy by itself. There's no transfer yet.
