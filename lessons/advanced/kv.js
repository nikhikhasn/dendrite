/* Optional posts on each subtopic of the KV cache lesson. */
POST("kv-cache", 0, {
  id: "cached-keys-values", title: "What exactly is stored in the KV cache", short: "Keys and values", rel: ["query-key-value", "causal-mask", "grouped-query"],
  subs: ["Why the past never changes", "Why the query isn't kept", "What it saves", "What it weighs", "When it's full", "Shrinking it"],
  summary: "Each token's keys and values are computed once and kept, because later tokens can't change them. That saves nearly all repeated work and costs memory for every token of every user.",
  intro: "When you read a novel, you don't start again at page one for each new sentence. You keep in mind what happened. Without a cache, a language model would do just that: read the whole text again for every single word it writes. The KV cache is its memory of the pages so far.",
  sections: [
    { h: "Why the past stays the same", p: [
      "In every layer, each token gets three vectors: query, key and value. To write the next word, the new token compares its query with the keys of all earlier tokens and collects their values.",
      "Now comes the point that makes it all possible. A token may only look back and never forward. So token 5 can't be influenced by token 6. Its key and value are final as soon as they've been computed. What never changes can be stored."] },
    { h: "Why there's no query cache", p: [
      "The query belongs to the token that's looking around right now. As soon as the next token has been chosen, that query is never used again. Keys and values, on the other hand, are needed by everyone who comes later.",
      "That's why it's called a KV cache, not a QKV cache. If you remember who needs what later, you don't have to learn it by heart."],
      c: `import numpy as np
rng = np.random.default_rng(0)
W = {k: rng.normal(size=(8, 8)) for k in "QKV"}
x = rng.normal(size=(6, 8))                      # six tokens

def last_token(q, K, V):
    s = K @ q / np.sqrt(8)
    w = np.exp(s - s.max()); w /= w.sum()
    return w @ V

full = last_token(x[-1] @ W["Q"], x @ W["K"], x @ W["V"])       # compute everything again

K, V = np.empty((0, 8)), np.empty((0, 8))
for t in x:                                                      # one token at a time
    K, V = np.vstack([K, t @ W["K"]]), np.vstack([V, t @ W["V"]])
print("same result:", np.allclose(full, last_token(x[-1] @ W["Q"], K, V)))` },
    { h: "A worked example: what it saves", p: [
      "The prompt has 1,000 tokens and the answer 500. Without a cache, the model processes 1,000 tokens for the first word, 1,001 for the second, and so on. Added up, that's about **625,000** tokens. With a cache it's 1,000 once and then one per step: about **1,500**.",
      "That's a factor of over 400. The cache isn't an optimisation you may or may not switch on. Without it, chatbots as we know them wouldn't be affordable."] },
    { h: "What it weighs", p: [
      "Memory is the price. Per token you store two vectors in each layer. For a model with 32 layers, 8 key-value heads of size 128 and 2 bytes per number, that's 2 × 32 × 8 × 128 × 2 = 131,072 bytes, or **128 KiB per token**.",
      "A chat with 8,192 tokens needs 1 GiB. On a card with 24 GB, the weights take 16 and some working space about 1. That leaves 7 GB, so seven such chats at once. The eighth has to wait."],
      f: "bytes per token = 2 × layers × KV heads × head size × bytes per number" },
    { h: "What happens when it's full?", p: [
      "A server has several options. It can make new requests wait. It can throw out the cache of one chat and compute it again later. Or it can move it to the normal memory of the computer, which is slower but much larger.",
      "In the early days, servers reserved room for the longest possible answer for each chat, and most of that stayed empty. Today the cache is split into small blocks that are handed out when needed, much like an operating system does with memory."] },
    { h: "How to make it smaller", p: [
      "Every factor in the formula is a screw you can turn. Fewer KV heads: grouped-query attention. Fewer bytes per number: store the cache in 8 or 4 bits. Fewer tokens: shorter prompts, or layers that only look back over a short window.",
      "Not every method suits every task. A short window saves a great deal but forgets what was said at the start. That may be fine in small talk and fatal with a contract."] },
    { h: "What people get wrong", p: [
      "**“The cache stores the text.”** It stores vectors, and only fits this one model. Another model can't use it.",
      "**“If the model fits on the card, we're fine.”** The weights are a fixed amount. The cache grows with each user and each token.",
      "**“Clearing the cache makes the model forget.”** The text is still in the conversation. It will just be read again, which costs time."] },
    { h: "When this matters in your work", p: [
      "Whenever you estimate how many people a server can handle. Take the memory that's left after the weights and divide by the cache of a typical chat. You'll be close to reality in half a minute.",
      "This sum is also a popular interview question. Say the formula out loud and go through it step by step."] }],
  uses: [
    { h: "Planning hardware", p: "The number of chats at once depends mostly on the cache, and only a little on computing power." },
    { h: "Long documents", p: "With 100,000 tokens, the cache in our example takes up over 12 GB. For a single user." }],
  cases: [C("Character.AI", "Chats on Character.AI are long, with 180 earlier messages on average, and the service handled more than 20,000 requests a second in 2024. The company made its cache more than 20 times smaller. All heads share one set of keys and values, most layers look back only 1,024 tokens, and neighbouring layers share a cache. It also keeps the cache between messages, so that 95% of requests find theirs ready. Since late 2022, its costs have fallen by a factor of 33.", "https://dsdanielpark.github.io/llm/2024-06-25-CharacterAIOptimizing.html", "Notes on Character.AI's “Optimizing AI Inference”")],
  research: [
    L("Efficiently Scaling Transformer Inference", "https://arxiv.org/abs/2211.05102", "A classic from Google on how to split a huge model and its cache over many chips."),
    L("PagedAttention and vLLM", "https://arxiv.org/abs/2309.06180", "Stores the cache in blocks, so almost no memory is wasted."),
    L("KIVI", "https://arxiv.org/abs/2402.02750", "Stores keys and values in only 2 bits, each in a different way."),
    L("KV Cache Management for LLM Serving: a survey", "https://arxiv.org/abs/2607.02574", "A 2026 overview, from a simple buffer to memory spread over many machines.")],
  links: [],
  cards: [
    Q("Why can the keys and values of earlier tokens be stored?", "Later tokens can't influence them, because each token only looks back.", ["Later tokens can't change them", "They're the same for every user", "They're much smaller than queries", "They're only used in the first layer"], ["later|change|look back|future|influence|mask"]),
    Q("Why isn't the query stored?", "It's needed only once, by the token that is current at that moment.", ["It's only needed once, by its own token", "It would take twice as much memory", "It changes whenever a user logs in", "It's the same as the key in most models"], ["once|only|own|current|never again"]),
    Q("32 layers, 8 KV heads, head size 128, 2 bytes. How large is the cache per token?", "2 × 32 × 8 × 128 × 2 bytes, so 128 KiB.", ["128 KiB", "64 KiB", "1 MiB", "16 KiB"], ["128"]),
    Q("Prompt of 1,000 tokens, answer of 500. How many tokens are processed with a cache?", "About 1,500: the prompt once and then one per step.", ["About 1,500", "About 625,000", "About 500,000", "About 1,000"], ["1,500|1500"]),
    Q("What usually limits how many long chats fit on a GPU?", "The memory for the KV cache, which grows with every user and token.", ["The cache memory of all the chats", "The weights, stored once per chat", "The number of heads in the model", "The speed of the network card"], ["cache|kv|memory"]),
    Q("Name one way to make the KV cache smaller.", "For example fewer KV heads, fewer bits per number, or a shorter window.", ["Share KV heads between queries", "Use a larger batch of users", "Add more layers to the model", "Raise the temperature"], ["head|bit|window|quanti|group|short|share"])],
  scenarios: [
    { q: "A law firm runs an 8B model on its own server with a 24 GB card. One person testing it is delighted. On the first day, ten lawyers upload contracts of 30,000 tokens each, and the server stops accepting requests. Explain why, with numbers, and what can be done.",
      points: [P("Weights take about 16 GB at 16 bits", "16 gb", "weights"), P("The cache is about 128 KiB per token, so nearly 4 GB per contract", "per token", "3.7", "4 gb", "per contract"), P("So only one or two fit at once", "one", "two", "only"), P("Smaller weights or cache, only relevant passages, a queue or a larger card", "quantiz", "passages", "queue", "larger card", "4 bit")],
      model: "The weights take 16 of the 24 GB. The cache needs about 128 KiB per token, so a contract of 30,000 tokens takes nearly 4 GB. After some working space there's room for one contract, perhaps two, but not ten. First step: store the weights in 4 bits, which frees about 12 GB and allows four or five at once. Second: search for the relevant passages instead of loading whole contracts. And a queue, so that the rest wait and don't get an error." },
    { q: "In a meeting, a colleague suggests: “Let's turn off the KV cache. It uses so much memory, and then more users would fit.” What do you answer?",
      points: [P("Without it, the whole text is computed again for each word", "again", "each word", "every word", "recompute"), P("That's hundreds of times more work in our example", "hundred", "400", "times"), P("There are better ways to save memory", "bits", "heads", "blocks", "shorter"), P("Let idle chats go to normal memory", "idle", "move", "normal memory", "offload")],
      model: "Then each word would mean reading the whole chat again. For 1,000 tokens of prompt and 500 of answer, that's over 400 times the work, so far fewer people could be served. But the goal is right. I'd look at three things: does our server hand out memory in blocks, can we store the cache in 8 bits, and are our prompts longer than necessary? Chats that sit idle can be moved to normal memory and brought back when the person writes again." }]
});
POST("kv-cache", 1, {
  id: "prefill-and-decode", title: "Prefill and decode: reading fast, writing slowly", short: "Prefill and decode", rel: ["memory-bandwidth", "cached-keys-values"],
  subs: ["Reading in one go", "Writing one by one", "Two waiting times", "Why output costs more", "Getting in each other's way", "Separate machines"],
  summary: "A model reads the prompt in one parallel pass, limited by computing power. It writes token by token, limited by memory speed. The two need different tuning.",
  intro: "Send a long document to a chatbot. First, nothing happens for a moment. Then the words come in an even stream. The pause and the stream aren't the same thing at two speeds. They're two different kinds of work, and they strain different parts of the chip.",
  sections: [
    { h: "Prefill: everything at once", p: [
      "When reading, all words are already there. So the model can process them side by side in one large calculation. For each weight fetched from memory, there's plenty to do, because it's used for thousands of tokens at once.",
      "The chip is really busy calculating here. More computing power makes prefill faster. At the end, the cache is filled and the first word of the answer is ready."] },
    { h: "Decode: always waiting", p: [
      "When writing, each word depends on the one before. So there's only one token at a time. For this one token, **all** the weights have to be fetched from memory, used once and put away again.",
      "It's like a cook who runs to the cellar for each single pea. The kitchen stands idle most of the time. More computing power doesn't help. Faster memory does, or more guests who all want peas: this is what serving many users together is about."] },
    { h: "A worked example", p: [
      "An 8B model reads a prompt of 8,000 tokens and writes 500. Per token, it takes about 16 billion calculations. If the chip manages 400 trillion a second in practice, reading takes 8,000 × 16 billion ÷ 400 trillion = **0.32 seconds**.",
      "To write, it fetches 16 GB for each word. At 2,000 GB a second that makes 125 words a second at most, so 500 words take **4 seconds**. The prompt was 16 times as long as the answer and took a twelfth of the time."],
      c: `PARAMS, BYTES = 8e9, 2
COMPUTE, BANDWIDTH = 400e12, 2_000e9        # what the chip manages in practice, per second

def times(prompt, answer):
    prefill = prompt * 2 * PARAMS / COMPUTE             # about 2 operations per weight and token
    decode = answer * PARAMS * BYTES / BANDWIDTH        # read all weights once per token
    return prefill, decode

for prompt, answer in [(8_000, 500), (100_000, 50), (200, 2_000)]:
    a, b = times(prompt, answer)
    print(f"{prompt:7,} in, {answer:5,} out: first word after {a:.2f} s, then {b:.1f} s of writing")` },
    { h: "Two waiting times, two numbers", p: [
      "That's why one number for speed isn't enough. **Time to first token** says how long people look at an empty screen. **Time between tokens** says how smoothly the text runs.",
      "Which one counts depends on the job. In a chat, the first word matters most, and for the rest it's enough to be faster than people read. In a voice assistant, both matter. With code that nobody sees until it's finished, only the total counts."] },
    { h: "Why output costs more", p: [
      "Most providers charge several times more for output tokens than for input. You now know why. While reading, a chip handles thousands of tokens in one go. While writing, it's tied up for the whole time and mostly waits for its memory.",
      "This gives you a rule for saving: a shorter answer is worth more than a shorter prompt. “Answer in at most three sentences” saves money **and** time."] },
    { h: "When they get in each other's way", p: [
      "On a busy server, both kinds of work meet. Someone uploads 100,000 tokens, and for the four seconds this takes to read, everyone else's stream stands still. You see it as a stutter.",
      "There are two remedies. The first is to cut large prompts into pieces and slip them in between the writing steps. The second is more radical: separate machines for reading and writing. The finished cache is sent from one to the other. Each group can then be tuned and enlarged on its own."] },
    { h: "What people get wrong", p: [
      "**“Our server manages 5,000 tokens a second.”** Read or written? For how many users? Without that, the number says nothing.",
      "**“The model is slow.”** Find out which part first. A long wait before the first word calls for shorter prompts or caching. A slow stream calls for faster memory or smaller weights.",
      "**“Separate machines are always better.”** For small services, moving the cache around costs more than it gains."] },
    { h: "When this matters in your work", p: [
      "Whenever someone complains about speed. Measure the two times separately, at normal and at high load. In most cases it's immediately clear which half needs work.",
      "In an interview, the sentence “prefill is limited by compute, decode by memory bandwidth” opens the door. Then show with the example what follows from it."] }],
  uses: [
    { h: "Chats with long documents", p: "Keep the document in the cache, so that only the first question has to wait." },
    { h: "Overnight jobs", p: "Nobody is waiting for the first word. Large batches use the chip far better." }],
  cases: [C("Perplexity", "Perplexity splits the work for its large models. Some machines only read prompts and build the cache. A fast network link sends it to others that only write, layer by layer while reading is still going on. When DeepSeek-R1 did both on the same machines, each long prompt interrupted everyone's stream for hundreds of milliseconds, and a user hardly ever got more than 50 tokens a second. Separated, it's over 90, with one reader for three writers. The price is about 0.1 seconds more before the first word.", "https://www.perplexity.ai/hub/blog/disaggregated-prefill-and-decode", "Perplexity: Disaggregated prefill and decode")],
  bench: { p: "Ask for both times and the load at which they were measured.", rows: [M("MLPerf Inference", "How fast systems serve a model within set limits for both waiting times", "The industry standard for comparing serving speed", "https://mlcommons.org/benchmarks/inference-datacenter/")] },
  research: [
    L("DistServe", "https://arxiv.org/abs/2401.09670", "Separates the two phases and serves up to 7.4 times as many requests within the same time limits."),
    L("Sarathi-Serve", "https://arxiv.org/abs/2403.02310", "Cuts long prompts into pieces so that other people's streams don't stutter."),
    L("Mooncake", "https://arxiv.org/abs/2407.00079", "The system behind the Kimi chatbot, with separate groups of machines and a shared cache."),
    L("Prefill-Decode Aggregation or Disaggregation?", "https://arxiv.org/abs/2508.01989", "Asks when separation pays off, and when it doesn't.")],
  links: [],
  cards: [
    Q("What limits prefill, and what limits decode?", "Prefill is limited by computing power, decode by memory bandwidth.", ["Prefill by compute, decode by memory bandwidth", "Prefill by memory bandwidth, decode by compute", "Both by the size of the KV cache in memory", "Prefill by the network, decode by the disk"], ["comput|calculat|flop", "memory|bandwidth"]),
    Q("Why can a prompt be read in parallel but an answer not be written in parallel?", "All words of the prompt are known. Each new word depends on the one before.", ["The next word depends on the one before", "The answer is stored on another chip", "The prompt uses a smaller model", "The answer needs more layers"], ["depend|before|known|previous"]),
    Q("Users wait long for the first word, then the text streams well. What do you look at?", "Prefill: the length of the prompt, caching and waiting in the queue.", ["Prompt length, caching and the queue", "The number of words in the answer", "The temperature and the sampling", "The bandwidth of the memory"], ["prompt|prefill|cach|queue"]),
    Q("Why do output tokens cost more than input tokens?", "They're written one at a time, which ties up the chip while it waits for memory.", ["They're made one at a time and tie up the chip", "They're longer than input tokens on average", "They have to be checked for safety twice", "They're computed at a higher precision"], ["one at a time|one by one|single|wait|tie"]),
    Q("On a busy server, everyone's stream stutters now and then. What's a likely cause?", "Someone's huge prompt is being read and blocks the writing steps.", ["Someone's huge prompt is being read", "The cache of one chat has expired", "The answers contain too many numbers", "The model switches between languages"], ["prompt|prefill|read"]),
    Q("What has to be sent when prefill and decode run on different machines?", "The finished KV cache.", ["The KV cache", "The weights", "The prompt only", "The logits"], ["cache|kv|key"])],
  scenarios: [
    { q: "Your meeting assistant sends 60,000 tokens of transcript and asks for a one-line summary. It takes six seconds, and users complain. A colleague wants to buy GPUs with faster memory. What do you say?",
      points: [P("Nearly all the time goes into reading, not writing", "read", "prefill"), P("Prefill is limited by compute, not by memory speed", "compute", "computing", "calculat"), P("Read during the meeting and keep the cache", "during the meeting", "cache", "in advance"), P("Measure both times first", "measure", "time to first")],
      model: "Faster memory helps with writing, and we write one line. The six seconds go into reading 60,000 tokens, and that depends on computing power. I'd first measure both times to confirm this. Then I'd use the fact that the transcript grows slowly: we can send it to the model piece by piece during the meeting and keep the cache. At the end, only the last few minutes have to be read, and the summary appears almost at once. No new hardware needed." },
    { q: "You run a voice assistant for a hotline. A pause of more than a second feels unnatural. Tests with one caller were fine. With 50 callers, there are pauses of three seconds. How do you proceed?",
      points: [P("Measure time to first token under load, including slow cases", "under load", "percentile", "50", "slowest"), P("Other calls' prompts block the queue", "queue", "block", "wait"), P("Shorten prompts and cache the shared start", "cache", "shorter", "shorten"), P("Cut prompts into pieces, smaller batches or a second server", "pieces", "batch", "second server", "separate")],
      model: "I'd measure the time to the first word with 50 callers and look at the slowest 5%, not the average. Probably new requests wait in the queue while others' prompts are being read. Our instructions are the same for all callers, so they should come first and be cached. That makes prefill short. Next I'd set the server to read long prompts in pieces and limit the batch size. If that's not enough, a second server is honest and simple. Splitting the phases only pays off at a much larger scale." }]
});
POST("kv-cache", 2, {
  id: "grouped-query", title: "Grouped-query attention: sharing the notes", short: "Grouped queries", rel: ["multi-head-attention", "cached-keys-values"],
  subs: ["One set per head", "One set for all", "The middle way", "Speed as well as memory", "Converting a model", "Compressing instead"],
  summary: "Several query heads share one set of keys and values. That makes the cache four to eight times smaller and costs hardly any quality.",
  intro: "Eight people attend the same lecture. Each writes a full set of notes. It would be cheaper if one took notes for all, but that person might miss things. So they form pairs or groups of four. That's the whole idea behind grouped-query attention, and nearly every open model uses it.",
  sections: [
    { h: "The starting point: everyone takes notes", p: [
      "In normal multi-head attention, each head has its own query, key and value. While writing, the keys and values of all earlier tokens have to stay in memory. With 64 heads, that means 64 sets of notes for every token and layer.",
      "The queries cost nothing here, because they aren't stored. So the question is: do we really need as many keys and values as queries?"] },
    { h: "The extreme: one for all", p: [
      "In 2019, Noam Shazeer proposed **multi-query attention** (MQA). There are still many queries, but only a single set of keys and values. The cache becomes as many times smaller as there are heads.",
      "The heads can still ask different questions. They just look things up in the same notes. That works surprisingly well, but large models lose a little quality, and training is sometimes less stable."] },
    { h: "The middle way", p: [
      "**Grouped-query attention** (GQA) lies in between: 64 queries share, for example, 8 sets of keys and values. Always eight queries to one set. In the paper, the quality was close to that of full attention and the speed close to that of multi-query.",
      "Written in numbers: with as many groups as heads, you have normal attention. With one group, it's multi-query. The number of groups is a dial between the two."],
      c: `import numpy as np
H, G, T, d = 8, 2, 5, 4                              # query heads, KV groups, tokens, head size
rng = np.random.default_rng(1)
q = rng.normal(size=(H, T, d))
k, v = rng.normal(size=(G, T, d)), rng.normal(size=(G, T, d))   # only these are cached

K, V = np.repeat(k, H // G, axis=0), np.repeat(v, H // G, axis=0)   # each group serves 4 heads
s = q @ K.transpose(0, 2, 1) / np.sqrt(d)
s[:, np.triu(np.ones((T, T), bool), 1)] = -np.inf
w = np.exp(s - s.max(-1, keepdims=True)); w /= w.sum(-1, keepdims=True)
print("output", (w @ V).shape, "| cached numbers:", k.size + v.size, "instead of", 2 * H * T * d)` },
    { h: "A worked example", p: [
      "A 70B model has 80 layers, 64 heads of size 128 and stores 2 bytes per number. With full attention, one token needs 2 × 80 × 64 × 128 × 2 bytes = 2.5 MiB. A chat with 8,192 tokens takes **20 GiB**. For one person.",
      "With 8 groups it's **2.5 GiB**. With one group about 0.3. The step from 64 to 8 saves 17.5 GiB. The step from 8 to 1 saves only another 2.2. So most of the gain comes early, and that's why few go to the extreme."] },
    { h: "It's faster, too", p: [
      "While writing, the chip reads the weights **and** the cache from memory for each word. With long chats, or with many of them, reading the cache can take longer than reading the weights. If it's eight times smaller, this part takes an eighth of the time.",
      "In prefill, you'll notice much less. There, computing power is the limit, and that hardly changes."] },
    { h: "Converting, and an alternative", p: [
      "You don't have to train from scratch. Take a finished model, average the keys and values of the heads in each group, and train a little more. About 5% of the original training was enough in the paper.",
      "DeepSeek took another road. Its **multi-head latent attention** keeps all heads but stores keys and values in compressed form and unpacks them when needed. In DeepSeek-V2, the cache shrank by 93% against the company's earlier model. That's more complicated to build, but strong on quality."] },
    { h: "What people get wrong", p: [
      "**“Fewer heads.”** The number of query heads stays the same. Only the keys and values become fewer.",
      "**“The model gets much smaller.”** The weights shrink only a little. It's the cache that shrinks.",
      "**“I can switch it on when serving.”** The number of groups is part of the trained model. When you choose a model, you choose it too."] },
    { h: "When this matters in your work", p: [
      "When you look at the settings file of an open model. The entry `num_key_value_heads` tells you how large the cache will be. If it's equal to the number of heads, expect a great deal of memory. If it's 8 with 64 heads, that's GQA with groups of eight.",
      "Two models of the same size can therefore serve very different numbers of people. That's worth knowing before you decide."] }],
  uses: [
    { h: "Choosing a model", p: "Compare KV heads and layers, not only the parameters. This decides how many chats fit." },
    { h: "Long contexts", p: "Windows of 100,000 tokens and more are only practical with a small cache per token." }],
  cases: [C("DeepSeek", "DeepSeek built its V2 model in 2024 with a different way of saving cache. Keys and values are stored compressed and unpacked for each calculation. Together with a mixture-of-experts design, this cut the cache by 93.3% and raised the maximum output by up to 5.3 times, compared with its previous 67B model, while training cost 42.5% less. DeepSeek offered the model at very low prices, and other providers in China lowered theirs soon after.", "https://arxiv.org/abs/2405.04434", "DeepSeek-V2 (paper)")],
  research: [
    L("Grouped-query attention", "https://arxiv.org/abs/2305.13245", "The paper on GQA, including how to convert a finished model with about 5% extra training."),
    L("DeepSeek-V2", "https://arxiv.org/abs/2405.04434", "Introduces latent attention, which compresses the cache."),
    L("TransMLA", "https://arxiv.org/abs/2502.07864", "Turns models with GQA into models with latent attention."),
    L("Attention Is All You Need", "https://arxiv.org/abs/1706.03762", "Full multi-head attention, the starting point.")],
  links: [],
  cards: [
    Q("What do heads share in grouped-query attention?", "Keys and values. Each head keeps its own query.", ["Keys and values", "Queries and keys", "Queries only", "The output matrix"], ["key", "value"]),
    Q("64 query heads and 8 KV groups. How much smaller is the cache?", "8 times smaller.", ["8 times", "64 times", "4 times", "56 times"], ["8|eight"]),
    Q("What's the special case with a single group called?", "Multi-query attention.", ["Multi-query attention", "Multi-head attention", "Latent attention", "Cross attention"], ["multi-query|multi query|mqa"]),
    Q("Why does GQA also make long chats write faster?", "Less cache has to be read from memory for each word.", ["Less cache is read for each word", "Fewer words have to be written", "The weights fit on one chip", "The prompt is read only in part"], ["less|cache|read|memory"]),
    Q("Can you switch GQA on when you deploy a model?", "No, the number of groups is fixed in training. You'd have to train further.", ["No, it's part of the trained model", "Yes, it's a setting of the server", "Yes, but only on more than one GPU", "No, it only works during training"], ["no|train"]),
    Q("How does latent attention save cache in a different way?", "It keeps all heads but stores keys and values compressed.", ["It stores keys and values compressed", "It deletes the cache of old tokens", "It keeps the cache on the hard disk", "It uses one layer's cache for all"], ["compress|smaller|latent"])],
  scenarios: [
    { q: "You choose between two open 70B models for a chat with long conversations. Both are equally good on your eval. Model A has 64 KV heads, model B has 8. Which do you take, and why? Your boss wants a number.",
      points: [P("B, because its cache is eight times smaller", "eight", "8 times", "model b"), P("20 GiB against 2.5 GiB for a chat of 8,192 tokens", "20", "2.5"), P("So more users per GPU and lower cost", "users", "cost", "per gpu", "more chats"), P("Also faster with long chats", "faster", "speed")],
      model: "Model B. With 80 layers and heads of size 128, a chat of 8,192 tokens needs about 20 GiB of cache in model A and 2.5 GiB in model B. With 100 GB free for the cache, that's 5 chats at once against 40. So B costs a fraction per user. In long chats it's faster as well, because less has to be read from memory for each word. As both do equally well on our eval, there's nothing to be said for A." },
    { q: "A colleague reads about multi-query attention and proposes converting your fine-tuned model with 8 KV groups to a single one, “to save another factor of 8”. What do you think?",
      points: [P("The saving in absolute terms is small now", "absolute", "small", "2 gib", "already"), P("It costs quality and needs more training", "quality", "train"), P("Look at whether the cache is the bottleneck at all", "bottleneck", "limit", "measure"), P("Storing the cache in 8 bits is easier", "8 bit", "8-bit", "bits", "easier")],
      model: "The factor sounds large, but in absolute terms the main gain has already been made. Going from 64 to 8 groups saved 17.5 GiB per long chat. The next step saves about 2. For that we'd have to train again and would risk quality. I'd first measure whether the cache is our limit at all. If so, storing it in 8 bits halves it without new training. We can test that in an afternoon with our eval." }]
});
POST("kv-cache", 3, {
  id: "prefix-caching", title: "Prefix caching: paying once for the same start", short: "Prefix caching", rel: ["context-management", "cached-keys-values"],
  subs: ["Same start, same cache", "To the last token", "Order of the prompt", "What breaks it", "The bill", "Expiry"],
  summary: "If two requests start with exactly the same text, the second can reuse the work done for the first. So put what's stable first and what changes last.",
  intro: "Your assistant has 10,000 tokens of instructions and tool descriptions. Each request sends them again, and each time the model reads them as if for the first time. It's as though a new colleague read the staff handbook from cover to cover before answering every call. There's a cheap way out of this, and one misplaced date can ruin it.",
  sections: [
    { h: "Why the start can be reused", p: [
      "The key and value of a token depend only on the tokens **before** it. So if two prompts begin with the same 10,000 tokens, those 10,000 keys and values are the same too. The server keeps them and starts reading only at the first difference.",
      "The result is exactly what it would have been. Nothing is guessed. That's the beauty of it: less cost and less waiting, with no loss."] },
    { h: "To the last token", p: [
      "It also follows that the match must be complete from the very start. If token 50 is different, everything after it is worthless, even if the following 9,950 tokens are the same. They've now seen a different past.",
      "Think of a chain in which each link hangs on the one before. That's how servers check it, too: they compute a fingerprint for each block of tokens that includes the fingerprint of the previous block."],
      c: `from hashlib import sha256

def blocks(tokens, size=4):
    """Each block's fingerprint includes everything that came before it."""
    prints, last = [], b""
    for i in range(0, len(tokens) - size + 1, size):
        last = sha256(last + " ".join(tokens[i:i + size]).encode()).digest()
        prints.append(last)
    return prints

def reused(new, cached, size=4):
    n = 0
    for a, b in zip(blocks(new, size), blocks(cached, size)):
        if a != b: break
        n += size
    return n

rules = "you help customers of a shop be brief and always polite never give discounts".split()
print(reused(rules + ["hello"], rules + ["where", "is", "it"]))          # rules first
print(reused(["14:03"] + rules, ["14:04"] + rules))                      # a clock at the top` },
    { h: "The right order", p: [
      "So sort your prompt by how often each part changes. First what's the same for **everyone**: tool descriptions, instructions, examples. Then what belongs to **this user** or this document. Then the conversation so far. Last, the new message.",
      "Things like the time or the current state of the task go at the very end. They're small, but at the top they'd make everything below them new."] },
    { h: "What breaks it without anyone noticing", p: [
      "The classics: the exact time in the system prompt. The user's name in the first line. Tools whose order changes from request to request. A JSON object whose fields are sorted differently each time. A history that gets edited in the middle.",
      "None of these gives an error message. The answers are right, only the bill is higher. So look at the usage data your provider returns: it says how many tokens came from the cache. Draw a graph of the share and set an alarm on it."] },
    { h: "A worked example", p: [
      "An agent has 10,000 tokens of fixed start and takes 20 steps, each adding 1,000 tokens. Without a cache it sends 390,000 input tokens. At $3 per million that's **$1.17**.",
      "With a cache, many providers charge about 1.25 times the price for writing and a tenth for reading. The agent writes 29,000 tokens once and reads 361,000 cheaply. Together that's **$0.22**, or 81% less. If the time is at the top, it's back to $1.17, and with writing charges even more."] },
    { h: "How long does it last?", p: [
      "Memory on GPUs is scarce, so caches are deleted after a while. Typical times are 5 minutes to an hour, and with some providers longer. Each use starts the clock again.",
      "This decides whether it's worth it. In an ongoing conversation, nearly always. For a report that runs once a night, never. A popular system prompt with many users stays warm all by itself."] },
    { h: "What people get wrong", p: [
      "**“This stores answers.”** No, that would be a response cache. Here the model still writes a new answer each time. Only reading the start is saved.",
      "**“Our prompts are nearly identical, so it works.”** Nearly doesn't count. One different character early on is enough.",
      "**“Shorten the history to save money.”** If you edit it in the middle, you lose the cache from there on. Sometimes the longer prompt is the cheaper one."] },
    { h: "When this matters in your work", p: [
      "With agents and chats with long instructions, this is usually the largest saving for the least effort. Often it takes an afternoon: change the order, move the date, check the share.",
      "It's also a good interview question: “Our AI costs have tripled. Where do you look first?” The share of tokens from the cache belongs in the first three answers."] }],
  uses: [
    { h: "Agents", p: "Each step repeats all the previous ones. With a stable start, nearly everything is read from the cache." },
    { h: "Many questions on one document", p: "Put the document first and the question last. From the second question on, reading is almost free." }],
  cases: [C("ProjectDiscovery", "ProjectDiscovery builds security tools with agents. Only about 7% of its input came from the cache, because changing notes sat between the instructions and the tool list. Each step made everything after them new. The team moved the changing parts to the end, used only the date instead of the exact time, and marked what should be cached. In the week of the change the share rose to about 74%, later to 84%. Overall, costs were 59% lower than at full price.", "https://projectdiscovery.io/blog/how-we-cut-llm-cost-with-prompt-caching", "ProjectDiscovery: How we cut LLM cost with prompt caching")],
  research: [
    L("Don't Break the Cache", "https://arxiv.org/abs/2601.06007", "Tested over 500 agent runs with several providers: 41% to 80% lower cost, if the prompt is built well."),
    L("SGLang", "https://arxiv.org/abs/2312.07104", "Keeps shared starts in a tree, so that branching conversations can reuse them as well."),
    L("Silent and Costly", "https://arxiv.org/abs/2610.34817", "Looks for prompt caching mistakes in real agent software."),
    L("KVCache Cache in the Wild", "https://arxiv.org/abs/2506.02634", "How caches are really used at a large cloud provider."),
    L("Mooncake", "https://arxiv.org/abs/2407.00079", "Shares caches between many machines.")],
  links: [L("Prompt caching in the Claude docs", "https://platform.claude.com/docs/en/build-with-claude/prompt-caching", "Prices, lifetimes and how to mark what's cached.")],
  cards: [
    Q("Why must the match start at the very first token?", "Each key and value depends on all tokens before it, so an early change affects everything after.", ["Every later value depends on what came before", "The server only stores the first 1,000 tokens", "The first token carries the user's identity", "The end of a prompt is never stored at all"], ["depend|before|earlier"]),
    Q("In which order should the parts of a prompt go?", "Stable parts first, changing parts last.", ["Stable parts first, changing ones last", "Newest parts first, oldest ones last", "Short parts first, long ones last", "User message first, instructions last"], ["stable|fixed|same", "last|end|after"]),
    Q("The exact time is in the first line of your system prompt. What happens?", "Every request looks new, so nothing after it is reused.", ["Nothing is reused", "Only the time is read again", "The provider returns an error", "Old answers are repeated"], ["nothing|no |never|reuse|new|miss|break"]),
    Q("How does prefix caching differ from a response cache?", "Prefix caching saves reading the start. The answer is still written anew.", ["It saves reading, but the answer is new", "It saves the answer, but reads it again", "It works only for identical questions", "It stores the text and not the vectors"], ["read|start|prompt", "answer|new"]),
    Q("How do you notice that your cache has stopped working?", "Watch the share of cached tokens in the usage data. There's no error message.", ["Watch the share of cached tokens", "Wait for an error from the provider", "Compare the answers from two runs", "Ask the model if it has seen this"], ["share|usage|cached tokens|rate|monitor|watch"]),
    Q("Why can editing an old message make a chat more expensive?", "Everything after the edited place has to be read and stored again.", ["All that follows has to be read again", "The provider charges for each edit", "The model has to explain the change", "The answer becomes longer afterwards"], ["after|follow|again"])],
  scenarios: [
    { q: "Your support bot has a system prompt of 8,000 tokens that begins: “Hello! You're talking to {name}. It is {date and time}.” You have 200,000 requests a day, and the bill is far too high. What do you change, and how do you check it?",
      points: [P("Name and time at the top make each prompt unique", "unique", "different", "each request", "every request"), P("Fixed instructions first, name and time at the end", "at the end", "to the end", "last", "first"), P("Mark or enable caching and keep the tool order fixed", "order", "tools", "mark", "enable"), P("Watch the share of cached tokens before and after", "share", "usage", "cached tokens")],
      model: "The first line makes every request different, so none of the 8,000 tokens is ever reused. I'd put the fixed instructions and tools first, always in the same order, and move name and time to the end, next to the question. The date is usually enough instead of the exact time. With 200,000 requests a day, the start stays warm around the clock. I'd check the share of cached tokens in the usage data before and after. It should go from about zero to over 80%." },
    { q: "To save tokens, a colleague has the agent delete the oldest message at every step once it passes 50,000 tokens. The prompts are shorter now, but the bill has gone up. Explain and suggest something better.",
      points: [P("Deleting near the start changes all that follows", "follow", "after", "start"), P("So at each step nearly everything is read at full price", "full price", "every step", "each step"), P("Clear up rarely, in one large step", "rarely", "one large", "once", "in one go"), P("Keep the fixed start untouched", "untouched", "fixed start", "instructions", "stay")],
      model: "When the oldest message goes, all the rest moves up. For the cache, everything after that point is new. So the agent now pays the full price for nearly 50,000 tokens at every step, instead of a tenth. I'd let the history grow and clear up only rarely, in one go: at 80,000 tokens, replace old tool results by stubs down to 30,000. That costs the full price once, and then the cache works again for many steps. The instructions at the start stay untouched." }]
});
POST("kv-cache", 4, {
  id: "speculative-decoding", title: "Speculative decoding: guess first, check later", short: "Speculative decoding", rel: ["prefill-and-decode", "memory-bandwidth"],
  subs: ["Draft and check", "Why checking is cheap", "Same result", "Hit rate", "Where drafts come from", "When it hurts"],
  summary: "A small model drafts a few words, the large one checks them all in one pass. If the guesses are good, the text comes two to three times faster, with exactly the same quality.",
  intro: "An experienced boss has an assistant who drafts letters. The boss reads quickly: “good, good, good, no, here I'd say it differently”. That's faster than writing every word, and in the end the letter says exactly what the boss wants. Large language models can have such an assistant as well.",
  sections: [
    { h: "One round", p: [
      "A small, fast model suggests the next four words, say. The large model takes all four at once and works out for each what it would have written there itself. It accepts them from the left up to the first one that doesn't fit. In that place it puts its own word.",
      "So each round gives you at least one word, even if every guess was wrong, and five at best. Then the next round begins."] },
    { h: "Why checking is so cheap", p: [
      "Writing is slow because all the weights have to be fetched from memory for each word. Checking five words together needs the weights only **once**. The chip has computing power to spare anyway.",
      "It works because the guesses are already there. The large model doesn't have to wait for the previous word. It checks as if the guesses were right and throws away what comes after a mistake."] },
    { h: "Exactly the same result", p: [
      "This isn't a trick that trades quality for speed. The rule for accepting a word is chosen so that the final text follows exactly the probabilities of the large model. If you always take the most likely word, you even get the same text, word for word.",
      "With sampling, the rule goes like this: if the large model likes the word at least as much as the small one does, accept it. If not, accept it only with a matching probability. Otherwise, draw a new word from what's left."],
      c: `def tokens_per_round(hit, k):
    """Expected words from k guesses if each one is accepted with probability 'hit'."""
    return (1 - hit ** (k + 1)) / (1 - hit)

def speedup(hit, k=4, draft_cost=0.1):          # one small step costs 10% of a large one
    return tokens_per_round(hit, k) / (1 + k * draft_cost)

for hit in (0.9, 0.8, 0.6, 0.4, 0.2):
    print(f"hit rate {hit:.0%}: {tokens_per_round(hit, 4):.2f} words a round, {speedup(hit):.2f}x as fast")` },
    { h: "A worked example", p: [
      "The small model gets 80% of words right and suggests four. On average, a round yields 1 + 0.8 + 0.8² + 0.8³ + 0.8⁴ = **3.36** words. It costs one large step and four small ones at a tenth each, so 1.4. That makes 3.36 ÷ 1.4 = **2.4 times** the speed.",
      "If only 40% are right, you get 1.65 words for 1.4. That's a mere 18% faster. At 20% you're slower than before. Everything depends on the hit rate."] },
    { h: "Where do the guesses come from?", p: [
      "From a small model of the same family, for instance. Or from the large model itself: **Medusa** adds a few extra output heads that guess several words ahead. The **EAGLE** methods train a tiny add-on that sees the inner state of the large model, and so guesses better.",
      "Sometimes no model is needed at all. When a text is being edited or summarised, much of it is copied. Then it's enough to look for the last few words in the input and suggest what follows there."] },
    { h: "What people get wrong", p: [
      "**“The answers get a bit worse.”** Not with the correct rule. If you do see worse answers, there's a mistake or a deliberately loose setting.",
      "**“More guesses are better.”** The tenth guess is only of use if the nine before it were right. At 80%, that's the case 13% of the time. Mostly three to five are best.",
      "**“It always helps.”** It uses spare computing power. If a server is already full with many users, there's none left, and discarded guesses cost the others time."] },
    { h: "When this matters in your work", p: [
      "It pays off when single users are waiting and the text is easy to predict: code, tables, forms, corrections. It pays off less for poetry at a high temperature and for large overnight batches.",
      "Serving software often has it ready to switch on. Measure the hit rate on your own texts, and the speed at your real load. The two numbers from the maker's advert won't tell you."] }],
  uses: [
    { h: "Editing code", p: "Most lines stay as they are. The old file supplies the guesses." },
    { h: "Fixed formats", p: "In JSON with known fields, brackets and names are easy to guess." }],
  cases: [C("Google", "Google researchers published the method in 2022. In one of their examples, a translation model with 11 billion weights was guided by a tiny one with 60 million, which is less than 1% of its size. It wrote about three times as fast, with the same results. Google says that it uses the method in AI Overviews, the summaries above its search results, to deliver answers faster at the same quality. Many other companies have adopted it since.", "https://research.google/blog/looking-back-at-speculative-decoding/", "Google Research: Looking back at speculative decoding")],
  research: [
    L("Speculative decoding", "https://arxiv.org/abs/2211.17192", "The original paper. Two to three times faster with identical results."),
    L("Medusa", "https://arxiv.org/abs/2401.10774", "Extra heads on the large model make a second model unnecessary."),
    L("EAGLE-3", "https://arxiv.org/abs/2503.01840", "A small trained add-on with a high hit rate. Widely used in serving software."),
    L("Efficient Speculative Decoding for Llama at Scale", "https://arxiv.org/abs/2508.08192", "What goes wrong in large-scale operation, and how to solve it.")],
  links: [],
  cards: [
    Q("Who does what in speculative decoding?", "A small model drafts several tokens, the large one checks them in one pass.", ["A small model drafts, the large one checks", "The large model drafts, a small one checks", "Two large models each write half the text", "A small model writes, the large one is off"], ["small|draft", "large|big|check|verif"]),
    Q("Why is checking five tokens hardly slower than writing one?", "The weights are read from memory only once for all five.", ["The weights are read only once for all five", "The large model skips half of its layers", "The small model has done the calculation", "Checking uses a lower precision"], ["once|weights|memory|parallel"]),
    Q("What happens to the quality of the text?", "Nothing. It follows exactly the probabilities of the large model.", ["It stays exactly the same", "It falls slightly but measurably", "It rises, since two models agree", "It depends on the small model"], ["same|nothing|identical|exact|unchanged"]),
    Q("Hit rate 80%, four guesses, each costing a tenth of a large step. How much faster?", "3.36 words for a cost of 1.4, so about 2.4 times.", ["About 2.4 times", "About 5 times", "About 1.2 times", "About 4 times"], ["2.4|2.3|2.5"]),
    Q("Why not guess 20 tokens at a time?", "A late guess counts only if all earlier ones were right, so most would be thrown away.", ["Late guesses are mostly thrown away", "The large model can check only five", "The answer would become too long", "The KV cache would lose old tokens"], ["throw|waste|earlier|right|discard|late"]),
    Q("When does speculative decoding slow a server down?", "When it's already full, because rejected guesses take computing power from others.", ["When it's already full of users", "When only one user is connected", "When the text is easy to predict", "When the prompt is very short"], ["full|busy|load|many|batch"])],
  scenarios: [
    { q: "Your team offers a function that corrects contracts: the model rewrites the whole text and changes a few places. Ten pages take 40 seconds. Someone proposes a smaller model, but quality is important. What do you suggest?",
      points: [P("Most of the text is copied, so it's easy to guess", "copied", "copy", "same", "unchanged"), P("Speculative decoding with the original text as the source of guesses", "speculat", "original", "guess"), P("Quality stays the same because the large model checks", "quality", "checks", "large model"), P("Alternatively, output only the changes", "only the changes", "only output", "just the changes")],
      model: "We can keep the large model. Nearly all of the output is copied from the input, so it's extremely easy to guess. With speculative decoding, we take the next words from the original as guesses, and the large model checks them in one pass. The quality stays the same, because it decides about every word. Several times the speed is realistic. Simpler still might be a different format: the model returns only the changes, and code puts them in. I'd test both on 20 contracts." },
    { q: "In a test with one user, speculative decoding made your chatbot 2.5 times faster. After launch, with 200 users at once, the total output of the server is 15% lower than before. What happened, and what do you do?",
      points: [P("With one user there was spare computing power, now there's none", "spare", "free", "full"), P("Rejected guesses take time from the others", "rejected", "discard", "wasted", "thrown"), P("Switch it on only at low load, or guess fewer words", "low load", "fewer", "switch"), P("Test under real load in future", "real load", "under load", "200")],
      model: "The test had one user, and then the chip has computing power to spare. With 200 users it's full. Now every rejected guess takes time away from someone else. I'd have the server switch the method on only at low load, for example at night, and suggest fewer words when it gets busy. Then I'd look at the hit rate in our real chats. If it's below 50%, a better draft model could be worth it. And from now on we test under real load." }]
});
POST("kv-cache", 5, {
  id: "memory-bandwidth", title: "Memory bandwidth: the real speed limit", short: "Memory bandwidth", rel: ["prefill-and-decode", "speculative-decoding"],
  subs: ["The upper limit", "Reading a data sheet", "Sharing the trip", "Which part is the bottleneck", "Why memory lags behind", "Four ways out"],
  summary: "For each word, a model reads all its active weights from memory. Bandwidth divided by the size of the weights is the most words per second that one user can get.",
  intro: "A chip can calculate faster than it can fetch numbers. Much faster. While a language model writes, some of the most expensive processors in the world spend most of their time waiting for their own memory. If you understand this one fact, you can estimate the speed of a model on a napkin.",
  sections: [
    { h: "The napkin formula", p: [
      "To write one word, every active weight has to travel from memory to the processor once. So the highest speed for a single user is the memory's bandwidth divided by the size of the weights.",
      "In practice you get perhaps 50% to 80% of that. But as an upper limit, it holds: if someone promises more without a trick, ask how."],
      f: "words per second ≤ bandwidth ÷ size of the active weights" },
    { h: "A worked example", p: [
      "An 8B model in 4 bits is about 4 GB. A laptop with ordinary memory reads around 100 GB a second. That makes 25 words a second at most, which is pleasant to read. A graphics card with 1,000 GB a second manages up to 250.",
      "A 70B model at 16 bits is 140 GB. Even at 3,350 GB a second, the speed of a common data centre GPU, one user gets at most 24 words a second. And it doesn't even fit on one such card, which has 80 GB."],
      c: `def one_user(bandwidth_gb, weights_gb):
    return bandwidth_gb / weights_gb

def batch(bandwidth_gb, weights_gb, users, cache_gb):
    """Weights are read once for everyone, each user's cache on top."""
    seconds = (weights_gb + users * cache_gb) / bandwidth_gb
    return 1 / seconds, users / seconds

print(f"laptop, 8B in 4 bits:   {one_user(100, 4):.0f} words/s")
print(f"data centre GPU, 70B:   {one_user(3350, 140):.0f} words/s")
for users in (1, 8, 32):
    each, total = batch(3350, 16, users, 0.26)
    print(f"8B with {users:2} users: {each:.0f} words/s each, {total:,.0f} in total")` },
    { h: "Sharing the trip", p: [
      "If the weights have to be fetched anyway, they may as well serve several people. In a **batch**, they're read once and used for all. Only each user's own cache comes on top.",
      "In the example with an 8B model and 32 users with chats of about 2,000 tokens, each one gets about 138 words a second and not 206. But in total, the server writes over 4,000 instead of 206. That's where low prices come from: fellow passengers."] },
    { h: "Which part is the bottleneck?", p: [
      "Ask how many calculations a chip does for each byte it fetches. When reading a prompt, it's many, and computing power is the limit. When writing for one user, it's very few, and memory is the limit. A large batch lies in between.",
      "Experts draw this as a “roofline”: a slope where memory is the limit, then a flat roof where it's computing power. You don't need the drawing. The question is enough: is the chip calculating or waiting?"] },
    { h: "Why memory doesn't keep up", p: [
      "For 20 years, computing power has grown much faster than memory speed. One study counts about 60,000 times more computing power at the peak, but only about 100 times more bandwidth. This gap is known as the **memory wall**.",
      "That's why special stacked memory, called HBM, sits right beside the processor on AI chips. It's fast, expensive and scarce. When you hear that AI chips are in short supply, it's often this memory that's missing."] },
    { h: "Four ways out", p: [
      "**Fewer bytes:** with 4 bits instead of 16, a quarter has to be read. **Fewer active weights:** mixture-of-experts models use only part of their weights for each word. **More words per trip:** speculative decoding and large batches. **Faster memory:** more HBM, or chips that keep the weights right next to the calculating units.",
      "They can be combined. A model with experts, in 4 bits and with speculation, can be ten times faster than its size suggests."] },
    { h: "What people get wrong", p: [
      "**“This GPU has twice the FLOPS, so it writes twice as fast.”** Not for one user. Look at the bandwidth.",
      "**“It fits in memory, so it'll run well.”** Fitting is about size, running about speed. A desktop computer with 128 GB of slow memory holds a 70B model and writes one or two words a second.",
      "**“Our GPU shows 100% load.”** This display often only says that something is running, not that it's calculating. Waiting for memory counts as well."] },
    { h: "When this matters in your work", p: [
      "Before you buy hardware or choose a model, divide two numbers: bandwidth by size. That takes ten seconds and has prevented many bad purchases.",
      "In an interview, estimate the speed of a model out loud. Then name the ways to beat the limit. It shows that you don't just know terms like quantization and batching, but why they work."] }],
  uses: [
    { h: "Models on a laptop", p: "The memory's speed decides whether a local model is fun or a test of patience." },
    { h: "Setting prices", p: "The number of users per batch determines what a token costs a provider." }],
  cases: [C("Cerebras", "Cerebras builds chips the size of a dinner plate. The weights don't sit in separate memory but directly beside the calculating units: 44 GB per chip, with a total bandwidth of 21 petabytes a second. The company puts that at about 7,000 times the figure for an H100 GPU. At its launch in 2024 it reported 1,800 tokens a second for Llama 3.1 8B and 450 for the 70B model, per user. The catch is size: a 70B model needs several of these chips.", "https://www.cerebras.ai/blog/introducing-cerebras-inference-ai-at-instant-speed", "Cerebras: Introducing Cerebras Inference")],
  research: [
    L("AI and Memory Wall", "https://arxiv.org/abs/2403.14123", "Measures over 20 years how far memory has fallen behind computing power."),
    L("LLM Inference Unveiled", "https://arxiv.org/abs/2402.16363", "Uses the roofline to show for each method which limit it moves."),
    L("Challenges and Research Directions for LLM Inference Hardware", "https://arxiv.org/abs/2601.05047", "What chips would have to look like if they were built for writing."),
    L("Mind the Memory Gap", "https://arxiv.org/abs/2503.08311", "Shows that memory remains the bottleneck even with large batches.")],
  links: [],
  cards: [
    Q("How do you estimate the highest speed for one user?", "Memory bandwidth divided by the size of the active weights.", ["Bandwidth divided by weight size", "Computing power divided by layers", "Memory size divided by users", "Clock speed times the heads"], ["bandwidth", "weight|size|model"]),
    Q("Weights of 4 GB, memory with 100 GB a second. How many words a second at most?", "100 divided by 4, so 25.", ["25", "400", "4", "100"], ["25"]),
    Q("Why does a batch raise total output so much?", "The weights are read once and used for all users.", ["The weights are read once for everyone", "The users share one single KV cache", "Each user gets a part of the layers", "The chip runs at a higher clock speed"], ["once|share|all|everyone"]),
    Q("A new GPU has twice the computing power and the same bandwidth. What happens to the stream of a single user?", "Hardly anything, because memory is the limit.", ["It stays about the same", "It becomes twice as fast", "It becomes four times as fast", "It becomes slightly slower"], ["same|nothing|hardly|no change"]),
    Q("What is the memory wall?", "Computing power has grown much faster than memory speed for years.", ["Memory speed lags far behind computing power", "Models no longer fit into a single computer", "Memory loses its content at high temperature", "The KV cache can't be larger than the weights"], ["behind|faster than|gap|slower|lag"]),
    Q("Name one way to beat the bandwidth limit without new hardware.", "For example fewer bits, fewer active weights, or several tokens per pass.", ["Store the weights in fewer bits", "Raise the temperature", "Add more attention heads", "Use a longer system prompt"], ["bit|quanti|batch|specul|expert|active"])],
  scenarios: [
    { q: "A clinic wants to run a 70B model on a workstation in its own building. The dealer offers a PC with 128 GB of ordinary memory at 90 GB/s: “The model fits easily.” One doctor at a time will dictate, and the answer should appear faster than you can read. What do you say?",
      points: [P("Calculate: 35 GB in 4 bits at 90 GB/s gives under 3 words a second", "35", "2.6", "3 words", "divide"), P("Fitting isn't the same as fast", "fits", "fit"), P("Needs memory with much higher bandwidth, or a smaller model", "bandwidth", "smaller model", "graphics card"), P("Test a smaller model on real dictations first", "test", "real")],
      model: "It fits, but it will crawl. In 4 bits, the model has about 35 GB. At 90 GB a second, that's 2.6 words a second at best, and people read about 5. For pleasant use we'd want at least 10, so a bandwidth of over 400 GB a second, from graphics cards with enough memory. But I'd first test on 50 real dictations whether a model with 8 or 14 billion parameters is good enough. It would run well on a single card, at a much lower price." },
    { q: "Your start-up rents eight GPUs. The display shows 98% load, yet each writes for only two users at a time. The boss wants to rent more. What do you look at?",
      points: [P("Load on the display doesn't mean it's calculating", "display", "waiting", "doesn't mean"), P("Batch far too small: weights are read for only two users", "batch", "two users", "more users"), P("Check memory for the caches and the settings of the server", "cache", "setting", "memory"), P("Only then decide about more hardware", "then", "before", "first")],
      model: "The display only says that something is running. With two users per GPU, the chip mostly waits for memory and fetches all the weights for just two people. I'd first find out why the batches are so small. Perhaps the server is limited by a setting, or it reserves far too much memory for each chat. With 16 to 32 users per GPU, total output should rise many times over, at a somewhat lower speed for each. We may well need fewer than eight GPUs, not more." }]
});
