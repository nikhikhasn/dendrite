# Writing lessons

The lessons are plain JavaScript in the `lessons` folder. `index.html` loads `lessons/lessons.js` first, then the others.

| File | What it holds |
| --- | --- |
| `lessons/lessons.js` | The advanced lessons, and `TOPICS`, the suggestions for new ones |
| `lessons/basics/foundations.js`, `learning-methods.js` | The fundamentals (`basics: true`), shown first on the site |
| `lessons/basics/subtopics-1.js` to `subtopics-4.js` | Three optional posts under each fundamentals lesson |
| `lessons/advanced/parent-topics.js` | One post for each of the other parent topics (`hub: true`) |
| Other files in `lessons/advanced` | Optional posts under one advanced lesson each |

## The shape of a post

```js
{
  id: "attention",                 // never change it: progress is saved under this name
  title: "Attention", short: "Attention", track: "Foundations",
  parent: "Transformers",          // the parent topic. Each one needs its own post
  rel: ["kv-cache", "moe"],        // related posts, drawn as links in the network
  needs: ["embeddings"],           // optional: what to read first
  subs: ["Query, key, value", …],  // subtopic names, in the order of their posts
  fig: "Queries, keys and values", // optional: the section a figure follows (js/figures.js)
  summary: "…", intro: "…",
  sections: [{ h: "Heading", p: ["Paragraph", …], f: "formula", c: "code", a: ["Paragraph after the code"] }],
  uses: [{ h: "…", p: "…" }],
  cases: [C("Company", "What it did", "https://…", "Page title")],
  research: [L("Paper", "https://arxiv.org/abs/…", "Why it matters")],
  links: [L("Page", "https://…", "Why it's useful")],
  cards: [Q("Question", "Full answer", ["Right option", "Wrong", "Wrong", "Wrong"], ["word|other word", "second idea"])],
  scenarios: [{ q: "A real situation", points: [P("Key idea", "signal word", "another")], model: "A model answer" }]
}
```

`C`, `L`, `Q`, `P` and `M` (a benchmark) are small helpers at the top of `lessons/lessons.js`. Text can use `**bold**` and `` `code` ``.

## Adding a post

- **A main lesson**: add a block to `lessons/lessons.js`. If its parent topic is new, also write a post for that topic in `lessons/advanced/parent-topics.js`.
- **A subtopic**: call `POST("attention", 0, { … })`. The first value is the lesson's id, and the second is the place of the subtopic in its `subs`, counted from 0. A new file also needs a `<script>` line in `index.html`, after `lessons/lessons.js`.

## What makes a good post

- Start from a concrete problem, and work through one example with real numbers.
- Run every code sample, and check that the text says what the code prints.
- Name a real company that uses the idea, with a link to its own account of it.
- Add papers, and benchmarks where they matter. Open every link.
- Flashcards need four options of about the same length. The wrong ones should be mistakes people really make. The right one comes first, and the page shuffles them.
- Give each card and scenario generous keywords, since they do the marking when there's no AI.
- Add new cards at the end. Never reorder existing ones.
- The quiz at the end of a post has its own questions in `quiz: [{ q, o, a }]`: the question, four options with the right one first, and a short explanation. Those for the Fundamentals are in `lessons/basics/quizzes.js`. They mustn't repeat a flashcard. A post without `quiz` uses its flashcards. Here, too, new ones go at the end.
