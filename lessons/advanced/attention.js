/* Posts that go deeper into one part of the Attention lesson. Same shape as lessons.js, plus
   under: the id of the lesson they belong to, and part: which of that lesson's subs it covers (from 0). Once read, each one grows a leaf on that lesson. */
window.LESSONS.push(
{
  id: "query-key-value", under: "attention", part: 0, title: "Query, key and value", short: "Query, key, value", track: "Foundations",
  parent: "Transformers", rel: ["embeddings", "kv-cache"],
  subs: ["Three roles", "Learned projections", "Why query and key differ", "Why the value is separate", "Cross-attention", "What gets cached"],
  fig: "A worked example with real numbers",
  summary: "Attention gives every token three separate vectors: one to ask with, one to be found by, and one to pass on. Splitting the roles is what lets a model learn who should listen to whom.",
  intro: "Take the sentence “The bank raised its rates.” To understand “bank”, a model needs to notice “rates”. But “rates” may need something else entirely, such as who raised them. One vector per word can't ask, answer and inform at the same time. So attention makes three.",
  sections: [
    { h: "The problem with one vector", p: [
      "Imagine attention without the three roles. Each token has one vector, and you compare tokens with a dot product. Two things go wrong at once. First, a dot product is symmetric: if “bank” scores high against “rates”, then “rates” must score exactly as high against “bank”. Real language isn't like that. A pronoun needs its noun far more than the noun needs the pronoun.",
      "Second, a vector usually matches itself best. Unless something changes, each word would mostly attend to itself and to words that mean nearly the same. That finds synonyms. It doesn't find the subject of a verb, or the function that a bracket closes."] },
    { h: "Three questions, three vectors", p: [
      "The fix is to give each token three views of itself. The **query** says what this token is looking for. The **key** says what this token offers to anyone looking. The **value** is the content it hands over if it is chosen.",
      "A library is a fair comparison. Your search phrase is the query. The catalogue entry on each book is the key. The text inside the book is the value. You match on the catalogue, but you read the book. The difference is that a library gives you one book, while attention gives you a blend of all of them, weighted by how well each key matched."] },
    { h: "Where they come from", p: [
      "None of the three is stored anywhere. Each layer computes them fresh by multiplying the token's current vector x by three weight matrices. Those matrices are learned in training, and they are the same for every token and every position. What changes is x.",
      "Nobody tells the model what a query should ask for. The matrices start random, and gradient descent shapes them so that useful matches score high. If the model predicts better when verbs find their subjects, the query matrix learns to turn verbs into subject-seeking vectors, and the key matrix learns to make subjects easy to find."],
      f: "q = x·W_Q     k = x·W_K     v = x·W_V" },
    { h: "A worked example with real numbers", p: [
      "Give three words tiny vectors: bank [1, 1], raised [1, 0] and rates [2, 0]. Suppose training has produced a query matrix that turns [a, b] into [a, a + b], and a key matrix that turns [a, b] into [2a, b].",
      "The query for “bank” is [1, 2]. The keys are bank [2, 1], raised [2, 0] and rates [4, 0]. The dot products are 4, 2 and 4. Divide by √2 and apply softmax, and the weights are about 0.45, 0.11 and 0.45. So “bank” listens to “rates” as much as to itself, and mostly ignores “raised”.",
      "Now go the other way. The query for “rates” is [2, 2]. Against the key for “bank” it scores 6, not 4. The match is no longer symmetric, which is exactly what we wanted. If the values are bank [1, 0], raised [0, 1] and rates [3, 1], the new vector for “bank” is about [1.78, 0.55]: a mix of its own content and that of “rates”."],
      c: `import numpy as np

x   = np.array([[1, 1], [1, 0], [2, 0]])   # bank, raised, rates
W_Q = np.array([[1, 1], [0, 1]])
W_K = np.array([[2, 0], [0, 1]])
V   = np.array([[1, 0], [0, 1], [3, 1]])

Q, K = x @ W_Q, x @ W_K
s = Q @ K.T / np.sqrt(2)
w = np.exp(s) / np.exp(s).sum(axis=1, keepdims=True)
print((Q @ K.T))      # not symmetric: [0, 2] is 4, [2, 0] is 6
print((w @ V)[0])     # new vector for "bank": about [1.78, 0.55]` },
    { h: "Why the value is not the key", p: [
      "You could save a matrix by using the key as the value. Models do worse, and the reason is simple. A key has to be good at being found. A value has to be good at being used. Those are different jobs.",
      "Think of a token such as a closing quote. Its key might say “I am punctuation that ends speech”, which helps other tokens locate it. What they need from it might be “the speaker has now changed”. Keeping the two apart lets the model advertise one thing and deliver another."] },
    { h: "Self-attention, cross-attention and the cache", p: [
      "In **self-attention**, all three come from the same sequence. In **cross-attention**, the queries come from one place and the keys and values from another. A speech model writing text can send queries from the words so far into keys and values made from the audio. The arithmetic doesn't change. Only the source does.",
      "The split also explains the **KV cache**. When a model writes one token at a time, old tokens never ask again: their output is already computed. But every new token must be compared with their keys and must read their values. So the server stores keys and values and throws old queries away. The sizes add up fast, which is why so much research goes into shrinking keys and values rather than queries."] },
    { h: "What people get wrong", p: [
      "**“The key and value form a pair, like in a dictionary.”** Half right. A dictionary returns the value of one exact key. Attention returns a weighted mix of every value, however poor the match.",
      "**“Queries belong to the user's question.”** No. Every token in the sequence makes a query, in every layer and every head. The name has nothing to do with what a person typed.",
      "**“You can read a token's query to see what it wants.”** Only with care. The vectors live in a learned space with no labels. Researchers can sometimes work out what a head looks for, but it takes experiments, not just looking."] },
    { h: "How to use this idea", p: [
      "The pattern reaches beyond transformers. Whenever you match things and then use them, ask whether the matching representation and the used one should be the same. In retrieval you may search on a short summary of a page and then hand the model the full page. That's a key and a value.",
      "In an interview, be ready to say why there are three matrices and not one, why the scores aren't symmetric, and which two of the three are cached when a model generates text."] }],
  uses: [
    { h: "Ranking and recommendation", p: "A product you might buy acts as the query, and your past clicks act as keys and values. The model then weighs only the history that matters for that product." },
    { h: "Search inside your own systems", p: "Matching on a title or summary while returning the full document is the same split: one form to be found by, another to be used." }],
  cases: [
    C("Alibaba", "Alibaba's Deep Interest Network predicts whether a shopper will click an ad. Earlier models squeezed a shopper's whole history into one fixed vector. This one lets the candidate ad do the asking: it is compared with each past behaviour, and the history is weighted by relevance to that ad. So a handbag ad draws on past handbag clicks, not on last week's phone charger. Alibaba reported that it was deployed in its online display advertising system, serving the main traffic.", "https://arxiv.org/abs/1706.06978", "Deep Interest Network for Click-Through Rate Prediction")],
  research: [
    L("Attention Is All You Need", "https://arxiv.org/abs/1706.03762", "The paper that set out queries, keys and values in the form used today. Section 3.2 is short and worth reading closely."),
    L("Neural Machine Translation by Jointly Learning to Align and Translate", "https://arxiv.org/abs/1409.0473", "The 2014 paper that brought attention to translation. The decoder softly searches the source sentence for each word it writes."),
    L("Key-Value Memory Networks for Directly Reading Documents", "https://arxiv.org/abs/1606.03126", "Used one encoding to find a memory and a different one to read it, a year before the transformer."),
    L("Transformer Feed-Forward Layers Are Key-Value Memories", "https://arxiv.org/abs/2012.14913", "Argues that the other half of a transformer block also works by keys and values: keys match text patterns, values push towards likely next words."),
    L("DeepSeek-V2 (multi-head latent attention)", "https://arxiv.org/abs/2405.04434", "Stores keys and values as one small compressed vector. It reports a 93.3% smaller KV cache than the company's earlier 67B model.")],
  links: [
    L("The Illustrated Transformer", "https://jalammar.github.io/illustrated-transformer/", "Pictures of the three vectors being made and used, step by step.")],
  cards: [
    Q("In attention, which two vectors decide how much weight a token gets?", "The query of the token that is asking and the key of the token being looked at.",
      ["The asker's query and the other token's key", "The asker's query and the other token's value", "The asker's key and the other token's value", "The asker's key and the other token's position"],
      ["query", "key"]),
    Q("Where do a token's query, key and value come from?", "From multiplying the token's current vector by three learned matrices, in each layer.",
      ["The token's current vector times three learned matrices", "A lookup table with three entries per word in the vocabulary", "The token's vector cut into three equal parts", "The outputs of the three previous layers"],
      ["matri|project|weight|linear|multipl", "learn|train|vector|embedding"]),
    Q("What goes wrong if queries and keys are the same vector?", "Scores become symmetric, and tokens mostly match themselves and near-synonyms.",
      ["Scores become symmetric, so A needs B exactly as much as B needs A", "Scores become negative, so softmax can't turn them into weights", "Scores become too large, so the causal mask stops working", "Scores become random, because nothing is left to train"],
      ["symmetr|same both|equal|itself|self|mutual"]),
    Q("Why keep the value separate from the key?", "Being easy to find and being useful once found are different jobs, so each gets its own learned vector.",
      ["What makes a token findable isn't always what others need from it", "Softmax needs two different inputs to give weights that sum to 1", "The value holds the position, which the key can't store", "It halves the memory used while generating text"],
      ["find|found|match|locat|search|advert", "use|content|information|deliver|pass|need"]),
    Q("In cross-attention, where do the keys and values come from?", "From the other sequence, such as the source sentence or the audio. Queries come from the sequence being written.",
      ["From the other sequence, while queries come from the current one", "From the same sequence as the queries, but one layer earlier", "From the current sequence, while queries come from the other one", "From a fixed memory that is learned in training"],
      ["other|source|encoder|different|second|image|audio|prompt"]),
    Q("Why are old keys and values cached during generation, but not old queries?", "New tokens still compare with old keys and read old values. Old tokens never ask again.",
      ["Only old keys and values are needed by new tokens", "Queries are too large to fit in GPU memory", "Queries change whenever a new token is added", "Queries can be rebuilt from the keys at no cost"],
      ["new|next|later|future", "ask|again|reuse|need|compare|done|finish|already"])],
  scenarios: [
    { q: "A streaming service shows each viewer one “taste” vector, averaged over everything they've watched. A parent who watches crime dramas and cartoons with a child gets odd suggestions that suit neither. How would you change the model?",
      points: [P("One averaged vector blurs separate interests", "average", "blur", "single", "one vector", "mix"), P("Let the candidate title act as the query against the viewing history", "query", "candidate", "ask", "compare", "attention"), P("Weight past views by relevance to that title", "weight", "relevan", "similar", "score", "draws on"), P("Check it with an offline test and an A/B test, and watch the added cost", "a/b", "test", "latency", "cost", "metric")],
      model: "The average is the problem: it lands between two real interests and matches neither. I'd let each candidate title act as a query over the viewing history. Past views supply keys to match on and values to mix, so a crime drama draws on crime viewing and a cartoon on cartoons. It costs more per candidate, so I'd use it in the final ranking step only, then confirm the gain with an A/B test." },
    { q: "Your search system embeds whole 20-page reports and compares them with short user questions. Results are poor, although the reports do contain the answers. A colleague suggests a bigger embedding model. What would you try first?",
      points: [P("What you match on doesn't have to be what you return", "separate", "different", "key", "value", "match on"), P("Match on small pieces, summaries or likely questions", "chunk", "summary", "summaries", "passage", "question", "small"), P("Return the larger section or full page to the model", "return", "full", "parent", "section", "whole"), P("Measure recall on real questions before and after", "recall", "measure", "evaluat", "test set")],
      model: "I'd separate what we match on from what we return, the way attention separates keys from values. A 20-page report has no single meaning, so one vector is a poor key. I'd index short passages, or a summary and likely questions for each section, and link each back to its full section. The search matches the small key and hands over the larger value. I'd measure recall on real questions before paying for a bigger model." }]
},
{
  id: "scaled-dot-product", under: "attention", part: 1, title: "Scaled dot product attention", short: "Scaled dot product", track: "Foundations",
  parent: "Transformers", rel: ["embeddings", "quantization"],
  subs: ["What the dot product measures", "Why scores grow", "Saturated softmax", "Why the square root", "QK-norm", "Temperature"],
  fig: "A worked example with real numbers",
  summary: "Attention scores are dot products divided by the square root of the key size. That small division keeps softmax from locking on to one token and stopping the model from learning.",
  intro: "In 2023, Google researchers were training a vision model with about 8 billion weights. After a few thousand steps the training loss shot up and never recovered. The culprit was inside attention: a few scores had grown so large that each token stared at a single other token. This lesson is about the small piece of arithmetic that is meant to prevent that, and what to do when it isn't enough.",
  sections: [
    { h: "What a dot product measures", p: [
      "Multiply two vectors entry by entry and add up the results. That's a dot product. It is large when the vectors point the same way and are long, near zero when they are unrelated, and negative when they point in opposite directions.",
      "Attention uses it as a match score between a query and a key. There were other options. The first attention models used a small neural network to score each pair. The dot product won because it is one matrix multiplication for all pairs at once, and that's the operation GPUs do best."] },
    { h: "Why the scores grow", p: [
      "Suppose each entry of the query and the key is random, with mean 0 and variance 1. Each product of two entries also has mean 0 and variance 1. A dot product adds up dₖ of them, one per dimension. Variances add, so the total has variance dₖ, and a typical size of √dₖ.",
      "With 4 dimensions, a typical score is about 2. With 512, it is about 22.6. Nothing about the match got better. The vectors are just longer, so the sum has more terms in it."],
      f: "Var(q·k) = dₖ     so a typical score is about √dₖ" },
    { h: "What softmax does with big numbers", p: [
      "Softmax raises e to the power of each score and divides by the total. Because of the exponential, only the gaps between scores matter, and gaps act fast. A gap of 1 makes one weight about 2.7 times the other. A gap of 10 makes it about 22,000 times.",
      "So when scores spread out, softmax stops blending and starts picking one winner. That hurts twice. The token loses information from everything else. And learning stalls, because the slope of softmax for a weight w is w × (1 − w). When w is almost 1 or almost 0, that slope is almost 0, and no useful gradient flows back."] },
    { h: "A worked example with real numbers", p: [
      "Take dₖ = 512 and three quite ordinary scores: 22.6, 0 and −22.6. Softmax gives the first token a weight of 0.9999999998. The other two get practically nothing. The slope is about 0.00000000015, so training can hardly move it.",
      "Now divide by √512, which is 22.6. The scores become 1, 0 and −1. The weights become 0.67, 0.24 and 0.09. The best match still leads, the others still count, and the slope for the first weight is about 0.22. That is over a billion times larger. One division turned a dead layer into one that can learn."],
      c: `import numpy as np

def softmax(s):
    e = np.exp(s - s.max())
    return e / e.sum()

d = 512
raw = np.array([1.0, 0.0, -1.0]) * np.sqrt(d)
for s in (raw, raw / np.sqrt(d)):
    w = softmax(s)
    print(w.round(3), "slope:", w[0] * (1 - w[0]))` },
    { h: "Why the square root, and not dₖ itself", p: [
      "The aim is to bring the variance back to 1. Dividing a number by c divides its variance by c². The variance is dₖ, so c must be √dₖ. Dividing by dₖ would overshoot: with 512 dimensions, typical scores would shrink to about 0.04, and softmax would give every token nearly the same weight. That's the opposite failure, where attention looks at everything and notices nothing.",
      "The dₖ here is the size of the vectors in one head, not the width of the whole model. In a model 4,096 wide with 32 heads, dₖ is 128, and the scores are divided by about 11.3."] },
    { h: "When the division isn't enough", p: [
      "The √dₖ rule assumes entries with variance 1. That's roughly true at the start. During training the weights are free to grow, and queries and keys can become long vectors whose scores blow up anyway. The bigger the model and the higher the learning rate, the more likely that is.",
      "A common fix is **QK-norm**: normalise each query and key just before the dot product, so that their length can't run away. A learned scale is often added so the model can still choose how sharp to be. Many recent large models use it. Other proposals change the softmax itself, or add a gate after attention so that a token can decide to take in nothing."] },
    { h: "What people get wrong", p: [
      "**“Scaling is there to stop overflow.”** Overflow is a separate worry, handled by subtracting the largest score before the exponential. The scaling is there to keep gradients alive.",
      "**“Scaling changes which token wins.”** It doesn't. Dividing every score by the same number keeps their order. It changes how much the winner takes.",
      "**“This is cosine similarity.”** Cosine similarity divides by the lengths of the two actual vectors. Scaled dot product divides by one fixed number, so a long key still gets more attention than a short one. QK-norm brings the two ideas closer together."] },
    { h: "When this matters in your work", p: [
      "You have met the same maths under another name. **Temperature**, the setting that makes a chatbot more or less predictable, divides scores before a softmax too. √dₖ is in effect a fixed temperature inside every attention head.",
      "If you train or fine-tune models, log the largest attention score and the entropy of the attention weights. Scores that climb while entropy falls are an early warning, often well before the loss jumps. If you write attention yourself, use your framework's built-in function. It applies the scale for you, and scaling twice is an easy bug to miss, because the model still trains, only worse."] }],
  uses: [
    { h: "Training large models", p: "Keeping attention scores in range is part of what makes long, expensive training runs finish instead of diverging." },
    { h: "Contrastive learning", p: "Models that match images with captions also divide similarity scores by a temperature before softmax, for the same reason: the scale of the scores decides how well the model learns." }],
  cases: [
    C("Google", "Google scaled a vision transformer to 22 billion weights. On the way, models of about 8 billion weights diverged after a few thousand steps. The team traced it to extremely large attention scores, which made the weights almost one-hot. They added layer normalisation to the queries and keys before the dot product. Training stayed stable, and they could keep a learning rate of 0.001 where earlier large models had needed a lower one.", "https://arxiv.org/abs/2302.05442", "Scaling Vision Transformers to 22 Billion Parameters")],
  research: [
    L("Attention Is All You Need", "https://arxiv.org/abs/1706.03762", "Introduced the scaling. A footnote in section 3.2.1 gives the variance argument in three lines."),
    L("Query-Key Normalization for Transformers", "https://arxiv.org/abs/2010.04245", "Normalises queries and keys and learns the scale instead of fixing it, with an average gain of 0.928 BLEU on five translation tasks."),
    L("Small-scale proxies for large-scale Transformer training instabilities", "https://arxiv.org/abs/2309.14322", "Shows that you can reproduce runaway attention scores in a small model by raising the learning rate, which makes them cheap to study."),
    L("Efficient Streaming Language Models with Attention Sinks", "https://arxiv.org/abs/2309.17453", "Softmax has to put its weight somewhere, so models park it on the first few tokens. Keeping those tokens lets a model run on very long streams."),
    L("Scalable-Softmax Is Superior for Attention", "https://arxiv.org/abs/2501.19399", "A 2025 paper that adapts softmax to the input length, so attention doesn't go flat on long inputs."),
    L("Gated Attention for Large Language Models", "https://arxiv.org/abs/2505.06708", "Tested 30 model variants. A simple gate after attention improved quality and training stability, and removed attention sinks.")],
  links: [],
  cards: [
    Q("Entries of q and k have variance 1. What is the variance of their dot product?", "dₖ, the number of dimensions, because the variances of the terms add up.",
      ["dₖ, the number of dimensions", "√dₖ, the square root of the dimensions", "1, because each term has variance 1", "dₖ², because two vectors are multiplied"],
      ["dk|d_k|d k|dimension|key size|dₖ"]),
    Q("What happens to softmax when the gaps between scores get very large?", "Nearly all the weight goes to one token, and the gradients become almost zero.",
      ["One weight nears 1 and gradients vanish", "Weights become equal and gradients explode", "Weights no longer add up to 1", "The order of the tokens is reversed"],
      ["one|single|winner|saturat|hot|1", "gradient|slope|learn|vanish|zero|stall"]),
    Q("Why divide by √dₖ and not by dₖ?", "Dividing by c cuts variance by c², so √dₖ brings it back to 1. Dividing by dₖ would make attention nearly uniform.",
      ["Dividing by dₖ would make the weights nearly uniform", "Dividing by dₖ would make the scores saturate softmax", "Dividing by dₖ would change which token scores highest", "Dividing by dₖ would need more GPU memory"],
      ["variance|flat|uniform|even|equal|small|overshoot|same"]),
    Q("Does dividing by √dₖ change which token gets the most attention?", "No. It keeps the order of the scores and only changes how sharply the winner leads.",
      ["No, it changes how much the winner takes, not who wins", "Yes, long vectors lose their lead over short ones", "Yes, but only when some of the scores are negative", "No, because softmax cancels out any division"],
      ["no|not|same|keep|order", "sharp|much|spread|flat|share|soft"]),
    Q("What does QK-norm do, and why?", "It normalises queries and keys before the dot product, so scores can't blow up as weights grow in training.",
      ["Normalises queries and keys so that scores can't grow without limit", "Normalises the weights after softmax so that they add up to 1", "Normalises values so that all heads contribute equally", "Normalises the loss so that a higher learning rate is safe"],
      ["quer|key|q and k|qk", "grow|blow|explod|large|stab|length|diverg|limit"]),
    Q("How is √dₖ like the temperature setting of a chatbot?", "Both divide scores before a softmax, which controls how peaked the result is.",
      ["Both divide scores before a softmax", "Both are learned during training", "Both add random noise to the scores", "Both set how many tokens are kept"],
      ["divid|scale", "softmax|peak|sharp|spread|score"])],
  scenarios: [
    { q: "Your team trains a mid-sized model. It ran fine at a low learning rate. At a higher one the loss falls for 3,000 steps, then jumps and never recovers. The logs show the largest attention score rising steadily before the jump. What is going on, and what would you do?",
      points: [P("Attention scores are growing without limit", "score", "logit", "grow", "large"), P("Softmax saturates and gradients become useless or unstable", "softmax", "saturat", "one-hot", "gradient", "entropy"), P("Add QK-norm, or lower the learning rate as a stopgap", "norm", "learning rate", "warmup", "clip"), P("Track the largest score and attention entropy from now on", "log", "monitor", "track", "entropy")],
      model: "The queries and keys are growing, so the scores blow up although we divide by √dₖ. Softmax then puts all its weight on one token, and training breaks down. A lower learning rate would hide the problem but cost us speed. I'd add QK-norm, which fixes the length of queries and keys, and restart from a checkpoint before the scores began to climb. I'd also alert on the largest score and on falling attention entropy." },
    { q: "A colleague wrote their own attention layer. They call the framework's built-in attention function, but divide the queries by √dₖ first “to be safe”. The model trains without errors but is clearly worse than the baseline. What happened?",
      points: [P("The built-in function already scales, so the scale is applied twice", "twice", "already", "double", "two times"), P("Scores end up far too small", "small", "shrink", "tiny", "close to zero"), P("Attention becomes almost uniform and stops picking out relevant tokens", "uniform", "flat", "even", "equal", "average"), P("Remove the extra division and test against a reference implementation", "remove", "test", "compare", "reference")],
      model: "The scale is applied twice. The built-in function already divides by √dₖ, so the scores are now divided by dₖ. They end up close to zero, softmax gives each token nearly the same weight, and attention turns into a plain average. Nothing crashes, which is why it's hard to spot. I'd remove the extra division and add a test that compares the layer's output with a reference implementation on a fixed input." }]
},
{
  id: "quadratic-cost", under: "attention", part: 2, title: "The quadratic cost of attention", short: "Quadratic cost", track: "Foundations",
  parent: "Transformers", rel: ["kv-cache", "rag"],
  subs: ["Where n² comes from", "When it dominates", "Compute versus memory", "Sliding windows", "The lower bound", "Cost while generating"],
  fig: "How to pay less",
  summary: "Every token compares with every other, so twice the text means four times the attention work. This one fact shapes context limits, prices and most new model designs.",
  intro: "You paste a 10-page document into a model and get an answer in a moment. You paste 100 pages, and you might expect to wait ten times as long. For the attention part of the work, it's closer to a hundred times. This lesson shows where that comes from, when it really bites, and how people get around it.",
  sections: [
    { h: "Where the square comes from", p: [
      "Attention builds a table with one row for each token that asks and one column for each token that can be looked at. With n tokens, the table has n × n cells. Each cell needs a dot product. Then each row is used to mix the values, which touches every cell again.",
      "So the work is about 2 × n² × d multiplications per layer, where d is the width of the model. Double n and the table has four times as many cells. A causal mask makes half of the cells unnecessary, but half of a square still grows like a square."],
      f: "attention work ≈ 2·n²·d     everything else ≈ 12·n·d²" },
    { h: "A worked example with real numbers", p: [
      "Take 8,000 tokens, about 12 pages. The table has 64 million cells. At 128,000 tokens it has 16.4 billion. The text is 16 times longer, and the table is 256 times bigger.",
      "Now memory. If you stored the table with 2 bytes per cell, 8,000 tokens would need 128 MB for one head, and about 4 GB for 32 heads. That's one layer. At 128,000 tokens a single head would need almost 33 GB. No GPU could hold all of it, which is why modern code never writes the full table down."],
      c: `def attention_pairs(n, window=None):
    return n * min(n, window) if window else n * n

for n in (8_000, 32_000, 128_000):
    full, slide = attention_pairs(n), attention_pairs(n, 4_096)
    gb = full * 2 / 1e9        # 2 bytes a cell, one head, one layer
    print(f"{n:>7} tokens  {full:.2e} pairs  {gb:6.2f} GB  window saves {full / slide:.1f}x")` },
    { h: "When does it start to dominate?", p: [
      "The square is not the whole bill. The projections and the feed-forward layer cost about 12 × n × d² in a standard block, and that part grows only in step with n. Set the two equal and you find the crossing point: n = 6 × d.",
      "For a model 4,096 wide, that's about 24,600 tokens. Below it, attention is the smaller part of the compute, and doubling your prompt costs only a little more than double. Well above it, attention takes over and the square is what you feel. So “attention is quadratic” is true, but at 2,000 tokens it is rarely your problem."] },
    { h: "Memory was the first wall, and it fell", p: [
      "For years the table itself was the limit, since it had to fit on the GPU. **FlashAttention** removed that. It computes the table in small tiles that fit in the chip's fastest memory, uses each tile at once and never stores the whole thing. The result is exact, and extra memory grows in step with n instead of n².",
      "The compute is still quadratic. FlashAttention does the same multiplications. It wastes far less time moving data. That's worth remembering when someone says that long context has been “solved”: one of the two costs has."] },
    { h: "How to pay less", p: [
      "**Look at fewer tokens.** With a sliding window, each token sees only the last few thousand. At 128,000 tokens and a window of 4,096, that's about 31 times fewer pairs. Information can still travel further, one window per layer, but a detail can get lost on the way. Newer designs learn which tokens or blocks to look at instead of using a fixed window.",
      "**Change the maths.** Linear attention avoids softmax, so the work can be reordered to grow in step with n. State space models keep a running summary. Both can lose precision when the task is to find one exact detail. For that reason many recent models are hybrids: mostly cheap layers, with a few full attention layers in between.",
      "**Send less text.** Retrieval, summaries and prompt caching attack n itself. For most product teams this is the cheapest fix by far."] },
    { h: "Is there a free lunch?", p: [
      "Theory says probably not. A 2022 paper proves that, under a widely believed assumption about hard problems, no method can compute softmax attention in clearly less than quadratic time for all inputs, even roughly.",
      "That doesn't make fast methods useless. It says they must give something up, or rely on real text being easier than the worst case. So when you read about a new “linear” attention, ask what it gives up and whether your task needs it."] },
    { h: "The cost while writing", p: [
      "Reading the prompt, called prefill, is where the square shows up all at once. Writing is different. With a KV cache, each new token compares only with the ones before it, so a single step grows in step with n. Add up all the steps and the total is quadratic again, just spread out.",
      "That's why a long prompt shows up as a delay before the first word, and then as slightly slower writing. If users complain about the wait before anything appears, look at prompt length first."] },
    { h: "What people get wrong", p: [
      "**“Twice the prompt costs four times as much.”** Providers charge per token, so your bill usually doubles. The provider carries the square, and sometimes passes it on as a higher rate for very long prompts.",
      "**“More GPUs fix it.”** Extra GPUs give you a fixed factor. If you double the text again, the factor is gone.",
      "**“Quadratic in the number of words.”** It's tokens. Code, tables and many languages other than English use more tokens for the same content, so they reach the wall sooner."] }],
  uses: [
    { h: "Long documents and codebases", p: "Reading a contract or a whole repository in one go is where the square hurts, so tools combine search, summaries and caching with long context." },
    { h: "Images and video", p: "Cut each side of an image into twice as many patches and you get four times the tokens and about 16 times the attention pairs. Many vision models therefore attend within local windows." }],
  cases: [
    C("DeepSeek", "In September 2025 DeepSeek released V3.2-Exp, which replaced full attention with DeepSeek Sparse Attention. Instead of comparing each token with all earlier ones, it selects which ones to look at in detail. DeepSeek reported results on par with the previous version, V3.1-Terminus, and lower cost on long inputs. It cut its API prices by more than 50% on the same day, which shows how directly attention cost feeds into price.", "https://api-docs.deepseek.com/news/news250929", "DeepSeek: Introducing DeepSeek-V3.2-Exp")],
  bench: { p: "A cheaper attention is only worth it if quality holds on long inputs. These test that.", rows: [
    M("Long Range Arena", "Efficient transformer variants on inputs of 1,000 to 16,000 tokens", "Foundational. Small by today's standards, but still cited in papers on new architectures", "https://arxiv.org/abs/2011.04006"),
    M("RULER", "Finding, tracing and combining facts as the input grows", "Current. Good for checking whether a sparse method loses details", "https://arxiv.org/abs/2404.06654")] },
  research: [
    L("Longformer: The Long-Document Transformer", "https://arxiv.org/abs/2004.05150", "Combined a sliding window with a few global tokens, so cost grows in step with length."),
    L("FlashAttention", "https://arxiv.org/abs/2205.14135", "Removed the quadratic memory cost while giving exact results, by working in tiles and moving less data."),
    L("On The Computational Complexity of Self-Attention", "https://arxiv.org/abs/2209.04881", "Proves that quadratic time can't be beaten in general, unless a widely believed assumption is false."),
    L("Native Sparse Attention", "https://arxiv.org/abs/2502.11089", "DeepSeek's design for sparse attention that is trained from the start and built to suit the hardware."),
    L("Kimi Linear", "https://arxiv.org/abs/2510.26692", "A hybrid that beat full attention in a like-for-like comparison, with up to 75% less KV cache and up to 6 times the writing speed at 1 million tokens.")],
  links: [],
  cards: [
    Q("Your input goes from 8,000 to 128,000 tokens. How many times more attention pairs is that?", "256 times. The text is 16 times longer, and 16 squared is 256.",
      ["256 times", "16 times", "32 times", "4,096 times"], ["256"]),
    Q("What did FlashAttention remove: the quadratic compute, or the quadratic memory?", "The memory. It never stores the full table, but it does the same multiplications.",
      ["The memory, by never storing the full score table", "The compute, by skipping pairs that score low", "Both, by replacing softmax with a linear function", "Neither, it only lowers numerical precision"],
      ["memory|storage|store"]),
    Q("In a standard block, roughly when does attention start to cost more than everything else?", "When the number of tokens passes about six times the model width.",
      ["When tokens pass about six times the model width", "As soon as there is more than one token", "When the number of heads passes the number of layers", "Only when the KV cache no longer fits in memory"],
      ["six|6", "width|dimension|d"]),
    Q("What do you risk with a sliding attention window?", "Losing a link to something far back, because it must be passed along window by window.",
      ["A detail from far back may not reach the current token", "The model may see future tokens during training", "Memory grows faster than with full attention", "Nearby tokens get too little attention"],
      ["far|long|distant|early|earlier|back|detail|lost|lose|miss"]),
    Q("With a KV cache, how does the work for one new token grow with the length so far?", "In step with length. It compares only with the tokens before it.",
      ["It grows in step with the length", "It stays the same, because everything is cached", "It doubles with each new token", "It grows with the square of the length"],
      ["linear|proportion|in step|same rate|n"]),
    Q("A paper claims exact softmax attention in linear time for any input. Why be sceptical?", "Theory shows that this is impossible in general, unless a widely believed assumption about hard problems is false.",
      ["A proven lower bound says it can't be done in general", "GPUs can't run linear-time code in parallel", "Softmax can't be computed exactly on any computer", "Linear time would need quadratic memory instead"],
      ["bound|proof|prove|theor|assum|seth|impossible|lower"])],
  scenarios: [
    { q: "A support tool pastes a customer's full history into each request, now about 60,000 tokens. Customers wait 9 seconds before the first word appears, then the text flows quickly. Finance is also unhappy with the bill. What would you change?",
      points: [P("The delay is prefill, where attention cost grows with the square of length", "prefill", "prompt", "quadratic", "square", "reading"), P("Send less: retrieve only the relevant history or summarise it", "retriev", "summar", "relevant", "less", "trim"), P("Use prompt caching for the part that doesn't change", "cach", "prefix", "reuse"), P("Measure time to first token and answer quality after the change", "measure", "first token", "ttft", "quality", "test")],
      model: "A long wait and then fast text points to prefill: the model must read 60,000 tokens before it writes. Most of that history isn't relevant to today's question. I'd retrieve the related tickets, add a short running summary, and aim for a few thousand tokens. For the part that stays the same, I'd put it first and use prompt caching. That cuts the wait and the bill. I'd track time to first token and check that answers don't get worse." },
    { q: "A vendor offers a model with “linear attention” at a tenth of the price for long documents. Your use is finding specific clauses in 300-page contracts. How do you decide?",
      points: [P("Cheaper attention gives something up, often exact recall of details", "give up", "trade", "lose", "recall", "precis"), P("Clause lookup depends on exact details, so this is a real risk", "exact", "clause", "detail", "specific"), P("Test on your own contracts at full length, with facts at different depths", "test", "own", "depth", "position", "evaluat", "ruler"), P("Compare with retrieval plus a full-attention model", "retriev", "rag", "compare", "hybrid")],
      model: "I'd assume there is a trade-off until shown otherwise. Fast attention often loses exact details, and exact details are our whole use case. I'd build a test from our own contracts: known clauses at the start, middle and end, at full length, including questions that don't reuse the clause's wording. Then I'd compare the vendor's model with a simple baseline, search plus a strong model on a few pages. The price only matters if recall is good enough." }]
},
{
  id: "causal-mask", under: "attention", part: 3, title: "The causal mask", short: "Causal mask", track: "Foundations",
  parent: "Transformers", rel: ["kv-cache", "embeddings"],
  subs: ["What it blocks", "Before or after softmax", "Many examples at once", "Encoder or decoder", "Fill in the middle", "Packing and padding"],
  fig: "Why it makes training cheap",
  summary: "A causal mask stops each token from seeing the ones after it. It keeps training honest, and it lets one passage teach thousands of predictions in a single pass.",
  intro: "Imagine a student who gets a perfect score on every practice paper, then fails the exam. It turns out the answers were printed on the back of each page. A language model without a causal mask is that student. In training it can see the word it is supposed to predict. In use, that word doesn't exist yet.",
  sections: [
    { h: "The rule", p: [
      "A model that writes text predicts the next token from the ones before it. During training, though, the whole passage is on the GPU at once. Nothing in plain attention stops token 5 from looking at token 6. The causal mask adds one rule: a token may look at itself and at earlier tokens, and never at later ones.",
      "Draw the scores as a table, with a row for each token that asks. The allowed cells form a triangle: one in the first row, two in the second, and so on. Everything above the diagonal is blocked."],
      f: "score(i, j) = −∞   when j > i" },
    { h: "How it is applied", p: [
      "Blocked scores are set to minus infinity before softmax. Since e to the power of minus infinity is 0, those tokens get exactly zero weight, and the remaining weights still add up to 1.",
      "What about setting the weights to zero after softmax instead? Then the row no longer adds up to 1, and the allowed weights have already been squeezed by the scores of tokens you meant to hide. A little information about the future leaks through. You could rescale the row to repair it, but blocking before softmax does it in one step."] },
    { h: "A worked example with real numbers", p: [
      "The text is “the cat sat down”. The token “cat” has scores of 2, 1, 3 and 0 for the four words. Without a mask, softmax gives 0.24, 0.09, 0.64 and 0.03. The largest share goes to “sat”, the very word the model is supposed to predict next.",
      "With the mask, the last two scores become minus infinity. Softmax now gives 0.73, 0.27, 0 and 0. The model has to predict “sat” from “the cat”, just as it will when it writes for real."],
      c: `import numpy as np

def causal_softmax(scores):
    n = scores.shape[-1]
    allowed = np.tril(np.ones((n, n), dtype=bool))   # lower triangle
    s = np.where(allowed, scores, -np.inf)
    e = np.exp(s - s.max(axis=-1, keepdims=True))
    return e / e.sum(axis=-1, keepdims=True)

# the test every attention layer should pass:
s = np.random.randn(4, 4)
t = s.copy(); t[:, 3] = 99            # change only the last token
a, b = causal_softmax(s), causal_softmax(t)
assert np.allclose(a[:3], b[:3])      # earlier rows must not move` },
    { h: "Why it makes training cheap", p: [
      "The mask does more than prevent cheating. Because each row sees only its own past, each row is a separate, honest prediction task. A passage of 1,000 tokens gives 1,000 predictions, one after each token, all in one pass. Without the mask you would have to feed in 1,000 different prefixes, one at a time.",
      "It also makes the **KV cache** possible. An old token never looks at new ones, so its keys and values never change as the text grows. They can be computed once and kept. In a model that looks both ways, adding a word at the end would change everything before it."] },
    { h: "Models that look both ways", p: [
      "Not every task is about writing. If you want to classify an email or turn a sentence into an embedding, the whole text is there and there's nothing to hide. **BERT** uses no causal mask, so each token sees both sides. It trains by hiding random words in the input and guessing them.",
      "Between the two sit designs that mix the rules. In a **prefix** model, the prompt tokens can all see each other, while the answer is written causally. An **encoder-decoder** reads the input both ways, then writes the output with a mask. Decoder-only models won for general use because they are simple, they train on every token, and they generate well."] },
    { h: "Getting around the mask", p: [
      "Sometimes a causal model needs to see what comes later. A code assistant should know what follows the cursor, not only what's before it. The trick is to leave the mask alone and move the text. Cut the document into a prefix, a middle and a suffix, and train on the order prefix, suffix, middle. By the time the model writes the middle, the suffix is already in its past. This is called **fill in the middle**.",
      "A newer route drops the mask altogether. Diffusion language models start from blanked-out text and fill in many tokens over several rounds, in any order. They are an active research area, and most models in daily use are still causal."] },
    { h: "Other masks you'll meet", p: [
      "**Padding masks** hide the filler tokens added to make short texts as long as the longest one in a batch. Forget it, and the model treats filler as content.",
      "**Document masks** matter when several short texts are packed into one long sequence to save compute. Without one, the second document can read the first. For a language model this is often harmless noise. When you fine-tune on conversations from different customers, it's a real error, since each answer is learned with a stranger's chat in view."] },
    { h: "What people get wrong", p: [
      "**“The mask is only needed in training.”** When you write one token at a time, there is no future to hide, that's true. But the model still needs it when it reads the prompt in one go, or the prompt's vectors won't match what it learned.",
      "**“A suspiciously low loss is good news.”** If training loss drops towards zero within minutes, suspect a leak before you celebrate. An off-by-one error in the mask or in the shifted targets is the classic cause.",
      "**“Causal means cause and effect.”** Here it only means that information flows forward in time."] }],
  uses: [
    { h: "Every chat and coding model that writes left to right", p: "The mask is what makes next-token training match next-token writing." },
    { h: "Forecasting", p: "Models for sales, energy or sensor data use the same mask, so that a forecast for Tuesday can't look at Wednesday's numbers." }],
  cases: [
    C("GitHub Copilot", "A causal model sees only what comes before the cursor. That's a poor fit for programming, where you often edit in the middle of a file. GitHub used fill in the middle: the prompt tells the model which part is the code before the cursor and which part is the code after it, and the model writes what belongs between them. In A/B tests this gave a 10% relative boost, meaning that developers accepted 10% more of the completions they were shown. GitHub says caching kept it from adding any delay.", "https://github.blog/ai-and-ml/github-copilot/how-github-copilot-is-getting-better-at-understanding-your-code/", "GitHub: How GitHub Copilot is getting better at understanding your code")],
  bench: { p: "There is no benchmark for a mask as such. This one tests the best-known way around it.", rows: [
    M("SAFIM", "Filling in missing code blocks and conditions, with 17,720 examples in several languages", "Useful for comparing code models on edits in the middle of a file", "https://arxiv.org/abs/2403.04814")] },
  research: [
    L("Attention Is All You Need", "https://arxiv.org/abs/1706.03762", "Introduced the masked decoder. Look for the word “masking” in section 3.2.3."),
    L("BERT", "https://arxiv.org/abs/1810.04805", "The case for looking both ways. It set new records on eleven language tasks by training without a causal mask."),
    L("What Language Model Architecture and Pretraining Objective Work Best for Zero-Shot Generalization?", "https://arxiv.org/abs/2204.05832", "A large comparison. Causal decoder-only models did best straight after pretraining, while non-causal ones did best after multitask fine-tuning."),
    L("Efficient Training of Language Models to Fill in the Middle", "https://arxiv.org/abs/2207.14255", "Moving a middle span to the end teaches a causal model to infill, with no harm to normal writing."),
    L("LLM2Vec", "https://arxiv.org/abs/2404.05961", "Takes the mask off a finished language model and, with a little extra training, turns it into a strong embedding model."),
    L("Large Language Diffusion Models (LLaDA)", "https://arxiv.org/abs/2502.09992", "An 8B model that doesn't write left to right, yet is competitive with LLaMA3 8B.")],
  links: [],
  cards: [
    Q("Why set blocked scores to minus infinity before softmax, instead of zeroing weights after it?", "So that the allowed weights still add up to 1 and aren't affected by hidden tokens.",
      ["Allowed weights would shrink because of tokens meant to be hidden", "Zeroing after softmax would make the gradients infinite", "Zeroing after softmax is slower on most GPUs", "Softmax would turn the zeros back into positive weights"],
      ["sum|add|1|one|normal|rescal", "leak|hidden|affect|influence|future|squeez|shrink|allowed"]),
    Q("How many next-token predictions can one 1,000-token passage train in a single pass, and why?", "About 1,000, because with the mask each position sees only its own past.",
      ["About 1,000, since each position sees only its past", "One, for the single token that follows the end of the passage", "About 500,000, one for each allowed pair", "It depends on the number of heads"],
      ["1000|1,000|thousand|each|every|all"]),
    Q("Why does the causal mask make a KV cache possible?", "Old tokens never look at new ones, so their keys and values don't change as text is added.",
      ["Old tokens never see new ones, so their vectors stay valid", "The mask makes keys and values smaller", "The mask removes the need for queries", "Blocked cells in the table leave enough free memory for the cache"],
      ["change|valid|fixed|same|stay|constant", "old|earlier|past|previous|new|later"]),
    Q("Which kind of task suits a model with no causal mask?", "One where the whole text is available, such as classification or embeddings.",
      ["Turning a full sentence into an embedding", "Writing a long answer one word at a time", "Completing the code at the very end of a file", "Continuing a story from its first line"],
      ["classif|embed|label|whole|full|encod|understand|sentiment|search"]),
    Q("How does fill in the middle let a causal model use the code after the cursor?", "The text is reordered, so the suffix comes before the middle that the model writes.",
      ["The suffix is moved ahead of the middle in the prompt", "The mask is switched off for tokens in the suffix", "The model writes the file backwards from the end", "A second model reads the suffix and sends a summary"],
      ["suffix|after|reorder|rearrang|move|order|before"]),
    Q("Several customers' chats are packed into one training sequence. What must you add?", "A mask that stops each chat from seeing the others.",
      ["A mask that blocks attention between chats", "A padding token between every pair of words", "A lower learning rate for the later chats", "A longer context window for the whole batch"],
      ["mask|block|boundar|separat"])],
  scenarios: [
    { q: "A retailer built a transformer to forecast daily sales. On past data it is almost perfect. In the first week of real use it's worse than last year's spreadsheet. Nobody changed the code. What do you suspect, and how do you prove it?",
      points: [P("Future values leaked into training or testing", "leak", "future", "ahead", "later"), P("A missing causal mask, or features computed with later data", "mask", "causal", "feature", "average"), P("Prove it by changing a future value and checking that earlier forecasts stay the same", "change", "perturb", "earlier", "same", "compare"), P("Test again with a strict split by time", "time split", "backtest", "split", "holdout", "walk")],
      model: "I'd suspect that the model saw the future in testing. The attention layer may lack a causal mask, or a feature such as a weekly average may include later days. The proof is simple: change the sales for one future day and rerun. No earlier forecast should move. If one does, there's a leak. I'd then fix the mask or the feature, retrain, and test with a strict split by time, using only data that was available on each date." },
    { q: "A company fine-tunes a support model. To save money, an engineer joins many short chats into long sequences. Afterwards the model sometimes brings up order numbers that don't appear in the current chat. What went wrong and what would you do?",
      points: [P("Chats packed together could see each other in training", "pack", "join", "other chat", "see each other", "boundary"), P("The model learned to use details from unrelated chats", "learn", "unrelated", "earlier", "context"), P("Add a document mask and restart positions for each chat", "mask", "position", "separate", "block"), P("Treat it as a privacy issue: remove personal data and retrain", "privacy", "personal", "remove", "retrain", "redact")],
      model: "The chats were packed without a mask between them, so the model learned to answer with a stranger's chat in view. It now expects such details and invents or repeats them. I'd add a mask that blocks attention across chats, restart positions for each one, and retrain. Packing itself is fine. Because real order numbers may have been memorised, I'd also take this version offline, strip personal data from the training set and test for leaks before release." }]
},
{
  id: "multi-head-attention", under: "attention", part: 4, title: "Multi-head attention", short: "Multi-head", track: "Foundations",
  parent: "Transformers", rel: ["kv-cache", "moe"],
  subs: ["What one head can't do", "Same cost, more heads", "The output projection", "Pruning heads", "Grouped-query attention", "Induction heads"],
  fig: "What heads learn",
  summary: "A layer runs several smaller attentions side by side, so one token can follow several kinds of link at once. The total cost stays about the same as for one large head.",
  intro: "Read this: “Maria gave Tom her old laptop because he needed one.” To understand “he”, you need Tom. To understand “one”, you need laptop. To understand “needed”, you need both who and what. A single attention pattern has to split its focus among all of these. Several heads don't.",
  sections: [
    { h: "What one head can't do", p: [
      "One head gives each token one set of weights, and they add up to 1. If a token needs two different things, the head must share its focus, and it returns a blend. A blend can lose the very thing you needed.",
      "Here is a tiny case. A token needs information from two others, whose values are [4, 0] and [0, 4]. One head with equal weights returns [2, 2]. From that alone, you can't tell whether it read two different tokens or two copies of [2, 2]. Two heads can each fetch one value in full, and the next step gets both."] },
    { h: "How the split works", p: [
      "Take a model that is 512 wide with 8 heads. Each head gets its own query, key and value matrices, which map the 512 numbers down to 64. Each head runs attention in that small space and returns 64 numbers per token. Put the eight results side by side and you have 512 numbers again.",
      "One more matrix, the **output projection**, then mixes them. Without it, each head's result would sit in its own block of numbers. The projection lets the layer combine what one head found with what another found, and write the result back in a form that later layers can use."],
      f: "MultiHead(x) = [head₁ ; … ; head₈] · W_O" },
    { h: "Why it costs no more", p: [
      "Eight heads sound like eight times the work. They aren't, because each is eight times narrower. One full-width head needs four matrices of 512 × 512, about 1.05 million weights. Eight heads of width 64 also need about 1.05 million. In practice the code makes one large matrix and cuts the result into pieces.",
      "The number of multiplications is about the same too. What you give up is size: each head works with 64 numbers, so it can express less on its own. Too many heads and each becomes too narrow to match well. Common head sizes today are around 64 to 128."],
      c: `import numpy as np
rng = np.random.default_rng(0)

def split(x, h):                       # (n, d) -> (h, n, d/h)
    n, d = x.shape
    return x.reshape(n, h, d // h).transpose(1, 0, 2)

def multi_head(x, Wq, Wk, Wv, Wo, h):
    Q, K, V = (split(x @ W, h) for W in (Wq, Wk, Wv))
    s = Q @ K.transpose(0, 2, 1) / np.sqrt(Q.shape[-1])   # (h, n, n)
    w = np.exp(s - s.max(-1, keepdims=True))
    w /= w.sum(-1, keepdims=True)
    out = (w @ V).transpose(1, 0, 2).reshape(x.shape)     # side by side
    return out @ Wo                                       # mix the heads

x = rng.normal(size=(10, 512))
W = [rng.normal(size=(512, 512)) / 512**.5 for _ in range(4)]
print(multi_head(x, *W, h=8).shape)    # (10, 512)` },
    { h: "What heads learn", p: [
      "Nobody assigns jobs to heads. They start with different random weights and drift apart in training because that lowers the loss. When researchers look inside, some heads have clear roles: attending to the previous token, linking a verb to its object, or tracking rare words.",
      "The best-known example is the **induction head**. If the text contained “Maria Lopez” earlier and “Maria” appears again, an induction head looks back at what followed it last time and makes “Lopez” more likely. Research suggests that these heads are a main reason why models can pick up a pattern from a few examples in a prompt. Many other heads have no tidy description, so be careful with neat stories."] },
    { h: "Do we need them all?", p: [
      "Often not, once training is over. One study of a translation model removed 38 of its 48 encoder heads and lost only 0.15 BLEU, a tiny drop. Another found that some layers work with a single head. The remaining specialised heads do most of the work.",
      "But you can't simply train with fewer heads and expect the same result. The spare heads seem to help training find good solutions. And some heads matter a great deal: in long texts, a small group of **retrieval heads**, fewer than 5%, does the job of finding facts. Remove those and the model starts to make things up."] },
    { h: "Sharing keys and values", p: [
      "Heads became a cost problem in serving. During generation, the server stores a key and a value for every token, in every head, in every layer. With 32 heads of size 128, that's 8,192 numbers per token per layer.",
      "**Multi-query attention** keeps all the query heads but shares one set of keys and values. It's fast but can hurt quality. **Grouped-query attention** is the compromise: 32 query heads share, say, 8 sets of keys and values, four to a set. The cache shrinks to 2,048 numbers, a quarter of the size, with little loss. **Multi-head latent attention** compresses keys and values into one small vector instead. When you see “32 heads, 8 KV heads” in a model's config file, this is what it means."] },
    { h: "What people get wrong", p: [
      "**“Each head reads a different part of the text.”** Every head sees every token. What differs is the learned view, not the slice of text.",
      "**“More heads means a smarter model.”** With the width fixed, more heads means narrower heads. It's a balance, not a dial to turn up.",
      "**“Heads are like experts in a mixture of experts.”** All heads run for all tokens, every time. In a mixture of experts, a router picks a few and skips the rest."] },
    { h: "When this matters in your work", p: [
      "You'll meet heads in three places. In a model's config, the number of KV heads tells you how much memory each user will need, which matters more for serving cost than the number of query heads. In fine-tuning with LoRA, you choose which of the query, key, value and output matrices to adapt. And in interpretability work, single heads are often the unit you study.",
      "In an interview, be ready to explain why eight heads cost about the same as one, what the output projection is for, and why grouped-query attention shares keys and values but not queries."] }],
  uses: [
    { h: "Serving at scale", p: "Choosing a model with fewer key and value heads lets one GPU hold more conversations at once." },
    { h: "Vision", p: "Image models use the same heads over patches. Some follow edges and texture nearby, while others link distant parts of the same object." }],
  cases: [
    C("Meta", "Llama 2's small models gave every query head its own keys and values. For Llama 3, Meta switched both the 8B and 70B sizes to grouped-query attention. The new 8B model has about a billion more weights than Llama 2 7B, so it should have been slower to run. Meta says that a more efficient tokenizer and grouped-query attention together kept its inference efficiency on par with the older, smaller model.", "https://ai.meta.com/blog/meta-llama-3/", "Meta: Introducing Meta Llama 3")],
  research: [
    L("Attention Is All You Need", "https://arxiv.org/abs/1706.03762", "Introduced multi-head attention, with 8 heads of size 64. See section 3.2.2."),
    L("Are Sixteen Heads Really Better than One?", "https://arxiv.org/abs/1905.10650", "Many heads can be removed after training with little loss, and some layers need only one."),
    L("Analyzing Multi-Head Self-Attention", "https://arxiv.org/abs/1905.09418", "Found a few specialised heads doing the heavy lifting. Pruning 38 of 48 encoder heads cost only 0.15 BLEU."),
    L("Fast Transformer Decoding: One Write-Head is All You Need", "https://arxiv.org/abs/1911.02150", "Introduced multi-query attention, which shares keys and values to make writing much faster."),
    L("Grouped-query attention", "https://arxiv.org/abs/2305.13245", "The middle ground between full multi-head and multi-query, and the one most open models adopted."),
    L("In-context Learning and Induction Heads", "https://arxiv.org/abs/2209.11895", "Links one kind of head to a model's ability to learn from examples in the prompt."),
    L("Retrieval Head Mechanistically Explains Long-Context Factuality", "https://arxiv.org/abs/2404.15574", "Fewer than 5% of heads do the fact-finding in long texts. Without them, models make things up.")],
  links: [],
  cards: [
    Q("A 512-wide model uses 8 heads instead of 1. What happens to the number of attention weights?", "It stays about the same, because each head is eight times narrower.",
      ["It stays about the same", "It grows about eight times", "It shrinks to about an eighth", "It grows with the square of the heads"],
      ["same|equal|unchanged|no change|constant"]),
    Q("What is the output projection W_O for?", "It mixes the results of the heads, which would otherwise stay in separate blocks.",
      ["It mixes the heads' results into one vector", "It picks the best head and drops the rest", "It turns the scores into weights that add up to 1", "It adds the position of each token"],
      ["mix|combin|merge|blend|join|together"]),
    Q("What can two heads do that one head can't?", "Fetch two different things at once, each in full, instead of one blend.",
      ["Fetch two things separately instead of as one blend", "See tokens that are outside the context window", "Give attention weights that add up to more than 1", "Run without a causal mask during training"],
      ["two|different|separate|several|multiple|both", "blend|average|mix|full|once|separately|kind|relation|time"]),
    Q("In grouped-query attention, what is shared between heads?", "Keys and values. Each group of query heads uses the same set.",
      ["Keys and values, while each head keeps its own queries", "Queries, while each head keeps its own keys and values", "The output projection, while the rest stays separate", "Attention weights, which are computed once per group"],
      ["key", "value"]),
    Q("What does an induction head do?", "When a token appears again, it looks at what followed it last time and predicts that.",
      ["Predicts what followed the same token earlier", "Predicts the most common word in the training data", "Finds the subject of the current verb", "Skips tokens that carry little information"],
      ["follow|after|next|came", "earlier|before|last time|previous|again|repeat|same"]),
    Q("Most heads can be pruned after training with little loss. Why not just train with fewer?", "Extra heads seem to help training find a good solution, even if few are needed afterwards.",
      ["Spare heads seem to help training find a good solution", "Fewer heads would use more memory", "Pruned heads are still needed for the causal mask", "Fewer heads would each see only part of the text"],
      ["train|learn|optimi|find"])],
  scenarios: [
    { q: "You must serve a chat assistant to many users at once, on GPUs with limited memory. Two open models score about the same. Model A lists 32 attention heads and 32 key-value heads. Model B lists 32 and 4. Everything else is equal. Which do you choose, and what do you check?",
      points: [P("Model B stores far fewer keys and values, about an eighth", "eighth", "8 times", "8x", "fewer", "smaller", "less memory"), P("So it can hold more users or longer chats on each GPU", "more users", "concurren", "longer", "throughput", "batch"), P("Check quality on your own tasks, especially long inputs", "quality", "test", "evaluat", "long"), P("Measure real throughput and latency under load", "latency", "load", "measure", "benchmark")],
      model: "I'd lean towards Model B. While a model writes, the server keeps keys and values for each token, and B keeps about an eighth as many. That leaves room for more users at once or longer chats on the same GPU. Sharing keys and values can cost some quality, and equal benchmark scores may hide it. So I'd test both on our own tasks, long chats above all, then measure throughput and latency under realistic load before deciding." },
    { q: "To speed up a model, a team removes the 40% of attention heads that seem least important on short test questions. Their scores hardly change. After launch, users with long documents complain that the assistant invents facts. What happened?",
      points: [P("Some removed heads mattered only for long texts", "long", "retrieval", "specific", "rare"), P("The short test couldn't show the damage", "short", "test", "didn't cover", "benchmark", "miss"), P("Restore the heads and measure importance on long inputs too", "restore", "put back", "measure", "importance", "roll back"), P("Consider other savings, such as shared keys and values or quantization", "grouped", "gqa", "quanti", "other", "alternative")],
      model: "They judged importance on the wrong test. A small share of heads does most of the work of finding facts in long texts, and on short questions these look idle. Removing them left the short scores intact and broke long documents, where the model now guesses. I'd roll back, then measure each head on long inputs with facts at different depths before removing any. If speed is the goal, quantization or a model with grouped-query attention is usually a safer route." }]
},
{
  id: "positional-encoding", under: "attention", part: 5, topic: "Positional encoding and RoPE", title: "Positional encoding", short: "Positional encoding", track: "Foundations",
  parent: "Transformers", rel: ["rag", "evals"],
  subs: ["Why it is needed", "Sinusoidal and learned", "How RoPE works", "Relative position", "Stretching the context", "ALiBi"],
  fig: "A worked example with real numbers",
  summary: "Attention on its own can't tell word order. Positional encoding adds it, today mostly by rotating queries and keys by an angle that depends on position.",
  intro: "“The dog bit the man” and “The man bit the dog” contain the same words. To plain attention, without a mask, they are the same bag of tokens. The difference between a normal day and a headline is word order, and the model has to be told about it.",
  sections: [
    { h: "Why attention can't see order", p: [
      "Attention compares each query with each key and takes a weighted average. Nothing in that uses where a token sits. Shuffle the input and you get the same outputs, shuffled the same way. Older recurrent networks read one word at a time, so order came for free. Transformers gave that up in return for reading everything in parallel.",
      "A causal mask does leak some order, since token 5 sees five tokens and token 50 sees fifty. Models trained with no position signal at all can pick up on this. But it's a weak hint, and nearly all models add something explicit."] },
    { h: "The first answers", p: [
      "The original transformer added a pattern of sine and cosine waves to each token's vector. Each position gets its own mix of fast and slow waves, a little like the hands of a clock: the second hand separates neighbours, and the hour hand separates distant times.",
      "BERT and the early GPT models used **learned** positions instead: one trained vector per slot, added to the token. It's simple and works well, with one hard limit. If you trained with 512 slots, slot 513 doesn't exist. Both approaches also share a weakness. They mark the absolute position, while language mostly cares about distance. An adjective sits just before its noun, whether that's at word 10 or word 10,000."] },
    { h: "RoPE: turn instead of add", p: [
      "**Rotary position embedding**, or RoPE, leaves the token's vector alone. Instead, it rotates the query and the key just before they are compared. A token at position p is turned by p times a fixed angle.",
      "Now recall that a dot product depends on the angle between two vectors. If the query is turned by 5 steps and the key by 3, the angle between them has changed by 2 steps. The absolute positions cancel, and only the distance is left. You rotate by absolute position and get relative position out. No extra weights are needed, and values aren't touched, so the content being passed on stays clean."],
      f: "score(p, r) depends only on   content  and  (p − r)·θ" },
    { h: "A worked example with real numbers", p: [
      "Take a query and a key that are both [1, 0], and an angle of 30° per position. Put the query at position 3 and the key at position 1. The query is turned to 90°, which is [0, 1]. The key is turned to 30°, which is [0.87, 0.5]. Their dot product is 0.5, the cosine of 60°.",
      "Now move both 100 positions further on, to 103 and 101. The angles are different, but the gap is still 60°, and the score is still 0.5. Real models do this for many pairs of numbers at once, each with its own angle. Fast ones tell neighbours apart. Slow ones barely turn over thousands of tokens and carry long distances."],
      c: `import numpy as np

def rotate(v, pos, base=10_000):
    d = v.shape[-1]
    theta = base ** (-np.arange(0, d, 2) / d)     # fast to slow
    a = pos * theta
    x, y = v[0::2], v[1::2]
    out = np.empty_like(v)
    out[0::2] = x * np.cos(a) - y * np.sin(a)
    out[1::2] = x * np.sin(a) + y * np.cos(a)
    return out

rng = np.random.default_rng(0)
q, k = rng.normal(size=8), rng.normal(size=8)
print(rotate(q, 3) @ rotate(k, 1))
print(rotate(q, 103) @ rotate(k, 101))            # the same number` },
    { h: "Stretching to longer texts", p: [
      "Suppose a model was trained on 4,096 tokens and you give it 16,000. RoPE has an angle for every position, so nothing crashes. But the slow pairs now reach angles the model never saw in training, and quality falls apart.",
      "The fixes all slow the rotation down. **Position interpolation** squeezes positions, so that 16,384 tokens fit into the range the model knows, by dividing each position by 4. Neighbours then sit closer together than the model is used to, which costs some precision. **YaRN** treats fast and slow pairs differently to keep the fine detail. Others raise the **base**, the number that sets the slowest speeds. All of them work best with a short round of extra training."] },
    { h: "ALiBi and going without", p: [
      "**ALiBi** takes another path. It rotates nothing. It subtracts a penalty from each score that grows with distance, so far tokens count less by default. With a slope of 0.25, a token 8 positions back loses 2 points. It handles texts longer than those seen in training quite well, but the built-in fading can work against finding one distant fact.",
      "Some research goes further and asks if we need any of this. One study found that models with no positional encoding handled longer inputs better on some reasoning tasks. A recent paper keeps RoPE for training, then removes it and briefly retrains to unlock longer contexts. RoPE is still the usual choice, but the question is open."] },
    { h: "What people get wrong", p: [
      "**“RoPE lets a model handle any length.”** The maths is defined for any length. The model has only learned the range it was trained on.",
      "**“A long context window means the model is good at long texts.”** Stretching positions makes the text fit. Whether the model finds what it needs is a separate matter that you should test.",
      "**“Position is added once at the start.”** That was true of the early designs. RoPE is applied to queries and keys inside every attention layer."] },
    { h: "When this matters in your work", p: [
      "If you load an open model with a longer context than it was trained for, you'll meet settings such as `rope_scaling` and `rope_theta`. They must match what the model was fine-tuned with. A wrong value often gives no error, just output that starts well and turns to nonsense further in.",
      "Order also matters in how you write prompts. Models tend to use the start and the end of a long input better than the middle, so put instructions and the key evidence there. In an interview, be ready to explain why position is needed, why RoPE yields relative distance, and why a longer window needs more than a new setting."] }],
  uses: [
    { h: "Long-context versions of existing models", p: "Many models with a long window began as shorter ones whose rotary positions were stretched and then trained a little more." },
    { h: "Images and video", p: "Patches have a row, a column and, in video, a time. Vision-language models use rotary positions with two or three axes to keep track of all of them." }],
  cases: [
    C("Meta (Code Llama)", "Llama 2 was trained on 4,096 tokens, which is short for a real codebase. For Code Llama, Meta added a final training stage on sequences of 16,384 tokens and raised the RoPE base from 10,000 to 1,000,000, which slows the rotations. The stage took about 10,000 steps, a small part of the full training. The resulting models stayed stable on files of up to 100,000 tokens, far longer than anything in that stage.", "https://arxiv.org/abs/2308.12950", "Code Llama: Open Foundation Models for Code")],
  bench: { p: "These show whether a stretched context is really usable, not just accepted.", rows: [
    M("RULER", "Finding, tracing and combining facts as the input grows", "Current. A good first check after changing RoPE settings", "https://arxiv.org/abs/2404.06654"),
    M("NoLiMa", "Finding a fact when the question shares almost no words with it", "Current and harder. At 32,000 tokens, 11 of 13 models fell below half of their short-text score", "https://arxiv.org/abs/2502.05167")] },
  research: [
    L("RoFormer (rotary embeddings, RoPE)", "https://arxiv.org/abs/2104.09864", "The paper that introduced RoPE. The two-dimensional case in section 3 is the easiest way in."),
    L("Train Short, Test Long (ALiBi)", "https://arxiv.org/abs/2108.12409", "Replaces positions with a distance penalty. A model trained on 1,024 tokens did as well at 2,048 as one trained at that length."),
    L("YaRN", "https://arxiv.org/abs/2309.00071", "Extends RoPE models to longer texts with about 10 times fewer training tokens than earlier methods."),
    L("The Impact of Positional Encoding on Length Generalization", "https://arxiv.org/abs/2305.19466", "Compares common methods on longer inputs than they were trained on. Using none at all came out ahead on their tasks."),
    L("Extending the Context of Pretrained LLMs by Dropping Their Positional Embeddings", "https://arxiv.org/abs/2512.12167", "A recent paper that removes positions after training, with a short recalibration, to handle longer texts.")],
  links: [],
  cards: [
    Q("Which vectors does RoPE rotate?", "Queries and keys, inside every attention layer. Values are left alone.",
      ["Queries and keys, but not values", "Keys and values, but not queries", "The token embedding, once before the first layer", "The attention weights, after softmax"],
      ["quer", "key"]),
    Q("RoPE rotates by absolute position. Why does the score depend only on distance?", "A dot product depends on the angle between the vectors, so the shared part of the rotation cancels.",
      ["The dot product sees only the angle between them", "Softmax removes any number added to all the scores", "The model learns to ignore absolute position", "Positions restart from zero in every layer"],
      ["angle|difference|cancel|relative|between|gap"]),
    Q("What is the hard limit of learned position embeddings?", "There is no vector for positions beyond the longest length used in training.",
      ["They have no entry beyond the trained length", "They can't be combined with several heads", "They can't tell the first token from the last", "They have to be recomputed for each batch"],
      ["length|beyond|longer|maximum|limit|slot|trained|unseen|exist"]),
    Q("A RoPE model trained on 4,096 tokens gets 16,000. What usually happens without a fix?", "It runs, but quality breaks down, because some angles were never seen in training.",
      ["It runs, but quality breaks down", "It stops with an error at token 4,097", "It ignores everything after token 4,096", "It works as well as before, only slower"],
      ["quality|worse|degrad|break|nonsense|fall|drop|poor|bad|garbage"]),
    Q("What does position interpolation do?", "It squeezes positions so that a longer text fits the range of angles the model knows.",
      ["Squeezes positions into the range seen in training", "Inserts extra tokens between the existing ones", "Averages the positions of neighbouring tokens", "Trains new position vectors for the added slots"],
      ["squeez|compress|scale|divid|shrink|fit|range|slow"]),
    Q("How does ALiBi give a model a sense of position?", "It subtracts a penalty from each score that grows with distance.",
      ["It lowers scores in proportion to distance", "It rotates each value by its distance", "It adds sine waves to the first layer", "It hides tokens beyond a fixed window"],
      ["penal|subtract|lower|reduc|bias", "distance|far|away"])],
  scenarios: [
    { q: "A startup takes an open model trained on 8,000 tokens and sets its context limit to 64,000 in the config. Short prompts work well. On long reports, the first page of output is fine and then it turns into repetition and nonsense. What happened, and what are the options?",
      points: [P("The config allows the length, but the model never learned those positions", "never", "trained", "learned", "unseen", "positions", "angles"), P("Changing the limit alone doesn't stretch the rotary positions properly", "rope", "rotary", "scal", "interpolat", "yarn"), P("Options: scaling plus fine-tuning, or a model built for long context", "fine-tun", "another model", "long-context model", "train"), P("Or shorten the input with retrieval, and test at the real length", "retriev", "chunk", "shorter", "test", "ruler")],
      model: "The setting changed what the model accepts, not what it learned. Beyond 8,000 tokens the rotary angles are ones it never saw in training, so attention goes wrong. The quickest safe fix is to switch to a model trained for 64,000 tokens. Another is to apply a scaling method such as YaRN and fine-tune on long texts. Often retrieval of the relevant pages is enough. Whatever we choose, I'd test with facts at different depths at the real length." },
    { q: "An insurer's assistant reads long case files. Reviewers notice that it often misses facts from the middle, although the file fits in the context window. A manager says “then buy the model with the bigger window”. What do you say?",
      points: [P("The file already fits, so the window isn't the limit", "already fits", "not the limit", "size", "window isn't"), P("Models often use the middle of long inputs less well", "middle", "lost", "start and end", "beginning"), P("Shorten or reorder: retrieve key passages, put them at the start or end", "retriev", "reorder", "start", "end", "shorter", "summar"), P("Measure recall by position before buying anything", "measure", "recall", "test", "position", "evaluat")],
      model: "A bigger window wouldn't help, because the file already fits. The issue is how well the model uses what's inside, and many models are weaker in the middle of long inputs. I'd first measure it: plant known facts at different depths and see how many it finds. Then I'd pull out the passages that matter for each question and put them near the start or end, with the instructions close by. If that isn't enough, I'd compare models on this test, not on window size." }]
});
