/* Optional posts on each subtopic of the Quantization lesson. */
POST("quantization", 0, {
  id: "memory-arithmetic", title: "Memory arithmetic: will this model fit?", short: "Memory arithmetic", rel: ["cached-keys-values", "memory-bandwidth"],
  subs: ["Bits to bytes", "The hidden extra", "Weights aren't all", "A fit in one line", "Reading model names", "Room for growth"],
  summary: "Billions of parameters times bits, divided by 8, gives the gigabytes for the weights. Add the cache and some working space, and you know if a model will run on your machine.",
  intro: "“Can we run this ourselves?” The question comes up in nearly every AI project, and the answer usually takes a week and three meetings. It could take a minute. All you need is one multiplication, one division and the honesty to include the things people like to forget.",
  sections: [
    { h: "The basic sum", p: [
      "A model consists of parameters, which are just numbers. Each takes up a certain number of bits, and 8 bits are a byte. So with **billions of parameters × bits ÷ 8**, you get gigabytes directly.",
      "At 16 bits, that's two bytes: 8 billion parameters make 16 GB. At 8 bits it's 8 GB, at 4 bits 4 GB. Remember the middle one: at 8 bits, billions and gigabytes are the same number. From there you double or halve."],
      f: "GB for the weights = billions of parameters × bits ÷ 8" },
    { h: "The hidden extra", p: [
      "“4 bits” is rarely quite 4 bits. Weights are quantized in small groups, and each group needs its own scale. If 32 weights share one scale of 16 bits, that's an extra half bit each. So you really have **4.5 bits** per weight.",
      "It doesn't sound like much. For a 70B model, though, it's 39 GB and not 35, and on a card with 40 GB, that's the difference between just fitting and not at all."] },
    { h: "Weights aren't everything", p: [
      "Two more things need room. The **KV cache** grows with every token of every user. And the software needs **working space** for intermediate results, usually one to two gigabytes.",
      "Some memory also belongs to the system. On a laptop whose memory is shared by processor and graphics, don't plan on more than about 70% for the model."],
      c: `def weights_gb(billions, bits, group=32, scale_bits=16):
    extra = scale_bits / group if bits < 16 else 0
    return billions * (bits + extra) / 8

def chats_that_fit(card_gb, billions, bits, tokens, kib_per_token=128, working_gb=1.5):
    left = card_gb - weights_gb(billions, bits) - working_gb
    return max(0, int(left / (tokens * kib_per_token * 1024 / 1e9)))

for bits in (16, 8, 4):
    print(f"8B in {bits:2} bits: {weights_gb(8, bits):4.1f} GB, "
          f"{chats_that_fit(24, 8, bits, 8192)} chats of 8,192 tokens on a 24 GB card")
print(f"70B in 4 bits: {weights_gb(70, 4):.1f} GB")` },
    { h: "A worked example", p: [
      "An 8B model is meant to run on a card with 24 GB, for chats of 8,192 tokens. At 128 KiB per token, that's 1.07 GB each. In 16 bits, the weights take 16 GB. After 1.5 GB of working space, 6.5 GB are left: **6 chats**.",
      "In 4 bits, the weights take 4.5 GB, and 18 GB are left: **16 chats**. So quantizing doesn't only make the model smaller. It nearly triples the number of people you can serve. In many cases, this is the real reason to do it."] },
    { h: "Reading names", p: [
      "“8B” means 8 billion parameters. “70B-Instruct-FP8” is 70 billion in 8 bits, so about 70 GB. “Q4_K_M” is a common 4-bit mixture for laptops, which really takes close to 5 bits, because some sensitive parts are kept finer.",
      "With mixture-of-experts models there are two numbers: total and active. For **memory**, the total counts, because all experts have to be there. For **speed**, the active ones count."] },
    { h: "What people get wrong", p: [
      "**“The file is 16 GB and the card has 16 GB, so it fits.”** Then there's no room for a single token of conversation.",
      "**“If it doesn't fit, part of it can go into normal memory.”** It works, but it's often ten times slower, since that part has to be fetched through a narrow connection for every word.",
      "**“For training we need the same memory.”** Much more. Normal training stores several extra numbers for each weight. Count on roughly four to eight times as much."] },
    { h: "When this matters in your work", p: [
      "Before each talk about hardware. Take the model's name, the intended number of users and the length of a typical conversation. With the sum above, you're close enough for any first decision.",
      "Plan for growth. Conversations get longer, not shorter, once people find out what's possible. A buffer of 20% to 30% saves you the next round of buying."] }],
  uses: [
    { h: "Choosing a graphics card", p: "Work out the total for your model, users and chat length first. Then look at prices." },
    { h: "Models on a laptop", p: "With 16 GB of shared memory, about 11 GB are usable. A 14B model in 4 bits fits, just about." }],
  cases: [C("OpenAI", "OpenAI's open model gpt-oss-120b shows how a model is built to fit a limit. It has 117 billion parameters. At 16 bits that would be about 234 GB. OpenAI stores the expert weights in a 4-bit format called MXFP4, so the whole model runs on a single card with 80 GB. Its smaller brother with 21 billion parameters manages with 16 GB. For speed, only 5.1 and 3.6 billion parameters are active per token.", "https://huggingface.co/openai/gpt-oss-120b", "OpenAI: gpt-oss-120b model card")],
  research: [
    L("QLoRA", "https://arxiv.org/abs/2305.14314", "Made it possible to fine-tune a 65B model on one card with 48 GB."),
    L("PagedAttention and vLLM", "https://arxiv.org/abs/2309.06180", "Why the cache matters as much as the weights in planning."),
    L("A Survey of Low-bit Large Language Models", "https://arxiv.org/abs/2409.16694", "An overview of formats, methods and software."),
    L("Post Training Quantization with Microscaling Formats", "https://arxiv.org/abs/2405.07135", "On the family of formats that MXFP4 belongs to.")],
  links: [],
  cards: [
    Q("How do you get the gigabytes for the weights?", "Billions of parameters times bits, divided by 8.", ["Billions of parameters × bits ÷ 8", "Billions of parameters × bits", "Billions of parameters ÷ bits × 8", "Billions of parameters × layers ÷ 8"], ["bits", "8|eight"]),
    Q("How large is a 13B model at 8 bits, roughly?", "13 GB, because 8 bits are one byte.", ["13 GB", "26 GB", "6.5 GB", "104 GB"], ["13"]),
    Q("Why does a “4-bit” model take about 4.5 bits per weight?", "Each small group of weights stores its own scale as well.", ["Each group also stores its scale", "The first layer is stored twice", "Each weight has a checksum", "The file includes the tokenizer"], ["scale|group"]),
    Q("What needs memory besides the weights?", "The KV cache and working space for the software.", ["The KV cache and working space", "The training data and the test set", "A second copy of all the weights", "The prompts of all past users"], ["cache|kv", "work|overhead|space|buffer|system"]),
    Q("An MoE model has 117B total and 5.1B active parameters. Which number decides if it fits?", "The total, because all experts have to be in memory.", ["The total", "The active ones", "The average of both", "The difference"], ["total|117|all"]),
    Q("What's the catch when part of a model goes into the computer's normal memory?", "It gets far slower, because that part is fetched through a narrow link for each word.", ["It runs much more slowly", "Its answers become less exact", "It can no longer be quantized", "It loses its longest contexts"], ["slow"])],
  scenarios: [
    { q: "A tax office wants a local chatbot on a server with one card of 48 GB. The model has 32 billion parameters. Up to 10 people will use it at once, with about 6,000 tokens each. The cache takes about 200 KB per token. Does it work, and in what form?",
      points: [P("At 16 bits, 64 GB: doesn't fit", "64", "16 bits"), P("At 8 bits about 34 GB: too little left for the cache", "34", "32 gb", "8 bits"), P("At 4 bits about 18 GB, plus 12 GB of cache: fits", "18", "12 gb"), P("Leave a buffer and test quality in 4 bits", "buffer", "test", "check")],
      model: "I'll add it up. The cache needs 6,000 × 200 KB = 1.2 GB per person, so 12 GB for ten. At 16 bits, the weights have 64 GB and don't fit at all. At 8 bits it's about 34 GB. With the cache and working space, that's just under 48, with no buffer. At 4 bits it's 18 GB, so about 32 in total, and a third stays free for longer chats. I'd take 4 bits and first test on 200 real questions whether the quality is good enough." },
    { q: "A colleague bought a PC with 64 GB of normal memory and a graphics card with 12 GB. A 70B model in 4 bits “runs”, but at one word a second. What's going on, and what do you recommend?",
      points: [P("39 GB don't fit into 12 GB, so most sits in slow memory", "39", "doesn't fit", "slow", "normal memory"), P("The speed is set by that slow memory", "bandwidth", "slow part", "fetched", "speed"), P("A model that fits on the card completely", "fits", "12 gb", "8b", "14b"), P("Leave room for the cache", "cache", "room")],
      model: "The model has about 39 GB, and the card holds 12. So two thirds sit in normal memory and have to be fetched from there for each word. That slow part sets the pace. I'd choose a model that fits on the card completely, with room for the cache: 14B in 4 bits is about 8 GB. It'll run 20 to 50 times faster. For most tasks, a quick model of that size is more useful than a large one that you have to wait for." }]
});
POST("quantization", 1, {
  id: "outliers", title: "Outliers: when one number spoils the rest", short: "Outliers", rel: ["scaled-dot-product"],
  subs: ["The stretched scale", "Small groups", "Outliers in activations", "Set them apart", "Shift the load", "Rotate"],
  summary: "A single very large value stretches the scale so far that the normal ones round to zero. Good methods group, set apart, shift or rotate to prevent that.",
  intro: "Picture a class photo in which one child is as tall as a church tower. If everyone has to be in the picture, the others become dots. Rounding numbers has the same problem. The tall child is an outlier, and language models have plenty of them, of all places where they matter most.",
  sections: [
    { h: "How one value ruins the scale", p: [
      "With 4 bits, you have the whole numbers from −7 to 7. The scale is chosen so that the largest value just fits. If the weights lie between −0.3 and 0.3, a step is about 0.04. Fine enough.",
      "Now add one weight of 3.0. The step becomes 0.43. Everything between −0.21 and 0.21 rounds to zero, and that's nearly all of them. You haven't stored the weights less exactly. You've deleted them."] },
    { h: "First cure: small groups", p: [
      "Give each group of 32 or 128 weights its own scale. Then the outlier only spoils its own neighbours. The other groups stay fine. This is the main reason why 4-bit weights work at all today, and why “4 bits” really means about 4.5."],
      c: `import numpy as np
rng = np.random.default_rng(0)
w = rng.normal(0, 0.1, 1024); w[100] = 3.0                     # one giant among 1,024

def quantize(x, group):
    x = x.reshape(-1, group)
    scale = np.abs(x).max(1, keepdims=True) / 7
    return (np.round(x / scale) * scale).ravel()

normal = np.arange(1024) != 100
for group in (1024, 128, 32):
    q = quantize(w, group)
    print(f"groups of {group:4}: {np.mean(q[normal] == 0):4.0%} of normal weights became zero, "
          f"average error {np.abs(q - w)[normal].mean():.3f}")` },
    { h: "Harder: outliers in the data stream", p: [
      "Weights are fixed, so you can look at them in peace. **Activations**, the numbers that flow through the model, are different for each sentence. And they contain far worse outliers: a few channels with values up to a hundred times larger than the rest, or more.",
      "They're no accident. The same few channels stand out for nearly every input, often at the first token. The model uses them as a kind of fixed point. If you cut them off or round them roughly, the text turns to nonsense."] },
    { h: "Second cure: set them apart", p: [
      "**LLM.int8()** was the first method to make 8 bits work for very large models. It calculates 99.9% of the values in 8 bits and the few outliers in 16 bits on the side. Then it adds both together.",
      "The quality stays the same, but the detour costs time. It saves memory more than it saves seconds."] },
    { h: "Third cure: shift the load", p: [
      "**SmoothQuant** uses a simple trick. If you divide a channel of the activations by 10 and multiply the matching weights by 10, the result is the same. The outlier has moved from the place where it hurts to one that can bear it.",
      "In numbers: 60 × 0.02 = 1.2. After the shift, it's 6 × 0.2 = 1.2. The activation has lost its spike, and the weight is still harmless. No detour, so it's fast as well."] },
    { h: "Fourth cure: rotate", p: [
      "If you mix all channels with a rotation, a single peak spreads evenly across all of them. The church tower becomes a slight rise in the ground. As a rotation can be undone, the model still calculates the same.",
      "Methods such as **SpinQuant** learn the best rotation. That makes 4 bits possible even for activations, where the other cures reach their limits."] },
    { h: "What people get wrong", p: [
      "**“Just cut off the outliers.”** With weights, cutting a little can help. With activations, you often remove exactly what the model needs.",
      "**“A few numbers out of billions can't matter.”** Researchers found models in which changing a **single** weight was enough to destroy the ability to write sensible text. They called it a super weight.",
      "**“All layers are alike.”** The first and last ones are often more sensitive. Many recipes leave them at higher precision."] },
    { h: "When this matters in your work", p: [
      "You'll hardly ever build such a method yourself. But the terms are on every model page: AWQ, SmoothQuant, group size 32. Now you know what they're fighting against.",
      "And if a quantized model produces rubbish, you know where to look: group size, the first and last layers, and whether the activations were quantized too."] }],
  uses: [
    { h: "Choosing a ready-made version", p: "Look for small groups and untouched first and last layers. That says more than the number of bits." },
    { h: "Finding faults", p: "If a model breaks down after quantization, keep the layers at 16 bits one at a time to find the sensitive one." }],
  cases: [C("Hugging Face", "Hugging Face brought the first practical method for 8-bit language models into its widely used software in 2022. Values above a limit are treated as outliers and calculated in 16 bits, all others in 8. With it, the BLOOM model with 176 billion parameters needed four large GPUs and not eight. Accuracy stayed the same within the margin of error. The price was time: the detour for the outliers made it about 15% to 23% slower.", "https://huggingface.co/blog/hf-bitsandbytes-integration", "Hugging Face: 8-bit matrix multiplication for transformers at scale")],
  research: [
    L("LLM.int8()", "https://arxiv.org/abs/2208.07339", "Found the outliers in large models and calculates them separately in 16 bits."),
    L("SmoothQuant", "https://arxiv.org/abs/2211.10438", "Shifts the outliers from the activations to the weights."),
    L("SpinQuant", "https://arxiv.org/abs/2405.16406", "Learns rotations that spread the outliers."),
    L("Massive Activations in Large Language Models", "https://arxiv.org/abs/2402.17762", "Shows where the extreme values sit and that the model needs them."),
    L("The Super Weight in Large Language Models", "https://arxiv.org/abs/2411.07191", "One single weight can decide whether a model works.")],
  links: [],
  cards: [
    Q("Why does one outlier harm all the other weights in its group?", "It stretches the scale, so the normal values round to zero.", ["It stretches the scale, so the others round to zero", "It adds its error to each of the other weights", "It takes memory away from the other weights", "It changes the order in which they are read"], ["scale|step|stretch", "zero|round|vanish"]),
    Q("How do small groups help?", "Each has its own scale, so an outlier only affects its neighbours.", ["An outlier only harms its own group", "They make the outliers smaller", "They can be calculated in parallel", "They remove the need for a scale"], ["own|only|group|neighbour|local"]),
    Q("What does SmoothQuant do?", "It divides large activations and multiplies the matching weights, so the result stays the same.", ["It shifts outliers from activations to weights", "It cuts off all values above a fixed limit", "It trains the model again without outliers", "It stores all outliers in a separate file"], ["shift|move|divide|weights"]),
    Q("What does LLM.int8() do with outliers?", "It calculates them separately in 16 bits and the rest in 8.", ["Calculates them separately in 16 bits", "Rounds them to the nearest normal value", "Spreads them over all the channels", "Leaves them out of the calculation"], ["separate|16|side|apart"]),
    Q("Why are activations harder than weights?", "They change with every input and contain more extreme outliers.", ["They change with every input", "They're stored on the hard disk", "They consist of whole numbers", "They can't be negative"], ["change|input|differ|extreme"]),
    Q("What does a rotation do to an outlier?", "It spreads one peak over all channels, and it can be undone.", ["It spreads the peak over all channels", "It moves the peak to the last layer", "It turns the peak into a negative one", "It removes the peak for good"], ["spread|mix|distribut|even"])],
  scenarios: [
    { q: "You quantized your fine-tuned model to 8 bits, weights and activations. Short questions work. With long inputs, it sometimes repeats a single word endlessly. The 16-bit version doesn't. How do you look for the cause?",
      points: [P("Suspect outliers in the activations", "outlier", "activation"), P("Test with only the weights quantized", "only the weights", "weights only", "leave the activations"), P("Put single layers back to 16 bits to find the sensitive ones", "layer", "one by one", "16 bits"), P("Calibrate with long, real inputs", "calibrat", "long", "real")],
      model: "I suspect outliers in the activations. Probably the scales were set with short texts, and long inputs go beyond them. First test: quantize only the weights and leave the activations at 16 bits. If the error disappears, I know which half it is. Then I'd put layers back to 16 bits one by one, starting with the first and last, until I find the sensitive ones. After that I'd calibrate again with long, real inputs and use a method such as SmoothQuant." },
    { q: "On a model page, you find two 4-bit versions of the same model. A: “one scale per matrix”, 35 GB. B: “group size 32, last layer in 16 bits”, 40 GB. A colleague wants A because it's smaller. What do you say?",
      points: [P("With one scale per matrix, a single outlier ruins many weights", "outlier", "one scale", "whole matrix"), P("The 5 GB more buy much better quality", "5 gb", "quality", "worth"), P("Test both on your own tasks", "test", "own", "compare"), P("Check whether B fits, including the cache", "fits", "cache", "memory")],
      model: "I'd take B. With one scale for a whole matrix, a single outlier is enough to round thousands of normal weights to zero. Groups of 32 limit the damage, and the last layer is known to be sensitive. For that, 5 GB more is a good price. I'd check that it still fits on our card with room for the cache. To convince my colleague, I'd run both on 100 of our own test cases. That usually settles it." }]
});
POST("quantization", 2, {
  id: "ptq-and-qat", title: "PTQ and QAT: rounding after or during training", short: "PTQ and QAT", rel: ["soft-labels"],
  subs: ["Rounding at the end", "Making up for errors", "Calibration data", "Practising with rounding", "The gradient trick", "Which one when"],
  summary: "PTQ rounds a finished model in minutes to hours. QAT lets the model feel the rounding while it trains, so that it adapts. That costs more and pays off at few bits.",
  intro: "You're giving a speech in a small room, but the stage is much smaller than the one you rehearsed on. You can either adjust on the spot or practise on a stage of the right size beforehand. The first is quick and often good enough. The second pays off when it gets really tight.",
  sections: [
    { h: "PTQ: adjusting on the spot", p: [
      "With **post-training quantization**, you take a finished model and round its weights. The simplest version rounds each one on its own to the nearest step. At 8 bits, that's usually fine.",
      "At 4 bits, the errors add up. Each one is small, but a layer sums up thousands of products, and small errors in the same direction become a large one."] },
    { h: "Making up for errors", p: [
      "The method **GPTQ** is cleverer. It rounds one weight after another and changes the ones that haven't been rounded yet so that they make up for the error. If one was rounded up a little, its neighbours go down a little. In the end, each weight is less exact, but the result of the layer is much closer.",
      "**AWQ** takes a different route. It looks for the roughly 1% of weights that matter most, judged by the data that flows through them, and protects them."],
      c: `import numpy as np
rng = np.random.default_rng(3)

def trial():
    X = rng.normal(size=(300, 1)) + 0.5 * rng.normal(size=(300, 16))   # inputs that resemble each other
    w = rng.normal(size=16); y = X @ w
    step = np.abs(w).max() / 7                                         # 4 bits
    rnd = lambda v: np.round(v / step) * step
    careful = w.copy()
    for i in range(16):                                                # round one, the rest makes up for it
        careful[i] = rnd(careful[i])
        left = y - X[:, :i + 1] @ careful[:i + 1]
        if i < 15:
            careful[i + 1:] = np.linalg.lstsq(X[:, i + 1:], left, rcond=None)[0]
    return [np.mean((X @ v - y) ** 2) for v in (rnd(w), careful)]

simple, careful = np.mean([trial() for _ in range(200)], axis=0)
print(f"each on its own: {simple:.3f}   with correction: {careful:.3f}")` },
    { h: "Data for the test run", p: [
      "GPTQ and AWQ need examples to see which weights matter. A few hundred texts are enough. Nothing is trained in the usual sense, so it takes minutes to hours and not weeks.",
      "What matters is **which** texts. They should look like your real use. If your assistant reads German medical letters, then calibrate with German medical letters. English news would protect the wrong weights."] },
    { h: "QAT: practising on the small stage", p: [
      "With **quantization-aware training**, the model keeps its exact weights in the background, but calculates with the rounded ones at each step. So it feels the consequences of the rounding and shifts its weights to where the rounding does no harm.",
      "There's one difficulty. Rounding is a staircase: flat nearly everywhere, so its slope is zero, and no learning signal gets through. The trick is almost cheeky. When calculating the signal, you simply pretend that the rounding wasn't there. It works remarkably well."] },
    { h: "A worked example: is the effort worth it?", p: [
      "A 27B model at 16 bits takes 54 GB. At 4 bits, it's about 14 GB and fits on one gaming card. Say your test falls from 80 to 74 points with PTQ. That's 6 points lost.",
      "If QAT halves the loss, which is about what Google reported for one of its models, you end up at 77. Is that worth a few thousand training steps? If the model runs on a million devices, certainly. If it's an internal tool for 20 people, take 8 bits with PTQ, and you're done in an hour."] },
    { h: "What people get wrong", p: [
      "**“QAT means training from scratch.”** No. You start with the finished model and train for a short while longer. Often the original model serves as the teacher.",
      "**“PTQ is the cheap solution.”** At 8 bits, it's simply the right one. The extra effort for QAT brings hardly anything there.",
      "**“I'll fine-tune first and quantize later, it won't matter.”** What the fine-tuning changed is often subtle, and coarse rounding can wipe out just that. Test again after quantizing."] },
    { h: "When this matters in your work", p: [
      "The usual order: PTQ at 8 bits. If that's too large, PTQ at 4 bits with your own calibration data. If quality suffers, look for a ready-made QAT version. Only then think about training yourself.",
      "In an interview, explain the difference in one sentence: PTQ makes the weights fit the rounding, QAT makes the model fit it. Then say when each is worth it."] }],
  uses: [
    { h: "Phones", p: "There, every megabyte counts and the model is used millions of times. QAT quickly pays off." },
    { h: "Your own server", p: "PTQ at 8 or 4 bits takes an afternoon, including the test." }],
  cases: [C("Google", "In 2025, Google released versions of its open Gemma 3 models that had been trained with simulated rounding. The model with 27 billion parameters shrank from 54 to 14.1 GB and so fits on a gaming card. Training took about 5,000 steps, with the original model as the teacher. According to Google, this reduced the loss caused by rounding by 54%, measured by how well the model predicts text. You still need extra memory for the conversation itself.", "https://developers.googleblog.com/en/gemma-3-quantized-aware-trained-state-of-the-art-ai-to-consumer-gpus/", "Google: Gemma 3 QAT models")],
  research: [
    L("GPTQ", "https://arxiv.org/abs/2210.17323", "Rounds in sequence and lets the remaining weights make up for the error."),
    L("AWQ", "https://arxiv.org/abs/2306.00978", "Finds and protects the few weights that matter most."),
    L("LLM-QAT", "https://arxiv.org/abs/2305.17888", "QAT without original training data: the model writes its own practice texts."),
    L("EfficientQAT", "https://arxiv.org/abs/2407.11062", "Makes QAT much cheaper by training block by block."),
    L("Scaling Law for Quantization-Aware Training", "https://arxiv.org/abs/2505.14302", "Predicts how much error remains, depending on size, data and bits.")],
  links: [],
  cards: [
    Q("What's the difference between PTQ and QAT?", "PTQ rounds a finished model. QAT simulates rounding during training so the model adapts.", ["PTQ rounds afterwards, QAT trains with rounding", "PTQ rounds activations, QAT rounds the weights", "PTQ needs more bits than QAT for each weight", "PTQ is for training, QAT is for serving"], ["after|finished|post", "train|during|adapt"]),
    Q("How does GPTQ keep errors small?", "After rounding a weight, it adjusts the remaining ones to make up for the error.", ["It adjusts the other weights to make up for it", "It rounds every weight up and never down", "It keeps half of the weights at 16 bits", "It tries all combinations and takes the best"], ["adjust|make up|compensat|remaining|other"]),
    Q("What should calibration data look like?", "Like your real use, for example the same language and topic.", ["Like the texts of your real use", "As varied as the whole internet", "As short and simple as possible", "Like the benchmark you report"], ["real|own|same|similar|use"]),
    Q("Why does QAT need a trick for the learning signal?", "Rounding is a staircase with zero slope, so no signal gets through.", ["Rounding has zero slope almost everywhere", "Rounding makes the signal far too large", "Rounded weights can't be stored exactly", "Rounding changes the order of the layers"], ["slope|zero|flat|gradient|stair"]),
    Q("You need 8 bits. PTQ or QAT?", "PTQ. At 8 bits the loss is so small that QAT hardly brings anything.", ["PTQ, since the loss is small anyway", "QAT, since 8 bits need training", "Both, one after the other", "Neither, 8 bits need no rounding"], ["ptq|post"]),
    Q("When is QAT worth the effort?", "At few bits, when the model is used very widely or must fit on small devices.", ["At very few bits and very wide use", "At 16 bits and with little memory", "Whenever the model is fine-tuned", "Whenever calibration data is missing"], ["few|low|4 bit|2 bit|wide|device|million"])],
  scenarios: [
    { q: "Your 8B model for summarising court rulings runs at 16 bits. It should now run on laptops in 4 bits. With a ready-made script and its standard data (English Wikipedia), the summaries suddenly lose case numbers and dates. What do you do next?",
      points: [P("Calibrate with your own court rulings", "calibrat", "court rulings", "own"), P("Use a careful method and small groups, not simple rounding", "gptq", "awq", "group", "method"), P("Test for case numbers and dates automatically", "test", "case numbers", "check"), P("If that's not enough, QAT or more bits", "qat", "5 bits", "8 bits", "more bits")],
      model: "The calibration data doesn't fit. Wikipedia contains few case numbers, so the method didn't see that those weights matter. I'd calibrate with a few hundred of our own court rulings and use GPTQ or AWQ with small groups. I'd check automatically whether every case number and date in the summary also appears in the ruling. If the error is still too high, I'd leave sensitive layers at 8 bits. QAT with our 16-bit model as the teacher would be the next step, if all that isn't enough." },
    { q: "A manager reads that QAT is “better than PTQ” and wants a budget of $80,000 to do it for an internal tool with 50 users, currently at 16 bits on two GPUs. What do you advise?",
      points: [P("PTQ at 8 bits halves the memory almost without loss", "8 bits", "halves", "ptq"), P("That probably fits on one GPU", "one gpu", "single"), P("Prove it with your own test set", "test", "eval", "measure"), P("QAT pays off at few bits and wide use", "few bits", "many devices", "wide", "million")],
      model: "Save the money. QAT shows its strength at 4 bits and below, or when a model runs on millions of devices. For 50 users, PTQ at 8 bits will do. It halves the memory, so one GPU is probably enough, and takes an afternoon. I'd run both versions on our 300 test cases and look at every answer that got worse. If there are only a few harmless ones, we're done, and one GPU fewer pays for the coffee." }]
});
POST("quantization", 3, {
  id: "faster-decode", title: "Why fewer bits write faster, and when they don't", short: "Faster decode", rel: ["memory-bandwidth", "prefill-and-decode"],
  subs: ["Less to carry", "Only half of the story", "W4A16 or W8A8", "The right hardware", "When it gets slower", "Measuring properly"],
  summary: "Quantized weights are quicker to fetch from memory, so writing speeds up. Reading the prompt hardly benefits unless the calculations also run in fewer bits.",
  intro: "You quantize a model to 4 bits and expect it to be four times as fast. It turns out to be twice as fast. A colleague tries the same with another program, and it gets slower. Neither of you made a mistake. It depends on which part of the work gets lighter.",
  sections: [
    { h: "Less to carry", p: [
      "When writing, the chip has to fetch all the weights from memory for each word. The calculation itself is quick. Whoever carries a quarter of the load is back sooner. That's the entire reason why fewer bits write faster.",
      "The upper limit rises with it. At 2,000 GB a second, an 8B model with 16 GB manages at most 125 words a second. With 4.5 GB, it's 444."] },
    { h: "Why it isn't four times as fast", p: [
      "Fetching isn't the only thing that takes time. The 4-bit weights have to be unpacked before the calculation. The cache is read as well, and it hasn't become smaller. Then there's the software around it, which chooses words and manages users.",
      "In practice, a single user gets about **1.5 to 2.5 times** the speed with 4-bit weights. That's a lot, but it's not four times."] },
    { h: "A worked example: the whole answer", p: [
      "A request takes 0.3 seconds to read and 4 seconds to write. In 4 bits, writing is 2.4 times as fast. Reading stays the same. So: 0.3 + 4 ÷ 2.4 = 1.97 seconds against 4.3. Overall, that's **2.2 times** as fast.",
      "Now a different request: a document of 100,000 tokens with a short answer. Reading takes 4 seconds, writing 0.4. With the same quantization: 4 + 0.17 = 4.17 seconds against 4.4. That's about 6% faster. Same model, same method, completely different benefit."],
      c: `def total(prefill, decode, faster_prefill=1.0, faster_decode=1.0):
    return prefill / faster_prefill + decode / faster_decode

jobs = {"chat": (0.3, 4.0), "long document": (4.0, 0.4)}
ways = {"4-bit weights only": (1.0, 2.4), "8-bit weights and activations": (1.7, 1.6)}
for job, (p, d) in jobs.items():
    for way, (fp, fd) in ways.items():
        print(f"{job:14} {way:30} {total(p, d) / total(p, d, fp, fd):.2f}x as fast")` },
    { h: "W4A16 or W8A8?", p: [
      "These labels say what has been quantized. **W4A16**: weights in 4 bits, calculations in 16. Little to carry, but the calculation is no lighter. Ideal for single users and chats.",
      "**W8A8**: both in 8 bits. Twice as much to carry as with 4, but the calculation itself gets faster. That helps with reading and with large batches, where computing power is the limit. A large series of tests came to the same rule: W4A16 when requests come one by one, W8A8 on busy servers."] },
    { h: "Hardware and software have to play along", p: [
      "A chip can only calculate quickly in formats for which it has the circuits. Newer data centre GPUs can do 8-bit floating point (FP8) directly. On older ones, the same numbers are first converted to 16 bits, and the advantage is gone.",
      "It's the same with software. A program needs a fast routine for exactly this format. If it doesn't have one, it takes a detour. This explains most reports that a quantized model “got slower”."] },
    { h: "What people get wrong", p: [
      "**“A quarter of the bits, four times the speed.”** That's the upper limit for fetching the weights, not the result.",
      "**“It's smaller, so it's faster.”** An early 8-bit method halved the memory and was still 15% to 23% slower. It was meant to save space.",
      "**“The maker promises 4x.”** Under which load, for reading or writing, on which card? Often the number is right and doesn't apply to you."] },
    { h: "When this matters in your work", p: [
      "First measure where your time goes: reading or writing, one user or many. Then choose the format and not the other way round.",
      "Measure both versions with the same requests, the same software and your real load. Note time to first word, time between words and total output. It takes half a day, and afterwards nobody has to guess."] }],
  uses: [
    { h: "A chat on your own card", p: "4-bit weights bring the most here, because there's one user and lots of writing." },
    { h: "A busy server", p: "8 bits for weights and calculations speed up reading and large batches." }],
  cases: [C("Red Hat", "Red Hat quantized the DeepSeek-R1 models and measured them on several cards. For a 70B model in a chat setting, 4-bit weights made single requests 2.1 times as fast on a smaller card (A6000) and 1.7 times on an A100. On the newer H100, which can calculate in FP8 directly, 8 bits raised the output with many users by 4.3 times. The smallest model, with 1.5 billion parameters, hardly got any faster, because it wasn't held back by memory in the first place.", "https://developers.redhat.com/articles/2025/03/03/deployment-ready-reasoning-quantized-deepseek-r1-models", "Red Hat: Quantized DeepSeek-R1 models")],
  bench: { p: "Compare only numbers with the same load and the same answer length.", rows: [M("MLPerf Inference", "Speed at a set quality and within set waiting times", "The quality rule prevents tricks with too few bits", "https://mlcommons.org/benchmarks/inference-datacenter/")] },
  research: [
    L("Give Me BF16 or Give Me Death?", "https://arxiv.org/abs/2411.02355", "Over 500,000 tests with the rule: W4A16 for single requests, W8A8 for busy servers."),
    L("LLM Inference Unveiled", "https://arxiv.org/abs/2402.16363", "Shows with simple models when memory or computing power is the limit."),
    L("An Investigation of FP8 Across Accelerators", "https://arxiv.org/abs/2502.01070", "How 8-bit floating point performs on different chips."),
    L("LLM.int8()", "https://arxiv.org/abs/2208.07339", "Saves half the memory but not time. A good example of the difference.")],
  links: [],
  cards: [
    Q("Why do 4-bit weights speed up writing?", "Fewer bytes have to be fetched from memory for each word.", ["Fewer bytes are fetched per word", "Fewer words are needed per answer", "Fewer layers are used per word", "Fewer users share the same chip"], ["fewer|less|byte|memory"]),
    Q("Why isn't the speed-up four times with 4 bits instead of 16?", "Unpacking, the cache and other work take time too, and they don't shrink.", ["Unpacking, cache and other work remain", "The model has to write longer answers", "The weights are read four times as often", "The chip reduces its clock speed"], ["unpack|cache|other|overhead|remain"]),
    Q("What does W4A16 mean?", "Weights in 4 bits, activations in 16 bits.", ["Weights in 4 bits, activations in 16", "Weights in 16 bits, activations in 4", "4 layers with 16 heads each", "4 users with 16 requests each"], ["weight", "activation|calculat"]),
    Q("A request spends most of its time reading a long document. Do 4-bit weights help?", "Hardly, because reading is limited by computing power.", ["Hardly, because compute is the limit", "A lot, because there's more to read", "A lot, because the prompt gets shorter", "Not at all, it becomes far slower"], ["hardly|little|not much|barely|no"]),
    Q("Which format suits a server with many users at once?", "W8A8, because it also makes the calculations lighter.", ["W8A8", "W4A16", "W16A4", "W16A16"], ["w8a8|8-bit|8 bit"]),
    Q("After quantizing, a model got slower. What's a common cause?", "The software or hardware has no fast routine for this format.", ["There's no fast routine for this format", "The weights no longer fit into memory", "The model thinks longer about answers", "The tokenizer was quantized as well"], ["routine|support|hardware|software|convert|kernel"])],
  scenarios: [
    { q: "Your service reads patent applications of about 80,000 tokens and returns ten keywords. A consultant promised “three times the speed” from 4-bit weights. After the change, it's 4% faster. What do you explain to the team, and what would really help?",
      points: [P("Nearly all the time goes into reading", "reading", "prefill"), P("4-bit weights only speed up writing", "writing", "decode"), P("8 bits for calculations as well, or more computing power", "8 bits", "w8a8", "calculation", "compute"), P("Shorter inputs or caching", "shorter", "sections", "cache")],
      model: "The consultant's number applies to writing, and we write ten words. The time goes into reading 80,000 tokens, and there computing power is the limit, not memory. What would help is a format that makes the calculations lighter too, such as 8 bits for weights and activations on a card that supports it. Even better is a shorter input: for keywords, the summary and the claims may be enough, perhaps 10,000 tokens. I'd test on 50 patents whether the keywords stay just as good." },
    { q: "You run a chat with a 70B model for 300 people, usually 40 at the same time. You can choose between a finished W4A16 version and a W8A8 version. Both pass your quality test. How do you decide?",
      points: [P("With many users, calculation matters more: W8A8 is the likely choice", "w8a8", "likely"), P("But 4-bit weights leave more room for the cache", "cache", "room", "memory"), P("Check whether the card supports the format", "supports", "card", "hardware"), P("Measure both under real load", "measure", "real load", "40")],
      model: "With 40 at once, computing power matters more than with a single user, so W8A8 is the likely winner. There's one argument for W4A16: its weights take 39 GB and not 74, which leaves more room for the cache and so for more users. I'd check whether our card calculates quickly in 8 bits. Then I'd play the recorded traffic of a busy hour against both versions and compare the waiting time of the slowest 5% and the total output. The measurement decides." }]
});
POST("quantization", 4, {
  id: "four-bit-balance", title: "Why 4 bits is the sweet spot", short: "The 4-bit balance", rel: ["memory-arithmetic", "matrix-rank"],
  subs: ["Doubling the error", "Same memory, larger model", "Size matters", "Mixed bits", "Below four", "When 8 is right"],
  summary: "Each bit less doubles the rounding error. Down to 4 bits, models take it well, and the saved memory buys a larger, better model. Below that, things usually go downhill.",
  intro: "Would you rather have a large photo that's slightly blurred or a tiny one that's perfectly sharp? For language models, there's a surprisingly clear answer to this. A larger model with coarse numbers usually beats a smaller one with fine numbers. At least up to a point, and that point is around 4 bits.",
  sections: [
    { h: "Each bit less doubles the error", p: [
      "With 8 bits, you have 255 steps, with 4 bits 15, with 3 bits 7 and with 2 bits only 3. Each bit you drop makes the steps about twice as wide, and so the error twice as large.",
      "For typical weights in groups of 32, the average error is about 0.5% at 8 bits, 10% at 4 and 23% at 3. At 2 bits it's 66%, and then there isn't much left of the original numbers."],
      c: `import numpy as np
rng = np.random.default_rng(0)
w = rng.normal(size=(4096, 32))                       # groups of 32 weights

for bits in (8, 6, 5, 4, 3, 2):
    top = 2 ** (bits - 1) - 1                         # 127 at 8 bits, 7 at 4, 1 at 2
    scale = np.abs(w).max(1, keepdims=True) / top
    error = np.sqrt(np.mean((np.round(w / scale) * scale - w) ** 2))
    print(f"{bits} bits: {2 * top + 1:3} steps, error {error:5.1%}, "
          f"a 14 GB budget holds {14 * 8 / bits:.0f}B weights")` },
    { h: "Same memory, larger model", p: [
      "The interesting question isn't: how much do I lose at 4 bits? It's: what's the **best** I can do with my memory? In 14 GB, you can fit 7 billion weights at 16 bits, 14 billion at 8 or 28 billion at 4.",
      "In 2022, researchers ran more than 35,000 tests on exactly this. For a given amount of memory, 4 bits was nearly always the best choice. The gain from a larger model was greater than the loss from rounding. At 3 bits, that turned around."] },
    { h: "Why models can take it", p: [
      "How can 10% error per weight do so little harm? Because each result is a sum over thousands of weights. The errors point in random directions and largely cancel each other out. The larger the model, the better this works.",
      "That's why small models suffer more. For a model with one or two billion parameters, 4 bits can cost noticeable quality. At 70 billion, you often hardly notice it."] },
    { h: "Not the same everywhere", p: [
      "You don't have to treat every layer alike. Sensitive ones get 8 bits, sturdy ones 3 or even 2. The average counts. This is called **mixed precision**, and it's behind names like Q4_K_M.",
      "Which layers are sensitive is something you measure: make one coarser, look at the result, put it back, take the next one. Good tools do this automatically."] },
    { h: "A worked example", p: [
      "You have a card with 24 GB and want at least 6 GB for the cache and working space. So 18 GB are left for the weights. At 8 bits plus scale, a 16B model fits. At 4.5 bits, it's 32B.",
      "Suppose on your test, the 14B model at 8 bits gets 78% and the 32B model at 4 bits gets 83%. The original of the large one would have 85%. So you lose 2 points to rounding and gain 7 from size. That's the whole argument in three numbers."] },
    { h: "What people get wrong", p: [
      "**“4 bits is always best.”** It's the best **starting point** when memory is tight. If you have room to spare, 8 bits is the safer choice.",
      "**“1-bit models prove that fewer bits work.”** Models such as BitNet are trained that way from the start. You can't get there by rounding a finished one.",
      "**“2 points on average is nothing.”** They may all be in one area, for instance in arithmetic. Look at where they are."] },
    { h: "When this matters in your work", p: [
      "Whenever memory is limited, which is nearly always. Don't ask “16 or 4 bits?” but “which models fit into my memory at 4 bits, and which of them is best on my test?”",
      "In an interview, the comparison of 7B at 16 bits with 28B at 4 bits makes a strong point. Add that small models suffer more, and that you'd check the result on your own data."] }],
  uses: [
    { h: "Local models", p: "Most ready-made files for laptops are 4-bit mixtures, for exactly this reason." },
    { h: "Phones", p: "Even fewer bits on average, with extra tricks to win back the quality." }],
  cases: [C("Apple", "For Apple Intelligence, Apple squeezed a model with about 3 billion parameters onto the iPhone. The weights use a mixture of 2 and 4 bits, 3.7 on average, chosen separately for each operation. To win back the lost quality, Apple trained small add-ons (LoRA adapters), which themselves stay at 16 bits. According to Apple, the result matches the uncompressed model. On an iPhone 15 Pro it wrote 30 tokens a second.", "https://machinelearning.apple.com/research/introducing-apple-foundation-models", "Apple: Introducing Apple's foundation models")],
  research: [
    L("The case for 4-bit precision", "https://arxiv.org/abs/2212.09720", "The large study behind the rule: for a given memory, 4 bits is nearly always best."),
    L("Scaling Laws for Precision", "https://arxiv.org/abs/2411.04330", "Finds that models trained on very much data suffer more from rounding."),
    L("BitNet b1.58", "https://arxiv.org/abs/2402.17764", "Trains models from the start with only three values per weight."),
    L("ParetoQ", "https://arxiv.org/abs/2502.02631", "Compares 1 to 4 bits when the model is trained for it. Then even 2 bits can be worthwhile."),
    L("Why Do Some Inputs Break Low-Bit LLM Quantization?", "https://arxiv.org/abs/2506.12044", "Shows that the damage is concentrated on certain inputs.")],
  links: [],
  cards: [
    Q("What happens to the rounding error when you drop one bit?", "It roughly doubles, since the steps are twice as wide.", ["It roughly doubles", "It rises by 10%", "It halves", "It stays the same until 2 bits"], ["doubl|twice|2x"]),
    Q("You have 14 GB for weights. How many parameters fit at 16 bits and at 4 bits?", "7 billion at 16 bits, 28 billion at 4.", ["7 billion and 28 billion", "14 billion and 56 billion", "7 billion and 14 billion", "3.5 billion and 14 billion"], ["7", "28"]),
    Q("Why do models cope with 10% error per weight?", "Results are sums over thousands of weights, so random errors largely cancel out.", ["Random errors cancel out in long sums", "The errors only affect unused weights", "The model checks its results afterwards", "The softmax rounds all numbers anyway"], ["cancel|sum|average|random"]),
    Q("Which models suffer more from 4 bits, small or large ones?", "Small ones, because fewer errors cancel out.", ["Small ones", "Large ones", "Both the same", "Only MoE models"], ["small"]),
    Q("What is mixed precision?", "Sensitive layers get more bits, sturdy ones fewer.", ["Sensitive layers get more bits than others", "Each user gets a different number of bits", "Odd layers use text, even ones numbers", "Bits are chosen at random for each run"], ["layer|sensitive|different|more bits"]),
    Q("Why can't you round a finished model to 1 bit the way BitNet does?", "BitNet is trained that way from the start. A finished model would lose nearly everything.", ["BitNet was trained that way from the start", "BitNet uses more memory than other models", "BitNet only works for images, not for text", "BitNet stores its weights in the KV cache"], ["train|start|scratch"])],
  scenarios: [
    { q: "Your team has a server with one card of 48 GB. Today it runs a 13B model at 16 bits. Users are only moderately happy with the answers. There's no money for new hardware. What do you suggest?",
      points: [P("The same memory holds a much larger model at 4 bits", "larger", "32b", "70b", "4 bits"), P("Leave enough room for the cache", "cache", "room"), P("Compare several candidates on your own test set", "test", "compare", "own"), P("Look at individual areas, not only the average", "area", "numbers", "separately", "language")],
      model: "We're using 26 GB for a small model with fine numbers. At 4 bits, a 32B model takes 18 GB and would even leave more room for the cache. A 70B model needs 39 GB, which is too tight with several users. So I'd test two or three 32B models at 4 bits against the current one, on 200 of our own cases. I'd look at arithmetic, German and long texts separately, because damage from rounding likes to hide there. I expect a clear gain without spending a cent." },
    { q: "A start-up wants to run a 1.5B model on cheap devices with 1 GB of free memory. A colleague proposes rounding it to 2 bits, “then it needs only 400 MB”. What do you think?",
      points: [P("At 2 bits, the error is enormous, above all for small models", "error", "small model", "too coarse"), P("At 4 bits it takes under 1 GB and fits", "4 bits", "850", "fits"), P("If it must be smaller: QAT or a smaller model", "qat", "smaller model", "distill", "train"), P("Test quality on the real task", "test", "task", "measure")],
      model: "At 2 bits, only three values per weight are left. The error is over 60%, and small models suffer most, so I'd expect nonsense. At 4 bits plus scale, the model takes about 850 MB. That fits, though it's tight with the cache. If that's too much, I'd rather take a model with 1 billion parameters at 4 bits, or one that was trained with rounding from the start. In each case, a test on the real task decides, and on the real device." }]
});
POST("quantization", 5, {
  id: "checking-for-damage", title: "Checking a quantized model for damage", short: "Checking for damage", rel: ["margin-of-error", "error-analysis"],
  subs: ["Fluent but wrong", "Compare case by case", "Look at groups", "Where to look first", "Earlier warnings", "A checklist"],
  summary: "A quantized model still writes fluently, so its mistakes hide. Run both versions on the same cases, look at the ones that flipped, and check each area separately.",
  intro: "A slightly damaged model doesn't stammer. It writes the same polished sentences as before and gets a digit wrong in the third paragraph. That's what makes quantization treacherous: the damage doesn't show where you look. You have to go and find it.",
  sections: [
    { h: "Reading a few answers isn't a test", p: [
      "Fluency is the sturdiest ability of a language model. It's the last thing to go. What suffers first are the fine things: long numbers, rare names, a condition in the fifth sentence, a bracket at the end of the code.",
      "If you read five answers and find them good, you've tested the fluency. That was never in danger."] },
    { h: "Compare case by case", p: [
      "You have the ideal reference: the original model. Run both on the same cases and look only at the ones where the result **changed**. In both directions, because rounding also turns a few wrong answers into right ones, by pure luck.",
      "Say the original gets 352 of 400 right, the quantized one 346. That looks like a mere 1.5 points. Behind it are 14 cases that broke and 8 that were repaired. Could that be luck? The chance is about 29%, so yes."],
      c: `from math import comb

def luck(broken, repaired):
    n, k = broken + repaired, min(broken, repaired)
    return min(1, 2 * sum(comb(n, i) for i in range(k + 1)) / 2 ** n)

groups = {"English":    (200, 2, 6),            # cases, broken, repaired
          "German":     (100, 0, 0),
          "with maths": (100, 12, 2)}
print(f"all together: 14 broken, 8 repaired, luck {luck(14, 8):.0%}")
for name, (n, broken, repaired) in groups.items():
    print(f"{name:11} {(repaired - broken) / n:+.0%}   luck {luck(broken, repaired):.0%}")` },
    { h: "A worked example: look at the groups", p: [
      "Now you split the same 400 cases by type. English: 2 broken, 6 repaired. German: nothing changed. Tasks with numbers: **12 broken, 2 repaired**. The chance that this is luck is about 1%.",
      "So the model has lost 10 points in arithmetic, and the average hid it. If your product writes poems, never mind. If it writes invoices, you've just avoided a disaster."] },
    { h: "Where to look first", p: [
      "Experience shows five sensitive spots: **numbers** and longer calculations, **code** and fixed formats, **less common languages**, very **long inputs**, and **rules** from the system prompt that must always be followed.",
      "The last one is easily forgotten. A model may keep its knowledge and still refuse less reliably, or slip out of the required format more often. So put those cases in as well, even if they seem boring."] },
    { h: "Earlier warnings", p: [
      "You can also compare without counting right and wrong. Let both models read the same text and see how much their predictions for the next word differ. If they agree on the most likely word 98% of the time, that's reassuring. If it's 90%, look closer.",
      "This measure reacts earlier than a test with grades, and you need no correct answers for it. But it doesn't tell you if the difference matters. So use it to compare several quantized versions quickly, and the real test for the decision."] },
    { h: "What people get wrong", p: [
      "**“The model page says 99% of the original quality.”** On public tests, on average. Your task isn't among them.",
      "**“Same name, same model.”** Different providers offer the same open model with different precision and software. When you switch, test again.",
      "**“Quality first, then we'll see.”** Decide beforehand what loss you'd accept, and in which area none at all. Otherwise you'll talk yourself into any result."] },
    { h: "A short checklist", p: [
      "300 to 400 of your own cases, sorted into groups. Both models with the same settings, best at temperature 0. Count the cases that flipped, for each group. Read every broken one. Compare speed as well, because without a gain you needn't take a risk.",
      "It's a day's work, and the test set can be used again for the next change. In an interview, the example of the hidden maths group shows that you know averages can lie."] }],
  uses: [
    { h: "Before going live", p: "The quantized version has to pass the same test set as a new model would." },
    { h: "Changing providers", p: "Send your test cases to both. Differences in precision show up quickly." }],
  cases: [C("Red Hat", "Red Hat and its partners ran over half a million tests on quantized Llama 3.1 models. On average, all versions kept about 99% of the original score. In programming, it was 99.9% at 8 bits and 98.9% at 4. But the authors didn't stop at averages. With the smallest model, 8B, the wording changed more often, although the meaning stayed. On two very hard tests, the small models were close to guessing even before, so nothing could be concluded from those.", "https://developers.redhat.com/articles/2024/10/17/we-ran-over-half-million-evaluations-quantized-llms", "Red Hat: We ran over half a million evaluations on quantized LLMs")],
  bench: { p: "Public tests are a start. Choose ones that match the sensitive spots.", rows: [
    M("IFEval", "Whether a model follows about 500 instructions that a program can check", "Cheap, and reacts to damage in following rules", "https://arxiv.org/abs/2311.07911"),
    M("HumanEval", "164 small programming tasks with tests", "Old and too easy for top models, but useful for a before-and-after comparison", "https://arxiv.org/abs/2107.03374")] },
  research: [
    L("Give Me BF16 or Give Me Death?", "https://arxiv.org/abs/2411.02355", "The half million tests in detail."),
    L("Why Do Some Inputs Break Low-Bit LLM Quantization?", "https://arxiv.org/abs/2506.12044", "The damage isn't spread evenly. A few inputs suffer badly."),
    L("QuantiBias", "https://arxiv.org/abs/2607.21063", "Tests whether quantization changes a model's prejudices."),
    L("Reliability Scaling Laws for Quantized LLMs", "https://arxiv.org/abs/2607.10855", "Looks at reliability and not only at average scores."),
    L("Statistically-Lossless Quantization", "https://arxiv.org/abs/2605.02404", "Proposes a strict definition of when a quantized model counts as equal.")],
  links: [],
  cards: [
    Q("Why isn't it enough to read a few answers of a quantized model?", "Fluency survives longest. The damage hides in details such as numbers.", ["Fluency survives, details like digits don't", "The first few answers come from the cache", "Damage only appears after several weeks", "Reading makes you prefer the longer answer"], ["fluen|detail|digit|number|hid"]),
    Q("Which cases do you look at when comparing original and quantized model?", "The ones that flipped, in both directions.", ["The ones that flipped, both ways", "The ones that both got right", "The ones with the longest text", "The ones the original got wrong"], ["flip|chang|differ|both"]),
    Q("14 cases broke and 8 were repaired. What do you conclude?", "Taken together it could be luck (about 29%), so look at the groups.", ["Could be luck, so check the groups", "Clearly worse, so reject the model", "Clearly better, because 8 improved", "The test set must contain mistakes"], ["luck|chance|group|unclear"]),
    Q("Name three areas where damage shows up first.", "Numbers, code or formats, rare languages, long inputs, rules.", ["Numbers, code, rare languages", "Greetings, jokes, small talk", "Short texts, English, summaries", "Spelling, commas, capital letters"], ["number|math|arith|calc|digit", "code|format|language|long|rule"]),
    Q("What can you compare without knowing the correct answers?", "How often both models predict the same next word.", ["How often both predict the same next word", "How many questions each one gets right", "How polite each of the two models sounds", "How many languages each of them speaks"], ["next|predict|agree|same|word|token"]),
    Q("When should you decide how much loss is acceptable?", "Before the test, so that you don't talk yourself into the result.", ["Before the test", "After the first results", "After the launch", "Once users complain"], ["before|beforehand|advance|first"])],
  scenarios: [
    { q: "You've moved an assistant for a pharmacy chain to a 4-bit model. The average on 500 cases fell from 91% to 90%. “One point, that's fine”, says the project lead. What do you want to know before you agree?",
      points: [P("Which cases broke, listed by group", "group", "which cases", "broke"), P("Above all doses and other numbers", "dose", "number", "mg"), P("Some mistakes are unacceptable even once", "even one", "unacceptable", "single", "zero"), P("Extra checks or more bits for the critical part", "8 bits", "check", "code", "database")],
      model: "I want to see the cases that broke, sorted by group. If ten answers about opening hours are worded less nicely, fine. If a single dose turned from 5 mg into 50, one point is one point too many. So for doses, zero new mistakes are allowed. I'd add 100 more cases with doses, because a rare error hardly shows in 500 mixed ones. If there's damage, we take 8 bits. And no matter what, doses should come from a database and be checked by code." },
    { q: "Your provider offers the same open model at 40% lower cost, “technically identical”. Your team wants to switch today. How do you make sure that nothing breaks, in one day?",
      points: [P("Ask about precision and software", "precision", "ask", "bits"), P("Run your test set on both with the same settings", "same settings", "both", "test set"), P("Count flips by group and read the broken ones", "flip", "group", "broken"), P("Switch gradually, with a way back", "gradual", "5%", "10%", "way back")],
      model: "I'd ask first in which precision it runs, because 40% less often means fewer bits. In the meantime, I'd run our 300 test cases on both, with temperature 0. I'd compare what flipped by group, above all in numbers, tool calls and formats, and read each broken one. I'd also run the original against itself once, to see how much changes without any reason. If it looks good, 10% of the traffic goes to the new one this evening, with a switch to go back." }]
});
