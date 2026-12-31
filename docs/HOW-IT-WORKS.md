# How it works

## Pages

Each page has an address after the `#`, such as `#learn` or `#lesson-attention`. `js/app.js` draws the page that matches, so the server only ever sends one `index.html`.

- **Home**: the network. The Dendrite name at the top left opens it. Parent topics branch into lessons, and lessons into subtopics. A post appears once it has been learned. It's light at first, and turns fully bold once 80% of its flashcards have been answered right, in one round or over several (`boldness` in `js/app.js`, kept as `bold` in the post's state; it never goes down). The same branch is drawn beside the post's quiz, where it grows with each right answer, and on its flashcards, where it turns bold (`drawMini` in `js/network.js`, a small Home drawn from the same tree). At the end of a post the papers are folded under "Explore research papers", then comes the quiz, then the optional lessons with a drawing of the branches they would grow, dotted until learned (`drawFan`). Blue lines to related topics show only for the topic that is pointed at or tapped. The bottom edge of a projector screen runs across the top, above the menu. Clicking it, pulling it down or scrolling up brings the intro video down over the whole page. Scrolling down, or swiping up on a phone, rolls it up again, and so does the end of the video. The video starts by itself two seconds after the screen is down. On someone's first visit the edge bounces until they open it.
- **Learn**: fundamentals first, then the advanced lessons, as a list or a map. Subtopics are optional and sit in a dropdown under their lesson.
- **Dictionary**: a short summary of every post learned.
- **Research**: saved papers by topic, with notes, and a search.
- **Test**: flashcards and real-life scenarios.
- **Account**, the circle with the person's initial, opens a menu: Notifications (flashcards to repeat and the next lesson), Stats and Settings (name, email, reminder emails, dark mode, AI key, log out, delete account).

## The intro video

It fills the whole screen. Up to a quarter can be cropped to fit, so keep anything important in the middle 75% of the width and between 12% and 70% of the height. Subtitles, "Back" and the buttons sit below that. Subtitles come from the `captions` file (.vtt), and the page draws them. `tall` and `tallPoster` name an upright version for phones. Without one, phones show the wide video whole and fill the rest with the colour of its edge.

Replace `media/intro.mp4` (H.264, landscape, under 10 MB) and `media/intro.jpg` (the picture shown while it loads), keeping the names, and `intro-tall.mp4`, `intro-tall.jpg` and `intro.vtt` in the same way. The paths are under `intro` in `js/config.js`. It starts with sound after a click or a pull, and muted after a scroll, because browsers allow sound only after a click or a tap. If `video` is empty or can't load, Home opens on the network.

## Logging in

New visitors can look around without an account. Their progress is kept in their browser. A pop-up asks them to log in once they have done the flashcards of a first post, learned a second post or opened a third one, and from then on they need an account (`mustLogin` in `js/app.js`). When they log in, what they did so far moves into the account.

Someone new is then asked what they'd like to be called, and can add an AI key or skip that. After that they land on Home. A reload later on keeps them on the page they're on.

Without a backend this is a preview. Nobody is really logged in, the email is an example, and the log-in lasts until the browser tab is closed.

## Stats

- **Time** counts while the page is in view and the person did something in the last two minutes. It's also counted per post, and a subtopic's time goes to its main lesson. Choosing the total opens it by topic, with reading, flashcards and scenarios apart. Time from before December 31, 2026 has no such split.
- **Answers right** covers flashcards and scenarios. A partly right flashcard counts as half, and a scenario counts by its score. The chart covers flashcards only: one point for every 10 answers in a row, first tries only, so all points weigh the same. It starts at two full sets and shows the last 12. Answers from before December 31, 2026 have no exact order, so each counts as its day's average.
- **Worth another look** lists the posts where fewer than 70% of flashcard answers were right, lowest first. It counts every graded attempt and needs at least three.

Answers from before the stats existed are included as far as they were kept, which is the latest answer to each flashcard and every scenario. Time from before then isn't known.

## Review schedule

A post counts as learned only when someone passes the quiz at the end of it, with at least 80% right. Its flashcards stay locked until then. They can try as often as they like, and any post can be opened at any time.

- The quiz uses the post's own `quiz` questions (`lessons/basics/quizzes.js`). A post without any uses its flashcards. Up to 10 are asked, in a new order each time. A wrong pick doesn't show the right answer until the quiz is passed.
- **With its own quiz**, a post's flashcards are its six cards, which are new to the person, plus every quiz question they ever missed.
- **Without one**, the flashcards are the questions they missed, or all six if they missed none.
- The number beside Test counts decks with cards due, one deck per post.

On Learn a ring shows how far they are: a third once the post is opened, two thirds once its end has been on screen, full once it's learned.

## Highlights and comments

Selecting text in a post offers Highlight and Comment. They are private and saved in the account. Each one keeps its words and their place in the text (`marks-<lesson>`), so it finds them again if the post is edited. If the words are gone, it stays in the list "My highlights" at the end of the post.

What people write is kept, and they can edit it when they open the post again. "Mark as unlearned", at the end of the post or in its "⋯" menu in the dictionary, takes the post off the network, out of the dictionary and out of the tests and reminder emails. The post starts over: its quiz, flashcards, review dates and progress ring are reset. Their sentences, highlights, past answers and stats are kept.

The flashcards of a learned post come back three times in the week after it: 1, 3 and 6 days later. After that they come back as often as the person chose in Settings: every 2 weeks, every month (unless they change it), every 3 months or never. The site offers that choice once, after a third repeat. A repeat counts once the whole deck is done. If it's done late, the next ones move along.

What's waiting shows as a number beside Test, a dot on the profile circle and a list under Notifications. The days are `REPEATS` and `EVERY` in `js/app.js`, and the reminder emails follow the same rule in `api/_reminder.mjs`.

Each card also keeps a gap and a date of its own (`GAPS`). Those only sort the cards and decide whether one is picked or typed.

"Try again" does a whole deck over with the same questions. It never changes a review date and never makes a branch lighter, but a card they get right there counts for its boldness. The score of each whole round, right at the first try, is kept in `hist-<lesson>` as `rounds`.

## Marking

People type an answer or pick from four options. They never just flip a card and read it.

With AI, an answer is marked by meaning. Without it, `js/marking.js` looks for keywords and is forgiving on purpose. It accepts other word endings, British and American spelling, common synonyms, typos, unfinished words, and numbers written as words.

If nothing matches, the site doesn't say "wrong". It shows the answer and lets the person say whether they had it. Scenarios list the key ideas and let people tick the ones they put another way.

## Updates

On the hosted site, a tab that was left open through an update loads the new version the next time someone changes page.

## Where progress is kept

Progress is one flat list of small documents, each with a name:

| Name | What it holds |
| --- | --- |
| `profile` | The name they chose |
| `state-<lesson>` | When a post was learned, and the gap and due date of each of its cards |
| `hist-<lesson>` | Past flashcard answers |
| `post-<lesson>` | When they opened the post, whether they reached its end, their quiz results and missed questions, and when they last marked it as unlearned (`from`) |
| `marks-<lesson>` | Their highlights and comments |
| `words-<lesson>` | What they wrote about the post in their own words, from before there was a quiz |
| `try-<time>` | A past scenario answer |
| `paper-<arXiv id>` | A saved paper and its notes |
| `log-<month>-<browser>` | Time spent and answers per day, time per post by kind, and each flashcard answer in order. Each browser has its own, so two devices never overwrite each other |
| `reminders` | Whether they want reminder emails, their time zone, and how often flashcards come back after three repeats (`every`, in days) |
| `reminded` | The days of their last three reminder emails |
| `lesson-<id>` | A post written by AI for this person |

It's always kept in the browser first, in `localStorage` under `dendrite`, or `dendrite:<user id>` once signed in. With a backend, each change is also sent there. Changes that couldn't be sent are remembered and sent the next time the site connects.

- Progress made before logging in moves into the account. Where both have something, the account wins.
- Logging out removes that person's progress and AI key from the browser.
- A log-in is shared by the Dendrite tabs that are open, and ends when the last one closes or after an hour without activity (`js/backend.js`). "Keep me logged in on this device" turns both off. Whatever hadn't been saved yet waits in the browser for the same person. A phone can also drop a page it keeps in the background, which counts as closing it.
- Cards are saved by their position, so **never reorder or remove cards in a published lesson**.

## Inside claude.ai

The same files also run as a claude.ai artifact. There, progress is saved in the artifact's own database and AI runs on the visitor's Claude plan, so only the `intro` part of `js/config.js` is used. The site notices this by itself.

Progress made inside claude.ai doesn't move to a hosted copy by itself. There's no transfer yet.
