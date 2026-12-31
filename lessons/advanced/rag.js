/* Optional posts on each subtopic of the RAG lesson. */
POST("rag", 0, {
  id: "private-and-fresh-knowledge", title: "Giving a model private and fresh knowledge", short: "Fresh knowledge", rel: ["fine-tuning-or-rag"],
  subs: ["What the weights know", "Why look-up beats training", "Freshness", "Who may see what", "Conflicts with the weights", "Parametric memory"],
  summary: "A model knows what was in its training data, up to a certain date, and nothing about your company. Retrieval hands it the missing pages at the moment of the question.",
  intro: "Ask a language model how many holidays you get in your first year. It will give you a friendly, confident answer about companies in general. It has never seen your staff handbook, and it won't always tell you so. There are two ways to close that gap: teach the model, or hand it the page.",
  sections: [
    { h: "What lives in the weights", p: [
      "During training, a model reads trillions of words and adjusts its weights to predict them. Facts end up spread over billions of numbers. Things repeated thousands of times, such as the capital of France, are stored firmly. Things mentioned once or twice are blurred or lost.",
      "This is called **parametric** knowledge. It has three limits. It stops at a cut-off date. It holds nothing private. And it has no source: the model can't say where a fact came from, because it doesn't know."] },
    { h: "Two ways to add knowledge", p: [
      "You could fine-tune the model on your documents. It sounds natural and usually disappoints. One paper compared both approaches on facts the model had never seen, and retrieval won clearly. Fine-tuning needs many different wordings of a fact before it sticks, and even then the model may mix it up with others.",
      "Or you leave the weights alone and put the right text into the prompt. The model now has to read, not remember, and reading is what it does best. That's retrieval-augmented generation, or **RAG**."] },
    { h: "A worked example: the cost of a change", p: [
      "Your returns policy changes from 30 to 60 days. With fine-tuning, you write perhaps 200 new examples, train again, test the model again and roll it out. That's days of work, and the old answer may still be in there somewhere.",
      "With RAG, someone edits one page of 400 tokens. Embedding it again costs a fraction of a cent and takes less than a second. The next customer gets the right answer, with a link to the page. If your facts change 20 times a week, only one of these is possible at all."],
      c: `pages = {"returns": ("You can return items within 60 days.", "2027-01-03", {"public"}),
         "salaries": ("Pay bands for level 4 ...", "2026-11-20", {"hr"})}

def lookup(found, user_groups):
    """Only pass on pages this user may read, and always say how old they are."""
    out = []
    for name in found:
        text, updated, readers = pages[name]
        if readers & user_groups:
            out.append(f"[{name}, updated {updated}] {text}")
    return out

print(lookup(["returns", "salaries"], {"public"}))` },
    { h: "Fresh is a promise you have to keep", p: [
      "RAG can be up to date. Whether it is depends on your pipeline. If the index is rebuilt each night, an answer can be up to a day old. For a handbook that's fine. For stock levels it isn't, and there you should ask the database directly instead of searching text.",
      "Store the date with each passage and show it to the model. Two versions of a policy often sit in the index together, and without dates the model can't tell which one counts. Better still, remove old versions, or mark them so that search ignores them."] },
    { h: "Who may see what", p: [
      "With private data comes the question of access. Suppose the index contains salary tables, and an employee asks what their manager earns. If the search finds the page, the model will happily quote it. Telling the model in the prompt to keep secrets is not protection.",
      "The rule is simple: check rights **before** the text reaches the model. Save for each passage who may read it, and filter the search by the person asking. What isn't in the prompt can't leak out of it."] },
    { h: "When the page and the memory disagree", p: [
      "Sometimes the retrieved text contradicts what the model learned. Your product has been renamed, but the old name was all over the internet. Usually the model follows the page, but not always, above all when its memory is strong.",
      "You can help. Say in the prompt that the passages take priority over what it knows. Ask for a quotation. And allow the answer “the documents don't say”. Without that way out, a model tends to fill the gap from memory, and that's exactly the invented answer you wanted to avoid."] },
    { h: "What people get wrong", p: [
      "**“RAG stops the model from making things up.”** It makes it less likely. If the search brings the wrong page, or none, the model can still invent an answer.",
      "**“The model learns from the documents.”** It doesn't. After the answer, they're gone. The next question starts from zero.",
      "**“We need our own model for our own data.”** Nearly always, you need a good search over your data and a standard model."] },
    { h: "When this matters in your work", p: [
      "Ask of each fact: how often does it change, who may see it, and must I show where it came from? If the answer to any of these is a strong one, the fact belongs outside the model. Keep fine-tuning for behaviour, such as tone, format or a narrow skill.",
      "In an interview, explain the difference between knowledge in the weights and knowledge in the prompt, and name the access check without being asked. Many people forget it."] }],
  uses: [
    { h: "Internal help desks", p: "Staff ask in plain language and get an answer from the current handbook, with a link." },
    { h: "Advice with sources", p: "In banking, health and law, an answer without a source is of little use. Retrieval supplies the source." }],
  cases: [C("Morgan Stanley", "Morgan Stanley's financial advisers need answers from a library of about 100,000 documents that changes all the time and isn't public. The bank built an assistant that finds the relevant pages and answers from them. Each version was tested on sample questions graded by advisers, with daily checks for errors. The company reports that more than 98% of adviser teams use it, and that access to its documents rose from 20% to 80%.", "https://openai.com/index/morgan-stanley/", "OpenAI: Morgan Stanley uses AI evals to shape the future of financial services")],
  bench: { p: "Few public tests change with the news. This one does.", rows: [M("FreshQA", "Questions whose answers change, and questions built on a false premise", "Updated over time. A good model for a test of your own", "https://arxiv.org/abs/2310.03214")] },
  research: [
    L("Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks", "https://arxiv.org/abs/2005.11401", "The paper that gave RAG its name and compared memory in the weights with memory in an index."),
    L("REALM", "https://arxiv.org/abs/2002.08909", "Taught a model to look things up during pre-training. It gained 4 to 16 points on open questions."),
    L("RETRO", "https://arxiv.org/abs/2112.04426", "With a store of 2 trillion tokens to look things up in, a model matched rivals with 25 times more weights."),
    L("Fine-Tuning or Retrieval?", "https://arxiv.org/abs/2312.05934", "A direct comparison. Retrieval beat fine-tuning for adding facts, both old and new."),
    L("FreshLLMs", "https://arxiv.org/abs/2310.03214", "Shows how badly models do on recent facts, and how much search results in the prompt help.")],
  links: [],
  cards: [
    Q("Why is fine-tuning a weak way to add facts?", "Facts stick only after many varied repetitions, blur with others, and must be retrained when they change.", ["Facts need many repetitions to stick, and change means retraining", "Facts are removed again when the model is compressed", "Facts can only be stored in the first layers of a model", "Facts take up space that is reserved for the prompt"], ["repe|many|stick|blur|vari|retrain|change|forget|unreliable"]),
    Q("Where should you enforce who may read a document in RAG?", "In the search, before any text reaches the model.", ["In the search, before the text reaches the model", "In the prompt, by telling the model to keep it secret", "In the answer, by removing private words afterwards", "In the training data, by leaving secrets out"], ["before|search|retriev|filter|index"]),
    Q("What does the model remember of a retrieved page after it has answered?", "Nothing. Its weights don't change, so the next question starts from zero.", ["Nothing, because the weights don't change", "A short summary, stored in its weights", "The facts, but not where they came from", "Everything, until the index is rebuilt"], ["nothing|no|zero|forget|none"]),
    Q("Your index is rebuilt nightly. A customer asks if an item is in stock. What should you do?", "Ask the stock database directly. A nightly index can be a day old.", ["Query the stock database directly", "Search the index with a larger k", "Fine-tune the model on stock levels", "Tell the model today's date in the prompt"], ["database|direct|live|api|tool|system"]),
    Q("Why should each passage carry its date?", "So the model can tell which of two conflicting versions is current.", ["To tell which of two versions is current", "To let the model learn when it was trained", "To make the vector of the passage unique", "To sort passages by length in the prompt"], ["version|current|conflict|new|old|latest|recent"]),
    Q("What is parametric knowledge?", "What a model holds in its weights from training, with no source and a cut-off date.", ["What a model stored in its weights in training", "What a model finds in the prompt at run time", "What a model looks up in a vector index", "What a model is told in the system prompt"], ["weight|train|inside|parameter"])],
  scenarios: [
    { q: "An insurer wants an assistant that answers staff questions about 3,000 policy documents. About 50 change each month. A consultant offers to train “your own insurance model” on them for a large fee. What do you advise?",
      points: [P("The facts change too often to put them in the weights", "change", "month", "retrain", "outdated"), P("Use retrieval, so an edit to a page takes effect at once", "retriev", "rag", "search", "look up"), P("Staff need to see the source and date", "source", "cite", "link", "date"), P("Filter by access rights, and keep fine-tuning for style if needed", "access", "rights", "permission", "style", "tone")],
      model: "I'd turn the offer down. Training is a poor way to store facts, and with 50 changes a month the model would be out of date before it's finished. I'd keep a standard model and build a good search over the policies. When someone edits a page, the next answer uses it, with a link and a date so that staff can check. Rights are enforced in the search, before the model sees any text. If the tone still isn't right, a small fine-tune can follow later." },
    { q: "Your company assistant tells an intern the bonus of a director. The document was in the search index because “the model has instructions to be discreet”. What went wrong, and how do you fix it for good?",
      points: [P("An instruction in the prompt isn't access control", "instruction", "prompt", "not a control", "not protection", "isn't"), P("The search returned text that this user may not read", "search", "returned", "retriev", "index"), P("Store permissions with each passage and filter by user", "permission", "filter", "rights", "access"), P("Check past logs and test with accounts of different roles", "log", "audit", "test", "role")],
      model: "The mistake was to rely on an instruction. Once the text is in the prompt, someone will get it out. The search should never have returned that page to an intern. I'd take confidential folders out of the index today. Then I'd copy each document's permissions onto its passages and filter every search by the person asking. Changes in rights must reach the index quickly. I'd check the logs for other leaks and add tests that ask for secrets from accounts with different roles." }]
});
POST("rag", 1, {
  id: "debugging-rag", title: "Debugging a RAG system", short: "Debugging RAG", rel: ["error-analysis"],
  subs: ["Look at what was retrieved", "A map of failures", "Sufficient context", "Swap-in test", "Retrieval in stages", "Fix in order"],
  summary: "When a RAG answer is wrong, look at the retrieved passages first. If the answer isn't in them, the search failed. If it is, the model failed. The two need different repairs.",
  intro: "A user reports a wrong answer. The team changes the prompt. The next day there's another one, and someone suggests a bigger model. A week later nothing is better, because the right page was never found in the first place. Most of the time lost on RAG systems is lost this way, by repairing the wrong half.",
  sections: [
    { h: "The first question", p: [
      "For each wrong answer, ask one thing before all others: was the information needed in the text that the model received? You don't need a tool for that. Print the passages and read them.",
      "If it wasn't there, no prompt can help. It's a **search problem**. If it was there and the answer is still wrong, it's a **generation problem**. This one split saves more time than any framework."] },
    { h: "Where things break", p: [
      "Follow the path of a fact from the document to the answer. It may never have been in the collection. It may have been lost when a PDF was read, a common fate of tables. It may have been cut in two by chunking. The search may have missed it, or ranked it 14th when you only pass on 5.",
      "Then come the failures in the model. It gets the passage but overlooks it among many others. It mixes two passages. It answers in the wrong format, or with half of a list. Each of these has its own repair, so name the step before you change anything."] },
    { h: "A worked example: 100 failures", p: [
      "You collect 100 wrong answers and sort them. In 12 cases the document isn't in the collection. In 9 the text was damaged on import. In 41 the passage exists but wasn't in the top 5, though in 30 of those it was in the top 50. In 38 the right passage was in the prompt and the answer was still wrong.",
      "Now the plan writes itself. The largest group you can fix cheaply is the 30: the search finds them but ranks them too low, so add a reranker. A better prompt can at best fix 38. A new embedding model may help with 11. And 21 need work on the documents, which nobody had thought about."],
      c: `from collections import Counter

def diagnose(gold, collection, ranked, k=5, deep=50):
    """gold: id of the passage that holds the answer. ranked: ids in search order."""
    if gold not in collection:      return "missing or damaged document"
    if gold in ranked[:k]:          return "generation: it was in the prompt"
    if gold in ranked[:deep]:       return "ranking: found, but too low"
    return "search: not found at all"

collection = {"a", "b", "c", "d"}
cases = [("a", ["a", "b"]), ("b", ["x"] * 9 + ["b"]), ("c", ["x"] * 50), ("z", ["a"])]
print(Counter(diagnose(g, collection, r) for g, r in cases))` },
    { h: "The swap-in test", p: [
      "There's a neat way to separate the two halves. Take a failed question and put the correct passage into the prompt by hand. If the answer is now right, the search is to blame. If it's still wrong, the problem is the model or the prompt.",
      "Do it for 50 failures and you know how good your system could be with a perfect search. That's your ceiling. If it's 95% and you're at 70%, work on search. If it's 75% and you're at 70%, search is nearly done and the other half needs you."] },
    { h: "Enough context or not?", p: [
      "Between “the passage is there” and “it isn't” lies a grey area: the text is related, but doesn't contain the full answer. Google researchers call the good case **sufficient context**. They found that strong models usually answer well when it's sufficient. When it isn't, they often give a wrong answer instead of admitting it.",
      "So related but incomplete text is dangerous. It makes the model feel sure. Allow it to say that the documents don't answer the question, test that it does so, and count those cases apart from wrong answers."] },
    { h: "Repair in this order", p: [
      "Start at the beginning of the path. First the documents: are they there, readable and current? Then chunks: does one hold a complete thought? Then search: add keywords, then a reranker. Only then the prompt, and last the model.",
      "Change one thing at a time and run the same test questions after each step. Two changes at once can cancel out, and you'll learn nothing from either."] },
    { h: "What people get wrong", p: [
      "**“Let's take more passages, just to be safe.”** It lifts the chance that the right one is there and lowers the chance that the model uses it. Measure both.",
      "**“We'll test it before launch, then it's done.”** People ask things you didn't expect. A study of three real systems concluded that a RAG system can only be validated in operation, and that it gets robust over time.",
      "**“The model hallucinated.”** Maybe. But first check whether the passage said so. Old and wrong documents are quoted faithfully too."] },
    { h: "When this matters in your work", p: [
      "Log everything from day one: the question, the rewritten query, the ids and ranks of passages, the final prompt and the answer. Without that, you can't debug anything after the fact.",
      "In an interview you may be asked, “Your RAG bot gives wrong answers. What do you do?” Don't start with solutions. Start with 50 failures and the question of whether the answer was in the prompt."] }],
  uses: [
    { h: "Weekly quality review", p: "Teams sort the week's failures by the step that caused them, and work on the largest pile." },
    { h: "Choosing where to spend", p: "The split shows whether money should go to clean documents, better search or a stronger model." }],
  cases: [C("Uber", "Uber's on-call assistant Genie gave weak answers about security policies. The team tested it on more than 100 real questions with expert answers and traced the failures. One big cause was at the very start: tables in PDFs fell apart when they were read. They moved the documents to a cleaner format, kept tables whole, added summaries and keywords, and combined vector with keyword search. Acceptable answers rose by 27% and wrong advice fell by 60%, both relative to before.", "https://www.uber.com/blog/enhanced-agentic-rag/", "Uber: Enhanced Agentic-RAG")],
  bench: { p: "For debugging, use tools that score both halves.", rows: [M("RAGChecker", "Errors of search and of generation, claim by claim", "A framework more than a leaderboard. Agrees better with people than earlier metrics", "https://arxiv.org/abs/2408.08067")] },
  research: [
    L("Seven Failure Points When Engineering a RAG System", "https://arxiv.org/abs/2401.05856", "Lessons from three real systems, with a list of where they broke."),
    L("Sufficient Context", "https://arxiv.org/abs/2411.06037", "Sorts questions by whether the passages contain enough to answer, and shows how models behave when they don't."),
    L("RAGChecker", "https://arxiv.org/abs/2408.08067", "Breaks answers into claims to find out which half caused each error."),
    L("ARES", "https://arxiv.org/abs/2311.09476", "Trains small judges on synthetic data to score search and answers, with only a few hundred human labels.")],
  links: [],
  cards: [
    Q("A RAG answer is wrong. What do you check first?", "Whether the information needed was in the passages the model received.", ["Whether the answer was in the passages it received", "Whether the model is the newest one available", "Whether the prompt tells the model to be accurate", "Whether the user's question was spelled correctly"], ["passage|retriev|context|chunk|document|received"]),
    Q("You put the correct passage into the prompt by hand and the answer becomes right. What does that prove?", "The search is to blame, since the model can answer when it has the passage.", ["The search is at fault, not the model", "The model is at fault, not the search", "The prompt is too long for the model", "The passage was cut in the wrong place"], ["search|retriev"]),
    Q("The right passage is usually ranked between 6 and 50, and you pass on 5. What is the best first fix?", "Add a reranker, because the search finds it but ranks it too low.", ["Add a reranker to the search results", "Rewrite the prompt with clearer rules", "Switch to a larger language model", "Import all the documents again"], ["rerank|re-rank|rank|cross-encoder"]),
    Q("Why is related but incomplete context dangerous?", "It makes a strong model confident, so it answers wrongly instead of saying it doesn't know.", ["The model answers with confidence instead of declining", "The model refuses to answer even simple questions", "The model takes much longer to write its answer", "The model ignores the passages and uses its memory"], ["confiden|sure|wrong|instead|declin|admit|abstain|refus|don't know"]),
    Q("What does a test with perfect passages tell you?", "The ceiling: how good the system could be if search never failed.", ["How good the system could get with perfect search", "How many documents are missing from the collection", "How fast the search is when nobody uses it", "How often users will ask the same question"], ["ceiling|perfect|best|limit|maximum|could|upper"]),
    Q("In what order should you repair a RAG system?", "Documents, chunks, search, prompt, model: along the path that the information takes.", ["Documents, chunks, search, prompt, model", "Model, prompt, search, chunks, documents", "Prompt, model, documents, chunks, search", "Search, model, prompt, documents, chunks"], ["document|data|source|begin|start"])],
  scenarios: [
    { q: "A bank's assistant answers 72% of test questions correctly. Management will pay for one improvement: a larger model or better search. You have a week to give advice. How do you find out?",
      points: [P("Take the failures and check whether the answer was in the passages", "failure", "passage", "wrong answers", "check"), P("Test with the right passages put in by hand to find the ceiling", "by hand", "ceiling", "perfect", "correct passage"), P("Try the larger model on the same prompts to see its gain", "larger model", "same prompt", "compare"), P("Recommend the side with the larger gap", "gap", "recommend", "invest", "larger gain", "spend", "makes the case", "make the case")],
      model: "I'd let the failures decide. First, I'd read 100 wrong answers and note whether the right passage was in the prompt. Then I'd rerun the test with the correct passages put in by hand. If that lifts us from 72% to over 90%, the search is holding us back and deserves the money. If it stays near 75%, search is fine. I'd also run the larger model on the same prompts, which costs one afternoon. The two numbers side by side make the case." },
    { q: "Since a new batch of 2,000 scanned PDFs was added, your assistant gives odd answers about prices. The search finds the right pages. The model quotes them, but the numbers are wrong. Where do you look?",
      points: [P("The text may have been damaged when the scans were read", "scan", "ocr", "damaged", "import", "read"), P("Tables lose their rows and columns", "table", "column", "row"), P("Compare the stored text with the original page", "compare", "original", "stored text", "side by side"), P("Fix the import, load the batch again and add a check", "fix", "import", "again", "check", "test")],
      model: "The search and the model both seem to do their job: the right page is found and quoted. So the text we stored is probably wrong. I'd open ten of these pages and compare the stored text with the scan. My bet is that tables fell apart when they were read, so that prices moved next to the wrong product. The fix is a better reader for tables, or saving each row with its headings, and loading the batch again. Then I'd add a check that compares sample prices after each import." }]
});
POST("rag", 2, {
  id: "chunking", title: "Chunking documents", short: "Chunking", rel: ["vector-representation"],
  subs: ["Why cut at all", "Size trade-off", "Overlap", "Follow the structure", "Small to search, large to read", "Adding context"],
  summary: "Before documents can be searched, they are cut into pieces. Where you cut decides what can be found, and a bad cut can't be repaired later.",
  intro: "A contract says on page 12: “This does not apply to customers in Norway.” Your system cut the page just before that sentence. Now one piece describes a rule, and another says that something doesn't apply to Norway, without saying what. Both are useless. The information was there, and your knife destroyed it.",
  sections: [
    { h: "Why cut at all?", p: [
      "Embedding models return one vector per text. The more a text contains, the more that vector becomes an average of everything. A 30-page manual ends up as “something about a washing machine”. A paragraph on error E3 can be found.",
      "There's a second reason. You pay for each token you put into the prompt, and the more irrelevant text there is, the harder it is for the model to find the point. Small pieces let you hand over just what's needed."] },
    { h: "Too small, too large", p: [
      "Small chunks give sharp vectors but lose their surroundings. “It must be replaced every six months.” What must? Large chunks keep the surroundings but blur the vector and waste space.",
      "Many teams start at 300 to 500 tokens, about one or two paragraphs. That's a starting point, not a law. Short facts such as FAQs do well with less. Long arguments, as in legal texts, need more. The question to ask is always the same: could a person understand this piece on its own?"] },
    { h: "A worked example: counting the cost", p: [
      "A handbook has 100,000 tokens. With chunks of 400 tokens and no overlap, you get 250 pieces. If you pass on the best 5, the model reads 2,000 tokens for each question.",
      "Now add an **overlap** of 80 tokens, so that each piece repeats the end of the one before. Each step moves only 320 tokens forward, and you get 313 pieces, 25% more to store. In return, a sentence at the edge appears whole in at least one of them. An overlap of 10 to 20% is common. It's a cheap insurance, not a cure for bad cuts."],
      c: `def chunk(tokens, size=400, overlap=80):
    step = size - overlap
    last = max(len(tokens) - overlap, 1)
    return [tokens[i:i + size] for i in range(0, last, step)]

def by_heading(markdown, limit=2_000):
    """Cut at headings, and repeat the heading path in each piece."""
    pieces, title = [], ""
    for block in markdown.split("\\n\\n"):
        if block.startswith("#"):
            title = block.lstrip("# ")
        elif pieces and pieces[-1][0] == title and len(pieces[-1][1]) + len(block) < limit:
            pieces[-1][1] += "\\n\\n" + block
        else:
            pieces.append([title, block])
    return [f"{t}: {b}" for t, b in pieces]

print(len(chunk(range(100_000), overlap=0)), len(chunk(range(100_000))))
print(by_heading("# Returns\\n\\n60 days.\\n\\nNot for food.\\n\\n# Delivery\\n\\n2 days."))` },
    { h: "Follow the structure", p: [
      "The author has already cut the text for you, with headings, paragraphs, list items and table rows. Use those borders before you count tokens. Cut at headings, and split further only if a section is too long.",
      "Some things must never be cut. A table without its header row is just numbers. Half a function doesn't run. A list item needs the sentence that introduces the list. Handle tables and code separately, and repeat the header with each part."] },
    { h: "Search small, read large", p: [
      "You don't have to choose one size for both jobs. Search on small, sharp pieces, and then hand the model the larger section they come from. This is often called **parent-child** retrieval, and it's one of the simplest gains you can have.",
      "You can also go the other way and build upwards. **RAPTOR** groups pieces and summarises them, then summarises the summaries. A question about a detail finds a leaf. A question about the whole finds a summary."] },
    { h: "Give each piece its context", p: [
      "A piece that says “revenue grew by 3%” needs to know which company and which quarter. The simple method is to put the document title and the heading path in front of each piece. It costs nothing and often helps a lot.",
      "More elaborate: a language model writes one or two sentences of context for each piece. Or **late chunking**: the model reads the whole document first, so that every token knows its surroundings, and only then are the vectors averaged piece by piece."] },
    { h: "Do clever cuts pay off?", p: [
      "**Semantic chunking** cuts where the topic changes, measured with embeddings. It sounds better than counting tokens. A study that compared them found that the gains were inconsistent and often too small to justify the cost, and on real documents fixed sizes often did as well or better.",
      "So go step by step. Start with headings and a size limit. Add titles. Then test whether anything more complicated earns its keep on your questions."] },
    { h: "What people get wrong", p: [
      "**“There's a best chunk size.”** There's a best size for your documents and your questions. Try three and measure recall.",
      "**“Models read a million tokens now, so chunking is over.”** You still have to find the right place among a million documents, and pay for what you read.",
      "**“Chunking is a detail.”** It's the one step whose errors no later step can repair. Read 30 random pieces yourself. It takes ten minutes and nearly always shows a problem."] }],
  uses: [
    { h: "Manuals and policies", p: "Cutting at headings and keeping the path, such as “Washing machine > Errors > E3”, makes each piece clear by itself." },
    { h: "Code search", p: "Pieces follow functions and classes, with the file name and imports added." }],
  cases: [C("Dropbox", "Dropbox Dash searches all the apps a company uses. Instead of cutting every document in advance, it first finds the right documents with a classic keyword index and cuts them into pieces only when a question comes in, so just the relevant sections are pulled out. A larger embedding model then sorts the pieces again. Dropbox says that over 95% of queries finish this step in under 1 to 2 seconds, which leaves time to write the answer.", "https://dropbox.tech/machine-learning/building-dash-rag-multi-step-ai-agents-business-users", "Dropbox: Building Dash")],
  research: [
    L("Dense X Retrieval", "https://arxiv.org/abs/2312.06648", "Compares sizes and finds that very small units, single statements, are found best."),
    L("RAPTOR", "https://arxiv.org/abs/2401.18059", "Builds a tree of summaries over the pieces, so that search works for details and for the big picture."),
    L("Late Chunking", "https://arxiv.org/abs/2409.04701", "Embeds the whole text first and cuts afterwards, so that each piece keeps its context."),
    L("Is Semantic Chunking Worth the Computational Cost?", "https://arxiv.org/abs/2410.13070", "A sober comparison. Simple fixed sizes often do just as well.")],
  links: [],
  cards: [
    Q("Why not embed a whole 30-page document as one vector?", "The vector becomes an average of everything, so no single detail can be found.", ["The vector becomes a blur of all its topics", "The vector becomes too long to be stored", "The vector can't be compared with a short query", "The vector loses the order of the pages"], ["blur|average|everything|detail|vague|many topics|all its"]),
    Q("What is the point of overlap between chunks?", "A sentence at the border appears whole in at least one of the two pieces.", ["Text at a border stays whole in one of them", "Text that is repeated gets a higher score", "Text can be put back together without gaps", "Text is stored twice in case one copy is lost"], ["whole|border|edge|cut|complete|boundary|split"]),
    Q("What is parent-child retrieval?", "You search on small pieces, and give the model the larger section they belong to.", ["Search small pieces, then pass on the larger section", "Search the summaries, then pass on the shortest one", "Search the oldest version, then pass on the newest", "Search the title first, then pass on the first page"], ["small", "large|section|parent|bigger|full"]),
    Q("A chunk says “It must be replaced every six months.” What cheap step would have saved it?", "Putting the document title and heading path in front of each chunk.", ["Adding the title and headings to each chunk", "Adding more dimensions to the embedding", "Adding the page number to each chunk", "Adding a reranker after the search"], ["title|heading|context|header"]),
    Q("How do you keep a table usable when it has to be split?", "Repeat the header row with each part.", ["Repeat the header row with every part", "Turn each column into its own chunk", "Store it as an image without any text", "Put only the first ten rows in the index"], ["header|heading|column name|repeat"]),
    Q("What did research find about semantic chunking?", "Its gains over fixed sizes are inconsistent and often don't justify the cost.", ["Its gains are uneven and often not worth the cost", "It beats fixed sizes on every kind of document", "It works only with very large language models", "It makes overlap and headings unnecessary"], ["inconsist|uneven|not worth|small|cost|mixed|no better|justify"])],
  scenarios: [
    { q: "A software firm's help bot answers simple questions well. For questions such as “What are the limits of the free plan?” it gives numbers from the wrong plan. The limits are in one large table with a column for each plan. What's going on, and what do you do?",
      points: [P("The table was split or flattened, so numbers lost their headings", "table", "header", "column", "heading", "split"), P("Turn each row or plan into a statement that is complete by itself", "row", "sentence", "statement", "each plan", "complete"), P("Repeat headings and title with each piece", "repeat", "title", "heading"), P("Test with questions about each plan", "test", "question", "check")],
      model: "The table is probably cut by length, so a piece holds rows of numbers without the names of the plans. The model then has to guess which column is which. I'd treat tables separately. For each plan, I'd write one piece in words: “Free plan: 3 projects, 1 GB of storage”, with the page title in front. Then a search for “free plan” finds it, and the numbers can't be mixed up. I'd test with a few questions for each plan and read the pieces of other tables too." },
    { q: "A team has spent three weeks on a clever chunking method that uses a language model for each document. Costs are high, and nobody knows if answers are better. You take over. What do you do in your first week?",
      points: [P("Build a small test set with questions and the passages that answer them", "test set", "questions", "50", "100", "gold"), P("Compare with a simple baseline: headings plus a size limit", "baseline", "simple", "heading", "fixed"), P("Measure recall and cost for each", "recall", "measure", "cost"), P("Keep the complex method only if it clearly wins", "only if", "keep", "drop", "clearly", "worth")],
      model: "First I'd make it measurable: 100 real questions, each with the passage that answers it. Then I'd build the plainest version in a day: cut at headings, limit the size, put the title in front. I'd run both and compare how often the right passage is in the top 5, and what each costs per document. If the clever method is only a point or two better, I'd drop it. If it wins on certain documents, I'd use it for those alone." }]
});
POST("rag", 3, {
  id: "rag-metrics", title: "Measuring RAG: recall and faithfulness", short: "RAG metrics", rel: ["judge-graders", "evals"],
  subs: ["Recall@k", "Precision and rank", "Faithfulness", "Faithful isn't correct", "Answer relevance", "Declining to answer"],
  summary: "A RAG system has two halves, so it needs two kinds of score. Recall@k asks whether the right passage was found. Faithfulness asks whether the answer sticks to it.",
  intro: "“Our bot is 80% accurate.” It sounds useful and tells you nothing about what to do next. Is the search missing pages? Is the model adding things? A single score for the whole system is like a car whose only warning light says “problem”. You want one for the brakes and one for the engine.",
  sections: [
    { h: "Did we find it? Recall@k", p: [
      "**Recall@k** is the share of questions for which the right passage is among the first k results. If k is 5 and the right passage is there for 42 of 50 questions, recall@5 is 84%.",
      "It's the ceiling for the whole system. In the other 16%, the model never gets to see the answer. Use the k that you really pass on to the model: a good recall@20 is no help if you only hand over 5. If a question needs several passages, count the share of them that was found."],
      f: "recall@k = right passages in the top k ÷ all right passages" },
    { h: "Did we find it early? Rank", p: [
      "Recall doesn't care about order. Place 1 and place 5 count the same. **MRR**, the mean reciprocal rank, does care: 1 for first place, 1/2 for second, 1/5 for fifth, averaged over all questions. **Precision@k** asks how much of what you passed on was useful.",
      "Use recall to see whether the search finds things, and MRR to see whether a reranker sorts them well."] },
    { h: "A worked example", p: [
      "Four questions, k = 3. The right passage comes at place 1, at place 3, not at all, and at place 2. Recall@3 is 3 out of 4, so 75%. MRR is (1 + 1/3 + 0 + 1/2) ÷ 4, about 0.46.",
      "You add a reranker, and the places become 1, 1, none and 1. Recall@3 is still 75%, because a reranker can't find anything new. MRR rises to 0.75. Look at recall alone and you'd say that the reranker was useless."],
      c: `def recall_at_k(ranks, k):
    return sum(r is not None and r <= k for r in ranks) / len(ranks)

def mrr(ranks):
    return sum(1 / r for r in ranks if r) / len(ranks)

before, after = [1, 3, None, 2], [1, 1, None, 1]
for name, r in (("before", before), ("after", after)):
    print(name, recall_at_k(r, 3), round(mrr(r), 2))

claims = [("60 days to return", True), ("free of charge", False), ("needs a receipt", True)]
print("faithfulness", round(sum(ok for _, ok in claims) / len(claims), 2))` },
    { h: "Did we stick to it? Faithfulness", p: [
      "**Faithfulness**, also called groundedness, asks whether each statement in the answer is supported by the passages. You split the answer into single claims and check them one by one. If the answer says “60 days, free of charge, with a receipt”, and the passages don't mention any charge, 2 of 3 claims are supported: 67%.",
      "Splitting matters. A long answer with one invented detail looks fine as a whole, and it's the detail that gets you into trouble. In practice, a language model does both the splitting and the checking. Compare its verdicts with your own on 50 answers before you trust it."] },
    { h: "Faithful isn't the same as correct", p: [
      "An answer can be fully faithful and still wrong, because the passage was out of date. It can also be correct but unfaithful, if the model answered from memory and happened to be right. The second case looks harmless. It isn't: next time the memory will be wrong, and no source will warn you.",
      "So you need a third score, **correctness**, compared with a known answer. And a fourth question is worth asking: does the answer address what was asked? “Our returns policy is very generous” is faithful, true and useless."] },
    { h: "Saying “I don't know”", p: [
      "Put questions into your test that your documents can't answer. A good system declines. Many answer anyway, and if you never test for it you'll hear about it from customers.",
      "Report both sides: how often it declines when it should, and how often it declines although the answer was there. Pushing one down tends to push the other up. The right balance depends on what a wrong answer costs you."] },
    { h: "What people get wrong", p: [
      "**“Faithfulness of 95% is great.”** With five claims per answer, about a quarter of the answers would contain at least one unsupported claim. Look at the share of answers without any error, too.",
      "**“It has citations, so it's grounded.”** A link proves nothing. Check that the page behind it supports the sentence.",
      "**“A tool will give us the metrics.”** Tools compute numbers from test questions. Writing questions that match real use is your job, and it matters more."] },
    { h: "When this matters in your work", p: [
      "Start with 50 real questions and note the right passage for each. That's an afternoon, and from then on you can measure every change to the search in seconds, for free. Add faithfulness on the answers next.",
      "In an interview, name one metric for each half and say what you would do if it dropped. That's what separates people who have run such a system from those who have read about it."] }],
  uses: [
    { h: "Testing each change", p: "New chunk size, new model, new reranker: run the same questions and see which half moved." },
    { h: "Watching a live system", p: "Score a sample of real answers each day. A sudden drop in faithfulness often means that documents changed." }],
  cases: [C("LexisNexis and Thomson Reuters", "The makers of two leading legal research tools claimed that search had removed or avoided invented answers. Stanford researchers tested them with questions written in advance. Lexis+ AI and Thomson Reuters' tools gave false or badly supported answers in 17% to 33% of cases. That was better than GPT-4 without search, but far from zero. An important point was how they counted: a correct sentence with a citation that doesn't support it also counts as a failure.", "https://arxiv.org/abs/2405.20362", "Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools")],
  bench: { p: "Public tests help you to choose a model. Your own questions tell you if your system works.", rows: [
    M("FACTS Grounding", "Whether long answers stay within a given document of up to 32,000 tokens", "Current. Several judge models score each answer", "https://arxiv.org/abs/2501.03200"),
    M("RAGTruth", "Finding the invented words in nearly 18,000 real answers", "Best for testing a hallucination checker", "https://arxiv.org/abs/2401.00396")] },
  research: [
    L("Ragas", "https://arxiv.org/abs/2309.15217", "Defines the scores most teams use, and computes them without human answers."),
    L("FActScore", "https://arxiv.org/abs/2305.14251", "The idea of splitting a text into single facts and checking each one."),
    L("RAGTruth", "https://arxiv.org/abs/2401.00396", "Nearly 18,000 answers with invented parts marked word by word by experts."),
    L("The FACTS Grounding Leaderboard", "https://arxiv.org/abs/2501.03200", "How Google DeepMind tests whether models stick to a document.")],
  links: [],
  cards: [
    Q("The right passage is in the top 5 for 42 of 50 questions. What is recall@5?", "84%, which is 42 divided by 50.", ["84%", "16%", "42%", "It depends on the order of the five"], ["84|0.84"]),
    Q("A reranker sorts the same results in a better order. Which metric improves: recall@k over the whole list, or MRR?", "MRR, because it rewards a higher place. Recall over the same list stays the same.", ["MRR, since it rewards a higher place", "Recall, since more passages are found", "Both, since they measure the same thing", "Neither, since no passage was added"], ["mrr|reciprocal"]),
    Q("What does faithfulness measure?", "The share of claims in the answer that the retrieved passages support.", ["The share of claims that the passages support", "The share of claims that are true in reality", "The share of passages that the answer mentions", "The share of users who trust the answer"], ["support|ground|backed|based", "passage|context|source|document|retriev"]),
    Q("How can an answer be faithful and still wrong?", "The passage itself was wrong or out of date, and the model repeated it.", ["The passage was out of date", "The passage was too long to read", "The answer left out a link", "The answer came from the model's memory"], ["date|old|wrong|source|passage|document|mistake"]),
    Q("Why include questions that your documents can't answer?", "To see whether the system declines instead of inventing something.", ["To see if it declines instead of inventing", "To see if it searches the web by itself", "To raise the average of the other scores", "To find out which documents are too long"], ["declin|refus|don't know|invent|abstain|make up|admit"]),
    Q("Why split an answer into single claims before you check it?", "One invented detail is easy to miss when you judge the answer as a whole.", ["One invented detail is easy to miss in the whole", "Single claims are cheaper to store than answers", "The model writes better when claims are short", "Each claim must come from a different passage"], ["detail|miss|one|single|hidden|part|partly|each"])],
  scenarios: [
    { q: "A public authority wants an assistant for citizens. The supplier reports “96% faithfulness”. The authority's lawyer asks whether 4% of citizens will get wrong information. How do you explain the number, and what else do you ask for?",
      points: [P("It's the share of claims, not of answers, so more answers may contain an error", "claim", "answers", "per answer", "several"), P("Faithful means true to the passages, not true", "passage", "out of date", "not the same", "correct"), P("Ask for correctness, recall and the share of error-free answers", "correct", "recall", "error-free", "without"), P("Ask how it was judged and test with real questions, including unanswerable ones", "judge", "real questions", "unanswer", "human", "check")],
      model: "The 96% counts claims, not citizens. If an answer has five claims, about one answer in five could contain something unsupported. It also only says that the answers match the passages. If a passage is out of date, a faithful answer is still wrong. I'd ask for four things: the share of answers without any error, correctness against known answers, how often the right page is found, and what it does when it can't know. And I'd want people to check a sample on real questions from citizens." },
    { q: "After switching to a new language model, users complain more. Your dashboard shows that recall@5 hasn't changed and that correctness has even risen a little. What could the dashboard be missing?",
      points: [P("Recall can't change, because the search is the same", "search", "same", "unchanged", "recall"), P("Measure faithfulness: the new model may add things from memory", "faithful", "memory", "adds", "unsupported"), P("Check relevance, length, tone and declining", "length", "tone", "relevan", "declin", "format", "style"), P("Read real complaints and add them to the test", "complain", "read", "real", "add")],
      model: "Recall only looks at the search, and that didn't change. Correctness on our test set doesn't show how the answers read, or what else they contain. The new model may add details from memory, write twice as much, or decline more often. I'd read 50 complaints first and sort them. Then I'd add the missing scores: faithfulness for each claim, relevance and the rate of declined answers, all for both models. The complaints go into the test set, so that next time we see it before the switch." }]
});
POST("rag", 4, {
  id: "lost-in-the-middle", title: "Lost in the middle", short: "Lost in the middle", rel: ["positional-encoding", "context-management"],
  subs: ["The U-shaped curve", "Why it happens", "Order the passages", "Fewer passages", "Harder than needles", "Test by position"],
  summary: "Models use the start and the end of a long prompt better than the middle. Where you put a passage can matter as much as whether you found it.",
  intro: "You find the right passage. It's in the prompt, word for word. And the model answers as if it weren't there. You move the same passage to the top, change nothing else, and the answer is right. This isn't bad luck. It's one of the best-documented habits of language models.",
  sections: [
    { h: "The curve", p: [
      "In 2023, researchers gave models a question and a stack of documents. Exactly one held the answer. They moved it from place to place and measured how often the model got it right. The result was a U: good when the document came first, good when it came last, and clearly worse in between.",
      "It happened to models built for long inputs, too. The authors called it **lost in the middle**. Newer models do much better on simple tests of this kind, but the pattern hasn't gone away. It shows up again as soon as the task gets harder."] },
    { h: "Why it happens", p: [
      "There's no single agreed cause, but several fit together. The first tokens of a prompt are seen by all later ones, and models tend to park spare attention on them. The last tokens are closest to where the answer is written, and position methods often favour what is near.",
      "The training data plays a part as well. In most texts, the key points are at the start or the end. And the more tokens compete, the smaller the share of attention that each one gets."] },
    { h: "A worked example: sorting the stack", p: [
      "Your reranker returns seven passages, best first: 1, 2, 3, 4, 5, 6, 7. In that order, numbers 3 to 5 sit in the middle, and the end, a good place, goes to the weakest.",
      "Instead, deal them out to both ends: 1, 3, 5, 7, 6, 4, 2. The best is first, the second best is last, and the weakest are in the middle. It costs nothing and takes a few lines of code. Then put the question after the passages, right before the answer begins."],
      c: `def best_at_the_ends(ranked):
    """ranked: best first. The strongest go to the start and the end."""
    front, back = ranked[0::2], ranked[1::2]
    return front + back[::-1]

def prompt(question, ranked):
    docs = "\\n\\n".join(f"<doc>{d}</doc>" for d in best_at_the_ends(ranked))
    return f"{docs}\\n\\nUse only the documents above.\\nQuestion: {question}"

print(best_at_the_ends([1, 2, 3, 4, 5, 6, 7]))` },
    { h: "Fewer is often better", p: [
      "The best remedy is a shorter prompt. With 5 passages there's hardly a middle. With 50 there's a lot of it. Use a reranker, set a limit, and leave out what's clearly off-topic.",
      "You can shorten the passages too. Methods such as LongLLMLingua remove words that add little, guided by the question. Its authors report up to 21% better results with about a quarter of the tokens. Even without a special tool, asking a cheap model to pull out the relevant sentences first can help."] },
    { h: "Needles are too easy", p: [
      "You've probably seen charts where a model finds a “needle in a haystack” with 100% success at a million tokens. Look at the test. The needle is often a strange sentence that shares words with the question, so it stands out.",
      "Real questions are different. In the **NoLiMa** test, question and passage share hardly any words, so the model has to understand the link. At 32,000 tokens, 11 of 13 models dropped below half of their score on short texts. Finding a sentence and making use of it are two different skills."] },
    { h: "Agents have a middle as well", p: [
      "An agent that has worked for an hour has a long history: old search results, long log files, instructions from the start. A rule you gave in step 3 is now deep in the middle.",
      "So repeat what matters. Good agents write a short plan or task list and add it again at the end of the prompt now and then. It costs a few tokens and keeps the goal in the place that gets the most attention."] },
    { h: "What people get wrong", p: [
      "**“This was solved with the newer models.”** It got better. How much depends on the model, the length and the task, so test it for yours.",
      "**“Then I'll put everything important at the start.”** The end is at least as good, and for the question itself, usually better.",
      "**“A large window replaces search.”** It lets you pass on more. It doesn't make each part count equally."] },
    { h: "When this matters in your work", p: [
      "Here's a test you can do today. Take 20 questions that your system answers correctly. Put the right passage at the start, in the middle and at the end of a prompt of realistic length. If the middle is much worse, you've found a cheap improvement.",
      "In an interview, describe the U-shaped curve, name two remedies, and mention that simple needle tests overstate how well models handle long inputs."] }],
  uses: [
    { h: "Long reports", p: "Tools that answer questions about long files first pull out the key passages and place them close to the question." },
    { h: "Meeting notes", p: "When you summarise a two-hour transcript in one go, the middle hour is easily short-changed. Summarise in parts, then combine." }],
  cases: [C("Anthropic", "Anthropic's own guide for Claude gives the same advice for prompts over 20,000 tokens. Put the long documents at the top, and put the question and instructions below them. In its tests, a question at the end improved answers by up to 30%, above all with several complex documents. It also suggests asking the model to quote the relevant parts first and only then to answer, which pulls the key text out of the middle.", "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/long-context-tips", "Claude docs: Long context prompting tips")],
  bench: { p: "Look for tests that vary both length and position, and that aren't won by matching words.", rows: [
    M("NoLiMa", "Finding a fact when question and text share almost no words", "Current and hard. A good check on claims of long context", "https://arxiv.org/abs/2502.05167"),
    M("RULER", "Finding several facts, tracing links and adding things up in long inputs", "Current. Harder than a single needle", "https://arxiv.org/abs/2404.06654")] },
  research: [
    L("Lost in the Middle", "https://arxiv.org/abs/2307.03172", "The paper that measured the U-shaped curve and gave it its name."),
    L("LongLLMLingua", "https://arxiv.org/abs/2310.06839", "Shortens and reorders long prompts with the question in mind. Better answers at a lower price."),
    L("NoLiMa", "https://arxiv.org/abs/2502.05167", "Shows how fast models fall off when they can't match words."),
    L("Efficient Streaming Language Models with Attention Sinks", "https://arxiv.org/abs/2309.17453", "Explains why models give so much attention to the first few tokens.")],
  links: [],
  cards: [
    Q("Where in a long prompt do models use information worst?", "In the middle. The start and the end work better.", ["In the middle", "At the very start", "At the very end", "Wherever the longest passage is"], ["middle|centre|center"]),
    Q("You have seven ranked passages. How would you order them?", "The best at the start and the end, the weakest in the middle.", ["Strongest at both ends, weakest in the middle", "Strongest in the middle, weakest at both ends", "Strongest first, weakest last", "Weakest first, strongest in the middle"], ["end|both|start|first", "weak|middle|worst|last"]),
    Q("Where should the question go when the prompt has long documents?", "After the documents, close to where the answer begins.", ["After the documents", "Before the documents", "Between the two best documents", "In the system prompt only"], ["after|end|last|below|bottom"]),
    Q("Why do “needle in a haystack” tests overstate a model's skill?", "The needle often shares words with the question and stands out, so it can be found without understanding.", ["The needle shares words with the question", "The haystack is always shorter than claimed", "The needle is always placed in the middle", "The model has seen the same haystack before"], ["word|stand|match|easy|literal|overlap|obvious"]),
    Q("What is the simplest remedy for lost in the middle?", "Pass on fewer passages, so that there is hardly any middle.", ["Pass on fewer, better passages", "Raise the temperature a little", "Repeat every passage two times", "Choose a model with a larger window"], ["few|less|short|rerank|trim|reduce"]),
    Q("Why does an agent repeat its task list late in a long run?", "It moves the goal to the end of the prompt, where it gets more attention.", ["To put the goal back at the end of the prompt", "To make the prompt long enough for caching", "To let the model forget its earlier mistakes", "To save the list in the model's weights"], ["end|attention|recent|goal|focus|middle"])],
  scenarios: [
    { q: "A law firm's assistant gets the 40 most relevant passages for each question. Lawyers complain that it overlooks clauses that are clearly among the 40. The supplier suggests raising the number to 100. What do you say?",
      points: [P("More passages make the middle longer and the problem worse", "worse", "longer", "middle", "more"), P("Models use the middle of a long prompt poorly", "middle", "start", "end", "position"), P("Rerank and pass on fewer", "rerank", "fewer", "top", "cut"), P("Place the best at both ends, and test by position", "ends", "order", "test", "position", "last")],
      model: "I'd go the other way. The clauses are already among the 40, so the search works. The model overlooks them because they sit in the middle of a long prompt, and 100 passages would only make that middle longer. I'd rerank and pass on the best 8 or so, with the strongest at the start and the end and the question last. Then I'd test it: the same clause at three positions, with 8, 40 and 100 passages. That shows the lawyers and the supplier what really helps." },
    { q: "A coding agent works on a large task. You told it at the start never to touch the database files. After two hours, it changes one. The instruction is still in its history. Why did that happen, and how do you prevent it?",
      points: [P("The rule is now deep in a long history and gets little attention", "deep", "middle", "long", "history", "attention"), P("Repeat key rules near the end, or keep them in a list", "repeat", "end", "list", "again", "remind"), P("Clear old outputs or start fresh with a summary", "clear", "summar", "fresh", "remove", "shorten"), P("Enforce what must never happen in code or with permissions", "permission", "block", "read-only", "enforce", "technical")],
      model: "The rule is still there, but two hours of logs and code have piled up around it. In the middle of a long history, a single sentence carries little weight. I'd keep the key rules in a short list that's added again near the end of the prompt, and clear out old tool results so that there's less to compete with. But a rule that must never be broken shouldn't depend on attention at all. I'd make the database files read-only for the agent, so that the attempt simply fails." }]
});
POST("rag", 5, {
  id: "when-to-skip-rag", title: "When you don't need RAG", short: "Skipping RAG", rel: ["prefix-caching"],
  subs: ["When it all fits", "Doing the sums", "Search as a tool", "Questions about everything", "Structured data", "Routing"],
  summary: "RAG is one way to give a model knowledge, not the only one. Small collections fit in the prompt, tables belong in a database, and agents can search files by themselves.",
  intro: "A team spends six weeks on a vector database, chunking and reranking. The collection it searches has 60 pages. All of it would have fitted into a single prompt, with room to spare, on the first afternoon. RAG is so well known that people reach for it before asking whether they have the problem that it solves.",
  sections: [
    { h: "If it fits, put it in", p: [
      "Modern models read 200,000 tokens and more. Anthropic's rule of thumb is that a collection of under about 200,000 tokens, some 500 pages, can simply go into the prompt. No index, no chunks, and nothing for the search to miss.",
      "It would be expensive to pay for all those tokens each time. With **prompt caching** you mostly don't. The server keeps its work on the fixed part, and later questions read it at a fraction of the price and start much faster."] },
    { h: "A worked example: doing the sums", p: [
      "Your handbook has 100,000 tokens. Say that input costs $3 per million tokens, and cached input a tenth of that. Sending it in full costs $0.30 per question without a cache and about $0.03 with one. RAG passes on 2,000 tokens, which costs $0.006.",
      "At 100 questions a day, that's $3 against $0.60. The difference is $2.40 a day, about $72 a month, far less than the time it takes to build and look after a search system. At 100,000 questions a day it's $2,400 a day, and RAG pays for itself in the first week. The prices are examples. Do the sums with your own."],
      c: `def per_day(questions, tokens, usd_per_m=3.0, cached=False):
    price = usd_per_m * (0.1 if cached else 1)
    return questions * tokens / 1e6 * price

for q in (100, 100_000):
    full = per_day(q, 100_000, cached=True)
    rag = per_day(q, 2_000)
    print(f"{q:>7,} questions: full text {full:>8,.2f}  RAG {rag:>7,.2f}  gap {full - rag:>8,.2f} USD")` },
    { h: "Let the model search", p: [
      "There's a middle way. Give the model tools to list, open and search files, and let it look for what it needs. It can try a word, read a file, notice a reference and follow it, much as you would.",
      "This suits code and well-organised folders. There's no index that can go stale, and the search adapts to the question. The price is time, because each look takes a round trip. For a customer who expects an answer in two seconds, it's too slow. For an agent working on a task for ten minutes, it isn't."] },
    { h: "Questions about everything", p: [
      "“What are the main complaints this year?” RAG finds the five passages most similar to that question. But the answer isn't in five passages. It's spread over 4,000 tickets.",
      "For this you need to read everything: summarise each ticket or small group with a cheap model, then combine the summaries. Or count first: give each ticket a category and let ordinary code add them up. No choice of chunk size will make search answer a question like this."] },
    { h: "Tables and live data", p: [
      "“How many orders did we ship to Spain in May?” That's a job for a database. If you turn rows into text and search for them, you'll get a few rows that look similar and a sum that's made up.",
      "Let the model write a query, or call a fixed function such as `count_orders(country, month)`. The numbers are then exact and current. Many real assistants need both: search for the policy, and a query for the order."] },
    { h: "What does the research say?", p: [
      "It depends on the size, as you'd expect. One study found that reading everything with a long-context model beat RAG on average quality, while RAG was much cheaper. Its authors suggest a mix: try RAG first and ask the model whether the passages are enough. Only if they aren't does it read everything.",
      "Another paper argues that for small collections, loading and caching all of it can match or beat RAG, with less delay and fewer moving parts."] },
    { h: "What people get wrong", p: [
      "**“Long context has killed RAG.”** Not if you have ten million documents, need access control for each user, or pay by the token.",
      "**“Without a vector database it isn't professional.”** Users see right and wrong answers. They don't see your architecture.",
      "**“If it fits, it works.”** Models use the middle of long prompts less well. Test with facts from every part of the text."] },
    { h: "When this matters in your work", p: [
      "Ask five questions before you build anything. How many tokens? How many questions a day? How often does the content change? Is it text or numbers? Does an answer need a few passages or all of it?",
      "In an interview, being the one who says “for 60 pages I'd put it all in the prompt” is worth more than knowing six kinds of index."] }],
  uses: [
    { h: "One contract, one report, one manual", p: "A chat about a single document rarely needs an index. Load it once, cache it and ask away." },
    { h: "Coding assistants", p: "They mostly explore the project with file and text search, because code changes by the minute." }],
  cases: [C("Anthropic", "Claude Code, Anthropic's coding agent, doesn't rely on an index of your project. A short file of instructions, CLAUDE.md, goes straight into the prompt. For the rest, the agent finds files by name and searches their text when it needs them. Anthropic says this avoids an index that goes stale. It also names the price: exploring at run time is slower than looking things up in advance, and it needs good tools.", "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents", "Anthropic: Effective context engineering for AI agents")],
  bench: { p: "Before you rely on a full prompt, check how the model copes with that length.", rows: [M("RULER", "Finding, tracing and combining facts as the input grows", "Current. Shows where a model's usable length ends, which is often before the advertised one", "https://arxiv.org/abs/2404.06654")] },
  research: [
    L("Retrieval Augmented Generation or Long-Context LLMs?", "https://arxiv.org/abs/2407.16833", "Long context wins on quality, RAG on cost. Proposes to try RAG first and read everything only when needed."),
    L("Don't Do RAG: Cache-Augmented Generation", "https://arxiv.org/abs/2412.15605", "For small collections, load it all and cache it. Simpler, faster and often as good."),
    L("Lost in the Middle", "https://arxiv.org/abs/2307.03172", "The warning that goes with long prompts: position matters."),
    L("GraphRAG", "https://arxiv.org/abs/2404.16130", "For questions about a whole collection, it builds a graph of topics and summaries instead of fetching a few passages.")],
  links: [],
  cards: [
    Q("Roughly how large can a collection be before you need RAG?", "About 200,000 tokens, or 500 pages. Below that it can go into the prompt.", ["About 200,000 tokens", "About 2,000 tokens", "About 20 million tokens", "Any size, as long as it is cached"], ["200|500"]),
    Q("What makes it affordable to send the full text with every question?", "Prompt caching: the fixed part is processed once and then read at a fraction of the price.", ["Prompt caching of the fixed part", "A smaller embedding model", "A higher value of k in the search", "Fine-tuning on the same text"], ["cach"]),
    Q("“What are the main complaints this year?” Why does RAG fail here?", "The answer is spread over all documents, and RAG fetches only a few similar passages.", ["The answer is spread over all the documents", "The question has no words that can be embedded", "The documents are too short to be cut", "The answer changes while the model writes"], ["all|spread|every|whole|few"]),
    Q("A user asks how many orders shipped to Spain in May. What should the assistant use?", "A database query or a fixed function, because the answer has to be counted.", ["A query to the order database", "A vector search over the order rows", "A longer prompt with sample orders", "A model that was trained on orders"], ["query|sql|database|function|tool|count"]),
    Q("What does an agent gain by searching files with tools instead of an index?", "Nothing to go stale, and it can follow clues from one file to the next. The price is time.", ["There's no index to go stale, and it can follow clues", "It answers faster, since it reads fewer files", "It needs no permissions, since it reads files directly", "It uses no tokens, since the tools do the reading"], ["stale|fresh|current|update|follow|explor|adapt|index"]),
    Q("What is the idea of trying RAG first and long context second?", "Most questions are answered cheaply, and only those with too little context read everything.", ["Cheap for most questions, full text only when needed", "Full text for most questions, search only when it fails", "Both are run each time and the longer answer is kept", "Search picks the model, and the model picks the text"], ["cheap|cost|most|only|enough|needed|fall"])],
  scenarios: [
    { q: "A small museum wants a chat guide for visitors. All its texts come to 45 pages, updated twice a year. An agency offers a RAG platform with a vector database for a monthly fee. What would you suggest?",
      points: [P("45 pages fit easily into one prompt", "fit", "prompt", "45", "small"), P("Use prompt caching to keep the cost down", "cach"), P("Fewer parts means less to run and nothing for search to miss", "simple", "fewer", "miss", "maintain", "no index"), P("Say when RAG would make sense: far more text or many visitors", "if", "grow", "later", "more")],
      model: "They don't need the platform. 45 pages are about 30,000 tokens, which fits into one prompt with plenty of room. I'd put all the texts in the system prompt, turn on caching so that repeat questions cost little, and replace the file twice a year. Nothing can be missed by a search that doesn't exist, and there's no database to look after. I'd test it with 50 visitor questions, some with no answer in the texts. If the collection grows to thousands of pages, we can add search then." },
    { q: "A retail chain built RAG over a year of sales reports. Managers ask “Which shop grew most in the autumn?” and get confident but different answers each time. What's the mistake, and what would you build instead?",
      points: [P("The question needs a calculation over all the data, not a few passages", "calculat", "all", "sum", "compare", "few"), P("Search returns some similar passages, and the model guesses", "similar", "guess", "passages", "invent"), P("Query the sales database with a tool or SQL", "database", "sql", "query", "tool", "function"), P("Keep search for texts, and show how the number was worked out", "text", "show", "explain", "keep")],
      model: "The question compares all shops over three months, and search only returns a handful of passages that sound right. The model fills in the rest, differently each time. Numbers like these must be calculated. I'd connect the assistant to the sales database with a few tested functions, such as growth per shop for a period, and let the model choose the function and explain the result. It should show the period and the source. Search stays useful for the written comments in the reports, which can explain why a shop grew." }]
});
