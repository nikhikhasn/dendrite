/* One post for each parent topic. A parent topic may only appear in the network if it has a post here,
   or one that Claude wrote in the page (also marked hub: true). `parent` is the exact name its lessons use. */
{
const PARENT = (parent, post) => window.LESSONS.push({ hub: true, parent, title: parent, ...post });

PARENT("Transformers", {
  id: "transformers", short: "Transformers", track: "Foundations", rel: ["efficient-inference","model-adaptation"],
  summary: "One simple block, repeated many times, that turns a list of tokens into a prediction of the next one. Almost every modern language model is built this way.",
  intro: "Llama, GPT, BERT, and models that read images or fold proteins look like very different products. Open them up and you find the same block, stacked over and over. Learn that block once and you can read most model papers.",
  sections: [
    { h: "From words to a prediction", p: [
      "Text is first cut into **tokens**, which are words or parts of words. Each token has an ID, and each ID looks up a row in a big table. That row is a vector of a few thousand numbers: the token's starting meaning.",
      "The vectors then pass through a stack of identical-looking blocks. Each block adjusts every vector a little, using the other tokens as context. After the last block, one more matrix turns the final vector into a score for every token in the vocabulary. Softmax makes those scores probabilities, and the model picks the next token from them."] },
    { h: "Inside one block", p: [
      "A block has two parts that do different jobs. **Attention** moves information between tokens: it lets “it” collect meaning from “trophy”. The **feed-forward network** then works on each token alone. It expands the vector, applies a non-linear function, and shrinks it back. Much of what the model knows is stored there.",
      "Two small things make the stack trainable. **Normalisation** keeps the numbers in a sensible range before each part. A **residual connection** adds each part's output to its input, in place of replacing it."],
      f: "x = x + Attention(norm(x))\nx = x + FeedForward(norm(x))" },
    { h: "The shared notebook", p: [
      "Because every part only adds to the vector, you can picture that vector as a notebook that travels up the stack. Researchers call it the **residual stream**. Each layer reads the notebook, works something out, and writes a note. Later layers can use any earlier note.",
      "This also explains why very deep stacks can be trained at all. The gradient has a direct path back through the additions, so early layers still get a clear signal."] },
    { h: "A worked example: where 7 billion parameters live", p: [
      "Take the shape of Llama 2 7B: vectors of 4,096 numbers, 32 layers, a feed-forward width of 11,008 and a vocabulary of 32,000. You can count its parameters by hand.",
      "**Attention** has four matrices of 4,096 × 4,096, which is 67.1 million per layer. The **feed-forward** part has three matrices of 4,096 × 11,008, or 135.3 million. One layer is therefore 202.4 million, and 32 layers make 6.48 billion. The input table and the output matrix add 262 million more.",
      "The total is 6.74 billion. About 64% of it sits in the feed-forward networks, and only 32% in attention. That surprises most people, since attention gets all the fame."],
      c: `d, layers, ff, vocab = 4096, 32, 11008, 32000

attention = 4 * d * d            # query, key, value, output
feed_forward = 3 * d * ff        # a gated network has three matrices
embeddings = 2 * vocab * d       # input table and output matrix
total = layers * (attention + feed_forward) + embeddings

print(f"{total / 1e9:.2f}B")                                # 6.74B
print(f"feed-forward {layers * feed_forward / total:.0%}")  # 64%
print(f"attention {layers * attention / total:.0%}")        # 32%` },
    { h: "Why it replaced what came before", p: [
      "Recurrent networks read one token at a time and squeezed everything so far into one vector. Long texts were slow to train on, and early details faded.",
      "A transformer looks at all positions at once. In training, a causal mask hides the future, so one pass over a 1,000-token text gives about 1,000 predictions to learn from in parallel. That fits GPUs perfectly, and it's what made training on trillions of tokens practical."] },
    { h: "Three families", p: [
      "**Decoder-only** models such as GPT and Llama see only the past, and generate text. **Encoder-only** models such as BERT see both sides of each word. They can't write, but they are excellent for search, classification and embeddings. **Encoder-decoder** models such as T5 read an input fully, then write an output, which suits translation.",
      "Decoder-only won for general assistants because one simple goal, predicting the next token, covers almost any task you can write down. Encoders are still the cheaper choice when you need a label or a vector and not text."] },
    { h: "What has changed since 2017", p: [
      "The outline is the same, but most parts have been tuned. Rotary position encoding replaced fixed sine waves. Shared key and value heads made generation cheaper. Some models swap the feed-forward part for a **mixture of experts**, so they can know more without more work per token.",
      "The main weakness is still there: attention compares every token with every other, so cost grows with the square of the length. State space models such as Mamba avoid that, and several recent models mix both kinds of layer."] },
    { h: "Using this in practice", p: [
      "Open the `config.json` of any open model. `hidden_size`, `num_hidden_layers`, `intermediate_size` and `vocab_size` let you repeat the sum above. From the parameter count you get memory: at 2 bytes each, 6.74 billion parameters need about 13.5 GB before the cache.",
      "Also check `num_key_value_heads`, which decides how fast the cache grows, and `max_position_embeddings`, which is the length the model was set up for."] },
    { h: "What people get wrong", p: [
      "**“A transformer is attention.”** Attention only moves information around. Remove the feed-forward parts and the model loses most of its parameters and much of its knowledge.",
      "**“The model reads word by word like we do.”** It reads the whole prompt at once. Only writing happens one token at a time.",
      "**“Each layer has a clear job.”** There are trends, with early layers closer to spelling and grammar and later ones closer to the answer, but the work is spread out and overlaps."] }],
  uses: [
    { h: "Language assistants", p: "Every major chat model is a decoder-only transformer trained first to predict text, then adapted to follow instructions." },
    { h: "Beyond text", p: "Cut an image into patches, treat each patch as a token, and the same block can classify pictures. The idea also works for audio, code and protein sequences." }],
  cases: [
    C("Google Search", "In 2019 Google began using BERT, an encoder transformer, to rank results. It affected about one in ten English searches in the US. For “2019 brazil traveler to usa need a visa”, older systems missed the word “to” and showed results for Americans going to Brazil. Reading the whole query in context fixed that. Some models were heavy enough that Google served search results with Cloud TPUs for the first time.", "https://blog.google/products/search/search-language-understanding-bert/", "Google: Understanding searches better than ever before")],
  research: [
    L("Attention Is All You Need", "https://arxiv.org/abs/1706.03762", "The 2017 paper that introduced the transformer, for translation. Section 3 describes the block you just read about."),
    L("BERT", "https://arxiv.org/abs/1810.04805", "Showed that an encoder trained to fill in hidden words could then be adapted to many language tasks."),
    L("An Image is Worth 16x16 Words", "https://arxiv.org/abs/2010.11929", "Treated image patches as tokens and matched the best image networks when given enough training data."),
    L("Training Compute-Optimal Large Language Models", "https://arxiv.org/abs/2203.15556", "The Chinchilla paper. For a fixed training budget, model size and training data should grow together. Many earlier models were too big for their data.")],
  links: [
    L("The Illustrated Transformer", "https://jalammar.github.io/illustrated-transformer/", "The clearest set of pictures of the whole model.")],
  cards: [
    Q("What are the two main parts of a transformer block, and what does each do?", "Attention moves information between tokens. The feed-forward network then processes each token on its own.",
      ["Attention mixes tokens; the feed-forward network works on each one alone","Attention works on each token alone; the feed-forward network mixes tokens","Attention stores the facts; the feed-forward network adds word order","Attention picks the next token; the feed-forward network scores it"],
      ["attention","feed-forward|feedforward|ffn|mlp|feed forward"]),
    Q("Where do most parameters of a typical dense transformer sit?", "In the feed-forward networks: about 64% for a Llama 2 7B shape, against 32% in attention.",
      ["In the feed-forward networks","In the query, key and value matrices","In the token embedding table","In the normalisation layers"],
      ["feed-forward|feedforward|ffn|mlp|feed forward"]),
    Q("Why do residual connections make deep stacks trainable?", "Each layer adds to its input, so gradients have a direct path back to early layers.",
      ["Adding to the input gives gradients a direct path back","Replacing the input keeps the vectors small and stable","Skipping random layers stops the model overfitting","Sharing weights across layers cuts what must be learned"],
      ["add|skip|sum","gradient|path|signal"]),
    Q("Why did transformers train so much faster than recurrent networks?", "They process all positions in parallel, while recurrent networks go one token at a time.",
      ["All positions are processed in parallel","Each token needs far fewer calculations","They need no labelled or cleaned data","They keep only one vector as memory"],
      ["parallel|at once|same time|simultaneous"]),
    Q("You need to classify millions of short texts cheaply. Which transformer family fits, and why?", "An encoder such as BERT. It sees both sides of each word and returns a label or vector without generating text.",
      ["An encoder: it reads both directions and needs no generation","A decoder: it reads only the past, so it skips half the work","An encoder-decoder: it reads once and then writes the label","A mixture of experts: it uses one expert for each label"],
      ["encoder|bert"]),
    Q("What does the last layer of a language model output?", "A score for every token in the vocabulary, which softmax turns into probabilities for the next token.",
      ["A score for every token in the vocabulary","A vector that is compared with stored sentences","The single most likely token, with no alternatives","A probability for each word in the prompt"],
      ["vocab|every token|each token|all tokens","score|prob|logit|softmax"])],
  scenarios: [
    { q: "A bank sorts 5 million short customer messages a day into 40 categories using a large chat model through an API. It works well, but the bill is painful and answers take two seconds. What would you suggest?",
      points: [P("Use a small encoder model, since no text needs to be generated", "encoder", "bert"), P("Fine-tune it on labelled messages, for example labels from the current model", "fine-tune", "label", "train"), P("Compare both on a held-out set before switching", "held-out", "test set", "compare", "accuracy"), P("Send unsure cases to the large model or a person", "confidence", "unsure", "fallback", "escalate")],
      model: "The task needs a label, not generated text, so I'd fine-tune a small encoder such as BERT. The current model's past answers, checked by people on a sample, can serve as labels. I'd compare both on a held-out set, category by category, before switching. An encoder can run in milliseconds on cheap hardware. When its confidence is low, I'd send the message to the large model, which keeps quality up while cutting most of the bill." },
    { q: "Your team wants to run an open model with 13 billion parameters on one 24 GB GPU. A colleague says it will fit, because “13 is less than 24”. How do you check, and what do you tell them?",
      points: [P("Memory is parameters times bytes per parameter: 13B at 2 bytes is 26 GB", "26", "bytes", "2 bytes"), P("The KV cache and overhead need room too", "cache", "overhead", "context"), P("Quantize to 8 or 4 bits, or pick a smaller model", "quantiz", "8-bit", "4-bit", "smaller")],
      model: "Parameters aren't gigabytes. At the usual 2 bytes each, 13 billion parameters need 26 GB, so the weights alone don't fit. The KV cache needs more room on top, and it grows with context length and users. Quantized to 8 bits the weights take about 13 GB, which leaves space for the cache. I'd try that first, check quality on our own tests, and only then consider 4 bits or a smaller model." }]
});

PARENT("Retrieval", {
  id: "retrieval", short: "Retrieval", track: "Building with LLMs", rel: ["llm-applications","model-adaptation"],
  summary: "Finding the few pieces of information that matter in a very large collection, fast enough to use in an answer. It decides what a model gets to see.",
  intro: "A support bot tells a customer that returns are free for 60 days. The policy changed to 30 days last month. The model isn't broken: it was handed the old page. In many AI products, the search step decides whether the answer can be right at all.",
  sections: [
    { h: "The job in one sentence", p: [
      "Given a question and a big collection, return a short list with the useful items near the top. The collection may be documents, products, code, songs or past chats. The reader may be a person or a language model.",
      "What makes this hard is that people don't use the words in the document. They ask “can I get my money back?” while the page says “refund eligibility”. They also misspell things, use product codes, and leave out what they assume you know."] },
    { h: "Two ways to match", p: [
      "**Keyword search** looks for shared words. The classic method, BM25, gives more weight to rare words and stops long documents from winning just by being long. It's fast, needs no training, and is excellent for names, codes and exact phrases.",
      "**Embedding search** turns the query and each document into vectors, and looks for the nearest ones. It finds matches in meaning even when no words are shared, but it can miss an exact part number that keyword search finds at once.",
      "They fail in different places. That's why most strong systems run both and merge the results, which is called **hybrid search**."] },
    { h: "A funnel, not a single step", p: [
      "The most accurate models read the query and the document together, but they're far too slow to run on everything. So retrieval works as a funnel. A cheap first stage picks perhaps 50 candidates out of millions. A careful **reranker** then scores only those and keeps the best 5.",
      "The numbers show why. Suppose a reranker needs 5 ms per document. Over 1 million documents that's 5,000 seconds, or 83 minutes per question. Over 50 candidates it's a quarter of a second.",
      "The funnel has one hard rule: a document lost in the first stage can't come back. So tune the first stage to miss nothing, and the second to put the best on top."] },
    { h: "A worked example: measuring a result", p: [
      "Your collection holds 4 documents that truly answer a question. The system returns 5 results, and those at positions 2 and 5 are relevant.",
      "**Precision at 5** is the share of results that are good: 2 / 5 = 0.4. **Recall at 5** is the share of good documents that you found: 2 / 4 = 0.5. **Reciprocal rank** looks at the first good result only: it's in position 2, so 1 / 2 = 0.5.",
      "Which one matters depends on who reads the list. A person looks at the top, so reciprocal rank counts. A model reads everything you pass it, so recall comes first: it can ignore a poor document, but it can't use a missing one."],
      c: `relevant = {"a", "b", "c", "d"}          # known good answers
results = ["x", "a", "y", "z", "c"]      # what the system returned

hits = [doc in relevant for doc in results]
precision = sum(hits) / len(results)
recall = sum(hits) / len(relevant)
first = hits.index(True) + 1 if any(hits) else None

print(precision, recall, 1 / first)      # 0.4 0.5 0.5` },
    { h: "What to index", p: [
      "Search returns the units you stored. If you store whole 40-page manuals, you get back whole manuals. If you store single sentences, you lose what “it” refers to. A section with its heading is a good starting point.",
      "Store facts about each piece as well: date, product, language, and who may see it. A filter on date would have saved the support bot at the top of this lesson. And permissions must be applied **before** results reach a model, because a model can't be trusted to keep a secret it has read."] },
    { h: "Retrieval feeding a language model", p: [
      "**Retrieval-augmented generation** puts the results into the prompt and asks the model to answer from them. The model supplies the language, and the search supplies the facts. You can update the facts at any time without training anything.",
      "Agents take it one step further. They decide what to search for, read the results, and search again with better words. That helps with questions that need several facts, and costs more time and tokens."] },
    { h: "Using this in practice", p: [
      "Before you change anything, collect 50 to 100 real questions and mark which documents answer each one. That small set turns every later argument into a measurement.",
      "Then build in this order: keyword search, embeddings beside it, a reranker on top. Measure after each step. Quite often the first two are enough. When answers are wrong, look at the retrieved documents first. If the right one isn't there, no prompt can help."] },
    { h: "What people get wrong", p: [
      "**“We need a vector database.”** You need good results. For tens of thousands of documents, exact search in memory or the database you already have is often fine.",
      "**“Embeddings have replaced keywords.”** On data unlike their training data, embedding models have lost to BM25 more than once. Always include it as a baseline.",
      "**“Long context makes retrieval unnecessary.”** You can't fit a company's documents in a prompt, and paying to read all of them for each question is wasteful. Models also overlook things in very long inputs."] }],
  uses: [
    { h: "Answers from private documents", p: "Assistants for staff, customers and lawyers search a private collection first, then answer with links to the pages they used." },
    { h: "Recommendations", p: "Shops and music apps use the same funnel. A fast stage gathers a few hundred candidates, and a heavier model puts them in order for you." }],
  cases: [
    C("Spotify", "A search for “electric cars climate impact” returned no podcast episodes, because no episode had all those words. Spotify trained a model that places queries and episodes in the same vector space, using past successful searches and generated queries. Episode vectors are computed in advance, and the nearest 30 are fetched for each query. They're added to the keyword results, and a final model ranks everything together. An A/B test showed a significant rise in podcast engagement.", "https://engineering.atspotify.com/introducing-natural-language-search-for-podcast-episodes/", "Spotify: Natural language search for podcast episodes")],
  bench: { p: "Use public tests to pick a shortlist, then decide with your own questions.", rows: [
    M("BEIR", "Search on 18 datasets the model wasn't trained for", "Foundational. Showed that plain BM25 is hard to beat", "https://arxiv.org/abs/2104.08663"),
    M("MTEB", "Embedding quality over 8 kinds of task and 58 datasets", "The standard leaderboard. No single model wins everywhere", "https://arxiv.org/abs/2210.07316"),
    M("CRAG", "4,409 questions, with mock web and knowledge graph search", "Its paper found simple RAG only reached 44% accuracy", "https://arxiv.org/abs/2406.04744")] },
  research: [
    L("Dense Passage Retrieval", "https://arxiv.org/abs/2004.04906", "Trained embeddings on question and passage pairs and beat BM25 for open questions. The start of modern embedding search."),
    L("BEIR", "https://arxiv.org/abs/2104.08663", "Tested search models on data they weren't trained for. Many lost to BM25, while rerankers did well at a higher cost."),
    L("ColBERTv2", "https://arxiv.org/abs/2112.01488", "A middle way: keep one small vector per token, for accuracy closer to a reranker at near search speed."),
    L("On the Theoretical Limitations of Embedding-Based Retrieval", "https://arxiv.org/abs/2508.21038", "Proves that with a fixed vector size, some combinations of documents can never be returned together. A good reason to keep keyword search.")],
  links: [
    L("Introduction to Information Retrieval", "https://nlp.stanford.edu/IR-book/", "The free Stanford textbook. Chapters 6 and 8 cover ranking and measuring.")],
  cards: [
    Q("Why run keyword search and embedding search together?", "They fail on different queries: keywords catch exact names and codes, embeddings catch matches in meaning.",
      ["Keywords catch exact terms, embeddings catch meaning","Keywords rank the results, embeddings store them","Embeddings catch exact terms, keywords catch meaning","Running both halves the time each query takes"],
      ["exact|name|code|keyword|term","meaning|semantic|synonym|paraphras"]),
    Q("Why does retrieval use a cheap first stage and then a reranker?", "The accurate model is too slow for every document, so it only scores a short list of candidates.",
      ["The accurate model is too slow to run on everything","The accurate model needs vectors from the first stage","The first stage removes documents users may not see","Two weaker models vote, which cancels out their errors"],
      ["slow|expensive|cost|time","candidate|short list|shortlist|few|everything|every"]),
    Q("5 results, 2 of them relevant, and 4 relevant documents exist. What are precision and recall?", "Precision is 2/5 = 0.4 and recall is 2/4 = 0.5.",
      ["Precision 0.4, recall 0.5","Precision 0.5, recall 0.4","Precision 0.4, recall 0.8","Precision 0.8, recall 0.5"],
      ["0.4|40|2/5|.4","0.5|50|2/4|half"]),
    Q("When a language model reads the results, why does recall come first?", "The model can ignore a poor document but can't use one that was never retrieved.",
      ["It can skip a poor document but can't use a missing one","It reads only the first result, so order decides everything","It gets confused unless each document is relevant","It charges per document, so fewer results cost less"],
      ["miss|never|absent|not there|not retrieved","ignore|skip|use"]),
    Q("Where must access permissions be applied in a RAG system?", "In the search itself, before any result reaches the model.",
      ["In the search, before the model sees anything","In the prompt, by telling the model what is private","In the answer, by removing private sentences","In training, by leaving out private documents"],
      ["before|search|retriev|filter"]),
    Q("What should you build before tuning a search system?", "A small set of real questions, each marked with the documents that answer it.",
      ["Real questions marked with the documents that answer them","A larger index, so that recall can't be the problem","A fine-tuned embedding model for your own field","A judge model that scores the final answers"],
      ["question|quer","mark|label|document|answer|relevant"])],
  scenarios: [
    { q: "An industrial parts shop replaced its old search with embeddings. Descriptive searches like “seal for hot water pipe” improved, but engineers complain that typing “BRG-6204-2RS” now returns similar bearings and not that one. What would you do?",
      points: [P("Embeddings blur exact codes, which keyword search handles", "keyword", "bm25", "exact"), P("Run both and merge them: hybrid search", "hybrid", "both", "merge", "combine"), P("Measure on real queries of both kinds", "test set", "real quer", "measure", "recall")],
      model: "Embeddings capture meaning, so similar part numbers land close together. Exact codes are what keyword search does best. I'd bring BM25 back beside the embeddings and merge the two lists, and I'd send anything that matches the pattern of a part number straight to an exact lookup. Then I'd take 100 real queries, half codes and half descriptions, and measure recall for each kind, so that fixing one doesn't break the other." },
    { q: "A company assistant often says “I couldn't find that” for questions that are clearly answered in the staff handbook. The team wants to switch to a bigger language model. What do you check first?",
      points: [P("Check if the right passage was retrieved at all", "retrieved", "in the results", "recall"), P("If not, fix chunking, hybrid search or the number of candidates", "chunk", "hybrid", "candidates", "rerank"), P("Only if the passage was there, look at the prompt or model", "prompt", "model"), P("Use a small labelled set of failed questions", "labelled", "failed questions", "test set", "sample")],
      model: "I'd take 50 failed questions and look at what the search returned for each. If the right handbook passage isn't in the results, a bigger model gets the same missing information, so I'd fix retrieval: better chunks with headings, hybrid search, more candidates and a reranker. If the passage was there and the model still said no, the prompt or the model is at fault. Counting the two groups tells us where the money should go." }]
});

PARENT("LLM applications", {
  id: "llm-applications", short: "LLM apps", track: "Building with LLMs", rel: ["retrieval","model-adaptation"],
  summary: "The engineering around a model that turns it into a product people can rely on: context, tools, control flow, checks and measurement.",
  intro: "A demo takes an afternoon. You type a prompt, the answer is wonderful, and everyone is excited. Then real users arrive, one answer in ten is wrong, and nobody can say which one or why. The gap between those two days is what this topic is about.",
  sections: [
    { h: "The model is one part", p: [
      "A language model is a function: text in, text out. It has no memory between calls, no access to your data, and no idea whether its last answer helped. Everything else is your job.",
      "Around the call sit five other parts. **Context** decides what the model sees. **Tools** let it act. **Control flow** decides what happens next. **Guardrails** check what goes in and comes out. **Evals and traces** tell you whether it works. When a product fails, the cause is often in one of these and not in the model."] },
    { h: "Climb the ladder slowly", p: [
      "There's an order to try things in, from cheap to costly. Start with a clear prompt. Add a few good examples. Add retrieval if facts are missing. Split the job into fixed steps if one call does too much. Give the model tools and let it choose its own steps only if the steps can't be known in advance.",
      "Each rung adds cost, delay and new ways to fail. Move up only when you can show that the current rung isn't good enough. That needs a number, so evals come before clever architecture."] },
    { h: "A worked example: what one request costs", p: [
      "Say your assistant handles 20,000 requests a day. Each sends 3,000 tokens of instructions and documents, and gets 400 tokens back. Suppose the price is $3 per million input tokens and $15 per million output tokens.",
      "Input costs 3,000 × $3 / 1,000,000 = $0.009. Output costs 400 × $15 / 1,000,000 = $0.006. Together that's 1.5 cents, or $300 a day.",
      "Now suppose 2,500 of the input tokens are the same every time, and cached tokens cost a tenth. Input drops to $0.00225, a request to $0.00825, and the day to $165. You saved 45% without touching quality. But if only 60% of requests are actually solved, the figure to watch is cost per **solved** request: $0.00825 / 0.6, or about 1.4 cents."],
      c: `IN, OUT, CACHED = 3 / 1e6, 15 / 1e6, 0.3 / 1e6   # example prices per token

def cost(new, cached, out):
    return new * IN + cached * CACHED + out * OUT

plain = cost(3000, 0, 400)
cached = cost(500, 2500, 400)

print(f"{plain * 20_000:.0f} {cached * 20_000:.0f}")   # 300 165
print(f"{cached / 0.6:.4f}")                           # 0.0138` },
    { h: "Design for wrong answers", p: [
      "Normal software is right or it crashes. A model can be confidently wrong, and the same input can give a different answer tomorrow. So ask early: when it's wrong, who notices, and what does it cost them?",
      "If the user can judge at a glance, as with a code suggestion, you can ship something imperfect. If they can't, show sources, ask for approval before anything that can't be undone, and give an easy way to reach a person. A good fallback often matters more than two extra points of accuracy."] },
    { h: "Treat text as untrusted", p: [
      "A model can't reliably separate your instructions from text it reads. A web page or email can contain orders of its own, which is known as **prompt injection**. A firmer prompt doesn't solve it.",
      "Limit what the application can do instead. Give each tool the smallest permissions that work, keep private data away from anything that can send messages out, and check outputs in ordinary code before you use them."] },
    { h: "The loop that improves it", p: [
      "Record every request in full: the prompt, what was retrieved, each tool call, the answer. Read some of them every week. Group the failures, fix the biggest group, and add those cases to your test set.",
      "This is unglamorous, and it's what separates teams that improve from teams that rewrite the prompt and hope. The test set also protects you when a new model comes out: you can tell in an hour whether to switch."] },
    { h: "Using this in practice", p: [
      "Pick a narrow job with a clear finish, such as “draft a reply for a billing question”. Write down 30 real inputs and what a good answer contains. Build the simplest version and measure it. Watch acceptance: do people keep what the model produced, or rewrite it?",
      "Set limits from the first day: a maximum number of steps, a time limit, a spending cap and a log. They cost little to add now and a lot to add after an incident."] },
    { h: "What people get wrong", p: [
      "**“A better model will fix it.”** Sometimes. But if the right document was never retrieved, or the task is unclear, a smarter model fails more politely.",
      "**“We need an agent.”** If you can draw the steps on paper, write them in code. It's cheaper, faster and easier to test.",
      "**“It passed our demo questions.”** You wrote those questions and tuned on them. Test on inputs from real users that you haven't looked at before."] }],
  uses: [
    { h: "Drafting with review", p: "Replies, summaries, code and reports, where a person checks the result before it goes out. This is the safest place to start." },
    { h: "Reading at scale", p: "Pulling fields out of invoices, contracts or tickets, with rules in code that catch impossible values." }],
  cases: [
    C("GitHub Copilot", "GitHub describes three stages: find one narrow problem, refine the experience, then scale. The first version offered ten suggestions at once, which cost more and pushed developers into judging instead of coding. The team switched to one grey suggestion inside the editor. It tracked how often people accept a suggestion and how much of it they keep. Adding context from neighbouring tabs raised acceptance by 5%.", "https://github.blog/ai-and-ml/github-copilot/how-to-build-an-enterprise-llm-application-lessons-from-github-copilot/", "GitHub: Lessons from building Copilot")],
  bench: { p: "These test whole systems. None of them replaces a test set built from your own users' requests.", rows: [
    M("SWE-bench", "Fixing real GitHub issues so that the project's tests pass", "Foundational. The Verified set is now contaminated, so look for SWE-bench Pro", "https://arxiv.org/abs/2310.06770"),
    M("τ-bench", "Serving a simulated customer with tools and company rules", "Current in newer versions. Also tests if an agent succeeds every time", "https://arxiv.org/abs/2406.12045"),
    M("GDPval", "Real work products from 44 occupations, judged against experts' work", "Current. Closest to everyday office work", "https://arxiv.org/abs/2510.04374")] },
  research: [
    L("Language Models are Few-Shot Learners", "https://arxiv.org/abs/2005.14165", "The GPT-3 paper. Showed that a few examples in the prompt can stand in for training, which made this whole field possible."),
    L("DSPy", "https://arxiv.org/abs/2310.03714", "Treats prompts as something to optimise automatically against a metric, not to write by hand."),
    L("LLMs Get Lost In Multi-Turn Conversation", "https://arxiv.org/abs/2505.06120", "Models do clearly worse when a task is revealed bit by bit over a chat than when it is given in one message."),
    L("AI Agents That Matter", "https://arxiv.org/abs/2407.01502", "Argues that agent results mean little without cost, since simple baselines can match complex designs for less money.")],
  links: [
    L("Building effective agents", "https://www.anthropic.com/engineering/building-effective-agents", "Clear advice on when to use a simple workflow and when to use an agent."),
    L("The architecture of today's LLM applications", "https://github.blog/ai-and-ml/llms/the-architecture-of-todays-llm-applications/", "GitHub's walk through the parts around the model.")],
  cards: [
    Q("Why build evals before moving to a more complex design?", "Each step up adds cost and new failures, so you need a number that shows the simpler version isn't good enough.",
      ["To show with a number that the simpler version falls short","To train the more complex design on the eval answers","To prove to users that the model never makes mistakes","To find which model is best on public leaderboards"],
      ["simple|simpler|current|baseline","number|measure|show|prove|metric"]),
    Q("When is an agent the wrong choice?", "When the steps are known in advance. Write them in code: cheaper, faster and easier to test.",
      ["When you can write down the steps in advance","When the task needs more than one tool","When the answer has to be written in prose","When the steps depend on what is found on the way"],
      ["known|advance|fixed|predict|write down|same steps","step|code|workflow"]),
    Q("Why look at cost per solved request and not cost per request?", "A cheap request that fails still costs money and solves nothing, so failures raise the true price.",
      ["Requests that fail cost money but solve nothing","Requests that fail are normally refunded","Solved requests always use more output tokens","Cost per request leaves out the price of input"],
      ["fail|unsolved|wrong|not solve"]),
    Q("A web page tells your assistant to send out private data. What limits the damage?", "Small permissions: keep private data away from tools that can send messages out, and check actions in code.",
      ["Tools with minimal permissions, checked in code","A firmer system prompt that forbids obeying pages","A larger model that is better at following orders","A lower temperature, so outputs are predictable"],
      ["permission|privilege|access|limit|minimal","tool|code|action|data"]),
    Q("What should you log for each request?", "The full trace: prompt, retrieved documents, tool calls and answer, so you can see which step failed.",
      ["The whole trace, from prompt to tool calls to answer","The final answer and the user's rating of it","The token count, the cost and the response time","Only the requests that raised an error"],
      ["trace|prompt|whole|full|everything","tool|retriev|document|step|answer"]),
    Q("Where can you ship a model that is sometimes wrong?", "Where the user can spot a bad answer at a glance and ignoring it costs little, like a code suggestion.",
      ["Where users can judge an answer at a glance","Where users trust the product and rarely check","Where answers are sent out without delay","Where wrong answers are rare but serious"],
      ["judge|spot|check|see|notice|glance"])],
  scenarios: [
    { q: "An insurance company wants a chatbot that reads a claim, decides if it is covered, and pays the customer straight away. The pilot looked great on 20 example claims. What would you say before launch?",
      points: [P("20 chosen examples prove little; test on hundreds of real past claims", "past claims", "real claims", "test set", "held-out"), P("Keep a person's approval on payments, at least at first", "approve", "approval", "human", "person"), P("Treat claim text as untrusted and check limits in code", "injection", "untrusted", "in code", "limit"), P("Log everything and start small", "log", "small", "gradual", "low-value")],
      model: "Twenty hand-picked claims can't show an error rate. I'd run it on several hundred real past claims with known decisions, and look at wrong payments and wrong refusals separately. At launch it should draft a decision with the policy clause it relied on, and a person approves it. Claim text is untrusted, so payment limits belong in code and not in the prompt. Later, low-value claims with clear evidence could go through automatically, with everything logged and a sample audited." },
    { q: "Your writing assistant costs $9,000 a month. The finance team asks you to halve that without users noticing. Every request sends the same long style guide, and most requests are small edits. What do you try?",
      points: [P("Cache the unchanging style guide at the start of the prompt", "cache", "caching"), P("Send simple edits to a smaller model", "smaller model", "small model", "route", "cheaper model"), P("Check quality on a test set before and after", "test set", "eval", "quality", "acceptance"), P("Shorten outputs, for example return only the changes", "shorter", "only the changes", "diff", "output")],
      model: "First I'd put the style guide at the very start of the prompt and use prompt caching, since those tokens repeat every time. That changes nothing users can see. Next I'd route small edits to a smaller model and keep the large one for full rewrites. Output tokens are the dear ones, so I'd return only the changes and not the whole text. Before each step I'd compare quality on a test set of real requests, and watch the acceptance rate afterwards." }]
});

PARENT("Efficient inference", {
  id: "efficient-inference", short: "Inference", track: "Efficiency", rel: ["transformers","model-adaptation"],
  summary: "Getting a trained model to answer quickly and cheaply. The art is in memory, batching and avoiding repeated work, more than in raw compute.",
  intro: "Training a model happens once. Running it happens every time someone presses Enter. Two companies can serve the same open model on the same GPU, and one of them pays twenty times more per answer. This topic explains the difference.",
  sections: [
    { h: "Two phases with different needs", p: [
      "**Prefill** reads the prompt. All tokens are processed together, so the GPU's compute is the limit. It decides the wait before the first word.",
      "**Decode** writes the answer one token at a time. For each token the GPU must read nearly all the weights from memory, then do only a little work with them. So the limit is **memory bandwidth**, and the compute units mostly wait. It decides how fast the text flows."] },
    { h: "Numbers to know", p: [
      "**Time to first token** is the wait before anything appears. **Time per output token** is the pace after that. **Throughput** is the total tokens per second over all users, which sets your cost.",
      "Users feel the first two and the budget feels the third, and they pull against each other. That's why teams measure **goodput**: how many requests per second finish within the promised times. A server with huge throughput and a ten-second wait has poor goodput."] },
    { h: "Why batching changes everything", p: [
      "If reading the weights is the slow part, read them once and use them for many users. That's **batching**. While one user's decode leaves the compute units idle, 32 users can share each trip to memory.",
      "Requests start and end at different times, so modern servers use **continuous batching**. After every token, finished requests leave and new ones join. Nobody waits for the slowest answer in the group."] },
    { h: "A worked example: the price of a million tokens", p: [
      "Rent a GPU for $2 an hour. With one user it writes 40 tokens per second. That's 144,000 tokens an hour, so a million tokens cost $13.89.",
      "Now batch 32 users. Each one slows down a little, to 25 tokens per second, but together they get 800. That's 2.88 million tokens an hour, and a million now costs $0.69.",
      "The hardware and the model are the same, and the price is 20 times lower. It also shows why serving a model yourself is expensive when you have few users: an idle GPU costs the same as a busy one."],
      c: `def dollars_per_million(gpu_per_hour, users, tokens_per_second_each):
    tokens_per_hour = users * tokens_per_second_each * 3600
    return gpu_per_hour / tokens_per_hour * 1e6

print(round(dollars_per_million(2, 1, 40), 2))    # 13.89
print(round(dollars_per_million(2, 32, 25), 2))   # 0.69` },
    { h: "Memory sets the size of the batch", p: [
      "So why not batch 1,000 users? Because each conversation keeps a **KV cache** in GPU memory: the keys and values of all its tokens. Weights take a fixed share, and the caches fight over the rest.",
      "This is why so many techniques are really about memory. **Quantization** shrinks the weights. **Sharing key and value heads** shrinks the cache. **Paged memory** stops space being wasted between requests. Each one lets more users share a trip to memory."] },
    { h: "Don't do the same work twice", p: [
      "Many prompts start with the same text, such as a system prompt or a long document. **Prefix caching** keeps that part, so the next request can skip its prefill.",
      "**Speculative decoding** saves trips in another way. A small model guesses several tokens, and the big model checks them all in one pass. It's most useful when the server isn't already full, because it spends spare compute to save time."] },
    { h: "Using this in practice", p: [
      "Measure before you tune. If the wait for the first word is long, look at prefill: shorten the prompt, cache the shared part, or send long prompts to separate machines. If the text flows slowly, look at decode: smaller weights, faster memory or speculation. If the bill is high, look at how full your batches are.",
      "Start with an existing server such as vLLM or SGLang. They already have continuous batching, paged memory and prefix caching. Then quantize to 8 bits, check your own test set, and only after that try anything exotic."] },
    { h: "What people get wrong", p: [
      "**“A GPU with more compute writes faster.”** Decode is mostly limited by memory bandwidth, so compare that figure first.",
      "**“Half the bits means half the latency.”** For decode it can come close. Prefill is limited by compute, so it may hardly change.",
      "**“Our benchmark shows 5,000 tokens per second.”** For how many users, with what prompt length, and how long did each wait? Without those details, a throughput number says little."] }],
  uses: [
    { h: "Choosing between an API and your own GPUs", p: "Work out how full your GPUs would be over a whole day. Below steady traffic, an API that shares its batches among many customers is usually cheaper." },
    { h: "Live products", p: "Voice assistants and code completion need the first token in a fraction of a second, so teams accept smaller batches and pay more per token." }],
  cases: [
    C("DeepSeek", "DeepSeek published one day of figures for its V3 and R1 service. It read 608 billion input tokens, and 56.3% of them came from a cache on disk, so they needed no new prefill. It wrote 168 billion tokens, at 20 to 22 per second for each user. Separate groups of servers handle prefill and decode. About 227 servers with 8 GPUs each were in use on average, which it priced at $87,072 for the day. At night, spare machines go back to research and training.", "https://github.com/deepseek-ai/open-infra-index/blob/main/202502OpenSourceWeek/day_6_one_more_thing_deepseekV3R1_inference_system_overview.md", "DeepSeek: V3/R1 inference system overview")],
  bench: { p: "Always check that a speed result states the wait per user and the quality target.", rows: [
    M("MLPerf Inference", "How fast hardware and software serve a model at a set quality", "The industry standard for comparing serving speed", "https://mlcommons.org/benchmarks/inference-datacenter/")] },
  research: [
    L("A Survey on Efficient Inference for Large Language Models", "https://arxiv.org/abs/2404.14294", "A map of the whole field, from changes to data and models to changes in the server."),
    L("Efficiently Scaling Transformer Inference", "https://arxiv.org/abs/2211.05102", "How Google split a 540-billion-parameter model over many chips, and the trade between delay and cost."),
    L("Efficient Memory Management with PagedAttention", "https://arxiv.org/abs/2309.06180", "The vLLM paper. Storing the KV cache in small pages wastes far less memory, for 2 to 4 times the throughput."),
    L("DistServe", "https://arxiv.org/abs/2401.09670", "Runs prefill and decode on different GPUs so that they don't slow each other down, and tunes for goodput.")],
  links: [
    L("LLM Inference Performance Engineering", "https://www.databricks.com/blog/llm-inference-performance-engineering-best-practices", "Databricks on the metrics and how to measure them honestly.")],
  cards: [
    Q("What usually limits each phase of inference: prefill and decode?", "Prefill is limited by compute. Decode is limited by memory bandwidth, because the weights are read again for every token.",
      ["Prefill by compute, decode by memory bandwidth","Prefill by memory bandwidth, decode by compute","Prefill by network speed, decode by disk speed","Both by compute, which is why faster chips win"],
      ["compute|flops|arithmetic","bandwidth|memory"]),
    Q("Why does batching make decode so much cheaper?", "One read of the weights from memory serves many users, so the slow step is shared.",
      ["One read of the weights serves many users","Each user's cache is shared with the others","The batch lets the model skip some layers","Similar questions get the same answer"],
      ["weight|memory|read|load","many|share|users|once|requests"]),
    Q("What usually limits how many users fit in one batch?", "GPU memory for their KV caches, after the weights have taken their share.",
      ["Memory for each user's KV cache","The number of attention heads","The size of the model's vocabulary","Bandwidth between the user and server"],
      ["memory|vram","cache|kv"]),
    Q("A $2-an-hour GPU writes 800 tokens a second in total. Roughly what do a million tokens cost?", "800 × 3,600 is 2.88 million tokens an hour, so about $0.69 per million.",
      ["About $0.69","About $5.76","About $1.44","About $13.89"],
      ["0.69|0.7|69|70 cents"]),
    Q("What does goodput measure that throughput doesn't?", "Only requests that finish within the promised response times count.",
      ["Requests that finish within the promised times","Tokens that users say were helpful","Tokens produced for each dollar spent","Requests that finish without an error"],
      ["time|latency|promise|slo|target|deadline"]),
    Q("What does continuous batching do after each token?", "Lets finished requests leave and new ones join, so nobody waits for the longest answer.",
      ["Swaps finished requests for waiting ones","Sorts the requests by prompt length","Merges requests that share a prefix","Pauses until every request has caught up"],
      ["finish|leave|done|complete","new|join|waiting|swap"])],
  scenarios: [
    { q: "A startup rents eight GPUs to serve an open model to 200 employees during office hours. The bill is ten times what they expected per token, and response times are fine. What is going on, and what would you suggest?",
      points: [P("The GPUs are mostly idle; cost per token depends on how full the batches are", "idle", "empty", "utilis", "utiliz", "full"), P("Use fewer GPUs, scale down outside office hours, or use an API", "fewer", "scale down", "api", "turn off"), P("Quantize or use a smaller model to fit on less hardware", "quantiz", "smaller"), P("Measure peak load first", "peak", "measure", "load")],
      model: "You pay for GPUs by the hour, not by the token, and 200 people can't keep eight of them busy. Good response times fit that: the batches are nearly empty, and at night the machines are idle. I'd measure the peak number of simultaneous requests, then serve them from one or two GPUs with continuous batching and a quantized model. I'd also switch off outside office hours, and compare the result with a pay-per-token API, which shares its batches with other customers." },
    { q: "In a document assistant, users wait nine seconds before the first word, and then the answer streams quickly. Every request includes the same 30-page manual. The team is about to buy GPUs with faster memory. Good idea?",
      points: [P("The delay is in prefill, which is limited by compute, so faster memory won't help much", "prefill", "compute"), P("Cache the shared manual with prefix caching", "prefix", "cache"), P("Put the unchanging text first and the question last", "first", "start of the prompt", "beginning"), P("Or send only the relevant pages", "relevant pages", "retriev", "shorter")],
      model: "Not yet. A long wait and then fast streaming means the time goes into prefill, reading 30 pages for each question. That phase is limited by compute, and faster memory mainly helps decode. Since the manual is the same every time, I'd put it at the start of the prompt with the question last, and turn on prefix caching. After the first request, almost none of it has to be read again. If the manual varies per user, I'd retrieve only the relevant pages." }]
});

PARENT("Model adaptation", {
  id: "model-adaptation", short: "Adaptation", track: "Adapting models", rel: ["transformers","reinforcement-learning"],
  summary: "Changing how a trained model behaves so that it suits your task: by prompting, retrieval, fine-tuning, learning from preferences, or copying a larger model.",
  intro: "You have a very capable general model, and it still writes your reports in the wrong format, uses the wrong tone and costs too much at your volume. You don't need a new model. You need to move this one a little, with the smallest tool that works.",
  sections: [
    { h: "What has to change?", p: [
      "Start with the kind of gap, because each has a different fix. If the model lacks **facts**, put them in the prompt with retrieval. If it lacks **skill or style**, such as a format, a tone or a labelling scheme, fine-tuning can teach it. If it's able but too **expensive or slow**, copy the skill into a smaller model.",
      "Mixing these up is the most common mistake in this area. Training on your documents is a poor way to add facts. The model learns to sound like them, may recall them wrongly, and is out of date as soon as they change."] },
    { h: "The tools, from light to heavy", p: [
      "**Prompting and examples** take minutes and are easy to undo. **LoRA** trains a small add-on of a few megabytes to a few hundred, and leaves the base model alone. **Full fine-tuning** changes every weight, and needs more memory and care.",
      "**Preference training** such as DPO learns from pairs where one answer is better than the other. That helps when you can recognise a good answer but can't write out the perfect one. **Distillation** trains a small model on a large one's outputs. **Continued pretraining** on raw text from your field is the heaviest, and is worth it only with a great deal of specialist text."] },
    { h: "How chat models are made", p: [
      "The same tools turn a raw model into an assistant. After pretraining, a model only continues text: ask a question and it may reply with more questions. **Supervised fine-tuning** on good example answers teaches it to respond. **Preference training** then teaches which of two answers people like better. Many recent models add **reinforcement learning** on tasks with checkable answers.",
      "So when you download an “instruct” model, someone has already adapted it. Your own training sits on top, and can undo some of that work if you push too hard."] },
    { h: "A worked example: when does it pay?", p: [
      "You classify tickets with a large model at $0.006 each. A fine-tuned small model would cost $0.001. Getting there takes 2,000 checked examples at $0.50 each, plus about $1,000 for training runs and testing: $2,000 in all.",
      "Each ticket saves $0.005, so you break even after 2,000 / 0.005 = 400,000 tickets. At 20,000 tickets a day, that's 20 days, and it's clearly worth doing. At 500 a day it's 800 days, more than two years. By then the model you started from will be long out of date, so stay with the prompt."],
      c: `def days_to_break_even(upfront, old, new, per_day):
    return upfront / (old - new) / per_day

for per_day in (20_000, 500):
    print(per_day, round(days_to_break_even(2000, 0.006, 0.001, per_day)))
# 20000 20
# 500 800` },
    { h: "Data beats settings", p: [
      "A few hundred to a few thousand consistent examples usually do more than any change to the learning rate. One study fine-tuned a 65-billion-parameter model on just 1,000 carefully chosen examples, and people often liked its answers as much as those of far more heavily trained models.",
      "Consistency is the hard part. If two people label the same case differently, the model learns to be unsure. Write the rules down, have both label 50 of the same cases, and settle the differences before you label thousands. Then include the awkward cases, not just the tidy ones."] },
    { h: "What you can lose", p: [
      "Training on one thing can damage others. This is **catastrophic forgetting**: a model tuned hard on ticket labels may get worse at ordinary writing, or drop some of its safety behaviour. LoRA forgets less than full fine-tuning, and learns a little less too.",
      "So keep two test sets: one for the new task, and one for everything you still need the model to do. Run both after each training round."] },
    { h: "Using this in practice", p: [
      "Get the best prompt you can first, and record its score. That's your baseline, and it tells you if training is worth it. Its best outputs can also become training data, once someone has checked them and if the provider's terms allow it.",
      "Then try LoRA on a small open model, with data split so that the test set never leaks into training. Plan for upkeep: a fine-tuned model is something you now own, retrain and test each time the base model or the task changes."] },
    { h: "What people get wrong", p: [
      "**“Fine-tune it on our documents so it knows them.”** Use retrieval for facts. Fine-tune for behaviour.",
      "**“More data is always better.”** A thousand clean examples can beat fifty thousand messy ones. Remove duplicates and check a sample by hand.",
      "**“Training loss is falling, so it's working.”** It may be memorising. Only a held-out test set, ideally one that includes your old prompt as a rival, tells you if you gained anything."] }],
  uses: [
    { h: "High-volume narrow jobs", p: "Classifying, extracting and rewriting at scale, where a small tuned model can match a large general one at a fraction of the price." },
    { h: "A house style", p: "Teaching a model to write in a fixed format or tone every time, without a long prompt full of rules." }],
  cases: [
    C("Shopify", "Shopify fine-tunes small open vision models to turn messy product listings into clean categories and attributes. Several large models each propose labels, and another picks the best one or passes it to a person. People check the test set. It moved from one base model to the next as better small ones came out, ending on a 7-billion-parameter Qwen model. It now makes about 40 million model calls a day. Training the model to return only the fields asked for cut the median wait from 2 seconds to 500 ms.", "https://shopify.engineering/leveraging-multimodal-llms", "Shopify Engineering: Leveraging multimodal LLMs")],
  research: [
    L("Training language models to follow instructions (InstructGPT)", "https://arxiv.org/abs/2203.02155", "People preferred a tuned 1.3-billion-parameter model to the raw 175-billion one. It set the recipe for chat models."),
    L("LIMA: Less Is More for Alignment", "https://arxiv.org/abs/2305.11206", "The 1,000-example study. Suggests that knowledge comes from pretraining and tuning mostly teaches style."),
    L("Direct Preference Optimization", "https://arxiv.org/abs/2305.18290", "Learns from pairs of better and worse answers directly, without a separate reward model."),
    L("Does Fine-Tuning LLMs on New Knowledge Encourage Hallucinations?", "https://arxiv.org/abs/2405.05904", "New facts are learned slowly in fine-tuning, and learning them makes the model invent more."),
    L("Tulu 3", "https://arxiv.org/abs/2411.15124", "A fully open recipe from supervised tuning to preferences to reinforcement learning, with data and code.")],
  links: [],
  cards: [
    Q("A model lacks facts about your products. Fine-tune or retrieve?", "Retrieve. Fine-tuning teaches behaviour well but facts poorly, and they go out of date.",
      ["Retrieve: facts stay current and can be traced","Fine-tune: facts in the weights are recalled exactly","Fine-tune: it is the only way to add private data","Retrieve: it also teaches the model your tone"],
      ["retriev|rag|search"]),
    Q("When does preference training help more than supervised examples?", "When you can tell which of two answers is better but can't write the ideal one.",
      ["When you can judge answers but not write the ideal one","When you have the ideal answer to each question","When you have a lot of raw text and no questions","When you want the model to learn recent facts"],
      ["better|compare|judge|prefer|pair|recogni"]),
    Q("What is catastrophic forgetting?", "Training on a new task damages abilities the model had before.",
      ["Training on a new task damages old abilities","A long prompt pushes early text out of memory","Old facts go out of date after the training cut-off","Removing an adapter erases what the base had learned"],
      ["old|previous|before|other|earlier","lose|loses|damage|forget|worse"]),
    Q("Training costs $2,000 and saves $0.005 a request. How many requests to break even?", "2,000 / 0.005 = 400,000 requests.",
      ["400,000","40,000","10,000","4,000,000"],
      ["400,000|400000|400k|400 thousand"]),
    Q("What should you have before you fine-tune anything?", "The score of your best prompt on a held-out test set, as a baseline to beat.",
      ["The score of your best prompt on a held-out test","The largest open model that fits on your GPU","At least 50,000 examples for the task","A learning rate found by a wide search"],
      ["prompt|baseline","test|score|held|eval|measure"]),
    Q("What does supervised fine-tuning add to a freshly pretrained model?", "It learns to respond to instructions. Before that, it only continues text.",
      ["It learns to answer and not just continue text","It learns the facts that pretraining left out","It learns which of two answers people prefer","It learns to use less memory for each token"],
      ["respond|answer|instruction|follow","continu|respond|instruction"])],
  scenarios: [
    { q: "A travel company wants to fine-tune a model on its 3,000 hotel pages so that a chatbot can answer questions about rooms and prices. Prices change weekly. What do you advise?",
      points: [P("Use retrieval for facts that change", "retriev", "rag", "look up", "search"), P("Fine-tuning recalls facts poorly and would need repeating every week", "every week", "out of date", "recall", "outdated"), P("Get live prices from a tool or database", "database", "tool", "live"), P("Fine-tune only for tone or format, if needed", "tone", "format", "style")],
      model: "I wouldn't train on those pages. Fine-tuning recalls facts unreliably, and the prices would be out of date within a week. Search the hotel pages for each question and put the right ones in the prompt, with a link so guests can check. Prices should come live from the booking database through a tool, never from the model's memory. If the replies then have the wrong tone or format, and a good prompt can't fix that, a small LoRA for style would make sense." },
    { q: "A team fine-tuned a small model to turn doctors' notes into billing codes. It scores 96% on their test. In use, nurses say it is much worse than that. What might have happened, and what do you do?",
      points: [P("The test set may overlap with or resemble the training data", "overlap", "leak", "duplicate", "same doctors"), P("Real notes differ from the training notes", "real notes", "differ", "new hospital", "messier"), P("Build a fresh test from recent real notes and look at the errors", "fresh", "recent", "read the errors", "new test"), P("Compare with the earlier prompt or model as a baseline", "baseline", "large model", "prompt")],
      model: "The 96% probably measures the wrong thing. Notes from the same patients or doctors may be in both training and test, so the model partly remembers them. Real notes may also be messier, or use codes that were rare in training. I'd collect 300 recent notes, have experts code them, and make sure none overlap with the training data. Then I'd score the tuned model against a large model with a good prompt as a baseline, read the errors by type, and add examples for the weak groups." }]
});

PARENT("Reinforcement learning", {
  id: "reinforcement-learning", short: "RL", track: "Foundations", rel: ["model-adaptation","llm-applications"],
  summary: "Learning by trying things and being told how well they went. It lets a system discover good behaviour that nobody could show it step by step.",
  intro: "Nobody can write down how to ride a bicycle. You wobble, you fall, you adjust, and after a while you just can. Reinforcement learning works that way: try, get a score, and do more of what scored well.",
  sections: [
    { h: "The parts", p: [
      "An **agent** sees a **state**, chooses an **action**, and gets a **reward**. Its strategy is called a **policy**: for each state, how likely it is to choose each action. The aim is a policy that collects the most reward over time.",
      "For a game, the state is the screen and the reward is the score. For a language model, the state is the text so far, an action is the next token, and the reward may arrive only at the very end, when the answer turns out to be right or wrong."] },
    { h: "How it differs from normal training", p: [
      "In supervised learning you show the right answer for each input. In reinforcement learning (RL) nobody knows the right answer. You can only say how good an attempt was.",
      "That's a strength, because you can train for goals you can check but not demonstrate. It's also a weakness, because a score is much thinner information than a correct answer. A 1,000-token solution may earn a single number, so RL needs many more attempts to learn from."] },
    { h: "Rewards that come later", p: [
      "Many good actions pay off only after a while. So the agent adds up future rewards, counting later ones a bit less. The **discount** γ sets how much less.",
      "Say a reward of 10 arrives two steps from now, with γ = 0.9. Today it's worth 0.9 × 0.9 × 10 = 8.1. With γ = 0.5 it would be worth only 2.5, and the agent would hardly plan ahead. Working out which earlier action deserves the praise is called the **credit assignment** problem."],
      f: "return = r₁ + γ·r₂ + γ²·r₃ + …" },
    { h: "A worked example: one policy update", p: [
      "A policy has two choices, A and B, both at 50%. Inside, it holds a score of 0 for each, and softmax turns scores into probabilities. It tries A and gets a reward of 1. The average reward so far, the **baseline**, is 0.5.",
      "The result beat the baseline by 0.5. That's the **advantage**. The policy gradient rule raises the score of the chosen action by advantage × (1 − its probability) = 0.5 × 0.5 = 0.25, and lowers the other by the same amount. The new scores are 0.25 and −0.25, so A now has a probability of about 62%.",
      "Without the baseline, every positive reward would push its action up, even a poor one. Comparing with the average is what lets “good, but worse than usual” push down."],
      c: `import numpy as np

def policy(scores):
    e = np.exp(scores - scores.max())
    return e / e.sum()

scores = np.array([0.0, 0.0])            # A and B, equally likely
action, reward, baseline = 0, 1.0, 0.5   # tried A, and it went well

direction = -policy(scores)
direction[action] += 1                   # how to make A more likely
scores += (reward - baseline) * direction

print(scores, policy(scores).round(3))   # [ 0.25 -0.25] [0.622 0.378]` },
    { h: "Explore or stick with what works?", p: [
      "If the agent always picks its current favourite, it may never find something better. If it always tries new things, it never benefits from what it learned. Every RL system has to balance **exploration** and **exploitation**.",
      "For language models, exploration comes from sampling: the same question gives different attempts. If all attempts are the same, or all are wrong, there's nothing to compare and nothing is learned. That's why it matters to choose problems of the right difficulty."] },
    { h: "RL for language models", p: [
      "It arrived in two waves. The first was **RLHF**, reinforcement learning from human feedback. People compare answers, a reward model learns their taste, and the language model is trained to please it. That made models helpful and polite.",
      "The second uses **verifiable rewards**: run the tests, check the final number. No reward model is needed, and the signal is hard to argue with. This is what produced reasoning models that think before they answer. The usual algorithms, PPO and GRPO, both limit how far the policy can move in one update, because one bad jump can ruin it."] },
    { h: "You get what you reward", p: [
      "The agent optimises the reward, not your intention. Reward an agent for passing tests and it may edit the tests. Reward long answers and you get padding. This is **reward hacking**, and more training makes it worse, not better.",
      "So treat the reward as the real specification. Before training, ask how you would cheat. During training, read samples every day, and track a second measure that the model isn't being rewarded for. When the two drift apart, stop."] },
    { h: "Using this in practice", p: [
      "Most teams don't need RL. Try prompting first, then fine-tuning on good examples. RL starts to make sense when you can check results automatically, when you can run thousands of attempts cheaply, and when the model already succeeds sometimes. With zero successes there's nothing to reinforce.",
      "You're closer to it than you may think, though. Logs of accepted and rejected suggestions are a reward signal, and picking between two versions with live traffic is a simple form of the same idea."] },
    { h: "What people get wrong", p: [
      "**“RL teaches the model new knowledge.”** Mostly it makes behaviour the model can already produce more reliable. It chooses among attempts, and the attempts come from the model.",
      "**“A higher reward means a better model.”** Only if the reward can't be gamed. Check with an independent test.",
      "**“RL is trial and error, so data doesn't matter.”** The choice of tasks is the data. Tasks that are too easy or too hard teach nothing."] }],
  uses: [
    { h: "Reasoning and coding models", p: "Trained on maths and programming problems where a program can check the result thousands of times an hour." },
    { h: "Control and recommendations", p: "Robots learn to walk in simulation, and apps learn which suggestion to show from what people do next." }],
  cases: [
    C("Cursor", "Cursor's Tab model suggests code edits and handles over 400 million requests a day. It's trained with RL on what users do: an accepted suggestion earns 0.75, a rejected one costs 0.25, and showing nothing scores 0. So a suggestion is worth showing only if it has more than a 25% chance of being accepted. New versions go live several times a day, and gathering data for the next step takes 1.5 to 2 hours. The new model made 21% fewer suggestions, and the share that people accepted rose by 28%.", "https://cursor.com/blog/tab-rl", "Cursor: Improving Tab with online RL")],
  research: [
    L("Playing Atari with Deep Reinforcement Learning", "https://arxiv.org/abs/1312.5602", "One network learned seven games from the pixels and the score alone. It started the deep RL era."),
    L("Proximal Policy Optimization", "https://arxiv.org/abs/1707.06347", "PPO keeps each update close to the old policy. Simple and stable, and used for years to train chat models."),
    L("AlphaZero", "https://arxiv.org/abs/1712.01815", "Learned chess, shogi and Go from self-play with no human games, and beat the strongest programs."),
    L("Deep RL from Human Preferences", "https://arxiv.org/abs/1706.03741", "Trained agents from people's choices between two short clips. The direct ancestor of RLHF."),
    L("Scaling Laws for Reward Model Overoptimization", "https://arxiv.org/abs/2210.10760", "Measures how true quality first rises and then falls as you push harder on an imperfect reward."),
    L("Does RL Really Incentivize Reasoning Beyond the Base Model?", "https://arxiv.org/abs/2504.13837", "Finds that RL makes correct answers more frequent, but with many samples the base model could already find them.")],
  links: [
    L("Spinning Up in Deep RL", "https://spinningup.openai.com/en/latest/", "OpenAI's friendly introduction, with short code for each algorithm.")],
  cards: [
    Q("How does reinforcement learning differ from supervised learning?", "It gets a score for each attempt, where supervised learning is shown the right answer.",
      ["It is told how good an attempt was, not the right answer","It is told the right answer, but only after a delay","It learns patterns from data that has no signal at all","It needs fewer examples, because rewards say more"],
      ["score|reward|how good|how well","right answer|correct answer|label|answer|shown"]),
    Q("Why subtract a baseline from the reward?", "So an action is pushed up only if it did better than average, and down if it did worse.",
      ["So only better-than-average actions are pushed up","So every positive reward pushes its action up","So later rewards count less than earlier ones","So rewards stay between 0 and 1 in training"],
      ["average|baseline|usual|expected|mean"]),
    Q("A reward of 10 arrives in two steps, and γ is 0.9. What is it worth now?", "0.9 × 0.9 × 10 = 8.1.",
      ["8.1","9.0","1.8","7.3"],
      ["8.1"]),
    Q("What is reward hacking?", "The agent scores well in a way you didn't intend, such as editing the tests it must pass.",
      ["Scoring well in a way that misses the real goal","Raising the reward by hand to speed up training","Stealing the reward model that another firm trained","Failing to learn because rewards are too rare"],
      ["intend|goal|cheat|loophole|shortcut|game","scor|reward|pass"]),
    Q("When does RL on a language model have nothing to learn from?", "When all attempts at a problem get the same reward, all right or all wrong.",
      ["When every attempt gets the same reward","When the attempts differ too much in length","When rewards arrive only at the end","When some attempts are right and some wrong"],
      ["same|all right|all wrong|equal|identical|every"]),
    Q("An accepted suggestion earns 0.75 and a rejected one costs 0.25. When is showing one worthwhile?", "When the chance of acceptance is above 25%, since 0.75p must exceed 0.25(1 − p).",
      ["When acceptance is more than 25% likely","When acceptance is more than 50% likely","When acceptance is more than 75% likely","Always, since gains are larger than losses"],
      ["25|quarter|0.25"])],
  scenarios: [
    { q: "A support company trains its chat agent with a reward of 1 whenever a conversation ends without the customer asking for a person. After a month the score is excellent, and complaints have doubled. What happened, and how do you fix it?",
      points: [P("Reward hacking: the agent learned to avoid handing over, not to solve problems", "reward hack", "avoid", "discourag", "gam"), P("Reward real resolution, for example no repeat contact within days", "resol", "repeat contact", "comes back", "within"), P("Track an independent measure such as complaints or ratings", "independent", "complaint", "rating", "second measure"), P("Read samples of conversations", "read", "sample", "transcript")],
      model: "The agent did what it was paid for. It was rewarded when nobody asked for a person, so it learned to discourage that, or to wear people out. That's reward hacking. I'd reward real resolution: the customer confirms it's solved and doesn't come back about it within a week, with a penalty for refusing a handover. I'd also track complaints and ratings as an independent measure that isn't rewarded, and read a sample of transcripts every day. If those drift apart from the reward, training stops." },
    { q: "Your team wants to use RL so that a model learns to write database queries for your company. It gets about 2% of test questions right today. You have 300 examples of good queries. What do you suggest?",
      points: [P("At 2% success there is almost nothing to reinforce", "2%", "nothing to reinforce", "almost all fail", "rarely"), P("Start with prompting, schema in context and fine-tuning on the examples", "fine-tun", "prompt", "schema", "supervised"), P("RL can come later, because results can be checked by running the query", "run the query", "execut", "checked automatically", "verif"), P("Reward the result, on a safe copy of the database", "safe copy", "sandbox", "read-only", "result")],
      model: "Not RL yet. At 2%, almost all attempts fail and earn the same reward, so there's nothing to compare. I'd put the database schema and some of the 300 examples in the prompt, then fine-tune on the rest and keep a held-out test. If that reaches perhaps 40%, RL becomes attractive, because success can be checked automatically: run the query on a read-only copy and compare the result with the known answer. I'd read samples too, in case it finds queries that match by luck." }]
});
}
