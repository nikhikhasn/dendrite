/* Optional posts on each subtopic of the Mixture of experts lesson. */
POST("moe", 0, {
  id: "expert-routing", title: "Routing: who handles this token?", short: "Expert routing", rel: ["load-balancing", "query-key-value"],
  subs: ["A tiny classifier", "How many to pick", "Counting combinations", "A choice you can't differentiate", "Experts that choose", "The shared expert"],
  summary: "A tiny matrix decides for every token, in every layer, which experts run. That small decision determines what a model learns and how fast it is.",
  intro: "At the hospital reception desk, someone looks at you for ten seconds and sends you to two of a hundred specialists. That glance costs almost nothing, but everything afterwards depends on it. In a mixture-of-experts model, the router is that desk, and it sees every token anew in every layer.",
  sections: [
    { h: "A tiny classifier", p: [
      "The router multiplies the token's vector by a small matrix and gets one score per expert. With a vector of 4,096 numbers and 8 experts, that's 32,768 weights. A single expert of such a model has 176 million.",
      "It knows nothing but the current vector. That vector already contains context from earlier attention layers, though. So “bank” by a river can take a different route from “bank” with an account."] },
    { h: "How many to pick", p: [
      "Usually the **top k** by score run: 1, 2, 4 or 8 of them. A softmax over their scores gives the weights for mixing the results.",
      "With k = 1 there's the least computation, and also the least room for error: if the router is wrong, no second expert helps out. A higher k costs more per token but makes training calmer."] },
    { h: "A worked example: counting combinations", p: [
      "With 8 experts and 2 picked, there are 28 possible pairs. With 16 experts and 4 picked, there are 1,820 groups, which is 65 times more. If each expert in the second model is half as large, both models compute the same amount per token.",
      "That's why newer models use **many small experts**. For the same cost, they can put together a much more exact mix for each token."],
      c: `from math import comb

for experts, picked in ((8, 2), (16, 4), (64, 8)):
    print(experts, picked, f"{comb(experts, picked):,}")
# 8 2 28
# 16 4 1,820
# 64 8 4,426,165,368` },
    { h: "A choice you can't differentiate", p: [
      "“Expert 5, not expert 6” is a hard decision. Training works with small nudges, and there is no small nudge from 5 to 6. So how does the router learn at all?",
      "Through the **weights of the chosen ones**. If expert 5 helped, its share is raised, and its score with it. Those not chosen get no signal. That's why an expert that's never tried stays bad, and why the load has to be balanced."] },
    { h: "Two variations", p: [
      "**Expert choice** turns it round: each expert picks the tokens it wants. The load is then even by design. But some tokens get many experts and others none, and it's awkward when writing token by token, since the later ones aren't known yet.",
      "A **shared expert** runs for every token along with the chosen ones. It takes on what everybody needs, such as basic grammar, so the others don't all have to learn the same thing."] },
    { h: "What people get wrong", p: [
      "**“The router sends my question to an expert.”** It sends single tokens, and does so again in every layer. One sentence passes through hundreds of different experts.",
      "**“It's like model routing in an app.”** There, a request goes to a small or a large model. That's a similar idea, but a separate system that you can build and read. Here the router is a trained part inside a single model.",
      "**“You can tell it which expert to use.”** Not from outside, and it wouldn't be clear what to choose."] },
    { h: "When this matters in your work", p: [
      "When reading model cards: “16 experts, 1 active, plus shared” now tells you something. And when fine-tuning: many people freeze the router, because small datasets can easily upset it.",
      "It also explains small differences between runs. In a busy service, your tokens may be computed together with other people's. If two scores are almost equal, a tiny rounding difference can choose another expert."] }],
  uses: [
    { h: "Text and images in one", p: "Image tokens and word tokens can take different paths in the same model, without anyone setting this up." },
    { h: "Many languages", p: "Frequent patterns of a language can settle in certain experts, while a shared expert takes on what they have in common." }],
  cases: [C("Meta", "Llama 4 Maverick has 400 billion parameters in total, but only 17 billion are active per token. Its mixture layers have 128 routed experts and one shared expert. Every token goes to the shared one and to exactly one of the 128. Meta alternates these layers with ordinary dense ones. The smaller Scout model also has 17 billion active parameters, but 16 experts and 109 billion in total. According to Meta, it fits on a single H100 GPU in 4 bits.", "https://ai.meta.com/blog/llama-4-multimodal-intelligence/", "Meta: The Llama 4 herd")],
  research: [
    L("Outrageously Large Neural Networks", "https://arxiv.org/abs/1701.06538", "The 2017 paper that brought top-k routing with thousands of experts."),
    L("Switch Transformers", "https://arxiv.org/abs/2101.03961", "Showed that one expert per token can be enough."),
    L("Mixture-of-Experts with Expert Choice Routing", "https://arxiv.org/abs/2202.09368", "Lets the experts choose the tokens."),
    L("DeepSeekMoE", "https://arxiv.org/abs/2401.06066", "Many small experts plus shared ones, now a common design.")],
  links: [],
  cards: [
    Q("What does the router get as input?", "The token's current vector, which already contains context.", ["The token's current vector", "The whole prompt as text", "The topic of the conversation", "The outputs of all experts"], ["vector|representation|hidden|embedding"]),
    Q("Why are many small experts often better than a few large ones at the same cost?", "There are far more combinations, so the mix can suit each token more exactly.", ["Far more combinations per token", "Far less memory in total", "Far fewer routing decisions", "Far shorter training runs"], ["combination|mix|fine|flexib"]),
    Q("How does the router learn, although the choice is a hard yes or no?", "Through the mixing weights of the chosen experts.", ["Through the chosen experts' weights", "Through labels for each token", "Through trying all experts each time", "Through the scores of those not chosen"], ["weight|chosen|share|softmax"]),
    Q("What's the main benefit and the main drawback of expert choice?", "The load is even by design, but some tokens may get no expert.", ["Even load, but tokens may get none", "Less memory, but slower routing", "Better topics, but uneven load", "No router, but more parameters"], ["even|balanced|load", "none|no expert|left|miss"]),
    Q("What's a shared expert for?", "It runs for every token and takes on what all of them need.", ["It handles what every token needs", "It replaces experts that fail", "It decides which experts run", "It stores rarely used knowledge"], ["every|all|common|always"]),
    Q("How often is routing decided for a 100-token text in a model with 40 MoE layers?", "Once per token and layer, so 4,000 times.", ["4,000 times", "100 times", "40 times", "Once"], ["4,000|4000"])],
  scenarios: [
    { q: "A product manager reads that your model has 128 experts and asks you to “switch on only the legal expert” for the contract tool, to make it faster and more accurate. What do you answer?",
      points: [P("Experts are parts of layers, not topics", "not topic", "no legal expert", "layers"), P("Routing is decided per token and layer", "per token", "each token", "every token"), P("Only a few experts run anyway", "already", "only a few", "anyway"), P("Offer what helps: retrieval, fine-tuning, a test set", "retriev", "fine-tun", "documents", "test")],
      model: "There is no legal expert to switch on. The name is misleading: experts are small networks inside each layer, and they deal with patterns such as kinds of words, not with subjects. The model chooses for each token in each layer, and only a few run anyway, so there's no speed to gain. For contracts, other things will help: giving the model the relevant clauses through retrieval, a good prompt with examples, and perhaps fine-tuning. I'd start with 50 real contract questions as a test, so that we can see what improves." },
    { q: "Your team is designing an MoE model and argues: 8 large experts with 2 active, or 64 small ones with 16 active, at the same cost per token. What speaks for each side?",
      points: [P("Small ones: many more combinations, finer mix", "combination", "finer", "mix"), P("Large ones: simpler, less overhead between GPUs", "simpler", "overhead", "communication"), P("Test both small, with equal compute", "small scale", "test", "small run", "experiment"), P("Watch load balance and dead experts", "balance", "unused", "load")],
      model: "The active share is the same, a quarter, so computation and memory are about equal. The 64 small experts allow vastly more combinations, so each token gets a finer mix. Studies such as DeepSeekMoE found this gives better quality for the same cost. The 8 large ones are simpler: fewer decisions, less traffic between GPUs and easier balancing. I'd train both at small scale with equal compute, and compare quality, load per expert and actual tokens per second. If quality is close, the simpler one wins." }]
});
POST("moe", 1, {
  id: "compute-vs-memory", title: "Compute or memory: what MoE really saves", short: "Compute vs memory", rel: ["memory-arithmetic", "active-parameters"],
  subs: ["Two different bills", "One user", "Many users", "Reading or computing", "Moving experts out", "What it means for price"],
  summary: "An MoE model computes like a small one but needs the memory of a big one. Whether that's a good deal depends mostly on how many people use it at once.",
  intro: "A library with a million books and one reader is expensive. With a thousand readers it's a bargain. The reader only ever needs a few books, but nobody knows beforehand which ones. That's the economics of a mixture of experts in one picture.",
  sections: [
    { h: "Two different bills", p: [
      "**Memory** is rent: all weights have to be loaded, whether they're used or not. **Compute** is a price per piece: only the experts that run cost anything.",
      "A dense model pays both for the same weights. An MoE model separates them. Take one with 117 billion parameters of which 5.1 billion are active. In 4 bits it needs about 59 GB of memory, but per token it computes no more than a small 5B model."] },
    { h: "One user: a big hall, little going on", p: [
      "If you're alone, the GPU reads a few experts per token and leaves the rest idle. For writing, that's actually **fast**, because the speed depends on how many bytes are read per token, and that's only the active part.",
      "But you've rented 59 GB for it. A dense 5B model would need under 3 GB, and gives the same speed. What you get in return is quality, since the big model has stored much more."] },
    { h: "A worked example: many users", p: [
      "Take a layer with 128 experts, of which each token uses 4. One token touches 3% of the experts. If 32 tokens are computed together, it's about 64%, and with 128 tokens 98%.",
      "So in a full batch, almost **all** the memory is working. The rent is shared between many users, and each one still pays only for the compute of their own 4 experts. That's when an MoE model gets cheap."],
      c: `def share_touched(experts, picked, tokens):
    # chance that an expert is chosen by at least one token
    return 1 - (1 - picked / experts) ** tokens

for tokens in (1, 8, 32, 128):
    print(tokens, f"{share_touched(128, 4, tokens):.0%}")
# 1 3%
# 8 22%
# 32 64%
# 128 98%` },
    { h: "Reading or computing: which is the limit?", p: [
      "With small batches, the chip spends its time fetching weights. This is called **memory-bound**. MoE helps a great deal there, because it has to fetch less.",
      "With large batches, each loaded expert serves many tokens and the arithmetic becomes the limit: **compute-bound**. MoE helps here too, because each token needs less arithmetic. The bad spot is in between: nearly all experts are fetched, but each works for only two or three tokens."] },
    { h: "Moving experts to cheaper memory", p: [
      "At home, people often keep the attention layers on the graphics card and the experts in ordinary RAM. Only a few gigabytes are read per token, so a normal processor can keep up. This way, a computer with 64 GB of RAM can run a model that would otherwise need several graphics cards.",
      "It's bearable for one person. For a service with many users it's far too slow."] },
    { h: "What people get wrong", p: [
      "**“17B active, so it runs on my 24 GB card.”** What counts for loading is the total. In 4 bits, 400B is 200 GB.",
      "**“MoE saves memory.”** Compared with a dense model of the same **total** size it saves nothing. Compared with a dense model of the same **quality** it usually needs more.",
      "**“Half the active parameters means half the price.”** Only if you can fill your batches. An idle GPU costs the same for any model."] },
    { h: "When this matters in your work", p: [
      "When you choose between an API and your own server. Providers with thousands of users fill their batches and can offer large MoE models cheaply. On your own server with ten colleagues, you pay for all that memory yourself.",
      "Work out two numbers: total parameters times bytes for the memory, and typical simultaneous requests for the load. If the second is below ten, look at dense models as well."] }],
  uses: [
    { h: "Large chat services", p: "Thousands of requests at once keep all the experts busy, so each answer costs little." },
    { h: "Overnight jobs", p: "A million documents in huge batches are ideal, because no one is waiting and every expert has work." }],
  cases: [C("Snowflake", "Snowflake's Arctic has 480 billion parameters, of which 17 billion are active: a dense part of 10 billion, plus 2 of 128 experts with 3.66 billion each. Snowflake explained when it is quick. With one request at a time, memory reads are the limit, and Arctic needs up to 4 times fewer of them than the dense CodeLlama 70B. With very large batches, arithmetic is the limit, and there it needs 4 times less. The price is that the model needs a whole machine with eight GPUs.", "https://www.snowflake.com/en/blog/arctic-open-efficient-foundation-language-models-snowflake/", "Snowflake: Arctic")],
  research: [
    L("DeepSeek-V2", "https://arxiv.org/abs/2405.04434", "236B total and 21B active, with a second trick to shrink the cache as well."),
    L("Joint MoE Scaling Laws", "https://arxiv.org/abs/2502.05172", "Argues that MoE can be the better choice even when memory is limited."),
    L("Towards Greater Leverage", "https://arxiv.org/abs/2507.17702", "Measures how much compute an MoE design saves at equal quality."),
    L("REAP the Experts", "https://arxiv.org/abs/2510.13999", "Removes up to half the experts to save memory. On code tasks, large models lost 2% at most.")],
  links: [],
  cards: [
    Q("What decides how much memory an MoE model needs?", "The total parameters, because all experts have to be loaded.", ["Its total parameters", "Its active parameters", "Its number of layers", "Its batch size alone"], ["total|all"]),
    Q("Why does an MoE model become cheaper with many simultaneous users?", "Together their tokens use nearly all experts, so the loaded memory isn't idle.", ["Their tokens keep all experts busy", "Their tokens share the same expert", "The router then loads fewer experts", "The experts get smaller under load"], ["busy|all expert|idle|share|full"]),
    Q("128 experts, 4 per token. What share does a batch of 32 tokens touch, roughly?", "1 − (1 − 4/128)³², which is about 64%.", ["About 64%", "Exactly 100%", "About 3%", "About 25%"], ["64|60|65|two thirds"]),
    Q("What does “memory-bound” mean when a model writes?", "The chip waits for weights to be fetched, and arithmetic isn't the limit.", ["Fetching weights sets the speed", "The model doesn't fit in memory", "Arithmetic sets the speed", "The context has become too long"], ["fetch|read|weights|bandwidth|wait"]),
    Q("Why can an MoE model run bearably with its experts in ordinary RAM?", "Per token only the few active experts are read.", ["Only a few experts are read per token", "RAM is faster than GPU memory", "The router moves them to the GPU", "The experts are not needed for text"], ["few|active|only|small"]),
    Q("At the same quality, how does an MoE model usually compare with a dense one?", "It computes less per token but needs more memory.", ["Less compute, more memory", "More compute, less memory", "Less compute, less memory", "More compute, more memory"], ["less compute|fewer|compute", "more memory|memory"])],
  scenarios: [
    { q: "A firm with 15 employees wants an internal assistant on its own server. The IT lead has picked an MoE model with 400B total and 17B active, “because 17B runs on one card”. What do you say?",
      points: [P("All 400B must be loaded: about 200 GB in 4 bits", "200", "all", "total"), P("With 15 users the experts sit idle", "idle", "15", "few users"), P("A dense model of 20B to 30B fits one card", "dense", "one card", "smaller"), P("Compare quality on own tasks, or use an API", "compare", "test", "api")],
      model: "The 17B only describes the computation. All 400 billion parameters have to be loaded, which is about 200 GB even in 4 bits. That's three or more large GPUs for 15 people, and they'd be idle most of the time. I'd try a dense model of around 27B. In 4 bits it's about 14 GB and fits on one good card with room for the context. We'd compare both on 50 real questions from the firm, the large one through an API. If the large one is clearly better, the API is also the cheaper way to use it." },
    { q: "Your service runs a large MoE model. During the day it's cheap per request, but at night, with few users, the cost per request rises tenfold. Your boss suspects a fault. What do you explain, and what do you propose?",
      points: [P("Fixed cost: the GPUs hold all experts at any hour", "fixed", "same", "rent", "hold"), P("At night, batches are small, so few requests share it", "small batch", "ten", "batches"), P("Move batch jobs to the night", "batch job", "night", "documents"), P("Or switch to a smaller model or an API at night", "smaller", "api", "switch")],
      model: "It isn't a fault. The GPUs have to hold all the experts at any hour, and that costs the same at noon and at 3 a.m. During the day hundreds of requests share it. At night there are ten, so each one carries more. I'd fill the night with work that can wait, such as evaluations, summaries of documents and data for training. If there isn't enough, we could send night requests to an API or a smaller dense model and switch off the big machine. I'd work out both with last month's numbers." }]
});
POST("moe", 2, {
  id: "active-parameters", title: "Total and active parameters: reading the label", short: "Active parameters", rel: ["compute-vs-memory", "memory-arithmetic"],
  subs: ["Two numbers", "From a config file", "Always-on parts", "What each tells you", "Comparing with dense", "Names that mislead"],
  summary: "Total says what you have to store, and active says what you have to compute. With a config file and five lines of arithmetic, you can work out both yourself.",
  intro: "“This company has 400 employees” and “17 people will work on your order” are both true, and you'd never mix them up. With models it happens all the time, because an advert prefers whichever number sounds better.",
  sections: [
    { h: "Two numbers and what they stand for", p: [
      "**Total parameters** are all the weights in the file. They set the download, the memory and roughly how much the model can know. **Active parameters** are those that a single token actually meets on its way. They set the computation and, for a lone user, the speed.",
      "The active ones aren't a fixed part of the model. For the next token, a different set is active."] },
    { h: "A worked example from a config file", p: [
      "Mixtral 8x7B: vector size 4,096, inner size of an expert 14,336, 32 layers, 8 experts, 2 active. An expert has three matrices, so 3 × 4,096 × 14,336 = 176 million weights.",
      "Eight of them in 32 layers make 45.1 billion. Attention adds 1.3 billion and the word tables 0.3 billion. Total: **46.7 billion**. Active: a quarter of the experts, 11.3, plus the 1.6 that always run, which gives **12.9 billion**. Both match what Mistral states."],
      c: `d, inner, layers, experts, picked, vocab = 4096, 14336, 32, 8, 2, 32000
kv = 1024                                   # keys and values are smaller here

one_expert = 3 * d * inner
attention = 2 * d * d + 2 * d * kv
always = layers * attention + 2 * vocab * d

total = always + layers * experts * one_expert
active = always + layers * picked * one_expert
print(f"{total / 1e9:.1f}B total, {active / 1e9:.1f}B active")
# 46.7B total, 12.9B active` },
    { h: "What always runs", p: [
      "Attention, the word tables, shared experts and any dense layers are used by every token. So “2 of 8 experts” doesn't mean that a quarter of the model is active. In Mixtral it's 28%.",
      "The name “8x7B” misleads as well: 8 × 7 would be 56. The parts outside the experts are there only once, which is why it's 47."] },
    { h: "Which number for which question", p: [
      "Will it fit? **Total**, times the bytes per weight. How fast does it write for one person? **Active**. How long does it take to read a long prompt? Active too, since that's arithmetic. What will the download and start take? Total.",
      "How good is it? Neither. Both only give a hint, and training matters at least as much. Only a test on your own task will tell."] },
    { h: "Comparing with dense models", p: [
      "As a rough guide, an MoE model's quality lies somewhere **between** a dense one of its active size and one of its total size. Mixtral with 13B active was compared with Llama 2 70B when it came out, not with the 13B model.",
      "The **ratio** of total to active tells you how sparse the design is. Mixtral has 3.6. Newer models reach 15 to 30. The higher it is, the more memory you pay for each unit of compute, and the more users you need to make it worthwhile."] },
    { h: "What people get wrong", p: [
      "**“120B, so it's slow.”** With 5B active it can be quicker than a dense 8B.",
      "**“The context counts as well.”** The cache for the conversation is extra. It depends on the attention layers and the length of the text, not on the number of experts.",
      "**“More total is always better.”** A badly trained giant loses to a careful smaller model. That has happened many times."] },
    { h: "When this matters in your work", p: [
      "Whenever a model is suggested by size. Make a small table with total, active, memory at your bit width and context length. It takes ten minutes and saves long discussions.",
      "If a card doesn't give the active number, get it from the config file as above. The fields are usually called something like “num_experts” and “num_experts_per_tok”."] }],
  uses: [
    { h: "Buying hardware", p: "The total number decides how many GPUs you need, long before anyone talks about speed." },
    { h: "Estimating speed", p: "Divide memory bandwidth by the bytes of the active weights and you have an upper limit for tokens per second." }],
  cases: [C("Databricks", "DBRX has 132 billion parameters in total and 36 billion active, with 16 experts of which 4 run per token. Databricks compared it with the dense Llama 2 70B. Because fewer weights are active, DBRX could write up to twice as fast. Training models of this kind took about half as much computation as training dense ones of the same quality. For loading, though, the full 132 billion count, which is 264 GB at 16 bits.", "https://databricks.com/blog/introducing-dbrx-new-state-art-open-llm", "Databricks: Introducing DBRX")],
  research: [
    L("Mixtral of Experts", "https://arxiv.org/abs/2401.04088", "The model from the worked example, with all its sizes in one table."),
    L("OLMoE", "https://arxiv.org/abs/2409.02060", "Fully open, including data and code: 7B total, 1B active."),
    L("DeepSeek-V3", "https://arxiv.org/abs/2412.19437", "671B total and 37B active, a ratio of 18."),
    L("Towards Greater Leverage", "https://arxiv.org/abs/2507.17702", "Asks how large a dense model would have to be to match.")],
  links: [],
  cards: [
    Q("Which number decides if a model fits on your hardware?", "The total parameters, times the bytes per weight.", ["Total parameters", "Active parameters", "Number of experts", "Ratio of total to active"], ["total"]),
    Q("2 of 8 experts run. Why are more than 25% of the weights active?", "Attention, word tables and other shared parts always run.", ["Attention and word tables always run", "The router runs all the experts first", "Two layers share each expert", "Unused experts still cost compute"], ["attention|always|shared|embedding|table"]),
    Q("Why does Mixtral 8x7B have 47B and not 56B?", "The parts outside the experts exist only once.", ["Parts outside the experts exist once", "One of the experts is left out", "Its weights are stored in fewer bits", "Only the active experts are counted"], ["once|shared|attention|common"]),
    Q("120B total, 5B active, or a dense 8B: which writes faster for one user, if both fit?", "Probably the MoE, because it reads fewer weights per token.", ["The MoE, with fewer weights read", "The dense one, with fewer in total", "Both the same, as both fit", "The dense one, with no router"], ["moe|120|first|active"]),
    Q("What does a high ratio of total to active tell you?", "Much memory per unit of compute, so it pays off mainly with many users.", ["Much memory for each unit of compute", "Much compute for each unit of memory", "High quality on all tasks", "Low need for load balancing"], ["memory"]),
    Q("Does the number of experts change the cache for the conversation?", "No. It depends on the attention layers and the length of the text.", ["No, that depends on attention", "Yes, each expert has its own", "Yes, but only the active ones", "No, MoE models have no cache"], ["no|not"])],
  scenarios: [
    { q: "Two models are up for your server with 96 GB of GPU memory: A is dense with 70B, B is an MoE with 120B total and 5B active. Both would run in 4 bits. How do you compare them?",
      points: [P("Memory: A 35 GB, B 60 GB, so both fit", "35", "60", "both fit"), P("Speed: B reads far less per token", "faster", "less per token", "5b"), P("Room for context and users: A leaves more", "context", "cache", "room", "left"), P("Decide by a test on own tasks", "test", "own task", "our own")],
      model: "First the memory: A takes about 35 GB and B about 60 GB, so both fit. A leaves 61 GB for context and parallel users, B only 36 GB. Then speed: B reads about 2.5 GB per token and A 35 GB, so B will write many times faster. The sizes say little about quality, so I'd run both on 100 tasks of our own. I expect B to win for chat, if the quality is right, because people notice the speed. If we need very long documents with many users at once, I'd look closely at the cache first." },
    { q: "A supplier advertises its “400B model at the price of a 17B model”. Your purchasing department is thrilled. Which questions do you pass on to them?",
      points: [P("Price per token depends on the active part; hosting on the total", "stored", "total", "hosting", "own server", "active"), P("Is it for their API or to run ourselves?", "api", "ourselves", "who runs"), P("How does it do on our tasks compared with a smaller dense model?", "our task", "compare", "test"), P("Speed and price at our volume", "volume", "speed", "load")],
      model: "The sentence can be true and still mislead. The 17B are what's computed per token, the 400B what has to be stored. So the first question is who runs it. As an API with a price per token, it can really be cheap, because the supplier shares the memory between many customers. If we're supposed to run it ourselves, we need hardware for 400B. Then I'd ask for the price and speed at our volume, and for trial access. We'd test it on our own tasks against a good dense model of 20B to 30B." }]
});
POST("moe", 3, {
  id: "load-balancing", title: "Load balancing: no expert left behind", short: "Load balancing", rel: ["expert-routing", "kv-cache"],
  subs: ["The rich get richer", "The slowest sets the pace", "A penalty in the loss", "Nudging the scores", "Overflow", "Copies in service"],
  summary: "Left alone, a router sends everything to a few favourites. Training has to spread the work, and a running service has to deal with popular experts all over again.",
  intro: "In a new team, one person answers the first question well. So they get the second one too, get better at it, and after a month everything lands on their desk while the others look on. Routers do exactly that, only within a few hundred steps.",
  sections: [
    { h: "The rich get richer", p: [
      "At the start all experts are random. One of them happens to fit slightly better and gets more tokens. It learns from them and fits better still. The rest get no tokens and learn nothing. This is called **collapse**.",
      "In the end, you've paid for 64 experts and have 5 that work. The model behaves like a small dense one but takes up the memory of a large one."] },
    { h: "The slowest one sets the pace", p: [
      "There's a second cost. If experts sit on different GPUs, a layer is finished only when the **busiest** one is. All the others wait.",
      "Say 100 tokens go to 4 experts. Evenly spread, each has 25. If the split is 70, 10, 10 and 10, the step takes as long as 70. So it runs **2.8 times** slower, although the total work is the same."] },
    { h: "Solution one: a penalty in the loss", p: [
      "You add a small term to the training loss that grows when tokens or probabilities pile up on a few experts. The router then learns both: to choose well and to spread.",
      "The trouble is the weight of this term. Too small, and the favourites remain. Too large, and the router deals tokens out like playing cards, no matter who suits them. Quality suffers then."] },
    { h: "Solution two: nudging the scores", p: [
      "DeepSeek-V3 mostly does without the penalty. Each expert has a small number, a **bias**, that is added to its score, but only for **choosing**. If an expert was overloaded, its bias goes down a little after the step. If it had too little to do, the bias goes up.",
      "The mixing weights still use the original scores. So the balance is maintained without pulling the learning in another direction. Here's what this looks like with four experts:"],
      c: `import numpy as np
rng = np.random.default_rng(0)

liking = np.array([1.0, 0.0, 0.0, 0.0])      # everyone prefers expert 0
bias = np.zeros(4)
for step in range(301):
    scores = liking + rng.normal(size=(2000, 4))
    load = np.bincount((scores + bias).argmax(1), minlength=4) / 2000
    if step in (0, 50, 300):
        print(step, (100 * load).round())
    bias -= 0.02 * np.sign(load - 0.25)      # too busy: down, too idle: up`, a: [
      "At the start, expert 0 gets more than half the tokens. After 50 steps the shares are close together, and they stay near 25%."] },
    { h: "Overflow, and copies in service", p: [
      "Some systems give each expert a **capacity**, say 1.25 times the fair share. What goes beyond that is skipped, and the token passes through the layer unchanged. That keeps the timing even but costs some quality.",
      "Once in service, the load depends on what users write. If everyone asks about code, certain experts run hot. Then it helps to keep **copies** of the popular ones on further GPUs."] },
    { h: "What people get wrong", p: [
      "**“The load has to be perfectly even.”** Some differences are fine and even useful, since texts aren't evenly spread either. Only strong skew hurts.",
      "**“Once balanced in training, it stays balanced.”** Your users write differently from the training data. A Finnish law firm isn't the internet's average.",
      "**“Dead experts are just a waste.”** They also show that the router stopped trying things early on, which usually hurts the others as well."] },
    { h: "When this matters in your work", p: [
      "If you only use a finished model through an API, never. If you **fine-tune** one, always check the share of tokens per expert before and after. If it changes sharply, use a lower learning rate or freeze the router.",
      "If you run one on several GPUs, measure each GPU's load separately. An average of 60% can hide one at 100% that's holding up the rest."] }],
  uses: [
    { h: "Training on many GPUs", p: "An even load means that thousands of expensive chips aren't waiting for one." },
    { h: "Spotting changes", p: "A sudden shift in the load per expert can show that users are writing about something new." }],
  cases: [C("DeepSeek", "DeepSeek runs its V3 and R1 models with the experts spread over many machines: 32 GPUs per group for reading prompts and 144 for writing. To keep one popular expert from holding up a whole group, it makes 32 extra copies of heavily used experts. Load balancers watch the actual use and decide how requests, writing work and experts are distributed. In training, the same models used the small bias per expert described above.", "https://github.com/deepseek-ai/open-infra-index/blob/main/202502OpenSourceWeek/day_6_one_more_thing_deepseekV3R1_inference_system_overview.md", "DeepSeek: V3/R1 inference system")],
  research: [
    L("Auxiliary-Loss-Free Load Balancing", "https://arxiv.org/abs/2408.15664", "The method with the small bias in place of a penalty."),
    L("Switch Transformers", "https://arxiv.org/abs/2101.03961", "Uses the penalty and a capacity limit, and explains both simply."),
    L("Expert Choice Routing", "https://arxiv.org/abs/2202.09368", "Even load by design, because experts choose the tokens."),
    L("DeepSeek-V3", "https://arxiv.org/abs/2412.19437", "Shows how evenly the experts are used with the bias method in a very large model.")],
  links: [],
  cards: [
    Q("Why do a few experts take over without balancing?", "Those chosen early learn more, fit better and get chosen even more.", ["Early favourites learn more and win more", "The router can't score many experts", "Unused experts are deleted in training", "Small experts fill up with tokens first"], ["early|more|feedback|learn|favourite"]),
    Q("100 tokens go to 4 GPUs as 70, 10, 10, 10. How much slower than an even split?", "70 ÷ 25 = 2.8 times.", ["2.8 times", "1.4 times", "7 times", "Not slower at all"], ["2.8|2,8"]),
    Q("What goes wrong if the balancing penalty is too strong?", "Tokens get spread evenly whether or not the expert suits them, and quality drops.", ["Tokens go to experts that don't suit them", "A few experts receive all the tokens", "The model needs more memory", "The router stops working in service"], ["suit|quality|fit|wrong|regardless"]),
    Q("How does DeepSeek-V3's bias differ from a penalty?", "It only affects who's chosen, and leaves the loss and mixing weights alone.", ["It only affects the choice", "It only affects the mixing", "It only works in service", "It only applies to one expert"], ["choice|choos|chosen|selection|not the loss"]),
    Q("What happens to tokens above an expert's capacity?", "They skip the expert and pass through the layer unchanged.", ["They skip it and pass unchanged", "They wait for the next batch", "They are computed twice", "They are removed from the text"], ["skip|unchanged|pass|drop"]),
    Q("A model was balanced in training. Why can the load still be skewed in service?", "Real users write about other things than the training data did.", ["Users write differently from the training data", "The bias is reset at each start", "Balancing works only on one GPU", "Service uses a different router"], ["user|differ|topic|real|data"])],
  scenarios: [
    { q: "You've fine-tuned an MoE model on 3,000 legal texts. It's better at law, but much worse at everything else. The log shows that 3 of 64 experts now get 70% of the tokens. What happened, and what do you do?",
      points: [P("The router has collapsed onto a few experts", "collapse", "favourites", "router"), P("Small, uniform data and too high a learning rate", "learning rate", "small", "uniform", "narrow"), P("Freeze the router or lower the rate; keep balancing on", "freeze", "lower"), P("Mix in general texts and check the load while training", "mix", "general", "monitor", "watch")],
      model: "The router has collapsed. 3,000 similar texts sent nearly everything to the same experts, which learned from it and drew in even more. Other topics now end up there too, and the experts that used to handle them are hardly called. I'd go back to the original and freeze the router, use LoRA with a low learning rate, and mix in about 20% general texts. During training I'd watch the share per expert and a general test alongside the legal one, and stop as soon as either tips over." },
    { q: "Your MoE service on 16 GPUs only reaches half the expected speed. The dashboard says “average load 55%”. How do you look for the cause?",
      points: [P("Look at each GPU: one may be at 100%", "each gpu", "per gpu", "individual", "single"), P("Check which experts are popular with your users", "popular", "which expert", "share per expert"), P("Copy popular experts or spread them differently", "copy", "copies", "spread", "redistribute"), P("Also check the network between GPUs", "network", "communication")],
      model: "An average hides the problem. I'd look at each GPU separately and expect one or two near 100% while the others wait, because a layer is finished only when the busiest expert is. Then I'd count tokens per expert over a day of real traffic. If a few popular ones share a GPU, I'd place them on different ones and keep copies of the busiest. If the load turns out to be even, I'd check the network next, since tokens travel between GPUs in every layer. After each change I'd measure tokens per second again." }]
});
POST("moe", 4, {
  id: "what-experts-learn", title: "What experts actually learn", short: "What experts learn", rel: ["multi-head-attention", "load-balancing"],
  subs: ["How you find out", "Patterns, not subjects", "Finer with more experts", "Super experts", "Can you remove some?", "Is that explainable?"],
  summary: "Open up an MoE model and you won't find a chemist or a poet. You'll find experts for indentation, for ends of words, and for things that have no name.",
  intro: "The word “expert” may be the most misleading name in the field. It makes you think of professors. If you look inside, you meet someone who handles closing brackets, someone for verbs in the past tense, and many whose job nobody can put into words.",
  sections: [
    { h: "How you find out", p: [
      "The router's choices can be logged. You send thousands of texts through the model, note which expert each token went to in each layer, and compare the shares by topic, language or kind of word.",
      "If experts were specialists by subject, biology papers would look very different from philosophy ones. That's just what researchers looked for."] },
    { h: "Patterns, not subjects", p: [
      "For Mixtral they found hardly any difference between biology, philosophy and medicine. What did stand out was **form**. The word “self” in Python code often went to the same expert, and so did the spaces that indent code. Neighbouring tokens also liked to go to the same one.",
      "This makes sense. The router sees a vector for **one token**, not the subject of the text. What's strongest in that vector is often what kind of token it is."] },
    { h: "A worked example", p: [
      "Imagine you count 1,000 tokens for one layer with 4 experts. Of 200 punctuation marks, 140 go to expert 3. That's 70%, where 25% would be chance. Of 300 tokens from medical texts, 84 go there, or 28%.",
      "So expert 3 has a clear liking for punctuation (2.8 times chance) and none for medicine (1.1 times). This number, share divided by chance, is the simplest test for specialisation. Watch out for overlaps, since medical texts contain punctuation too."],
      c: `def lift(to_expert, tokens, experts=4):
    return round(to_expert / tokens * experts, 1)     # 1.0 means no preference

print(lift(140, 200), lift(84, 300))   # 2.8 1.1` },
    { h: "Newer models: a bit more, but still no departments", p: [
      "With many small experts, specialisation becomes finer. In OLMoE, for instance, researchers found experts that react strongly to particular kinds of text, more than in Mixtral.",
      "Even so, a study from 2026 argues that routing mostly follows the **geometry** of the vectors: what lies close together goes to the same place. If this matches a topic at times, then it's because texts on that topic lie close together, not because an expert has studied it."] },
    { h: "Some matter much more than others", p: [
      "In Qwen3-30B-A3B, researchers removed 3 of 6,144 experts and the model produced nothing but repetitive, empty text. They call these **super experts**. They don't hold special knowledge. They create very large values that later layers rely on.",
      "On the other hand, much can go. The REAP method removed half the experts from very large models, and on code tasks they lost no more than 2%. So it all depends on **which** ones, and you only find that out by measuring."] },
    { h: "What people get wrong", p: [
      "**“I'll keep only the experts for my subject.”** They don't exist in that form. Methods for removing experts measure how much each contributes on many texts.",
      "**“If the same expert reacts, the model sees them as the same.”** One expert does many different jobs. A shared expert says little.",
      "**“Then the name is wrong.”** Historically it isn't. In the 1990s, experts really were separate networks for separate parts of a problem. The name stayed when they moved inside the layers."] },
    { h: "When this matters in your work", p: [
      "As an antidote to nice stories. If someone explains a mistake with “the wrong expert was used”, ask for the measurement. Usually there isn't one.",
      "It's useful in practice when you want to **shrink** a model. Measure the use on your own texts, remove step by step and test after each step, including things outside your own field."] }],
  uses: [
    { h: "Smaller models", p: "Experts that contribute little on many texts can be removed, which directly saves memory." },
    { h: "Looking inside", p: "Routing is one of the few decisions in a model that you can read directly, so it's a good starting point for research." }],
  cases: [C("Mistral AI", "When Mistral released Mixtral, the team examined its own model. They sent text from different fields through it and counted which experts were chosen. To their surprise, there were no clear patterns by topic. ArXiv papers, biology and philosophy looked much the same, and only maths differed slightly. Syntax was a different matter. The word “self” in Python and the indentation of code often went to the same expert. The paper prints texts coloured by expert, which makes it easy to see.", "https://arxiv.org/abs/2401.04088", "Mistral AI: Mixtral of Experts")],
  research: [
    L("Mixtral of Experts", "https://arxiv.org/abs/2401.04088", "The routing analysis with coloured examples."),
    L("The Myth of Expert Specialization in MoEs", "https://arxiv.org/abs/2604.09780", "Argues that routing follows geometry and not knowledge of a field."),
    L("Unveiling Super Experts", "https://arxiv.org/abs/2507.23279", "Three experts out of 6,144 that the model can't do without."),
    L("REAP the Experts", "https://arxiv.org/abs/2510.13999", "How to find the experts you can do without.")],
  links: [],
  cards: [
    Q("What do experts in Mixtral mostly specialise in?", "Form, such as kinds of token, code indentation and syntax.", ["Form, such as kinds of token", "Subjects, such as medicine", "Tasks, such as translation", "Users, such as beginners"], ["form|syntax|token|punct|pattern|indent"]),
    Q("Why would it be odd if the router sorted by subject?", "It sees one token's vector and not the subject of the whole text.", ["It sees one token's vector at a time", "It's fixed before training begins", "It has no weights of its own", "It only runs in the last layer"], ["one token|token|vector|single"]),
    Q("An expert gets 28% of medical tokens. There are 4 experts. What does that tell you?", "Almost nothing, because chance alone would give 25%.", ["Little, since chance gives 25%", "It's the medical expert", "It's overloaded and needs a copy", "Medicine makes up 28% of the data"], ["chance|25|little|nothing"]),
    Q("What are super experts?", "A handful whose removal makes the whole model collapse.", ["A few whose removal breaks the model", "Those with the broadest knowledge", "Those that run for every token", "The largest experts in the model"], ["remov|break|collapse|crucial|few"]),
    Q("How can one study remove half the experts while in another 3 are enough to break a model?", "It depends on which ones. You have to measure what each contributes.", ["It depends on which ones go", "One of the studies must be wrong", "Only dense models can break", "Larger models have no experts to spare"], ["which|contribut|measure|depends"]),
    Q("What does the 2026 study say routing mostly follows?", "The geometry of the vectors: what lies close together goes to the same expert.", ["How close vectors lie to each other", "The order in the training data", "Labels given by the developers", "The length of the text"], ["geometry|close|near|similar|vector"])],
  scenarios: [
    { q: "At a conference, someone presents a “medical MoE”: they removed all experts except those most often used on medical texts, and it's a third of the size. Which questions do you ask?",
      points: [P("Compare with random or general selection of the same size", "random", "baseline", "general"), P("Share compared with chance, not just the raw use", "chance", "lift", "share"), P("Test outside the usual cases and general language", "outside", "general", "language", "unusual"), P("Compare with a small dense or fine-tuned model", "dense", "small model", "fine-tuned")],
      model: "I'd first ask for a fair comparison: how good is a version that keeps the same number of experts chosen on general texts, or at random? If it's just as good, “medical” means nothing here. Then I'd want to see how much more often the experts were used than chance would suggest. Third, I'd ask for tests outside the selection texts: patient letters full of typos, other languages, plain arithmetic. And finally, how it does against a dense model of the same size fine-tuned on medicine. That's the real competitor." },
    { q: "Your MoE model needs 90 GB, and your server has 64 GB. A colleague suggests removing a third of the experts. How would you go about it?",
      points: [P("Try fewer bits first, as it's easier", "bits", "quantiz"), P("Measure each expert's contribution on varied texts", "measure", "contribut", "varied"), P("Protect the crucial few", "crucial", "super", "few", "protect"), P("Remove step by step and test broadly", "step by step", "step", "test")],
      model: "I'd first check if fewer bits will do. From 8 to 5 bits, 90 GB becomes about 56 GB, and that's done in an hour. If we're already at 4 bits, removing experts is worth a try. I'd use a published method that measures each expert's contribution on varied texts from our real use, not just how often it's chosen. A few rarely used experts can be crucial, so they need protection. Then I'd remove 10%, test, and carry on, always with a test of general skills. If it drops by more than 2 points, I stop and look for a smaller model." }]
});
POST("moe", 5, {
  id: "when-dense-is-better", title: "When a dense model is the better choice", short: "When dense wins", rel: ["compute-vs-memory", "distil-or-quantize"],
  subs: ["Memory is tight", "Few users", "Fine-tuning", "Predictable timing", "The case for MoE", "A short checklist"],
  summary: "MoE dominates among the very large models. But on a phone, on a single GPU, or when you want to fine-tune, a plain dense model is often faster to set up, cheaper and just as good.",
  intro: "A lorry carries more per litre of fuel than a car. Nobody takes one to the bakery, though. MoE is the lorry: unbeatable when it's full, and awkward for everyday errands.",
  sections: [
    { h: "When memory is the limit", p: [
      "On phones, laptops and single graphics cards you run out of memory before you run out of arithmetic. A dense model uses **every** stored byte for **every** token. For each gigabyte, that usually gives you the most quality.",
      "An MoE model with 30B total and 3B active needs 15 GB in 4 bits. For the same 15 GB you get a dense 30B model. That one is around ten times slower, but usually better. Which matters more to you depends on the task."] },
    { h: "A worked example", p: [
      "A graphics card has 24 GB and reads 1,000 GB per second. Three candidates in 4 bits: dense 8B at 4 GB, dense 30B at 15 GB, and MoE 30B with 3B active at 15 GB in memory but 1.5 GB per token.",
      "The upper limit for one user is bandwidth divided by bytes read: 250, 67 and 667 tokens per second. People read about 5 to 10 tokens per second. So if someone's just reading along, 67 is plenty, and you can take the better model. For an agent that writes thousands of tokens unseen, the MoE wins."],
      c: `bandwidth = 1000                      # GB per second
models = {"dense 8B": (8, 8), "dense 30B": (30, 30), "MoE 30B/3B": (30, 3)}

for name, (total, active) in models.items():
    memory, read = total * 0.5, active * 0.5      # half a byte per weight
    print(f"{name:11} {memory:4.0f} GB  {bandwidth / read:4.0f} tokens/s at most")` },
    { h: "When only a few people use it", p: [
      "The advantage of MoE comes from full batches. An internal tool with ten users never fills them. The memory is rented all the same.",
      "Dense models also run almost anywhere: every tool supports them, they split simply over several GPUs, and the number of things that can go wrong is smaller."] },
    { h: "When you want to fine-tune", p: [
      "In an MoE model, small datasets reach only some of the experts, and the router can lose its balance. It works, but needs more experience, more monitoring and more memory during training.",
      "For a dense 8B model there are thousands of recipes. If you're planning several adapters for different tasks, that's an argument in itself."] },
    { h: "When timing has to be predictable", p: [
      "A dense layer always takes the same time. In an MoE model it depends on which experts the current batch wants. On average it's fast, with outliers now and then.",
      "For a chat no one notices. For a voice assistant or a machine that has to react within 50 ms, a steady time can be worth more than a good average."] },
    { h: "What people get wrong", p: [
      "**“All leading models are MoE, so I need one.”** Those run in data centres with millions of users. Copying their design doesn't copy their situation.",
      "**“Dense is outdated.”** Good small models are still released in dense form, and they keep getting better.",
      "**“MoE never makes sense at home.”** It does if you have plenty of ordinary RAM and little graphics memory. The few active experts are read quickly enough even there."] },
    { h: "When this matters in your work", p: [
      "Four questions will settle most cases. Does the MoE's **total** size fit into memory? Do you have **many** requests at once? Do you want to use it **as it is**? Are you fine with small variations in speed?",
      "If you answer yes four times, take the MoE. With two or more no's, start with a dense model. And if you only use an API, the design isn't your concern. Compare quality, price and speed."] }],
  uses: [
    { h: "Phones and cars", p: "Little memory, a single user and fixed time limits: everything speaks for a dense model." },
    { h: "Many small special models", p: "One dense base with a separate adapter for each task is easy to train and to look after." }],
  cases: [C("Apple", "Apple uses both, each where it fits. On the iPhone, a dense model with about 3 billion parameters runs, trained to work at only 2 bits per weight. There memory is scarce and there's one user. On Apple's servers there's a mixture-of-experts model, compressed to about 3.6 bits. There many people share the hardware, so the experts are kept busy. Apple describes both in the same report, which makes it a rare direct comparison of the two situations.", "https://machinelearning.apple.com/research/apple-foundation-models-2025-updates", "Apple: Foundation model updates 2025")],
  research: [
    L("Joint MoE Scaling Laws", "https://arxiv.org/abs/2502.05172", "Compares both kinds under a memory limit, and finds MoE better more often than expected."),
    L("OLMoE", "https://arxiv.org/abs/2409.02060", "Shows that a small MoE model can hold its own against dense ones."),
    L("Gemma 2", "https://arxiv.org/abs/2408.00118", "Dense models that fit on one GPU, built with distillation."),
    L("A Closer Look into Mixture-of-Experts", "https://arxiv.org/abs/2406.18219", "Looks inside MoE models to see what the design really brings.")],
  links: [],
  cards: [
    Q("Why does a dense model usually give more quality per gigabyte?", "Every stored weight works on every token.", ["Every weight works on every token", "Its weights are more exact", "It needs no attention layers", "It's always trained on more data"], ["every|all"]),
    Q("A card reads 1,000 GB/s. A dense model has 15 GB. What's the limit for one user?", "1,000 ÷ 15 is about 67 tokens per second.", ["About 67 tokens per second", "About 667 tokens per second", "About 15 tokens per second", "About 250 tokens per second"], ["67|66"]),
    Q("When does the MoE's speed advantage matter most for a single user?", "When a lot of text is written that nobody reads along with, as in agents.", ["When agents write a lot unseen", "When someone reads along in a chat", "When answers have only a few words", "When memory is nearly full"], ["agent|unseen|long|lot"]),
    Q("Why is fine-tuning trickier with MoE?", "Little data reaches only some experts, and the router can lose its balance.", ["Few experts get data, and routing can tip", "Experts can't be changed after training", "It needs labels for each expert", "LoRA works only with dense models"], ["router|routing|balance|some experts|few experts"]),
    Q("Which application needs steady timing more than a high average?", "One with a hard time limit, such as a voice assistant or a machine.", ["A machine that must react in 50 ms", "A nightly summary of documents", "A chat that someone reads along", "A search through an archive"], ["voice|machine|real-time|limit|react"]),
    Q("In which home setup does an MoE model make sense?", "With lots of ordinary RAM and little graphics memory.", ["Much RAM, little graphics memory", "Little RAM, much graphics memory", "Little of both", "Any, as MoE saves memory"], ["ram|ordinary|system memory"])],
  scenarios: [
    { q: "You're choosing a model for a warehouse robot that takes voice commands. It has 16 GB of memory, no internet, and has to answer in half a second. Dense or MoE?",
      points: [P("Memory is tight and there's one user, so dense", "dense"), P("Steady response time matters", "steady", "predictable", "time"), P("Small model, fine-tuned on the commands", "fine-tun", "commands", "small"), P("Test in real noise and with a fallback", "noise", "real", "fallback", "ask again")],
      model: "Dense. There's one user, little memory and a fixed time limit, and an MoE model helps with none of those. I'd take a dense model of 3B to 8B in 4 bits, which is 2 to 4 GB, so there's room for speech recognition as well. I'd fine-tune it on several hundred typical commands, since the range of tasks is narrow and dense models are easy to train. Answers should be short, so that half a second is enough. Then I'd test on site with forklift noise, and have the robot ask again when it's unsure." },
    { q: "Your company offers a chat to 200,000 customers and runs a dense 70B model. Costs are rising. Someone suggests an MoE model with 200B total and 20B active. What do you examine?",
      points: [P("Many simultaneous users fill the batches, a good fit", "many", "batches", "good fit", "users"), P("Memory rises: 100 GB in place of 35 GB in 4 bits", "memory", "100", "more gpus"), P("Compare quality on own chats", "quality", "own", "compare"), P("Measure cost per request under real load, then move gradually", "real load", "per request", "gradual", "pilot")],
      model: "This is the situation MoE was made for: many customers at once, so full batches. Per token it would compute less than a third of what we do now. In exchange the weights need about 100 GB in 4 bits, up from 35 GB, so each copy needs more GPUs. I'd check three things. Is the quality on 500 real chats at least as good? What does a request cost at real load, measured on rented hardware and not calculated? And do our adapters work with it? If all is well, I'd move 5% of the traffic first and watch the slowest answers." }]
});
