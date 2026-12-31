/* Optional posts on each subtopic of the Embeddings lesson. POST(lesson id, subtopic number, post) is defined in lessons.js. */
POST("embeddings", 0, {
  id: "vector-representation", title: "Meaning as a list of numbers", short: "Vectors", rel: ["query-key-value"],
  subs: ["Direction and length", "Distributional idea", "Cosine or dot product", "Anisotropy", "Vectors leak text", "Shorter vectors"],
  summary: "An embedding turns text into a point in space, where nearby points mean similar things. What each number means is hidden, but distances and directions are useful.",
  intro: "A computer sees “refund” and “money back” as two unrelated strings. They share no words, so a plain search for one misses the other. An embedding gives each a list of numbers, and the two lists turn out almost the same. This lesson is about what those numbers are, what they aren't, and what you can safely do with them.",
  sections: [
    { h: "From words to positions", p: [
      "The idea is older than deep learning: you can tell what a word means by the company it keeps. “Coffee” and “tea” both appear near “cup”, “hot” and “drink”. If a model must predict the neighbours of a word from its vector, then words with the same neighbours need nearly the same vector.",
      "Word2vec made this practical in 2013. It gave each word one fixed vector. That was also its limit, because “bank” had one vector for the river and the money. Modern models run the whole sentence through a transformer first, so the vector depends on context. To get one vector for a whole passage, they usually average the token vectors or take the vector of one special token."] },
    { h: "What a single number means", p: [
      "Usually nothing you can name. There is no “is about money” slot at position 17. Meaning is spread over all the numbers at once, and a different training run would spread it differently. What carries information is the relation between vectors: how close they are, and in which direction one lies from another.",
      "This has a practical result. You can't compare vectors from two models, even if both have 768 numbers. They are two maps with different axes, and position 17 on one has nothing to do with position 17 on the other."] },
    { h: "Measuring closeness: a worked example", p: [
      "**Cosine similarity** looks at the angle only. The **dot product** looks at angle and length. Take a query [3, 4], a document A [6, 8] and a document B [8, 6]. A points in exactly the same direction as the query, so its cosine is 1. B is a little off, with a cosine of 0.96.",
      "The dot products are 50 for A and 48 for B. Now stretch B to [16, 12]. Its cosine is still 0.96, but its dot product jumps to 96 and it overtakes A. Length has beaten direction. If all vectors have length 1, the two measures give the same ranking, which is why many systems normalise once and then use the cheaper dot product. Check the model card: use the measure the model was trained with."],
      f: "cos(a, b) = a·b / (|a| × |b|)",
      c: `import numpy as np

def cos(a, b):
    return a @ b / (np.linalg.norm(a) * np.linalg.norm(b))

q = np.array([3, 4])
for name, d in {"A": [6, 8], "B": [8, 6], "B stretched": [16, 12]}.items():
    d = np.array(d)
    print(f"{name:12} cosine {cos(q, d):.2f}  dot {q @ d}")` },
    { h: "Why every score looks high", p: [
      "New users are often puzzled: two unrelated sentences score 0.7. It isn't a bug. In many models the vectors don't spread evenly in all directions. They crowd into a narrow cone, so even strangers have a small angle between them. Researchers call this **anisotropy**.",
      "So the raw score has no universal meaning. A 0.75 can be a strong match in one model and noise in another. Use scores to rank, and if you need a cut-off, find it with labelled examples from your own data. Then find it again when you change the model."] },
    { h: "How many numbers do you need?", p: [
      "More numbers can hold finer distinctions, but they cost storage and search time. A million vectors of 1,536 numbers at 4 bytes each take about 6.1 GB. At 256 numbers it's about 1 GB.",
      "Some models are trained so that the first numbers carry the most important information, like nested Russian dolls. With these **Matryoshka** models you can keep the first 256 numbers, normalise again and lose only a little quality. With a model that wasn't trained this way, cutting off the end throws away meaning at random."] },
    { h: "A vector is not a safe disguise", p: [
      "It's tempting to treat vectors as anonymous: just numbers, no text. That's wrong. Researchers trained a model to turn embeddings back into text and recovered 92% of short, 32-token passages word for word. They could also pull full names out of clinical notes.",
      "Treat a vector as if it were the text it came from. The same access rules, the same deletion rules, the same care when you send it to another company."] },
    { h: "What people get wrong", p: [
      "**“Close means true” or “close means the same.”** “The drug is safe” and “the drug is not safe” often sit close together, because they are about the same thing. Embeddings capture topic better than logic.",
      "**“One vector can stand for a 20-page report.”** It can, but it becomes an average of everything and a good match for nothing.",
      "**“King − man + woman = queen shows that models reason.”** The famous sum works for some pairs and fails for many. It's a nice sign of structure in the space, not something to build a product on."] },
    { h: "When this matters in your work", p: [
      "Embeddings are the cheapest way to compare meaning at scale: search, grouping similar tickets, finding duplicates, spotting outliers, recommending items. Before anything complex, embed 200 real examples and look at the nearest neighbours of a few of them. Ten minutes of reading will tell you more than the leaderboard.",
      "In an interview, be ready to explain cosine and dot product, why vectors from two models can't be mixed, and why a high score alone proves nothing."] }],
  uses: [
    { h: "Grouping without labels", p: "Embed thousands of support messages, cluster them, and the main complaints show up without anyone writing rules." },
    { h: "Recommendations", p: "Give users and items vectors in the same space, and “what might you like” becomes “what is near you”." }],
  cases: [C("Pinterest", "Pinterest gives each pin a vector that combines its picture and text with the boards people saved it to. Its system, PinSage, was trained on 7.5 billion examples from a graph of 3 billion pins and boards. Two pins can look alike and still belong to different interests, and the boards reveal that. Pinterest reported better recommendations than other deep learning methods in offline tests, user studies and A/B tests.", "https://arxiv.org/abs/1806.01973", "Graph Convolutional Neural Networks for Web-Scale Recommender Systems")],
  bench: { p: "Useful for making a shortlist. Your own data decides.", rows: [M("MTEB", "Embedding quality over eight kinds of task, from search to clustering", "The standard leaderboard. No model wins everywhere, so read the column for your task", "https://arxiv.org/abs/2210.07316")] },
  research: [
    L("Efficient Estimation of Word Representations in Vector Space (word2vec)", "https://arxiv.org/abs/1301.3781", "The 2013 paper that made word vectors cheap to train on billions of words."),
    L("How Contextual are Contextualized Word Representations?", "https://arxiv.org/abs/1909.00512", "Measures how BERT and GPT-2 vectors crowd into a cone, and how much context changes a word's vector."),
    L("Matryoshka Representation Learning", "https://arxiv.org/abs/2205.13147", "Trains vectors that still work when you keep only the first part."),
    L("Text Embeddings Reveal (Almost) As Much As Text", "https://arxiv.org/abs/2310.06816", "Rebuilds short texts from their embeddings. Read it before you call vectors anonymous."),
    L("Gemini Embedding", "https://arxiv.org/abs/2503.07891", "A 2025 model that derives its embeddings from a large language model and covers many languages and code.")],
  links: [],
  cards: [
    Q("Two vectors have the same direction but one is twice as long. What is their cosine similarity?", "1, because cosine looks at the angle and ignores length.", ["1, since only the angle counts", "2, since one is twice as long", "0.5, since the lengths differ by half", "It depends on the number of dimensions"], ["1|one|same|identical|maximum"]),
    Q("When do cosine similarity and dot product give the same ranking?", "When all vectors are normalised to length 1.", ["When all vectors have length 1", "When all vectors have the same number of dimensions", "When all numbers in the vectors are positive", "When the vectors come from the same document"], ["normal|unit|length 1|same length|length one"]),
    Q("Two unrelated sentences score 0.7. What is the most likely reason?", "The model's vectors crowd into a narrow cone, so even unrelated texts have a small angle.", ["The vectors crowd into a narrow part of the space", "The sentences must share several rare words", "The index is approximate and returns wrong scores", "The vectors were stored with too few bits"], ["cone|crowd|narrow|anisotrop|cluster|not spread|same direction"]),
    Q("Why is an embedding of a medical note still sensitive data?", "Much of the original text can be rebuilt from the vector.", ["The text can largely be rebuilt from it", "The vector contains the text in encrypted form", "The vector stores the patient's record number", "Anyone can read the topic from the first number"], ["rebuil|recover|reconstruct|invert|reveal|decode|get back"]),
    Q("What makes it safe to cut a Matryoshka vector short?", "It was trained so that the first numbers carry the most important information.", ["Training put the most important information first", "Every number in it holds the same information", "The numbers are sorted from large to small", "The rest is only padding added by the model"], ["first|front|early|start", "train|import|most"]),
    Q("“The drug is safe” and “the drug is not safe” score 0.95. What does this show?", "Embeddings capture topic better than logic, so opposites can sit close together.", ["Embeddings capture topic better than logic", "The model has too few dimensions for medicine", "Cosine similarity should be replaced by distance", "The two sentences were in the training data"], ["topic|subject|about|negat|logic|opposite|same thing"])],
  scenarios: [
    { q: "A shop flags reviews as duplicates when their similarity is above 0.85. It worked for a year. After switching to a newer embedding model, a third of all reviews are flagged. The new model is rated better everywhere. What happened, and what do you do?",
      points: [P("Scores aren't comparable between models", "compar", "different model", "scale", "own scale"), P("The new model's vectors may sit closer together, so 0.85 is now ordinary", "closer", "cone", "narrow", "ordinary", "higher", "already score above"), P("Set the threshold again with labelled pairs", "label", "threshold", "calibrat", "again"), P("Check the threshold every time the model changes", "every", "each time", "whenever", "monitor")],
      model: "Nothing is wrong with the new model. A similarity score has no fixed meaning, and each model has its own scale. In this one, unrelated reviews may already score above 0.85. I'd label a few hundred pairs as duplicate or not, plot the scores for both groups and choose the threshold that gives the precision we need. I'd store that threshold with the model's name and make this step part of every model change." },
    { q: "A clinic wants to share data with a partner. A manager suggests sending only the embeddings of the patient notes, “so that no personal data leaves the building”. How do you respond?",
      points: [P("Embeddings can be turned back into much of the text", "back", "rebuil", "recover", "invert", "reconstruct"), P("So they must be treated like the notes themselves", "same", "treat", "personal data", "as if"), P("Share less: totals, or notes with personal details removed first", "aggregat", "total", "anonym", "remove", "redact", "de-identif"), P("Get legal or privacy advice and an agreement before sharing", "legal", "privacy", "agreement", "contract", "consent")],
      model: "I'd stop this plan. Research has rebuilt short texts almost word for word from embeddings, including names in clinical notes. So the vectors must be treated like the notes themselves. I'd ask what the partner really needs. Often totals or a trained model are enough. If they need text, we should remove personal details first, then embed. In either case we need a privacy review and an agreement before anything leaves the building." }]
});
POST("embeddings", 1, {
  id: "bi-and-cross-encoders", title: "Bi-encoders and cross-encoders", short: "Encoders", rel: ["rag"],
  subs: ["Reading apart or together", "Why cross-encoders don't scale", "Two-stage search", "Late interaction", "What reranking can't fix", "Choosing how many to rerank"],
  summary: "A bi-encoder embeds the query and the document separately, which is fast. A cross-encoder reads them together, which is accurate. Good search uses the first to find and the second to choose.",
  intro: "You're hiring. You could skim 5,000 applications for the right keywords in an hour. Or you could interview each person properly, which would take two years. Everyone does the sensible thing: skim first, then interview the best ten. Search engines do the same, and the two steps are two kinds of model.",
  sections: [
    { h: "Reading apart", p: [
      "A **bi-encoder** turns each text into a vector on its own. The document is read once, long before anyone searches, and its vector is stored. When a query comes in, only the query is embedded, and finding matches is a quick comparison of vectors.",
      "The weakness is in the word “alone”. When the model reads the document, it doesn't know what you'll ask. It must squeeze everything that might matter into one fixed vector. Small but decisive details, such as a “not” or a date, are the first to go."] },
    { h: "Reading together", p: [
      "A **cross-encoder** puts query and document into one input and reads them at the same time. Through attention, each word of the query can look at each word of the document. The model can see that you asked for flights *from* Boston, while this page is about flights *to* Boston. It then returns one number: how relevant this document is to this query.",
      "There's no vector to store, because the score exists only for this pair. A new query means reading all candidates again."] },
    { h: "A worked example: the bill", p: [
      "Say you have 1 million documents and a cross-encoder that handles 1,000 pairs a second. Scoring them all for one query would take 1,000 seconds, almost 17 minutes.",
      "Now use two stages. Embedding the query takes about 10 milliseconds and the vector search another 10. That gives you 100 candidates. Reranking 100 pairs takes 100 milliseconds. The total is 0.12 seconds, more than 8,000 times faster, and the final order still comes from the careful reader."],
      c: `docs, pairs_per_second = 1_000_000, 1_000
full_scan = docs / pairs_per_second            # seconds

def two_stage(k, embed=0.010, search=0.010):
    return embed + search + k / pairs_per_second

print(f"cross-encoder on everything: {full_scan / 60:.1f} minutes")
for k in (20, 100, 500):
    t = two_stage(k)
    print(f"rerank top {k:>3}: {t * 1000:.0f} ms, {full_scan / t:,.0f}x faster")` },
    { h: "What each stage is for", p: [
      "The two stages have different goals. The first must not **miss** anything: it needs high recall. If the right document isn't among the 100 candidates, no reranker can bring it back. The second stage must put the best ones **first**: it needs precision at the top.",
      "So measure them apart. Check how often the right document is in the top 100 before reranking. Then check how often it's in the top 3 after. If the first number is poor, a better reranker is wasted money. Fix the search."] },
    { h: "The middle ground", p: [
      "**Late interaction** models such as ColBERT keep one vector for each token instead of one for the whole document. At search time, each query token finds its best match in the document, and those scores are added up. It's much finer than one vector and much faster than a cross-encoder. The price is storage, since a passage of 200 tokens needs 200 small vectors.",
      "**Large language models** can rerank too. You show them a list of passages and ask for the best order. They're strong without any training, but slower and more expensive. A common trick is to use them to create training data for a small cross-encoder of your own."] },
    { h: "How many candidates?", p: [
      "More candidates raise the chance that the right one is among them, but time grows in step. Plot it: recall at 20, 50, 100 and 200 from the first stage. Stop where the curve goes flat. If recall is 92% at 50 and 93% at 200, then 50 is enough.",
      "Watch the length as well. Many rerankers read at most 512 tokens. If your passages are longer, the end is silently cut off, and with it perhaps the answer."] },
    { h: "What people get wrong", p: [
      "**“A reranker makes up for bad search.”** It can only sort what it's given.",
      "**“Reranking always helps.”** If the reranker was trained on web pages and your texts are contracts or code, it can make the order worse. Test it on your own queries.",
      "**“The scores of a reranker are probabilities.”** They're often raw numbers. Use them to sort. If you need a cut-off, set it with labelled data."] },
    { h: "When this matters in your work", p: [
      "Adding a reranker is one of the cheapest real gains in a RAG system: no new index, no new vectors, one extra call. It usually pays off when users ask in full sentences and your passages look alike. It pays off less when queries are short keywords or when each millisecond counts.",
      "In an interview, explain why cross-encoder scores can't be computed in advance. That one sentence explains the whole design."] }],
  uses: [
    { h: "RAG", p: "Fetch 50 to 100 passages, rerank, and give the model the best five. The prompt gets shorter and the answer better." },
    { h: "Matching pairs", p: "Cross-encoders also decide whether two product listings are the same item, or whether a sentence follows from another." }],
  cases: [C("Baidu", "Baidu put a large language model into the ranking step of its web search. Reading each full page together with each query was far too slow. So it first extracts a short summary of the page with a cheap method. Its Pyramid-ERNIE model then processes query and summary partly apart and only later together, which saves most of the work while keeping the interaction. Baidu reported clear gains in offline tests and in live search.", "https://arxiv.org/abs/2105.11108", "Pre-trained Language Model based Ranking in Baidu Search")],
  bench: { p: "Look at how a method does on domains it wasn't trained on.", rows: [M("BEIR", "Search quality on 18 datasets, without training on them", "The standard test. It showed that reranking and late interaction are strong but costly", "https://arxiv.org/abs/2104.08663")] },
  research: [
    L("Sentence-BERT", "https://arxiv.org/abs/1908.10084", "The bi-encoder that made BERT usable for comparing many sentences."),
    L("Passage Re-ranking with BERT", "https://arxiv.org/abs/1901.04085", "A simple cross-encoder that beat the previous best on MS MARCO by 27%."),
    L("ColBERT", "https://arxiv.org/abs/2004.12832", "Late interaction: close to the quality of a cross-encoder at about 100 times the speed."),
    L("Poly-encoders", "https://arxiv.org/abs/1905.01969", "Another design between the two, faster than cross-encoders and more accurate than bi-encoders."),
    L("Is ChatGPT Good at Search?", "https://arxiv.org/abs/2304.09542", "Uses large language models as rerankers, then trains a 440M model on their rankings.")],
  links: [],
  cards: [
    Q("Why can't you compute cross-encoder scores in advance?", "The score depends on the query and document read together, and you don't know the query yet.", ["Each score needs the query, which isn't known yet", "Each score takes too much memory to store", "The scores change each time the model runs", "The documents are too long to be read at once"], ["query|question|pair|together|both"]),
    Q("What must the first search stage be good at?", "Recall: the right document has to be among the candidates, because nothing later can add it.", ["Not missing the right document", "Putting the best document first", "Explaining why a document matches", "Removing documents with wrong facts"], ["recall|miss|include|among|contain|find"]),
    Q("How does late interaction differ from a bi-encoder?", "It stores one vector per token and matches query tokens to document tokens at search time.", ["It keeps a vector for each token, not one per text", "It reads the query and document in one input", "It embeds the query after the search has finished", "It uses two different models for query and document"], ["token|word", "each|per|every|multiple|many"]),
    Q("Recall@100 before reranking is 60%. Will a better reranker fix your search?", "No. In 40% of cases the right document isn't in the list, and a reranker can't add it.", ["No, it can't add documents that search missed", "Yes, it will find the missing 40% of documents", "Yes, if it reranks the 100 documents twice", "No, because rerankers need at least 1,000 documents"], ["no|not|can't|cannot|missing|only sort|won't"]),
    Q("What detail is a bi-encoder most likely to lose?", "Small words that change the meaning, such as “not”, a direction or a date.", ["A “not” that flips the meaning", "The general topic of the text", "The language the text is written in", "Whether the text is long or short"], ["not|negat|detail|direction|date|small|number|exact"]),
    Q("How do you choose how many candidates to rerank?", "Measure first-stage recall at several sizes, and stop where the curve goes flat.", ["Stop where first-stage recall levels off", "Use as many as the reranker can read in a day", "Use the same number as you show the user", "Stop where the reranker's scores turn negative"], ["recall|flat|level|curve|plateau|measure"])],
  scenarios: [
    { q: "A travel site's help search often shows “changing a flight” when people ask how to cancel one. The right article is nearly always on the first page of results, just not at the top. The team has two weeks. What would you suggest?",
      points: [P("The right article is found, so recall is fine and the order is the problem", "order", "found", "recall", "rank"), P("Add a cross-encoder to rerank the top candidates", "rerank", "cross-encoder", "re-rank"), P("Because it reads query and article together, it can tell cancel from change", "together", "both", "tell", "distinguish"), P("Test on real queries and check the added delay", "test", "latency", "delay", "measure", "real")],
      model: "The right article is already on the first page, so finding it isn't the problem. The order is. The search compares separate vectors, and changing and cancelling a flight look alike there. I'd add a cross-encoder that reads each query together with the top 50 articles and sorts them again. That needs no new index, so two weeks is realistic. I'd test it on a few hundred real queries, compare the share with the right article on top, and check the added delay." },
    { q: "After adding a reranker, a legal search got worse. Before: the right clause was in the top 5 for 71% of test questions. After: 64%. The vendor says that the reranker leads the public benchmarks. What might be wrong?",
      points: [P("The reranker was trained on other text, such as web pages", "web", "trained", "domain", "general", "different"), P("Clauses may be longer than its limit, so the end is cut off", "512", "length", "long", "cut", "truncat"), P("Look at cases it made worse", "look", "cases", "example", "inspect", "failure"), P("Fine-tune on legal pairs, try another model, or leave it out", "fine-tune", "another", "remove", "train", "without")],
      model: "Public benchmarks are mostly web questions, and contract language is different. The reranker may prefer passages that sound like an answer over the clause that applies. I'd also check length: if it reads only 512 tokens, long clauses lose their end. I'd read 30 cases that got worse to see which it is. Then I'd split the clauses, fine-tune on our own question and clause pairs, or try another model. If none beats 71%, we leave it out." }]
});
POST("embeddings", 2, {
  id: "hard-negatives", title: "Hard negatives", short: "Hard negatives", rel: ["evals"],
  subs: ["Contrastive training", "Easy negatives stop teaching", "Mining with the model", "False negatives", "Mixing easy and hard", "Clicks aren't labels"],
  summary: "An embedding model learns by pulling matches together and pushing everything else away. What it learns depends mostly on how close the wrong answers are.",
  intro: "Teach a child to recognise a zebra by showing zebras and teapots, and they will learn “the zebra is the animal”. Show them zebras and horses, and they have to notice the stripes. Embedding models are the same. Give them only easy wrong answers and they learn only easy distinctions.",
  sections: [
    { h: "How the training works", p: [
      "The usual method is **contrastive learning**. You take a query, a passage that answers it (the positive) and some passages that don't (the negatives). The model scores all of them. The loss is low when the positive scores clearly higher than the rest.",
      "The cheapest negatives are free. In a batch of 256 pairs, each query has its own positive, and the other 255 passages serve as negatives. These are called **in-batch negatives**, and they're one reason why large batches help."],
      f: "loss = −log( e^(s⁺/τ) ÷ Σ e^(s/τ) )     s⁺ = score of the positive, τ = temperature" },
    { h: "Why easy negatives stop teaching", p: [
      "Random passages are nearly always about something else. After a short time, the model tells them apart without effort. The loss is close to zero, and so is the gradient. You can train for days and learn very little.",
      "What users need is the fine distinction: this version of the product and not the older one, this side effect and not that one. A **hard negative** is a passage that looks right and isn't. It's where the learning happens."] },
    { h: "A worked example with real numbers", p: [
      "Take a temperature of 0.1. The positive scores 0.8. With three random negatives at 0.1, the loss is about 0.003. The model is satisfied and barely changes.",
      "Now swap one of them for a hard negative that scores 0.75. The loss rises to about 0.48, more than 170 times higher. Nearly all of that pressure goes to one place: push this passage and this query apart. One good hard negative can teach more than a thousand random ones."],
      c: `import numpy as np

def loss(pos, negs, t=0.1):
    s = np.array([pos, *negs]) / t
    return -s[0] + np.log(np.exp(s).sum())

print(f"easy only: {loss(0.8, [0.1, 0.1, 0.1]):.4f}")
print(f"one hard:  {loss(0.8, [0.75, 0.1, 0.1]):.4f}")` },
    { h: "Where to find them", p: [
      "**Keyword search.** Take the top BM25 results that aren't the answer. They share words with the query but often miss the point. It's a simple, strong start.",
      "**The model itself.** Search your collection with the current model and take the high-ranking wrong results. These are exactly the mistakes it makes today. Since the model changes as it learns, repeat this now and then. Systems that refresh the negatives during training do better than those that pick them once.",
      "**A language model.** Ask it to write a passage that looks relevant but doesn't answer the question. That's handy when you have few documents."] },
    { h: "The trap: false negatives", p: [
      "Your labels are never complete. The passage your search ranks third may be a perfectly good answer that nobody marked. Train on it as a negative, and you teach the model to push away the right answer. The harder you mine, the more often it happens.",
      "There are three defences. Skip the very top of the list and sample from lower ranks. Drop negatives that score almost as high as the positive. Or let a stronger model, such as a cross-encoder, check each candidate and throw out those that are in fact relevant."] },
    { h: "Hard ones only? No", p: [
      "It sounds logical to train on hard cases alone. It doesn't work well. In a real search, the model has to beat millions of easy passages as well as a few hard ones. A model that never sees easy ones can forget how to handle them, and strange results appear.",
      "So mix them. Keep plenty of in-batch negatives and add one or two hard ones for each query. That's the pattern in most published recipes."] },
    { h: "What people get wrong", p: [
      "**“Results that users didn't click are hard negatives.”** They were shown because they were good. People skip results for many reasons: they had found the answer already, or never scrolled that far.",
      "**“More hard negatives are always better.”** Past one or two per query, quality often falls, mostly because of false negatives.",
      "**“The training loss went up, so it got worse.”** With harder negatives the loss should be higher. Judge the model by search results on a test set."] },
    { h: "When this matters in your work", p: [
      "If a ready-made model confuses things that your experts would never confuse, fine-tuning with hard negatives is often the fix. A few thousand good triples of query, right passage and near miss can be enough to see a gain.",
      "Start with your failures. Every wrong result that a user reported is a hard negative with a label on it."] }],
  uses: [
    { h: "Specialised search", p: "Medical, legal and parts-catalogue search depend on telling near-identical things apart, which is what hard negatives train." },
    { h: "Face and product matching", p: "The same idea teaches a model to separate two people who look alike, or two phone cases for different models." }],
  cases: [C("Facebook", "Facebook rebuilt its search for people, groups and events around embeddings. Its team tried results that were shown but not clicked as negatives, and recall for people search fell by 55 percentage points compared with random negatives. Hard negatives taken from the same training batch did help: recall rose by 8.38% for people, 7% for groups and 5.33% for events. More than two per example made it worse. For negatives mined from the index, ranks 101 to 500 worked better than the very top.", "https://arxiv.org/abs/2006.11632", "Embedding-based Retrieval in Facebook Search")],
  bench: { p: "Hard negatives should show up as better ranking, so test search, not the loss.", rows: [M("BEIR", "Search on 18 datasets the model wasn't trained on", "Good for checking that the gain isn't limited to your training domain", "https://arxiv.org/abs/2104.08663")] },
  research: [
    L("Dense Passage Retrieval", "https://arxiv.org/abs/2004.04906", "Showed that in-batch negatives plus one BM25 hard negative are enough to beat strong keyword search on several question sets."),
    L("ANCE", "https://arxiv.org/abs/2007.00808", "Mines negatives from the whole collection with an index that is refreshed during training."),
    L("RocketQA", "https://arxiv.org/abs/2010.08191", "Uses a cross-encoder to remove false negatives before training."),
    L("SimCSE", "https://arxiv.org/abs/2104.08821", "Good sentence vectors with almost no labels. With labels, contradicting sentences serve as hard negatives."),
    L("NV-Retriever", "https://arxiv.org/abs/2407.15831", "Compares ways of mining and filters negatives by the positive's own score.")],
  links: [],
  cards: [
    Q("Why do random negatives stop helping after a while?", "The model already separates them easily, so the loss and the gradient are close to zero.", ["The model separates them already, so the gradient is near zero", "They push the positive passage away from the query", "They take up memory needed for the positive passages", "They make the vectors longer in every step"], ["easy|already|zero|gradient|loss|nothing"]),
    Q("What is a false negative in training data?", "A passage that is relevant but was labelled, or used, as irrelevant.", ["A relevant passage that is treated as irrelevant", "An irrelevant passage that is treated as relevant", "A passage the model ranks too low by mistake", "A negative that is too easy to teach anything"], ["relevant|right|good|correct|answer", "irrelevant|label|treated|negative|unmarked|wrong"]),
    Q("What are in-batch negatives?", "The positives of the other queries in the batch, reused as negatives.", ["The other queries' positives in the same batch", "The passages the model got wrong in the last batch", "The passages that appear twice in one batch", "The hardest passages chosen before each batch"], ["other|same batch|rest"]),
    Q("Why not train on hard negatives alone?", "In real search the model must also beat millions of easy passages, and it can lose that skill.", ["The model may stop handling easy passages well", "The model would train too fast and stop early", "Hard negatives can't be put in the same batch", "The temperature would have to be set to zero"], ["easy|forget|million|real|mix|distribution"]),
    Q("Why are shown-but-not-clicked results poor negatives?", "They were shown because they fit well, and people skip good results for many reasons.", ["They are often relevant and just weren't needed", "They are too different from the query to help", "They contain no text the model can learn from", "They always come from the same few users"], ["relevant|good|fit|reason|scroll|still"]),
    Q("How can you lower the risk of false negatives?", "Skip the very top ranks, drop those scoring close to the positive, or check them with a cross-encoder.", ["Sample below the top ranks, or check with a cross-encoder", "Take only the top result from each search", "Increase the temperature until the loss is zero", "Use fewer dimensions for the negative passages"], ["skip|lower rank|cross-encoder|check|filter|threshold|drop|remove"])],
  scenarios: [
    { q: "A parts supplier's search confuses “M8 bolt, 40 mm” with “M8 bolt, 50 mm”. A machine-learning team fine-tuned the model on 50,000 pairs of queries and correct parts, with random other parts as negatives. Nothing improved. What would you change?",
      points: [P("Random parts are too easy to teach fine differences", "random", "easy", "too different"), P("Use near-identical parts as hard negatives", "hard negative", "near", "similar", "same size", "variant"), P("Avoid marking parts that really are interchangeable as wrong", "interchange", "equivalent", "false negative", "also correct"), P("Exact sizes may be better handled by filters or keyword search", "filter", "keyword", "exact", "structured", "hybrid")],
      model: "Random negatives teach the model that a bolt isn't a hinge, which it already knew. I'd build hard negatives from the catalogue: the same bolt in another length, thread or grade. Before that, I'd ask the supplier which parts are interchangeable, so we don't teach the model to reject valid answers. I'd also question the tool. Length and thread are exact facts, so reading them from the query and filtering on them may beat any embedding. Then I'd test both on real queries." },
    { q: "Your team mines hard negatives from the top five search results. Training looks fine, but the new model is worse on the test set. When an expert reads 100 of the mined negatives, 30 of them turn out to answer the question. What do you do?",
      points: [P("30% are false negatives and teach the wrong thing", "false negative", "30", "wrong lesson", "correct answers"), P("Sample from lower ranks instead of the top five", "lower", "rank", "deeper", "skip"), P("Filter with a cross-encoder or language model", "cross-encoder", "filter", "language model", "judge", "check"), P("Mark the found answers as positives and retrain", "positive", "relabel", "add", "retrain")],
      model: "Those 30 are false negatives. We've been training the model to push away good answers, so of course it got worse. I'd take negatives from further down, perhaps ranks 50 to 200, and run each through a cross-encoder to drop any that score close to the known answer. The good answers we found are valuable, so I'd add them as positives. Then I'd have the expert check another 100. If fewer than about 5% are wrong, I'd retrain." }]
});
POST("embeddings", 3, {
  id: "approximate-search", title: "Approximate search and HNSW", short: "HNSW", rel: ["kv-cache"],
  subs: ["Why exact search fails at scale", "How HNSW searches", "The three settings", "Inverted lists", "Filters", "Measuring recall"],
  summary: "Comparing a query with every vector is exact but slow. An index such as HNSW visits only a few hundred of them and still finds nearly all the right ones.",
  intro: "You're in a city you don't know, looking for the closest bakery to a certain address. You don't measure the distance to every bakery in the country. You take the motorway to the right region, then main roads, then side streets. The most popular vector index, HNSW, works just like that.",
  sections: [
    { h: "When exact search is too slow", p: [
      "Exact search compares the query with every vector. For 10,000 vectors that's instant, and you should do it: no index, no settings, no mistakes. The trouble starts in the millions.",
      "Tricks from ordinary databases don't help. A sorted index works on one column. With hundreds of dimensions, everything is almost equally far from everything else, and methods that split the space end up checking most of it anyway. So we accept a deal: miss a few of the true neighbours in return for a search that's hundreds of times faster."] },
    { h: "How HNSW searches", p: [
      "**HNSW** stands for hierarchical navigable small world. Picture each vector as a dot, linked to some of its near neighbours. To search, start somewhere and move to whichever neighbour is closest to the query. Repeat until no neighbour is closer.",
      "On its own, that takes many small steps. So HNSW adds layers. The top layer has a few dots with long links, the motorways. Each layer below has more dots and shorter links. You start at the top, go as far as you can, drop a layer and go on. At the bottom, with all the dots, you search carefully around the place you've reached."] },
    { h: "A worked example: how much work is saved", p: [
      "Take 10 million vectors with 768 numbers each. Exact search does 10 million comparisons, or about 7.7 billion multiplications, for each query.",
      "HNSW with common settings may look at around 2,000 vectors. That's 5,000 times fewer. The price is memory. The vectors take 30.7 GB as 4-byte numbers. The links add about 32 per vector at the bottom layer, 4 bytes each, so another 1.3 GB. And because the search jumps around, all of it should be in fast memory."],
      c: `n, d, m = 10_000_000, 768, 16

exact = n * d
visited = 2_000                      # typical, depends on the settings
print(f"exact: {exact / 1e9:.1f} billion multiplications per query")
print(f"HNSW:  {visited * d / 1e6:.1f} million, {n // visited:,}x fewer")
print(f"vectors {n * d * 4 / 1e9:.1f} GB, links {n * 2 * m * 4 / 1e9:.1f} GB")` },
    { h: "The settings that matter", p: [
      "**M** is the number of links per dot. More links mean better recall and more memory. Between 16 and 32 suits most data. **ef_construction** is how carefully links are chosen while building. Higher makes a better index and a slower build.",
      "**ef_search** is the one you'll use most. It's how many candidates the search keeps in hand. Raise it and you find more of the true neighbours, but each query takes longer. You can change it at any time without rebuilding. Start there when results look incomplete."] },
    { h: "Other ways to index", p: [
      "**IVF** groups the vectors into, say, 4,000 clusters. A query is compared with the cluster centres and then only with vectors in the nearest few. It uses less memory than HNSW and builds faster, but needs to be rebuilt when the data shifts.",
      "**Quantization** makes the vectors smaller: 1 byte per number instead of 4, or far less with product quantization. You search the small versions, then check the best hundred with the full ones. **Disk-based** indexes keep most data on SSD and only a small map in memory. For hundreds of millions of vectors, that's often the only affordable option."] },
    { h: "Filters, updates and deletes", p: [
      "Real queries come with conditions: only this customer, only this year. If you search first and filter afterwards, a strict filter can leave you with nothing. If you filter first, the graph's links may lead through dots you're not allowed to use. Good databases check the filter while walking the graph, and switch to exact search when few vectors remain. Test this with your strictest filter.",
      "Deletes are awkward too. Most systems only mark a dot as deleted and go on walking through it. After many deletes, search gets slower and recall drops, so plan for a rebuild."] },
    { h: "What people get wrong", p: [
      "**“Our search returns the wrong results, so the index must be bad.”** Compare it with exact search on a few hundred queries. If both give the same results, the index is fine and the embeddings are the problem.",
      "**“Recall in a vector index means answer quality.”** Here, recall is the share of true nearest neighbours found. The nearest neighbours may still be useless.",
      "**“We need a vector database.”** Below about 100,000 vectors, a plain array and exact search will often do. Your existing database may have a vector extension as well."] },
    { h: "When this matters in your work", p: [
      "Before you choose a product, write down four numbers: how many vectors, how many queries a second, how strict the filters are and how often data changes. They'll decide more than any benchmark.",
      "Then set a target such as “95% of the true top 10”, and tune ef_search until you reach it. In an interview, be ready to describe the layers of HNSW and to say what you'd check first if results looked wrong."] }],
  uses: [
    { h: "Recommendations in real time", p: "Finding the closest 500 songs or products among millions has to take a few milliseconds, as it's only the first step." },
    { h: "Finding duplicates", p: "Spotting near-identical images or documents in a huge collection is the same search, with a tight distance limit." }],
  cases: [C("Spotify", "Spotify built its first library, Annoy, in 2013, and it powered features such as Discover Weekly. As needs grew, it built Voyager on top of HNSW. Spotify reports more than 10 times the speed of Annoy at the same recall, or up to 50% more accuracy at the same speed, with up to 4 times less memory. The saving comes from storing each number in 8 bits. Voyager has served live traffic since 2022, and many teams simply load it in memory instead of running a separate database.", "https://engineering.atspotify.com/2023/10/introducing-voyager-spotifys-new-nearest-neighbor-search-library/", "Spotify: Introducing Voyager")],
  bench: { p: "Always read these as a curve of recall against speed, never as one number.", rows: [M("ANN-Benchmarks", "Recall against queries per second for many index types", "Still the reference, though its datasets fit in memory and have no filters", "https://arxiv.org/abs/1807.05614")] },
  research: [
    L("HNSW", "https://arxiv.org/abs/1603.09320", "The original paper on layered graphs. Figure 1 explains the whole idea."),
    L("The Faiss library", "https://arxiv.org/abs/2401.08281", "The design of the most widely used toolkit, with a clear account of the trade-offs."),
    L("Accelerating Large-Scale Inference with Anisotropic Vector Quantization (ScaNN)", "https://arxiv.org/abs/1908.10396", "Google's way of shrinking vectors so that the errors matter least for the top results."),
    L("ANN-Benchmarks", "https://arxiv.org/abs/1807.05614", "How to compare methods fairly. Very different designs can reach similar trade-offs.")],
  links: [],
  cards: [
    Q("In HNSW, what are the upper layers for?", "They have few points and long links, so the search gets close to the target in a few big steps.", ["Covering long distances in a few steps", "Storing the vectors that are used most often", "Keeping a backup of the bottom layer", "Checking the final results for mistakes"], ["long|far|fast|quick|big|jump|coarse|distance"]),
    Q("Results look incomplete. Which HNSW setting can you raise without rebuilding?", "ef_search, the number of candidates kept during a search.", ["ef_search", "ef_construction", "M, the number of links", "The number of dimensions"], ["ef_search|ef search|efsearch|ef"]),
    Q("What does recall mean for a vector index?", "The share of the true nearest neighbours that the index found.", ["The share of true nearest neighbours it found", "The share of answers that users were happy with", "The share of vectors that fit in memory", "The share of queries answered in time"], ["true|exact|real|actual", "neighbo|found|nearest|share"]),
    Q("How do you tell a bad index from bad embeddings?", "Run exact search on the same queries. If the results are the same, the index is fine.", ["Compare its results with exact search", "Compare its speed with another database", "Rebuild the index and see if the scores change", "Check that all vectors have the same length"], ["exact|brute|full|every"]),
    Q("You search first and then apply a strict filter. What can go wrong?", "Few or no results are left, because the nearest vectors didn't meet the filter.", ["You may be left with few or no results", "You may get results from deleted documents", "The vectors must be embedded a second time", "The graph loses its links to other layers"], ["few|no result|none|empty|nothing|left|missing"]),
    Q("When is exact search the better choice?", "With small collections, up to roughly 100,000 vectors, where it is fast enough and never misses.", ["With small collections, where it's fast enough", "With large collections, where accuracy matters more", "With long vectors, where graphs don't work", "With many users, where indexes get too slow"], ["small|few|100|10,000|little|tiny"])],
  scenarios: [
    { q: "A photo app has 20 million image vectors. Searches with a filter for one user's own photos, usually a few thousand, often return only one or two images, although the user has many that fit. Without the filter, search works well. What's happening and how would you fix it?",
      points: [P("The filter is applied after the search, so other people's photos use up the results", "after", "post-filter", "other user", "removed", "then removes"), P("One user's photos are a tiny share of 20 million", "tiny", "small", "few", "share", "0.0"), P("Filter by user first and search those few thousand exactly", "first", "exact", "per user", "partition", "pre-filter", "separate"), P("Test with the strictest real filters", "test", "measure", "strict")],
      model: "The search finds the nearest images among all 20 million and then removes other people's. A user with 3,000 photos owns 0.015% of the collection, so hardly any survive. I'd turn it round: select the user's photos first, then compare with all of them exactly. A few thousand comparisons take well under a millisecond and never miss. Storing vectors by user makes that easy, and it's safer for privacy too. I'd add tests with our strictest filters." },
    { q: "An online shop's vector search got slower and worse over six months, though traffic is steady and the model hasn't changed. Products are added and removed every day. What do you check, and what would you put in place?",
      points: [P("Deleted items may still sit in the graph and get in the way", "delete", "marked", "tombstone", "removed", "stale"), P("Compare with exact search to measure real recall", "exact", "recall", "compare", "measure"), P("Rebuild or compact the index", "rebuild", "compact", "reindex"), P("Schedule this and set an alert on recall and speed", "schedule", "regular", "alert", "monitor")],
      model: "I'd suspect the daily changes. Many indexes don't remove deleted items, they only mark them, so searches wade through dead entries. I'd check how many there are, then take 500 real queries and compare our results with exact search. If recall has fallen, I'd rebuild the index beside the old one and switch over. After that, I'd schedule a rebuild whenever deletes pass a limit, perhaps 20%, and track recall and response time so we notice before customers do." }]
});
POST("embeddings", 4, {
  id: "re-embedding", title: "Re-embedding and changing models", short: "Re-embedding", rel: ["evals"],
  subs: ["Why models can't mix", "Planning the bill", "Blue-green switch", "Embedding only what changed", "Adapters", "Versioning"],
  summary: "Vectors from two models can't be compared, so a new model means embedding everything again. Good planning turns that from a crisis into a routine job.",
  intro: "A better embedding model comes out. You change one line in the config, and by lunch your search returns nonsense. Nothing crashed. The new model's query vectors are being compared with the old model's document vectors, and the numbers look perfectly normal while meaning nothing at all.",
  sections: [
    { h: "Why two models don't mix", p: [
      "Each model invents its own space in training. What lies in the direction “about payments” in one may be “about sport” in another. If the sizes differ, you get an error, and that's the lucky case. If both use 1,024 numbers, everything runs and the results are random.",
      "The same goes for smaller changes. A new version of the same model, a different instruction prefix or a new way of cutting documents into chunks can shift the vectors. Treat model, version, prefix, chunking and normalisation as one unit. Change any part, and the old vectors are no longer valid."] },
    { h: "A worked example: time and money", p: [
      "Say you have 5 million chunks of 400 tokens. That's 2 billion tokens. At an example price of $0.02 per million tokens, embedding them all costs $40. The money is rarely the problem.",
      "Time can be. With a limit of 5 million tokens a minute, you need 400 minutes, almost 7 hours, if nothing goes wrong. For 500 million chunks, the same limit means 28 days. Building the new index takes time as well, and for a while you store both sets of vectors. So work out the numbers first. They decide which of the methods below you need."],
      c: `def plan(chunks, tokens=400, usd_per_m=0.02, tokens_per_min=5_000_000, dims=1024):
    total = chunks * tokens
    return dict(cost_usd=round(total / 1e6 * usd_per_m),
                hours=round(total / tokens_per_min / 60, 1),
                extra_storage_gb=round(chunks * dims * 4 / 1e9, 1))

for n in (5_000_000, 500_000_000):
    print(f"{n:>11,}", plan(n))` },
    { h: "First ask if it's worth it", p: [
      "A better place on a leaderboard doesn't mean better results for you. Take 200 to 500 real queries with known answers and a sample of your documents. Embed both with the new model and compare recall with the old one.",
      "Look at what got worse, too. A new model may gain 5 points on average and still lose on product codes or on one of your languages. If the gain is small, spend your time on chunking or a reranker instead."] },
    { h: "Switching without downtime", p: [
      "The safe way is to run two indexes side by side. First, send every new or changed document to both. Then embed the old documents into the new index in the background. Next, run real queries against both and compare, without showing users the new results. Finally, move traffic over, 5% first and then the rest.",
      "Keep the old index for a week or two. If something goes wrong, you switch back in seconds. The key rule: a query must always use the same model as the index it searches. Tie them together in one setting so that nobody can change half of it."] },
    { h: "Embedding only what changed", p: [
      "Most re-embedding isn't caused by a new model but by everyday edits. If someone fixes a typo on a 50-page wiki, you don't want to embed 50 pages.",
      "Store a **hash** of each chunk's text next to its vector. On every update, cut the page into chunks again, compare the hashes, and embed only those that differ. Keep a second hash for details such as access rights. If only those changed, update the record and leave the vector alone. On busy systems, this saves most of the bill."] },
    { h: "Can you avoid a full re-embedding?", p: [
      "Sometimes. An **adapter** is a small learned function that maps vectors from the new model into the old model's space. You train it on a sample of texts embedded with both. New queries go through it and search the old index. One recent study reports getting back 95 to 99% of the recall of a full re-embedding.",
      "Another route is to train the new model so that it stays compatible with the old one. Both are bridges. They buy time, but the old index still limits what the new model can show."] },
    { h: "What people get wrong", p: [
      "**“Same number of dimensions, so they're compatible.”** The size says nothing about the meaning of the axes.",
      "**“We'll re-embed documents as people open them.”** Then one index holds two kinds of vector, and scores can't be compared between them. Use two indexes until the move is done.",
      "**“We can delete the text now that we have the vectors.”** Without the original text you can never change the model."] },
    { h: "When this matters in your work", p: [
      "Embedding models improve quickly, and hosted ones get retired. You'll do this more than once, so build for it from the first day. Save the original text, the model name and version, and the chunking settings with each vector.",
      "In an interview, a good answer to “how would you upgrade the embedding model?” names the test, the second index, the gradual switch and the way back."] }],
  uses: [
    { h: "Search over living documents", p: "Wikis, tickets and code change all day. Hash checks keep the index fresh without paying for unchanged text." },
    { h: "Moving to another provider", p: "A company that leaves a hosted model for its own faces the same job: two indexes, a comparison and a gradual switch." }],
  cases: [C("Notion", "At first, any edit made Notion cut the whole page into pieces, embed them all again and upload them. In 2025 it began to store two hashes for each piece, one for the text and one for details such as permissions. Now only pieces with changed text are embedded again, and a change of permissions skips embedding altogether. This cut the volume of data by 70%. Notion also changed to a newer embedding model while it was moving to another vector database, so it did one rebuild instead of two.", "https://www.notion.com/blog/two-years-of-vector-search-at-notion", "Notion: Two years of vector search at Notion")],
  bench: { p: "Use a public benchmark to choose what to test, and your own queries to decide.", rows: [M("MTEB", "Embedding quality over eight kinds of task", "Handy for a shortlist. Differences of a point or two rarely justify a move", "https://arxiv.org/abs/2210.07316")] },
  research: [
    L("Drift-Adapter", "https://arxiv.org/abs/2509.23471", "A small layer that lets new queries search an old index, with 95 to 99% of the recall of re-embedding everything."),
    L("Towards Backward-Compatible Representation Learning", "https://arxiv.org/abs/2003.11942", "Trains a new model whose vectors can be compared directly with old ones, tested on face recognition."),
    L("Harnessing the Universal Geometry of Embeddings", "https://arxiv.org/abs/2505.12540", "Translates between the spaces of two models without any paired examples. It also shows a privacy risk."),
    L("MTEB: Massive Text Embedding Benchmark", "https://arxiv.org/abs/2210.07316", "Tested 33 models and found that none was best at everything, a good reason to run your own test.")],
  links: [],
  cards: [
    Q("Two models both give 1,024 numbers. Why can't you compare their vectors?", "Each model has its own space, so the same position means something different in each.", ["Each model gives its axes a different meaning", "Each model rounds its numbers in a different way", "Each model needs its own type of database", "Each model produces vectors of different length"], ["space|axes|axis|meaning|different|own|direction"]),
    Q("How do you change models without downtime?", "Build a second index beside the old one, compare, then move traffic over step by step.", ["Build a second index and move traffic gradually", "Overwrite the old vectors one document at a time", "Turn off search while the new vectors are made", "Mix both kinds of vector and rank by score"], ["second|two|both|parallel|side by side|new index|blue", "switch|move|traffic|gradual|compare|over"]),
    Q("How does a hash of each chunk save money?", "It shows which chunks really changed, so only those are embedded again.", ["Only chunks whose text changed are embedded", "Shorter chunks are cheaper to embed", "Equal vectors are stored only one time", "The hash replaces the vector in the index"], ["changed|differ|only|unchanged|same|skip"]),
    Q("What can an adapter do when you upgrade the model?", "Map new query vectors into the old space, so you can keep the old index for now.", ["Map new query vectors into the old model's space", "Turn old vectors back into the original text", "Speed up the re-embedding of all documents", "Choose the better model for each query"], ["map|translat|convert|transform|project", "old|index|space|existing|legacy"]),
    Q("Why keep the original text once everything is embedded?", "A new model needs the text. Vectors from the old model can't be upgraded.", ["You need it to embed again with another model", "You need it to compute the distance between vectors", "You need it to compress the vectors later", "You need it to check that the vectors have length 1"], ["again|new model|re-embed|reembed|another|change|upgrade"]),
    Q("Besides the model, what else makes old vectors invalid when it changes?", "The chunking, the instruction prefix or the normalisation.", ["The way documents are cut into chunks", "The number of users who search the index", "The country where the server is located", "The order in which documents were added"], ["chunk|prefix|instruction|normali|split|preprocess"])],
  scenarios: [
    { q: "Your hosted embedding model will be switched off in 60 days. You have 80 million chunks and a rate limit that lets you embed 2 million chunks a day. Search is used around the clock. What's your plan?",
      points: [P("80 million at 2 million a day is 40 days, so start soon", "40", "days", "start", "time"), P("Test candidate models on your own queries first", "test", "compare", "evaluat", "queries"), P("Fill a second index in the background and write updates to both", "second", "both", "parallel", "background", "dual"), P("Move traffic gradually and keep a way back", "gradual", "rollback", "back", "5%", "switch")],
      model: "The background work alone takes 40 days, so I can't spend more than about 10 on choosing. In the first week I'd test two or three models on a few hundred real queries, and ask for a higher rate limit. Then I'd write all new documents to both indexes and embed the old ones in the background, the most used first. Around day 50 I'd compare live queries, then move traffic in steps. The old index stays until the shutdown, as our way back." },
    { q: "A wiki company's embedding bill has tripled, although the number of pages is steady. You find that each time someone edits a page, or changes who can see it, the whole page is embedded again. How do you bring the cost down?",
      points: [P("Hash each chunk and embed only those that changed", "hash", "changed", "chunk", "diff"), P("Handle permission changes without embedding", "permission", "metadata", "access", "separate"), P("Wait a short while so that many quick edits count as one", "debounce", "wait", "batch", "delay", "quick edits"), P("Check that search results stay fresh and correct", "fresh", "check", "test", "monitor", "quality", "shows up")],
      model: "Most of this work changes nothing. I'd store a hash for each chunk and embed only chunks whose text is different. A typo on a long page then costs one chunk instead of fifty. Permissions aren't part of the text, so I'd keep them as fields on the record and update those alone. People often save many times in a row, so I'd wait a few minutes after the last edit. Then I'd track cost per edit and the time until an edit shows up in search." }]
});
POST("embeddings", 5, {
  id: "exact-strings", title: "Why embeddings miss exact strings", short: "Exact strings", rel: ["rag"],
  subs: ["Why codes blur", "How BM25 scores", "Rare names", "Merging two lists", "Learned sparse search", "A limit in the maths"],
  summary: "Embeddings are good at meaning and poor at exact matches such as part numbers, error codes and rare names. Keyword search has the opposite strengths, so good systems use both.",
  intro: "A technician types “E-4471” into your new AI search. It returns three well-written articles about error codes in general and one about E-4417. The old search box, which nobody liked, would have found the right page at once. This is the most common way that a move to embeddings disappoints people.",
  sections: [
    { h: "Why codes blur", p: [
      "A model doesn't read “E-4471” as one thing. The tokenizer splits it into pieces such as “E”, “-”, “44” and “71”. The model has never seen this code in training, so it does the best it can: this looks like an error code. The vector says just that.",
      "Now compare E-4471 with E-4417. Almost the same pieces, the same kind of thing, almost the same vector. For the model, that's a success. It was trained to put similar things together. For the technician, it's a wrong answer."] },
    { h: "Keyword search does the opposite", p: [
      "Classic keyword search counts words. The standard formula, **BM25**, combines three ideas. A word that is rare in the collection counts for more. Repeating a word helps, but less each time. And long documents get no advantage just for being long.",
      "The first idea is the one that matters here. A code that appears in 2 documents out of 100,000 is an extremely strong signal. But BM25 knows nothing about meaning. Ask for “laptop won't start” and it will miss “computer has no power”."] },
    { h: "A worked example: the weight of rarity", p: [
      "BM25 gives each word a weight called **inverse document frequency**. In a collection of 100,000 documents, the word “error” appears in 20,000 of them. Its weight is about 1.6. The code “E-4471” appears in 2. Its weight is about 10.6.",
      "So one match on the code counts for more than six matches on “error”. No training was needed and no one had to list the codes. The arithmetic does it alone, and it works on the day a new code is added."],
      f: "idf = ln( 1 + (N − n + 0.5) ÷ (n + 0.5) )     N = documents, n = those with the word",
      c: `from math import log

def idf(n, N=100_000):
    return log(1 + (N - n + 0.5) / (n + 0.5))

def rrf(*lists, k=60):                     # merge ranked lists
    score = {}
    for ranked in lists:
        for r, doc in enumerate(ranked, 1):
            score[doc] = score.get(doc, 0) + 1 / (k + r)
    return sorted(score, key=score.get, reverse=True)

print(round(idf(20_000), 1), round(idf(2), 1))
by_words   = ["E-4471 fix", "Error index", "Power guide"]
by_meaning = ["Error basics", "E-4471 fix", "Power guide"]
print(rrf(by_words, by_meaning)[0])` },
    { h: "Rare names are hard too", p: [
      "It isn't just codes. Researchers tested embedding search on simple questions about people and places, such as where someone was born. Plain keyword search did far better, above all for names that aren't famous.",
      "The model knows well-known names from training and has learned good vectors for them. For a name it has rarely seen, the vector mostly says “some person”. Your customers, your colleagues and your internal projects are all rare names."] },
    { h: "Using both", p: [
      "**Hybrid search** runs both and merges the lists. The scores can't be added, since they're on different scales. **Reciprocal rank fusion** ignores the scores and uses only the ranks: each document gets 1 ÷ (60 + rank) from each list. Documents that do well in both rise to the top. It needs no training and is hard to beat as a first step.",
      "You can add more. Recognise codes in the query with a simple pattern and look them up directly. Put a reranker on the merged list, so that a model reads the top candidates properly."] },
    { h: "Learned sparse search", p: [
      "There's a third way. Models such as **SPLADE** also give weights to words, but they learn them, and they can add words that aren't in the text. A page on “laptop” may get some weight for “computer”. The result still works with an ordinary keyword index.",
      "It keeps much of the exact matching and gains some meaning. It costs more to index, and rare codes can still be split into pieces, so test it on yours."] },
    { h: "A limit in the maths", p: [
      "Will bigger models solve this? Not fully. A 2025 paper proves that for any vector size there are combinations of documents that no query vector can return as its top results. The authors built a very simple test around this, called LIMIT, and strong embedding models did poorly on it, while BM25 did well.",
      "The lesson isn't that embeddings are bad. One vector has limited room, and a list of exact words has a place for every one of them."] },
    { h: "What people get wrong", p: [
      "**“Semantic search is newer, so it replaces keywords.”** They fail on different queries. That's why the mix is better than either.",
      "**“We'll fine-tune the model to learn our codes.”** You'd have to do it again for each new code. An index learns it the moment you add the page.",
      "**“Our tests look great.”** Check what's in them. If your test questions were written by a person or a model in full sentences, the short code queries your users really type are missing."] }],
  uses: [
    { h: "Technical support", p: "Queries mix symptoms in plain words with model numbers and error codes. Each half needs a different kind of search." },
    { h: "Code and logs", p: "Function names, IDs and stack traces are exact strings, which is why coding tools still rely heavily on plain text search." }],
  cases: [C("Anthropic", "Anthropic measured this for RAG. Its example is a query for “Error code TS-999”: embeddings may return pages about error codes in general, while BM25 looks for that exact text. In its tests, embeddings alone missed the right passage in the top 20 in 5.7% of cases. Adding a short description of context to each chunk brought that to 3.7%. Adding BM25 brought it to 2.9%, and a reranker to 1.9%.", "https://www.anthropic.com/news/contextual-retrieval", "Anthropic: Introducing Contextual Retrieval")],
  bench: { p: "Choose tests that contain the kind of query your users type.", rows: [
    M("BEIR", "Search on 18 datasets without training on them", "Still useful, partly because BM25 remains a strong baseline on it", "https://arxiv.org/abs/2104.08663"),
    M("LIMIT", "Very simple queries that single vectors can't all answer", "New, and deliberately hard for embeddings", "https://arxiv.org/abs/2508.21038")] },
  research: [
    L("On the Theoretical Limitations of Embedding-Based Retrieval", "https://arxiv.org/abs/2508.21038", "Proves that single vectors can't represent every combination of results, and shows it with a simple test."),
    L("Simple Entity-Centric Questions Challenge Dense Retrievers", "https://arxiv.org/abs/2109.08535", "Embedding search does much worse than keywords on plain questions about less famous people and places."),
    L("BEIR", "https://arxiv.org/abs/2104.08663", "Tested ten systems on 18 datasets and found BM25 a robust baseline."),
    L("SPLADE", "https://arxiv.org/abs/2107.05720", "Learns word weights and adds related words, while keeping the benefits of a keyword index.")],
  links: [],
  cards: [
    Q("Why do “E-4471” and “E-4417” get almost the same embedding?", "They split into similar pieces and mean the same kind of thing to the model: an error code.", ["To the model, both are just “some error code”", "The model sorts the digits before reading them", "The index rounds similar vectors to one value", "Numbers are removed before the text is embedded"], ["similar|same|kind|piece|token|look|error code|just"]),
    Q("In BM25, why does a match on a rare word count for more?", "It narrows the search down more, so it gets a higher inverse document frequency.", ["It appears in few documents, so it's a strong clue", "It is usually longer than a common word", "It is more likely to be spelled correctly", "It appears earlier in most documents"], ["few|rare|idf|frequen|signal|narrow|clue|document"]),
    Q("Why does rank fusion use ranks and not scores?", "BM25 and similarity scores are on different scales, so they can't be added.", ["The two kinds of score are on different scales", "The scores are lost when the lists are merged", "The ranks take less memory than the scores", "The scores change each time you search"], ["scale|differ|compar|range|unit"]),
    Q("What does BM25 miss that embeddings find?", "Matches in meaning without shared words, such as “won't start” and “no power”.", ["Texts with the same meaning but other words", "Texts that contain the exact code you typed", "Texts that are longer than the average", "Texts that use a word more than one time"], ["meaning|synonym|other words|different words|paraphras|semantic"]),
    Q("Would a much larger embedding fix every missed combination of results?", "No. For any fixed size, some combinations can't be represented.", ["No, any fixed size leaves some impossible", "Yes, if it has as many numbers as documents have words", "Yes, once it is trained on enough examples", "No, because larger vectors are always less accurate"], ["no|not|never|can't|limit|impossible"]),
    Q("How can learned sparse models such as SPLADE match a page that lacks your word?", "They add related words with a weight when the page is indexed.", ["They add related words to the page's index entry", "They translate your query into another language", "They compare the letters of similar words", "They ask a language model for each query"], ["add|expan|related|extra|synonym"])],
  scenarios: [
    { q: "A hospital supplier replaced its keyword search with an embedding model. Nurses who describe a problem in words are happy. The purchasing team, who paste in catalogue numbers, say that it's useless. Management asks which search to keep. What do you recommend?",
      points: [P("Keep both, since each fails where the other works", "both", "hybrid", "combine", "together", "neither alone", "beside"), P("Embeddings blur catalogue numbers", "blur", "exact", "number", "code", "similar"), P("Merge the lists by rank, or look up codes directly", "rank", "fusion", "rrf", "merge", "lookup", "pattern"), P("Test with real queries from both groups", "test", "both groups", "real", "measure", "logs")],
      model: "Neither alone. The nurses search by meaning, and embeddings are good at that. Purchasing searches for exact strings, which embeddings blur into “some catalogue number”. I'd bring keyword search back beside the new one and merge the two lists by rank. For anything that looks like a catalogue number, I'd do a direct lookup first and show the hit on top. To prove it, I'd take 200 real queries from each group and compare all three setups." },
    { q: "Your evaluation set for an internal search has 300 questions that a language model wrote from your documents. The new embedding search scores 94%. In the first week, staff complain that they can't find colleagues, projects or ticket numbers. Why didn't the test catch it?",
      points: [P("The test had full questions, not the short names and codes people type", "full", "short", "names", "codes", "sentence", "real"), P("Rare names and IDs are where embeddings are weak", "rare", "weak", "names", "id"), P("Build the test from real search logs", "logs", "real queries", "actual"), P("Add keyword search and report results by type of query", "keyword", "hybrid", "bm25", "by type", "segment")],
      model: "The test measured the wrong thing. A model writes tidy questions that reuse the meaning of the page, which is just what embeddings are good at. Staff type names, project titles and ticket numbers, and those are rare strings with vague vectors. I'd rebuild the test from real search logs and split it by type: names, IDs and full questions. Then I'd add keyword search, merge the lists, and report a score for each type so that one weak group can't hide in the average." }]
});
