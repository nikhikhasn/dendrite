/* Optional posts on each subtopic of the LoRA lesson. */
POST("lora", 0, {
  id: "matrix-rank", title: "Low-rank matrices", short: "Low-rank matrices", rel: ["adapter-capacity", "embeddings"],
  subs: ["What rank means", "Two thin matrices", "Counting the saving", "Seeing rank in data", "Low rank isn't low quality", "When it saves nothing"],
  summary: "A matrix has low rank when all its rows are mixtures of a few basic rows. Such a matrix can be stored as two thin ones, and that's the whole trick behind LoRA.",
  intro: "Imagine a spreadsheet with a million cells, in which each row is the first row times some number. You wouldn't send the whole file. You'd send the first row and the list of multipliers. That spreadsheet has rank 1, and LoRA bets that the change a model needs looks a lot like it.",
  sections: [
    { h: "What rank counts", p: [
      "The **rank** of a matrix is the number of truly independent rows in it. If the third row is just the sum of the first two, it adds nothing new and doesn't count.",
      "A matrix also does something: it takes a vector in and gives a vector out. Rank tells you how many independent directions the output can move in. A 4,096 × 4,096 matrix of rank 8 takes 4,096 numbers in, squeezes them into 8, and builds the output from those 8 alone."] },
    { h: "A worked example", p: [
      "Take B = [1, 2, 3] as a column and A = [4, 0, 1] as a row. Multiply every entry of B with every entry of A, and you get a 3 × 3 matrix with the rows [4, 0, 1], [8, 0, 2] and [12, 0, 3].",
      "It has nine numbers, but you only needed six to describe it. Every row is a multiple of A, so the rank is 1. Add a second pair of vectors and you get rank 2. That's all that B·A means in LoRA: **a sum of r such patterns**."],
      f: "B·A = b₁·a₁ + b₂·a₂ + … + bᵣ·aᵣ" },
    { h: "Counting the saving", p: [
      "For a small matrix, the saving is small. It grows quickly with size. A full 4,096 × 4,096 update has 16,777,216 numbers. At rank 8, B and A together hold 8 × (4,096 + 4,096) = 65,536, which is 256 times fewer.",
      "The saving shrinks as r grows. At rank 2,048 the two thin matrices hold as many numbers as the full one, and beyond that you'd store more, not less."],
      c: `import numpy as np
rng = np.random.default_rng(0)

d, r = 4096, 8
print(d * d, r * (d + d), d * d // (r * (d + d)))   # 16777216 65536 256

update = rng.normal(size=(200, 3)) @ rng.normal(size=(3, 200))
noisy = update + 0.01 * rng.normal(size=(200, 200))
strengths = np.linalg.svd(noisy, compute_uv=False)
print(strengths[:5].round(1))    # three large values, then almost nothing` },
    { h: "How to see the rank of real data", p: [
      "Real matrices are never exactly low rank, because there's always some noise. The **singular value decomposition** (SVD) handles that. It splits any matrix into patterns like the ones above and sorts them by strength.",
      "Run the code and you'll see three large values and then a cliff. The matrix looks like 40,000 separate numbers, but three patterns carry nearly everything. Keep those, drop the rest, and you've lost almost nothing."] },
    { h: "Why a model's update can be low rank", p: [
      "The weights of a trained model aren't low rank. They hold an enormous amount. LoRA only claims that the **change** needed for one task is simple.",
      "There was evidence for this before LoRA. Researchers had shown that a model could be tuned by adjusting only a few hundred numbers, spread randomly over all weights, and still reach most of the full performance. The bigger the model was, the fewer numbers it needed."] },
    { h: "What people get wrong", p: [
      "**“Low rank means many zeros.”** That's called sparse, and it's something else. A rank 1 matrix can be completely full of non-zero numbers.",
      "**“LoRA compresses the model.”** The original weights stay at full size. Only the update is small.",
      "**“After merging, the model has low rank.”** No. A full matrix plus a small update is still a full matrix, which is why merging changes neither size nor speed."] },
    { h: "When this matters in your work", p: [
      "Outside LoRA you meet low rank all the time. Recommendation systems describe millions of users and products with a few dozen hidden tastes. PCA does the same for tables. DeepSeek's attention squeezes keys and values through a narrow middle to save memory.",
      "So when you see a huge matrix, it pays to ask: how many independent patterns does it really hold? Often the answer is surprisingly few."] }],
  uses: [
    { h: "Recommendations", p: "The table of users and films is mostly empty and close to low rank, so a few dozen numbers per user can predict the rest." },
    { h: "Smaller embeddings", p: "PCA finds the strongest directions in a set of vectors. You can often drop many dimensions and keep most of the search quality." }],
  cases: [C("Microsoft", "Microsoft researchers introduced LoRA for the 175-billion-parameter GPT-3. Storing a fully tuned copy for each task would take about 350 GB. A low-rank update needed only about 35 MB. The number of trained parameters fell by up to 10,000 times and training memory by about three times, while quality on the tested tasks matched or beat full fine-tuning.", "https://github.com/microsoft/LoRA", "Microsoft: LoRA code and results")],
  research: [
    L("LoRA", "https://arxiv.org/abs/2106.09685", "The original paper. Section 4 explains the idea in one page."),
    L("Intrinsic Dimensionality Explains the Effectiveness of Fine-Tuning", "https://arxiv.org/abs/2012.13255", "The earlier evidence that tuning needs only a few hundred free numbers."),
    L("PiSSA", "https://arxiv.org/abs/2404.02948", "Uses the SVD of the original weights to start the adapter on their strongest patterns."),
    L("DoRA", "https://arxiv.org/abs/2402.09353", "Separates size from direction, and uses the low-rank update for direction only.")],
  links: [],
  cards: [
    Q("What does the rank of a matrix count?", "The number of independent rows, or independent directions the output can move in.", ["Its truly independent rows", "Its entries that aren't zero", "Its rows plus its columns", "Its largest single value"], ["independent|direction"]),
    Q("How does LoRA store an update for a large matrix?", "As two thin matrices, B and A, whose product has the full size.", ["As two thin matrices to multiply", "As a list of the changed entries", "As a smaller square matrix", "As the full matrix in fewer bits"], ["two|b and a|a and b|product|multipl", "thin|matri|small"]),
    Q("How many numbers does rank 8 need for a 4,096 × 4,096 update?", "8 × (4,096 + 4,096) = 65,536.", ["65,536", "32,768", "16,777,216", "2,097,152"], ["65,536|65536|65k|65.5"]),
    Q("What does a cliff in the singular values tell you?", "A few patterns carry nearly everything, so the matrix is close to low rank.", ["A few patterns carry nearly everything", "The matrix contains a mistake", "Most entries of the matrix are zero", "Training has not converged yet"], ["few|low rank|low-rank|small number", "pattern|everything|carry|most|rank"]),
    Q("What exactly does LoRA assume to be low rank?", "The change needed for a task, not the model's own weights.", ["The change that a task needs", "The model's original weights", "The training data for the task", "The activations of each layer"], ["change|update|difference"]),
    Q("When does a low-rank form stop saving space?", "When r is so large that r × (rows + columns) reaches the full size; for a square matrix, at half its width.", ["When r reaches half the width of a square matrix", "When r is larger than the number of layers", "When r is no longer a power of two", "When r equals the number of training examples"], ["half|full size|large"])],
  scenarios: [
    { q: "A shop has a table of 2 million customers and 50,000 products with ratings. Nearly all cells are empty, and the table is far too big to work with. A colleague wants to buy more memory. What do you suggest?",
      points: [P("The table is probably close to low rank: a few tastes explain most ratings", "low rank", "low-rank", "tastes", "patterns"), P("Factor it into two thin matrices, for example 50 numbers per customer and product", "two thin", "per customer", "factor"), P("Fit on known ratings only and test on held-out ones", "held-out", "known ratings", "test")],
      model: "The table is probably close to low rank: a limited number of tastes explains most ratings. I'd factor it into two thin matrices, with say 50 numbers per customer and 50 per product. That's about 100 million numbers and not 100 billion. I'd fit only the known ratings and check the predictions on held-out ones, then try 20 and 100 numbers as well. A customer's vector times a product's vector fills in any empty cell, so no more memory is needed." },
    { q: "A colleague merged a LoRA adapter into a model and is disappointed: the model isn't smaller or faster. “But it's low rank!” Explain it.",
      points: [P("Only the update is low rank; the original weights are full", "only the update", "original weights", "full"), P("Full plus low rank gives a full matrix of the same size", "same size", "same shape"), P("To shrink the model, use quantization or distillation", "quantiz", "distill", "smaller model")],
      model: "Only the update has low rank. The original weights are full matrices, and adding a simple change to a full matrix gives another full matrix of the same size. So merging removes the small extra work of a separate adapter, but the model stays as large and as fast as the base. LoRA saves memory during training and when you store many variants. If you want a smaller or faster model, look at quantization or distillation." }]
});
POST("lora", 1, {
  id: "lora-rank", title: "Choosing the rank", short: "Choosing the rank", rel: ["matrix-rank", "adapter-capacity"],
  subs: ["What rank costs", "Layers before rank", "Signs of too low", "Signs of too high", "Alpha and scale", "How to search"],
  summary: "Rank decides how much an adapter can learn. It matters less than people think: which layers you train, the learning rate and the data usually matter more.",
  intro: "Open any LoRA tutorial and you'll find r = 8, or 16, or 64, seldom with a reason. So people spend days comparing ranks. One Databricks test doubled the rank and saw no change at all. Then it added the layers that had been left out, and the output was clearly better.",
  sections: [
    { h: "What a rank costs", p: [
      "An adapter on a layer with d_in inputs and d_out outputs has r × (d_in + d_out) numbers. So cost grows in step with r: double the rank, and you double the adapter.",
      "Even so it stays small next to the model. The expensive part of training is running data through the frozen model, and that costs the same at any rank."],
      f: "adapter size = r × Σ (d_in + d_out) over all adapted layers" },
    { h: "A worked example", p: [
      "Take the shape of Llama 3.1 8B: 32 layers, a width of 4,096, keys and values of 1,024, and a feed-forward width of 14,336. Put an adapter on all seven matrices of each layer. The sizes add up to 81,920 per layer, or 2.62 million over all layers, for each unit of rank.",
      "At rank 16 that's 41.9 million numbers, about 0.5% of the model and 84 MB on disk at 16 bits. If you adapt only the query and value matrices, the same rank gives just 6.8 million."],
      c: `d, kv, ff, layers = 4096, 1024, 14336, 32

attention = (d + d) + (d + kv) + (d + kv) + (d + d)   # q, k, v, o
feed_forward = 3 * (d + ff)
per_rank = layers * (attention + feed_forward)
only_qv = layers * ((d + d) + (d + kv))

for r in (8, 16, 64):
    print(r, f"{r * per_rank / 1e6:.1f}M", f"{2 * r * per_rank / 1e6:.0f} MB")
print(f"q and v only, r=16: {16 * only_qv / 1e6:.1f}M")` },
    { h: "Choose layers before rank", p: [
      "The original paper adapted only attention, and many tutorials still do. But the feed-forward layers hold most of a model's parameters. In Thinking Machines' tests, attention-only adapters did worse **even with the same total number of trained parameters**.",
      "So the better default is a modest rank on all layers, and not a high rank on a few."] },
    { h: "Too low or too high?", p: [
      "**Too low:** training loss levels off early at a high value, and the model does badly even on examples it was trained on. Before you raise the rank, try a higher learning rate, because the sign is the same.",
      "**Too high:** training loss keeps falling while loss on held-out data rises. The adapter has room to memorise. More data helps most, then fewer passes, then a lower rank."] },
    { h: "Alpha, the hidden second knob", p: [
      "The update is multiplied by α / r. If you raise r from 16 to 64 and leave α alone, you also cut the scale to a quarter. The result may look like “a higher rank doesn't help”, when you really just turned the volume down.",
      "Either keep α / r fixed, or use **rsLoRA**, which divides by √r and stays stable at higher ranks. And change one thing at a time."] },
    { h: "What people get wrong", p: [
      "**“A higher rank is safer.”** On a few hundred examples it mainly gives more room to memorise.",
      "**“The rank should match how hard the task is.”** It depends more on how much there is to learn from the data. Reinforcement learning on hard maths has worked at rank 1.",
      "**“r has to be a power of two.”** That's a habit, not a rule."] },
    { h: "When this matters in your work", p: [
      "Start with rank 16 on all layers. Try three learning rates first. Then test ranks 8 and 64 with the same α / r. If all three ranks score within the noise of your test set, take the smallest and stop.",
      "Rank matters more when you store or serve many adapters. A server with a thousand customers cares whether each adapter takes 40 MB or 300."] }],
  uses: [
    { h: "Serving many customers", p: "Servers such as vLLM reserve room for the highest rank you allow, so one customer with rank 128 costs space for all." },
    { h: "Image styles", p: "People share image adapters at ranks like 4 to 32. One style is a small change, so small files do the job." }],
  cases: [C("Databricks", "Databricks tested settings on a 3-billion-parameter model that writes product descriptions. With adapters on part of the attention only, going from rank 8 to 16 doubled the trained parameters to 5.3 million and changed nothing visible. Rank 8 on all linear layers had 13 million, and the text became longer, coherent and free of logical errors. Training took about 15 minutes instead of 12.", "https://www.databricks.com/blog/efficient-fine-tuning-lora-guide-llms", "Databricks: Efficient fine-tuning with LoRA")],
  research: [
    L("LoRA", "https://arxiv.org/abs/2106.09685", "Already found good results at very low ranks on GPT-3."),
    L("rsLoRA", "https://arxiv.org/abs/2312.03732", "Shows that dividing by the square root of r lets higher ranks actually help."),
    L("LoRA+", "https://arxiv.org/abs/2402.12354", "Gives B a higher learning rate than A, for faster training at no extra cost."),
    L("Learning Rate Matters", "https://arxiv.org/abs/2602.04998", "Recent evidence that tuning the learning rate closes much of the gap between LoRA variants."),
    L("LoRA Learns Less and Forgets Less", "https://arxiv.org/abs/2405.09673", "Compares ranks on code and maths, where low ranks fell behind full fine-tuning.")],
  links: [L("LoRA Without Regret", "https://thinkingmachines.ai/blog/lora/", "Tests ranks from 1 to 512, with clear plots.")],
  cards: [
    Q("You double the rank. What happens to the size of the adapter and to training time?", "The adapter doubles. Training time hardly changes, because running the frozen model is most of the work.", ["The adapter doubles, time hardly changes", "Both of them double", "Both of them grow fourfold", "The adapter stays equal, time doubles"], ["double|twice|2x|2×", "hardly|barely|same|little|not much"]),
    Q("What usually helps more than a higher rank?", "Adapting all layers, including the feed-forward ones.", ["Adapting all layers, not only attention", "Adapting only the last few layers", "Training the model's vocabulary table", "Setting the dropout to zero"], ["all layers|feed-forward|feed forward|mlp|every layer|more layers"]),
    Q("Training loss levels off early and high. What do you try before raising the rank?", "A higher learning rate, since a rate that is too low looks the same.", ["A higher learning rate", "A smaller training set", "More dropout on the adapter", "A lower alpha value"], ["learning rate|lr"]),
    Q("Training loss falls but held-out loss rises. What does that say about the rank?", "It may be too high: the adapter has room to memorise. More data or fewer passes also help.", ["It may be too high, so the adapter memorises", "It may be too low, so the adapter can't learn", "It is right, so just train for longer", "It has no effect on this pattern"], ["high|memori|overfit|large"]),
    Q("You raise r from 16 to 64 but leave alpha alone. What else did you change?", "The scale α / r fell to a quarter, so the update became weaker.", ["The update is scaled down to a quarter", "The update is scaled up four times", "The learning rate of the base model", "Nothing, alpha only affects the start"], ["scale|alpha|weaker|quarter|smaller"]),
    Q("Ranks 8, 16 and 64 score about the same. Which do you take?", "The smallest, because the difference is only noise and it's cheaper to store and serve.", ["8, as the others add only size", "64, to have room for later", "16, as a safe middle way", "None, first test rank 256"], ["8|small|low"])],
  scenarios: [
    { q: "A team has spent two weeks testing ranks from 4 to 256 for a support model. All results are within one point of each other. Adapters only cover queries and values. What do you tell them?",
      points: [P("Rank isn't the limit; stop searching there", "isn't the limit", "not the limit", "stop", "noise"), P("Adapt all layers, including feed-forward", "all layers", "feed-forward", "mlp"), P("Tune the learning rate", "learning rate"), P("Look at the data and the errors", "data", "errors", "examples")],
      model: "If a 64-fold range of ranks changes nothing, rank isn't the limit, and one point is probably noise. I'd fix it at 16 and put adapters on all layers, including the feed-forward ones, since attention alone does worse even at the same size. Then I'd try three learning rates. After that I'd read 50 wrong answers. Most likely the errors come from inconsistent or missing examples in the data, and no setting can repair that." },
    { q: "A colleague reports: “Rank 128 is worse than rank 16, so high ranks hurt.” In the config, lora_alpha is 32 both times. What do you check?",
      points: [P("The scale alpha/r fell from 2 to 0.25", "0.25", "scale", "alpha / r", "a quarter"), P("Repeat with the same alpha/r, or with rsLoRA", "same scale", "256", "rslora", "alpha to"), P("Compare training and held-out loss to tell weak training from overfitting", "held-out", "training loss", "overfit")],
      model: "The comparison changed two things. With alpha at 32, the scale alpha / r is 2 at rank 16 but only 0.25 at rank 128, so the larger adapter was turned down eightfold. I'd repeat it with alpha at 256, or with rsLoRA, and give each a fair learning rate. Then I'd compare training loss with held-out loss. If training loss is high too, the update was too weak. If only held-out loss is worse, rank 128 really is memorising." }]
});
POST("lora", 2, {
  id: "zero-initialisation", title: "Zero initialisation: starting from nothing", short: "Zero start", rel: ["matrix-rank", "lora-rank"],
  subs: ["Starting as the original", "Why not both zero", "The first step", "When both are random", "An easy check", "Smarter starts"],
  summary: "LoRA sets one of its two matrices to zero and the other to random numbers. The model starts out unchanged, yet can still learn from the first step.",
  intro: "You add millions of new numbers to a model that works. What should they be at the start? Random numbers would damage it at once. All zeros would leave it unable to learn. LoRA's answer is to do one of each, and it's a lovely small piece of design.",
  sections: [
    { h: "Do no harm", p: [
      "The adapter adds B·A to the original weights. If B is all zeros, then B·A is zero, whatever A contains. So at step 0 the model gives exactly the same answers as before.",
      "That's valuable. Training starts from everything the base model can do, and moves away only as far as the data demands. If you begin with random noise, the first few hundred steps go into repairing damage."],
      f: "step 0:  W + B·A = W + 0 = W" },
    { h: "Why not set both to zero?", p: [
      "Look at how the gradients flow. Call the gradient of the full weight matrix G. Then B's gradient is G·Aᵀ, and A's gradient is Bᵀ·G. Each depends on the **other** matrix.",
      "If both are zero, both gradients are zero. Nothing ever moves, and training runs for hours without learning. If only B is zero, then A's gradient is zero at first, but B's isn't, because A is random. B takes the first step, and from then on both can learn."],
      f: "gradient of B = G·Aᵀ      gradient of A = Bᵀ·G" },
    { h: "A worked example", p: [
      "Shrink it to single numbers. W = 2, and the input is 1, so the model says 2. The target is 3. Set A = 0.5 and B = 0. The error is 2 − 3 = −1, and that's G as well.",
      "B's gradient is −1 × 0.5 = −0.5, and A's is 0 × −1 = 0. With a learning rate of 1, B becomes 0.5 and A stays at 0.5. The update is now B × A = 0.25, so the model says 2.25: one step in the right direction. In the next step both move, and the model gets to 2.77. After that it swings around 3, because a learning rate of 1 is far too bold. Real training takes much smaller steps."],
      c: `def train(a, b, steps=4, w=2.0, target=3.0, lr=1.0):
    out = []
    for _ in range(steps):
        g = (w + b * a) - target          # gradient of the full weight
        a, b = a - lr * b * g, b - lr * a * g
        out.append(round(w + b * a, 3))
    return out

print(train(a=0.5, b=0.0))   # [2.25, 2.766, 3.167, 2.81]
print(train(a=0.0, b=0.0))   # [2.0, 2.0, 2.0, 2.0]  never learns` },
    { h: "Which one gets the zeros?", p: [
      "LoRA sets B to zero and A to random numbers. In principle it would work the other way round too. A reads the input and picks out r features, B writes the result. With a random A, the adapter starts with a random but usable selection of features.",
      "In practice, B does more of the learning early on. **LoRA+** builds on that and gives B a much higher learning rate than A."] },
    { h: "Smarter starts", p: [
      "Because the start matters, there are other proposals. **PiSSA** begins with the strongest patterns of the original weights and trains those, so it often learns faster in the first steps.",
      "It costs you something. The frozen part is no longer the original model, so you have to handle the files with care. For most projects the plain start is good enough, and it has the advantage that everyone's tools expect it."] },
    { h: "What people get wrong", p: [
      "**“Zeros mean the model has to learn from scratch.”** The opposite is true. Zeros mean it starts with everything the base model knows.",
      "**“Loss isn't moving in the first steps, so it's broken.”** The update starts at zero and grows slowly. Give it a few dozen steps. If nothing has changed after that, check that the adapter is really being trained.",
      "**“If the output changes at step 0, that's normal.”** It isn't. It points to a wrong template, a different precision, or an old adapter that is still loaded."] },
    { h: "When this matters in your work", p: [
      "It gives you a free test. Before training, compare the outputs with and without the fresh adapter. They have to be the same, apart from tiny rounding. That takes a minute and finds setup errors that otherwise cost a day.",
      "The same pattern helps whenever you add a part to a model that already works: start the new part so that it does nothing, and let training turn it up."] }],
  uses: [
    { h: "Adding control to image models", p: "ControlNet attaches new parts through layers that start at zero, so the image model still works on the first training step." },
    { h: "Deeper networks", p: "Some networks start the last layer of each block at zero. Every block then does nothing at first, which makes very deep stacks easier to train." }],
  cases: [C("Convirza", "Convirza scores phone calls for about 60 indicators, such as empathy or whether the agent offered an appointment. Each one has its own LoRA adapter on one shared Llama 3 8B model. As every adapter is purely a difference from that base, it can be trained, switched or removed without touching the others. The company reports F1 scores 8% higher than with OpenAI's models at a tenth of the cost, and built over 20 adapters in the first month.", "https://predibase.com/blog/convirza-case-study", "Predibase: Convirza case study")],
  research: [
    L("LoRA", "https://arxiv.org/abs/2106.09685", "Introduces the zero start for B in a single sentence."),
    L("LoRA+", "https://arxiv.org/abs/2402.12354", "Explains why A and B should learn at different speeds."),
    L("PiSSA", "https://arxiv.org/abs/2404.02948", "Starts from the strongest patterns of the weights instead of zeros."),
    L("Beyond Zero Initialization", "https://arxiv.org/abs/2505.23194", "Studies how the size of the starting values changes fine-tuning, and proposes starts that aren't zero.")],
  links: [],
  cards: [
    Q("What does the model output at step 0 with a fresh LoRA adapter?", "Exactly what the base model outputs, because B·A is zero.", ["The same as the base model", "Slightly noisy base outputs", "Zeros, until B is trained", "Random text for a few steps"], ["same|base|original|unchanged|identical"]),
    Q("What happens if A and B both start at zero?", "Both gradients are zero, so nothing ever learns.", ["Neither can ever learn", "Both learn, but slowly", "Only B can learn", "Training becomes unstable"], ["never|neither|nothing|can't|cannot|not learn|stuck"]),
    Q("Which matrix moves in the very first step, and why?", "B, because its gradient depends on A, which is random and not zero.", ["B, as its gradient depends on A", "A, as its gradient depends on B", "Both, by the same amount", "Neither, the first step only measures"], ["b"]),
    Q("What's the harm in starting both matrices with random numbers?", "The model is damaged at once, and early training goes into repairing it.", ["The working model is damaged at once", "The gradients become exactly zero", "The adapter takes up more memory", "The two matrices become identical"], ["damag|noise|worse|harm|break|repair"]),
    Q("Before any training, outputs differ with the adapter attached. What does this tell you?", "Something in the setup is wrong, such as the template, the precision or an old adapter.", ["There is a mistake in the setup", "The adapter is working as intended", "The learning rate is too high", "The rank is too large"], ["wrong|mistake|setup|error|bug|template|precision"]),
    Q("How does PiSSA start differently?", "From the strongest patterns of the original weights instead of zeros.", ["From the weights' strongest patterns", "From an adapter for a similar task", "From zeros in both matrices", "From larger random numbers"], ["strong|principal|svd|pattern|singular"])],
  scenarios: [
    { q: "A team's LoRA training has run for six hours. Loss is flat to the last digit, and the outputs are identical to the base model's. What do you check?",
      points: [P("Both matrices may be zero, so gradients are zero", "both", "zero"), P("The adapter may not be trained: frozen, or missing from the optimizer", "frozen", "optimizer", "requires_grad", "trainable"), P("Print the gradients or the size of B after a few steps", "print", "gradient", "norm")],
      model: "Loss that is flat to the last digit means that nothing is being updated. I'd print the number of trainable parameters, then the gradients of A and B after one step. If both are zero, someone probably set both matrices to zero, and then neither can ever move. If there are no gradients at all, the adapter is frozen or was never passed to the optimizer. After the fix I'd check that B has changed after ten steps before starting another long run." },
    { q: "You want to extend a working image model so that it also follows a sketch. In early tests, the new part ruins all images, and the team lowers the learning rate again and again. What would you do instead?",
      points: [P("Start the new part so that its output is zero", "zero", "does nothing"), P("Then the model works unchanged at step 0", "unchanged", "same as", "at step 0"), P("Keep the original weights frozen", "frozen", "freeze"), P("Verify equal outputs before training", "check", "compare", "verify", "identical")],
      model: "The random new part adds noise to a working model from the first step, and a low learning rate only slows the repair. I'd set the last layer of the new part to zero, so that it does nothing at first, and leave the layers before it random so that it can still learn. The original weights stay frozen. Before training I'd compare outputs with and without the new part: they should be identical, because at step 0 nothing has been added. Then training turns the sketch control up gradually." }]
});
POST("lora", 3, {
  id: "qlora", title: "QLoRA: fine-tuning a big model on a small card", short: "QLoRA", rel: ["memory-arithmetic", "ptq-and-qat"],
  subs: ["What is in 4 bits", "Learning through frozen weights", "A format for weights", "Counting the memory", "What it costs", "Merging with care"],
  summary: "Keep the frozen model in 4 bits, train the small adapter in full precision, and a model that needed a server fits on one or two ordinary cards.",
  intro: "With LoRA, hardly anything is trained any more. Nearly all the memory now goes to weights that never change. So why hold them in full precision? That question led to QLoRA, and it put the fine-tuning of 65-billion-parameter models within reach of single researchers.",
  sections: [
    { h: "Two precisions side by side", p: [
      "The **base model** is stored in 4 bits and frozen. The **adapter** stays in 16 bits, because training works through tiny changes, and 4 bits would swallow them.",
      "To compute, the software takes a small group of 4-bit weights, turns it back into 16-bit numbers, multiplies, and throws the result away. At any moment only a little of the model exists in full precision."] },
    { h: "How can it learn through frozen weights?", p: [
      "Freezing means a weight isn't updated. The gradient still passes **through** it on the way back to earlier adapters. For that it's enough to use the rounded weights.",
      "Rounding makes the base slightly worse. But the adapters train on this rounded model, so while they learn the task they also learn to make up for part of the error."] },
    { h: "A worked example", p: [
      "Take a 70B model. In 16 bits its weights need 140 GB. Full fine-tuning adds 140 GB of gradients and, with Adam at 32 bits, 560 GB of optimizer state: 840 GB in all. That's a cluster.",
      "With LoRA only the adapter is trained, but the frozen weights still take 140 GB. With QLoRA they take 35 GB. An adapter with 200 million numbers adds about 2.4 GB for its weights, gradients and optimizer state. In total that's about 37 GB, plus the working memory for your batches."],
      c: `def training_gb(billions, weight_bits, trained_billions):
    weights = billions * weight_bits / 8
    adam = trained_billions * (2 + 8)      # 16-bit gradients, two 32-bit averages
    return weights + adam

print(training_gb(70, 16, 70))                     # 840.0  full fine-tuning
print(round(training_gb(70, 16, 0.2) + 0.4, 1))    # 142.4  LoRA
print(round(training_gb(70, 4, 0.2) + 0.4, 1))     # 37.4   QLoRA` },
    { h: "Three ideas in the paper", p: [
      "**NF4** is a 4-bit format whose 16 levels are spaced for the bell curve that weights usually follow: close together near zero, further apart at the edges.",
      "**Double quantization** also compresses the scales that each small group needs, which saves about 0.4 bits per weight. And **paged optimizers** move data to normal memory for a moment when a long example would otherwise crash the run."] },
    { h: "What you pay", p: [
      "**Time.** Unpacking 4-bit weights at each step costs something, so QLoRA is usually slower per step than LoRA on a card with enough memory. If the model fits in 16 or 8 bits, you may not need it.",
      "**A little quality.** In many tests the difference is hard to see. At 4 bits it's usually small, and at 2 or 3 bits it grows quickly."] },
    { h: "What people get wrong", p: [
      "**“QLoRA gives me a small 4-bit model.”** It gives you an adapter. How you store the model for users is a separate decision.",
      "**“Merge the adapter into the 4-bit weights and be done.”** The merged result has to be rounded again, and that can wipe out part of what the adapter learned. Merge into the 16-bit weights, then quantize, then test again.",
      "**“If the weights fit, it will run.”** Batches need memory as well. Long examples are usually what makes a run crash."] },
    { h: "When this matters in your work", p: [
      "Use it when the model doesn't fit otherwise. The usual order for saving memory: shorter examples, smaller batches with gradient accumulation, gradient checkpointing, then 8 bits, then 4.",
      "It's also an excellent way to **try things out**. Test on a rented card for a few dollars whether fine-tuning helps at all. If it does, repeat the final run with more precision on larger hardware and compare."] }],
  uses: [
    { h: "Fine-tuning at home", p: "An 8B model with a QLoRA adapter trains on a gaming card with 12 to 16 GB, so students can experiment without a server." },
    { h: "Private data", p: "Clinics and law firms can tune a model on one machine in their own building, without sending any files out." }],
  cases: [C("Answer.AI", "In 2024 Answer.AI, with Tim Dettmers and Hugging Face, trained a 70-billion-parameter model on two gaming cards with 24 GB each. The weights take 140 GB at 16 bits and about 35 GB at 4 bits, still too much for one card. So they combined QLoRA with a method that splits the model over several cards, and loaded it layer by layer. A machine like that costs under $10,000. They called it an early version, with shorter examples than they had hoped for.", "https://www.answer.ai/posts/2024-03-06-fsdp-qlora.html", "Answer.AI: Train a 70B model at home")],
  research: [
    L("QLoRA", "https://arxiv.org/abs/2305.14314", "The original paper, with NF4, double quantization and a 65B model on one 48 GB card."),
    L("LoRA", "https://arxiv.org/abs/2106.09685", "The method that QLoRA builds on."),
    L("A Survey of Low-bit Large Language Models", "https://arxiv.org/abs/2409.16694", "Places QLoRA among the other ways to train and run models in few bits."),
    L("LoRA Land", "https://arxiv.org/abs/2405.00732", "310 QLoRA models based on Mistral 7B. On average they beat GPT-4 on 31 narrow tasks.")],
  links: [],
  cards: [
    Q("What is in 4 bits in QLoRA, and what isn't?", "The frozen base is in 4 bits. The adapter being trained stays in 16 bits.", ["Base in 4 bits, adapter in 16", "Adapter in 4 bits, base in 16", "Both of them in 4 bits", "Only the gradients in 4 bits"], ["base|frozen|model", "adapter|lora"]),
    Q("Why isn't the adapter held in 4 bits while it trains?", "Training makes tiny changes, and coarse rounding would swallow them.", ["Its tiny updates would be rounded away", "It would then need its own scale", "It's too small for 4-bit storage", "The GPU can't add 4-bit numbers"], ["tiny|small|fine|round|swallow|lost|precision"]),
    Q("How much memory do the weights of a 70B model take in 16 and in 4 bits?", "About 140 GB in 16 bits and 35 GB in 4 bits.", ["140 GB and 35 GB", "70 GB and 18 GB", "280 GB and 70 GB", "140 GB and 17.5 GB"], ["140", "35"]),
    Q("What's special about NF4?", "Its 16 levels are spaced for the bell curve of weights, closer together near zero.", ["Its levels fit the bell curve of weights", "Its levels are evenly spaced", "It uses 4 bits only for large weights", "It needs no scale for its groups"], ["bell|normal|near zero|distribution|curve"]),
    Q("When would you choose LoRA over QLoRA?", "When the model fits in 8 or 16 bits: it runs faster and avoids the rounding error.", ["When the model fits without 4 bits", "When the training set is small", "When you need several adapters", "When the task is about style"], ["fit|enough memory|enough room"]),
    Q("How do you turn a QLoRA adapter into a 4-bit model for users?", "Merge it into the 16-bit weights, quantize after that, and test again.", ["Merge in 16 bits, then quantize", "Merge right into the 4-bit weights", "Quantize the adapter, then add it", "Train again without the adapter"], ["16|full precision|unquantized", "then|after|quantiz"])],
  scenarios: [
    { q: "A hospital wants to tune a 32B model on doctors' letters. The data can't leave the building, and there is one server with a single 48 GB card. How do you plan it?",
      points: [P("In 16 bits the weights need 64 GB, in 4 bits 16 GB, so QLoRA fits", "qlora", "16 gb", "64"), P("Leave room for batches; limit length, use gradient checkpointing", "length", "checkpoint", "batch", "accumul"), P("Compare with a good prompt on held-out letters", "baseline", "held-out", "prompt"), P("Remove names and check what the model repeats", "names", "anonym", "memoris", "repeat")],
      model: "In 16 bits the weights alone take 64 GB, which is too much. In 4 bits they take about 16 GB, so QLoRA fits well and leaves room for batches. I'd measure how long the letters are, cap the length, and use gradient checkpointing with small batches. First I'd set a baseline: a good prompt on held-out letters. Names should be removed before training, since a model can memorise them. For use, I'd merge in 16 bits, quantize again and repeat the test." },
    { q: "A developer trained with QLoRA and got excellent results. They merged the adapter into the 4-bit model, and now quality is clearly worse. What happened, and what do you recommend?",
      points: [P("Merging into 4 bits means rounding again, which loses part of the update", "round", "again"), P("Merge into the 16-bit base, then quantize", "16-bit", "original weights", "full precision"), P("Or serve the adapter separately", "separate", "unmerged", "alongside"), P("Test after each step", "test", "compare", "measure")],
      model: "The adapter's changes are often smaller than the gap between two 4-bit levels. Merged into the 4-bit weights, everything is rounded again, and part of the training disappears. I'd load the original 16-bit weights, merge there, and then quantize with a good method and a few real examples. Or keep the adapter separate and serve it alongside the 4-bit base, which is exactly how it was trained. Either way, run the same test after each step, so you can see where quality is lost." }]
});
POST("lora", 4, {
  id: "fine-tuning-or-rag", title: "Fine-tuning or RAG?", short: "Fine-tuning vs RAG", rel: ["rag", "error-analysis"],
  subs: ["Two different gaps", "Why facts don't stick", "A diagnosis in one test", "What each costs", "Using both", "Facts that change"],
  summary: "RAG changes what a model knows at the moment of answering. Fine-tuning changes how it behaves. One quick test tells you which of the two you're missing.",
  intro: "“Should we fine-tune, or use RAG?” It sounds like choosing between two brands. It's closer to asking if a new employee needs access to the files or more practice. Someone who can't find the price list won't get better through training. Someone who writes clumsy letters won't improve with more folders.",
  sections: [
    { h: "Two kinds of gap", p: [
      "A **knowledge gap** means that the information isn't there: internal documents, last week's prices, this customer's order. The model can't guess it, however clever it is.",
      "A **behaviour gap** means that the information is there and the model does the wrong thing with it: wrong format, wrong tone, the wrong one of 230 categories. It has the files but lacks the practice."] },
    { h: "Why facts don't stick", p: [
      "It seems obvious: train on the handbook, and the model knows the handbook. But facts take hold only when they appear many times in many forms, as they do in pretraining. One document in a small training run leaves a faint trace.",
      "It gets worse. If you train a model to state things it doesn't really know, you also teach it that **stating things it doesn't know** is fine. Researchers found that models invent more as they learn new facts this way. And a fact in the weights has no source you could check, and no delete button."] },
    { h: "The test that decides", p: [
      "Take 50 questions that go wrong today. For each, paste the right information into the prompt by hand and ask again.",
      "If the answer is now right, it was a knowledge gap: build RAG. If it's still wrong, it's a behaviour gap: improve the prompt with examples, then consider fine-tuning. The test takes an afternoon and has saved many teams a quarter."] },
    { h: "A worked example", p: [
      "A support bot gets 50 hard questions, and 20 of its answers are right. With the right passage pasted in, it gets 41. So 21 of the 30 mistakes were missing knowledge, which is 70%. The remaining 9, or 30%, are behaviour.",
      "Now you know the order. Good retrieval can lift the bot from 40% to at most 82%. Fine-tuning alone would work on the smaller part. After RAG, look at the 9: if six of them are format errors, two good examples in the prompt may be enough."],
      c: `total, right_now, right_with_passage = 50, 20, 41

mistakes = total - right_now
knowledge = right_with_passage - right_now
behaviour = total - right_with_passage

print(f"knowledge {knowledge / mistakes:.0%}, behaviour {behaviour / mistakes:.0%}")
print(f"best case with perfect retrieval: {right_with_passage / total:.0%}")` },
    { h: "Using both", p: [
      "The two work well together. RAG supplies the facts, and a tuned model has learned to use them well: to quote correctly, to ignore unhelpful passages, and to say when the answer isn't there.",
      "**RAFT** trains exactly that. Its examples contain the right document along with distracting ones, so the model practises an open-book exam under real conditions."] },
    { h: "What people get wrong", p: [
      "**“Fine-tuning is the professional way and RAG is a workaround.”** For facts that change, RAG is the better design, not the cheaper substitute.",
      "**“RAG solves everything if the search is good enough.”** On judgement, extra text can even hurt, because the model copies a similar case and misses what makes this one different.",
      "**“We'll decide by cost.”** Decide by the kind of gap. The cheaper way to not solve the problem is still a waste."] },
    { h: "When this matters in your work", p: [
      "At the start of nearly every project with a language model. Do the 50-question test before anyone draws an architecture.",
      "And ask two more questions. How often does the information change? If it's more often than you'd want to retrain, keep it outside. Do some people have to be kept from seeing it? A model can't keep a trained fact from certain users, while a search can."] }],
  uses: [
    { h: "Internal assistants", p: "Policies and guides change, and people need to see the source. That's a clear case for RAG." },
    { h: "Sorting and extracting", p: "Codes, categories and fixed formats follow stable rules, so a small tuned model does them faster and cheaper." }],
  cases: [C("Checkr", "Checkr runs background checks and has to sort the hardest 2% of records into 230 categories. GPT-4 with a prompt got 80 to 82% of them right. RAG helped a lot on easy cases, up to 96%, but made the hard ones worse, because similar records misled the model. A fine-tuned Llama 3 8B reached 90% on them. It was also five times cheaper and, at 0.15 seconds, 30 times faster. The gap was in judgement, not in knowledge.", "https://predibase.com/blog/how-checkr-streamlines-background-checks-with-fine-tuned-small-language", "Predibase: How Checkr uses small fine-tuned models")],
  research: [
    L("Fine-Tuning or Retrieval?", "https://arxiv.org/abs/2312.05934", "Compares both for teaching facts. RAG won clearly, for old and new facts alike."),
    L("Does Fine-Tuning LLMs on New Knowledge Encourage Hallucinations?", "https://arxiv.org/abs/2405.05904", "Shows that models invent more as they learn unknown facts through fine-tuning."),
    L("RAFT", "https://arxiv.org/abs/2403.10131", "Combines the two: trains models to answer from documents while ignoring distracting ones."),
    L("Retrieval-Augmented Generation", "https://arxiv.org/abs/2005.11401", "The paper that gave RAG its name. It trained the search and the generator together.")],
  links: [],
  cards: [
    Q("What does RAG change, and what does fine-tuning change?", "RAG changes what the model knows when it answers. Fine-tuning changes how it behaves.", ["RAG: knowledge. Fine-tuning: behaviour", "RAG: behaviour. Fine-tuning: knowledge", "RAG: speed. Fine-tuning: accuracy", "RAG: the prompt. Fine-tuning: the search"], ["know|fact|information", "behav|style|format|tone|skill"]),
    Q("How do you find out in an afternoon which one you need?", "Paste the right information into failed prompts. If the answers become right, it was a knowledge gap.", ["Paste the right facts in and ask again", "Fine-tune on ten examples and compare", "Ask the model what it's missing", "Raise the temperature and compare"], ["paste|give|add|put|provide|right facts", "fact|information|passage|document|context|prompt"]),
    Q("Why does training on a handbook make a poor memory for facts?", "Facts seen only a few times barely stick, and the model learns to state things it doesn't know.", ["Rare facts barely stick, and it learns to bluff", "The handbook is too long for the context", "The adapter deletes what it knew before", "The facts are stored but can't be printed"], ["stick|few times|rare|faint|once", "invent|bluff|hallucinat|doesn't know|make up"]),
    Q("20 of 50 are right today, 41 with the right passage pasted in. What part of the mistakes is missing knowledge?", "21 of 30 mistakes, so 70%.", ["70%", "42%", "82%", "51%"], ["70|21"]),
    Q("When can retrieved examples make answers worse?", "On hard judgement calls, when the model copies a similar case that differs in the detail that matters.", ["When similar cases differ in what matters", "When the documents are very recent", "When the question has a single answer", "When the model has been fine-tuned"], ["similar|mislead|copy|differ"]),
    Q("Why should information that some users may not see stay out of the weights?", "A model can't keep a trained fact from certain people. A search can filter by permission.", ["The weights can't check permissions", "The weights would grow too large", "Private facts slow down training", "Tuned models forget private facts first"], ["permission|filter|keep|check|access|who"])],
  scenarios: [
    { q: "A bank's assistant explains products correctly but writes in long paragraphs, forgets the required legal sentence, and mixes up two customer groups. The team wants to load more documents into RAG. What do you think?",
      points: [P("The knowledge is there; it's a behaviour gap", "behaviour", "knowledge is there", "not missing"), P("First a clearer prompt with examples", "prompt", "examples"), P("Then fine-tune on several hundred approved answers if needed", "fine-tun", "approved"), P("Add the legal sentence in code", "in code", "template", "automatically")],
      model: "The facts are right, so more documents won't help. Length, tone and a missing sentence are behaviour. I'd add the legal sentence in code, because something required shouldn't depend on a model. Then I'd put a clear structure and three good examples in the prompt, including the two customer groups side by side. If 50 test cases still show errors, I'd fine-tune with several hundred approved answers and leave the product facts in RAG as they are." },
    { q: "A law firm has fine-tuned a model on 10,000 of its own contracts. It writes in the firm's style but invents clauses and quotes contracts that don't exist. The partners want to train on 50,000. Your advice?",
      points: [P("More training won't fix this and may increase inventing", "won't", "more invent", "worse", "hallucinat"), P("Keep the model for style and add search over the contracts", "search", "retriev", "rag"), P("Require quotes with sources and check them in code", "source", "quote", "cite", "check"), P("Access rights between clients", "access", "client", "permission", "confidential")],
      model: "The training worked for what it does well: style. It doesn't make a reliable archive, and more contracts would mostly teach the model to state clauses with even more confidence. That won't stop the inventing. I'd keep it as the writer and add a search over the contracts, so that each clause comes from a real document. Quotes need a source, and code checks that the text really appears there. Access rights belong in the search too. In a law firm, one client's terms must never surface in another's draft." }]
});
POST("lora", 5, {
  id: "adapter-capacity", title: "How much an adapter can hold", short: "Adapter capacity", rel: ["lora-rank", "matrix-rank"],
  subs: ["A limited store", "A rule of thumb", "How much is in the data", "When it's full", "Why RL needs little", "What to do about it"],
  summary: "An adapter can take in only so much from its training data. A simple estimate shows if yours is big enough, and it usually is by a wide margin.",
  intro: "Think of an adapter as a notebook. For the house rules of one company, a few pages are plenty. For a whole encyclopedia, they aren't. So before you choose a rank, there's a better question to ask: how much is there to write down?",
  sections: [
    { h: "A store with a limit", p: [
      "Every number in an adapter can hold a little information. More numbers, more room. As long as the training data has less to teach than the adapter can hold, LoRA learns just as well as full fine-tuning.",
      "Once there's more, the adapter has to choose. It learns the common patterns and drops the rest, and its loss stays above that of full fine-tuning, no matter how long you train."] },
    { h: "Two rough numbers", p: [
      "Thinking Machines compared LoRA with full fine-tuning over many sizes and offers two estimates. A network can store about **2 bits per parameter**. And a training example contains at most around **1 bit of new information per token**, often much less, since most text is predictable.",
      "Set the two against each other, and you have a first check. It's rough, but it tells you whether you're off by a factor of 100 or right at the edge."],
      f: "enough room if   2 × adapter parameters  >  tokens to learn" },
    { h: "A worked example", p: [
      "On a model the size of Llama 3.1 8B, an adapter on all layers has about 2.62 million parameters per unit of rank. At rank 16 that's 41.9 million, or room for about 84 million bits.",
      "Suppose you have 10,000 support answers of 500 tokens. That's 5 million bits at most: 6% of the room. Even 100,000 examples fill only 60%. With 1 million examples you'd need 500 million bits, six times too many. For that you'd need a rank of about 95, or full fine-tuning."],
      c: `PER_RANK = 2_621_440            # all layers of an 8B model

def share_used(examples, tokens, rank):
    return examples * tokens / (2 * rank * PER_RANK)

def rank_needed(examples, tokens):
    return examples * tokens / (2 * PER_RANK)

for n in (10_000, 100_000, 1_000_000):
    print(f"{n:>9,}  {share_used(n, 500, 16):5.0%}  rank {rank_needed(n, 500):.0f}")` },
    { h: "Only what is learned counts", p: [
      "In supervised tuning, usually only the answers are learned, not the questions. So count the tokens of the answers. Repeated phrases add almost nothing: a greeting that is always the same is learned once.",
      "This is also why the 1 bit is an upper limit. Good, consistent data often contains much less, and that makes it easier to learn, not harder."] },
    { h: "Why reinforcement learning needs so little", p: [
      "In RL, a whole answer of a thousand tokens earns one score: right or wrong. That's around 1 bit for the entire attempt, not per token.",
      "So even tiny adapters have plenty of room. In the same study, rank 1 kept up with full fine-tuning in RL. On the 8B model that's only about 3 million trained numbers."] },
    { h: "What people get wrong", p: [
      "**“Large models need larger ranks.”** The adapter grows with the model by itself, because the matrices are bigger. What matters is the amount of data.",
      "**“If the capacity is enough, the result will be good.”** It only means that there's room. Bad examples fit into it just as well as good ones.",
      "**“More room does no harm.”** It leaves space for memorising names, typing errors and private details."] },
    { h: "When this matters in your work", p: [
      "For most company projects, with a few thousand to tens of thousands of examples, capacity isn't the problem. Do the sum once, cross it off, and turn to the data.",
      "It gets serious in two cases: continued training on large amounts of raw text, and copying a big model's behaviour from millions of answers. There, plan for high ranks or full fine-tuning from the beginning."] }],
  uses: [
    { h: "Planning a training run", p: "Count the answer tokens before renting GPUs. The sum tells you if rank 16 will do or if you need a different method." },
    { h: "Protecting privacy", p: "A smaller adapter has less room to memorise single customers. It's a useful extra layer, though not a replacement for removing names." }],
  cases: [C("Thinking Machines", "In 2025 the lab of former OpenAI staff compared LoRA at ranks from 1 to 512 with full fine-tuning, on models from Llama and Qwen. On small and medium datasets both learned equally well. On large ones, low ranks fell behind at the point where the estimate says the adapter is full. LoRA got there with a little over two thirds of the computing work. The lab built its training service Tinker around LoRA.", "https://thinkingmachines.ai/blog/lora/", "Thinking Machines: LoRA Without Regret")],
  research: [
    L("How Much Can a LoRA Adapter Memorize?", "https://arxiv.org/abs/2607.21351", "A direct study of the question in this lesson."),
    L("LoRA Learns Less and Forgets Less", "https://arxiv.org/abs/2405.09673", "Shows the limit in practice: on large code and maths datasets LoRA learned less, but also forgot less."),
    L("Intrinsic Dimensionality", "https://arxiv.org/abs/2012.13255", "Why small tasks need so few free numbers."),
    L("S-LoRA", "https://arxiv.org/abs/2311.03285", "Serves thousands of adapters on one machine, where the size of each one starts to count.")],
  links: [],
  cards: [
    Q("When does LoRA learn less than full fine-tuning, no matter how long you train?", "When the data has more to teach than the adapter can hold.", ["When the data holds more than the adapter can", "When the learning rate is slightly too low", "When the base model is larger than 8B", "When all layers have an adapter"], ["more|full|exceed|too much|capacity|hold|room"]),
    Q("Roughly how much can one trained parameter store?", "About 2 bits.", ["About 2 bits", "About 16 bits", "About 1 token", "About 1 example"], ["2|two"]),
    Q("An adapter has 41.9 million parameters. How many answer tokens fit, at 1 bit each?", "About 84 million, at 2 bits per parameter.", ["About 84 million", "About 42 million", "About 21 million", "About 670 million"], ["84|83"]),
    Q("Which tokens do you count in supervised tuning?", "Those of the answers, because the model learns only to produce those.", ["Those of the answers", "Those of the questions", "Those of both together", "Those of the system prompt"], ["answer|output|response|completion"]),
    Q("Why is rank 1 enough for reinforcement learning so often?", "Each attempt gives only one score, about 1 bit, so there's little to store.", ["Each attempt teaches only about one bit", "RL changes only a single layer", "RL uses much shorter answers", "The base model is retrained as well"], ["one bit|1 bit|one score|single score|little|few bits"]),
    Q("Your adapter is only 6% full by the estimate, but results are poor. Where do you look?", "At the data and the learning rate. Room isn't the problem.", ["At the data and the learning rate", "At a higher rank for all layers", "At full fine-tuning right away", "At a larger base model first"], ["data|example|learning rate"])],
  scenarios: [
    { q: "A company wants to continue training an 8B model on 2 billion tokens of technical manuals, using LoRA at rank 16 because that's what the tutorial said. What do you say?",
      points: [P("The adapter holds roughly 84 million bits; the data can contain far more", "84", "far more", "too small", "over capacity"), P("Use full fine-tuning or a much higher rank", "full fine-tuning", "higher rank", "much higher"), P("Ask if facts should come from RAG instead", "rag", "retriev", "search"), P("Test on a part of the data first", "part of", "small test", "pilot", "first")],
      model: "Rank 16 on all layers gives about 42 million parameters, enough for roughly 84 million bits. Two billion tokens can hold more than 20 times that, so the adapter would learn the tone and drop most of the content. First I'd ask about the goal. If people need facts from the manuals, a search with sources is cheaper and easier to update. If the model really has to learn the language of the field, plan for full fine-tuning, and test it on a part of the data first." },
    { q: "A team has 3,000 examples of 400 tokens and trains at rank 256 “to be safe”. The model repeats customers' names from the training data. What went wrong, and what do you change?",
      points: [P("1.2 million tokens against room for over a billion bits: far too much space", "1.2 million", "far too", "too much room", "much larger"), P("Lower the rank, for example to 8 or 16, and use fewer passes", "lower", "rank 8", "rank 16", "fewer"), P("Remove names from the data", "remove", "names", "anonym"), P("Test for repeated private details before release", "test", "check", "probe")],
      model: "They have about 1.2 million tokens to learn, and at rank 256 on an 8B model, room for over a billion bits. With that much space, the model can store single examples word for word. I'd remove or replace the names first, because no setting makes private data safe. Then I'd lower the rank to 8 or 16, train for fewer passes, and stop when held-out loss rises. Before release I'd test on purpose whether it still completes real names, and I'd delete the old adapter." }]
});
