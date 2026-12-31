/* Optional posts on each subtopic of the Distillation lesson. */
POST("distillation", 0, {
  id: "soft-labels", title: "Soft labels: learning from almost right", short: "Soft labels", rel: ["distillation-temperature", "ptq-and-qat"],
  subs: ["Hard and soft", "Two equal students", "Why fewer examples", "When the teacher errs", "What you need access to", "Soft without a teacher"],
  summary: "A hard label names the right answer. A soft label also says how close each wrong answer was. That extra information lets a small model learn more from the same examples.",
  intro: "Two teachers mark the same photo. One writes “cat”. The other writes “cat, though it does look a bit like a fox, and nothing like a car”. The second pupil learned something about foxes from a picture of a cat. That's the whole idea of soft labels.",
  sections: [
    { h: "Hard and soft", p: [
      "A **hard label** is a single answer: cat, and nothing else. In numbers, that's 100% for cat and 0% for all the rest. It claims that a fox and a car are equally wrong.",
      "A **soft label** is the full set of probabilities a trained model gives: cat 90%, fox 8%, car 2%. Geoffrey Hinton called the pattern in the small numbers **dark knowledge**. It shows how the teacher sees the world, and no one had to write it down."] },
    { h: "A worked example", p: [
      "Take that teacher and two students. Student A says cat 90%, fox 2%, car 8%. Student B says cat 90%, fox 8%, car 2%. With a hard label, both get the same loss, because only the 90% counts: −ln(0.9) = 0.105.",
      "Against the soft label they differ. KL divergence measures the distance between two sets of probabilities. For B it's 0, and for A it's 0.083. Only the soft label tells A that it has confused foxes with cars."],
      c: `import numpy as np

teacher = np.array([0.90, 0.08, 0.02])      # cat, fox, car
students = {"A": np.array([0.90, 0.02, 0.08]),
            "B": np.array([0.90, 0.08, 0.02])}

for name, p in students.items():
    hard = -np.log(p[0])                          # only the right answer counts
    soft = (teacher * np.log(teacher / p)).sum()  # the whole pattern counts
    print(name, hard.round(3), soft.round(3))
# A 0.105 0.083
# B 0.105 0.0`, f: "KL(teacher ‖ student) = Σ pₜ · ln(pₜ / pₛ)" },
    { h: "Why you need fewer examples", p: [
      "With 1,000 possible classes, a hard label is one fact per example. A soft label is 1,000 numbers, and many of them are informative. For a language model, the teacher scores its whole vocabulary at **every token**.",
      "Soft labels also vary less. A borderline case gets a hard label by chance: one person says “complaint”, the next says “question”. A teacher's 55 to 45 is honest about it, and the student isn't pushed to be certain where nobody is."] },
    { h: "When the teacher is wrong", p: [
      "The student copies the pattern, mistakes included. That's why many setups mix in the true label, if there is one. The weight between the two is something to test.",
      "A teacher that's too sure of itself is a different problem. If it says 99.99% for everything, its soft labels carry hardly more than hard ones. A **temperature** can bring the small numbers back out."] },
    { h: "What you need access to", p: [
      "You need the teacher's probabilities, and preferably for all options. With your own or an open model you have them. Many commercial APIs return only text, or the few most likely tokens.",
      "For language models, both also need the same vocabulary, or the numbers won't line up. If one of these is missing, train on the teacher's text and treat it as hard labels. You lose some information, but it's simple and it works."] },
    { h: "What people get wrong", p: [
      "**“Soft means uncertain, so it's worse.”** The softness carries the information. A teacher that always says 100% has less to give.",
      "**“The student can't get better than the teacher.”** Sometimes it does, when it sees far more examples than the teacher and the teacher's random errors average out.",
      "**“Label smoothing is the same thing.”** Smoothing gives every wrong answer the same small share. It makes the model less sure of itself, but it says nothing about foxes."] },
    { h: "When this matters in your work", p: [
      "Whenever a big model sorts, ranks or scores something and you want a small one to take over. Store the **scores**, not just the winning label. It costs nothing at the time, and you can't get them back later.",
      "It helps with people too. If five people label the same case and three say yes, keep the 60%. Averaged votes are soft labels, and they're better than a forced majority."] }],
  uses: [
    { h: "Ranking and search", p: "A slow, careful model scores pairs of queries and products, and a fast one learns to give the same scores." },
    { h: "Unclear cases", p: "In moderation and medicine, experts often disagree. Training on the share of votes keeps that information." }],
  cases: [C("Walmart", "Walmart uses a large language model to judge how well a product fits a search. It's too slow to run while a customer waits. So it acts as the teacher: its soft scores train a much smaller model to reproduce the difference in relevance between two products. The team created many extra training pairs this way. With enough of them, the student even beat its teacher. It now runs on Walmart.com, where the company reports significantly positive results.", "https://arxiv.org/abs/2505.07105", "Walmart: Knowledge distillation for search relevance")],
  research: [
    L("Distilling the Knowledge in a Neural Network", "https://arxiv.org/abs/1503.02531", "The paper by Hinton, Vinyals and Dean that made soft labels popular."),
    L("DistilBERT", "https://arxiv.org/abs/1910.01108", "40% smaller than BERT, 60% faster, and it kept 97% of the language understanding."),
    L("A Survey on Knowledge Distillation of Large Language Models", "https://arxiv.org/abs/2402.13116", "How the idea carries over to language models."),
    L("Subliminal Learning", "https://arxiv.org/abs/2507.14805", "A warning: students can pick up a teacher's traits from data that seems to have nothing to do with them.")],
  links: [],
  cards: [
    Q("What does a soft label contain that a hard one doesn't?", "How likely each wrong answer was, and so how close it came.", ["How close each wrong answer was", "Which examples are the hardest", "How long the teacher needed", "Whether the right answer is certain"], ["wrong|other|close|all|probab|each"]),
    Q("Two students both give the right answer 90%. When can their losses still differ?", "With a soft label, because it also compares how they spread the other 10%.", ["With a soft label, over the other 10%", "With a hard label, over the other 10%", "Only if they differ in size", "Only if the learning rates differ"], ["soft|teacher"]),
    Q("Why do soft labels often need fewer examples?", "Each one carries many informative numbers and not just a single fact.", ["Each example carries many numbers", "Each example is seen more often", "The student has fewer weights", "The teacher removes easy cases"], ["many|more information|more|numbers"]),
    Q("What do you need from the teacher for soft labels?", "Its probabilities, not just its final text or answer.", ["Its probabilities for the options", "Its original training data", "Its weights at full precision", "Its answer as plain text"], ["probab|score|logit"]),
    Q("How does label smoothing differ from soft labels?", "Smoothing gives all wrong answers the same share, so it doesn't show which are close.", ["It treats all wrong answers alike", "It needs an even larger teacher", "It works only for language models", "It raises the right answer to 100%"], ["same|alike|equal|all wrong|uniform"]),
    Q("A teacher gives 99.99% to its top answer every time. What does that mean for its soft labels?", "They carry little more than hard labels, unless a temperature brings out the small values.", ["They carry little more than hard labels", "They are ideal, since they're so clear", "They will make the student uncertain", "They must be thrown away"], ["little|hard|no more|almost no|temperature"])],
  scenarios: [
    { q: "A shop has scored 5 million pairs of search and product with a large model. Only “fits” or “doesn't fit” was saved. The small model trained on it ranks products poorly. What do you suggest?",
      points: [P("Yes or no loses how well something fits; save the scores", "score", "probab", "how well"), P("Score a part again with probabilities, not all of it", "part", "sample", "again", "subset"), P("Train on differences between two products", "difference", "margin", "pair", "order"), P("Check against human ratings", "human", "people", "rating")],
      model: "Ranking needs to know how well something fits, and a yes or no has thrown that away. Two products marked “fits” look the same, even if one is perfect and the other just acceptable. I'd let the large model score a sample again, say 500,000 pairs from real searches, and save the probability. The small model then learns the difference between two products for the same search. I'd check the order against human ratings before scoring the rest." },
    { q: "Three nurses sort incoming messages by urgency and disagree on one in five. The project lead wants to delete all unclear cases “to have clean data”. What do you advise?",
      points: [P("The unclear cases are the ones that matter in use", "unclear", "matter", "real use"), P("Keep the share of votes as a soft label", "share", "votes", "soft"), P("Then the model can show uncertainty and hand over to a person", "uncertain", "person", "hand over", "pass"), P("Look for unclear rules behind the disagreement", "rule", "guideline", "definition")],
      model: "I wouldn't delete them. The model will meet such messages every day, and if it only knows clear cases, it'll be confident where it shouldn't be. I'd keep the votes as they are: two of three for “urgent” becomes 67%. The model then learns to be unsure where the nurses are, and unsure cases go to a person. I'd also read a sample of the disagreements with the nurses. Some of them probably come from an unclear rule, and that can be fixed." }]
});
POST("distillation", 1, {
  id: "distillation-temperature", title: "Temperature: making the quiet parts audible", short: "Temperature", rel: ["soft-labels", "scaled-dot-product"],
  subs: ["What T does", "Worked by hand", "Both use the same T", "Why T squared", "Finding a value", "Not the chat setting"],
  summary: "Dividing a model's scores by a temperature flattens its probabilities. In distillation, this turns up the small values so that the student can learn from them.",
  intro: "A well-trained teacher is nearly always sure: 95% for the right answer, and crumbs for all the others. But the crumbs are exactly what the student is supposed to learn from. Temperature is the volume knob that makes them audible.",
  sections: [
    { h: "What it does", p: [
      "A model first computes a raw score for each option, called a **logit**. Softmax turns the scores into probabilities. If you divide all scores by a number T first, the gaps between them shrink, and the probabilities move closer together.",
      "At T = 1 nothing changes. Above 1, the result gets flatter, and for very large T all options become equally likely. Below 1, it gets sharper. The **order** never changes."],
      f: "pᵢ = exp(zᵢ / T) / Σ exp(zⱼ / T)" },
    { h: "A worked example", p: [
      "The scores are 6 for cat, 3 for fox and 0 for car. At T = 1 you get 95.0%, 4.7% and 0.2%. Car is practically silent, and the student hardly notices that fox was 20 times more likely.",
      "At T = 3 the scores become 2, 1 and 0, and the probabilities are 66.5%, 24.5% and 9.0%. The order is the same, but now all three count in the loss. At T = 20 they'd be about 39%, 33% and 28%, and hardly anything of the teacher's opinion would be left."],
      c: `import numpy as np

def soften(scores, T):
    e = np.exp(np.array(scores) / T)
    return (100 * e / e.sum()).round(1)

for T in (1, 3, 20):
    print(T, soften([6, 3, 0], T))
# 1 [95.   4.7  0.2]
# 3 [66.5 24.5  9. ]
# 20 [38.6 33.2 28.6]  roughly` },
    { h: "Both use the same T", p: [
      "In training, you soften the teacher **and** the student with the same T, then compare. If you softened only the teacher, the student would learn to be unsure at T = 1, which nobody wants.",
      "Once training is over, the student runs at T = 1 like any other model. It has learned the right gaps between its scores, so it's as sure of itself as it should be."] },
    { h: "Why the loss is multiplied by T²", p: [
      "Dividing scores by T also makes the gradients smaller, by about 1/T². At T = 3 the soft part of the loss would push only a ninth as hard as before.",
      "If you mix it with the normal loss on true labels, that shifts the balance without your noticing. Multiplying by T² puts it back. Forget this, and you may believe that a higher temperature doesn't work, when you simply made that part of the loss nearly mute."] },
    { h: "Which value?", p: [
      "Values between 1 and 5 are common, with 2 to 4 a sensible start. If the student is **much** smaller than the teacher, lower is often better, because it can't copy all the fine detail and should concentrate on the main points.",
      "For language models with a vocabulary of 100,000 tokens, T is usually near 1. With so many options, a high temperature would give the thousands of nonsense tokens a large share in total."] },
    { h: "What people get wrong", p: [
      "**“It's the temperature I set for chatting.”** The formula is the same, but the purpose isn't. When chatting it controls how varied the text is. In distillation it's only used during training.",
      "**“A higher T gives the student more knowledge.”** Beyond some point, it only adds noise from options the teacher never thought about.",
      "**“Without probabilities I can still set the T.”** If you train on finished text, there's nothing to soften. There, the temperature only decides how varied the teacher writes."] },
    { h: "When this matters in your work", p: [
      "When you distil a classifier or ranking model with your own teacher. Test T = 1, 2 and 4 with a fixed weight between the two losses, and take the best on held-out data.",
      "If all three give the same result, leave it at 1 and spend the time on better data. Before you do, make sure the T² isn't missing."] }],
  uses: [
    { h: "Small classifiers", p: "A phone model learns from a big one which kinds of images are similar, and makes fewer silly mistakes." },
    { h: "Honest probabilities", p: "The same division, called temperature scaling, is used after training to correct a model that's too sure of itself." }],
  cases: [C("Google", "Hinton's team tested it on the speech model behind Android's voice search. Ten separately trained models together were right on 61.1% of the audio frames, and a single one on 58.9%. Ten models are far too slow for a phone service. So they trained one model of the original size on the ten's softened outputs. It reached 60.8%, more than 80% of the gain, at the running cost of a single model. They had tried temperatures of 1, 2, 5 and 10, and 2 worked best.", "https://arxiv.org/abs/1503.02531", "Hinton and colleagues: Distilling the knowledge in a neural network")],
  research: [
    L("Distilling the Knowledge in a Neural Network", "https://arxiv.org/abs/1503.02531", "Introduces the temperature and explains the factor T²."),
    L("Logit Standardization in Knowledge Distillation", "https://arxiv.org/abs/2403.01427", "Argues that teacher and student needn't share one temperature, and scales each by its own spread."),
    L("MiniLLM", "https://arxiv.org/abs/2306.08543", "For language models, changes the direction of the comparison so that the student ignores unlikely tokens."),
    L("GKD: On-Policy Distillation", "https://arxiv.org/abs/2306.13649", "Lets the student write and the teacher correct, with different ways to compare the two.")],
  links: [],
  cards: [
    Q("What does a temperature above 1 do to probabilities?", "It brings them closer together, without changing their order.", ["Brings them closer, same order", "Spreads them apart, same order", "Brings them closer, new order", "Rounds small values to zero"], ["closer|flat|soft|even|smooth"]),
    Q("Why soften the student as well as the teacher during training?", "Otherwise the student would learn to be unsure in normal use at T = 1.", ["Or it would be unsure in normal use", "Or it would copy only the top answer", "Or the gradients would become too large", "Or training would take twice as long"], ["unsure|uncertain|normal|t = 1|same"]),
    Q("Why multiply the soft loss by T²?", "Softening shrinks its gradients by about 1/T², which would shift the balance with the other loss.", ["To undo the smaller gradients", "To make the teacher more certain", "To weigh rare classes more", "To speed up the first steps"], ["gradient|balance|shrink|smaller"]),
    Q("Which T does the student use once it's in service?", "1. The temperature is only used in training.", ["1, as for any other model", "The same T as in training", "The square of the training T", "0, to be as sure as possible"], ["1|one|normal"]),
    Q("When is a lower T often better?", "When the student is much smaller than the teacher and can't copy the fine detail.", ["When the student is far smaller", "When the teacher is very certain", "When there are only three classes", "When there are no true labels"], ["small|tiny|less capacity"]),
    Q("Why does a high T hurt with a vocabulary of 100,000 tokens?", "Thousands of nonsense tokens together get a large share.", ["Nonsense tokens add up to a large share", "The softmax can't be computed any more", "Common words lose their top position", "The student needs a larger vocabulary"], ["nonsense|unlikely|noise|irrelevant|many|thousands"])],
  scenarios: [
    { q: "A team distils an image classifier and reports: at T = 1 the student gains 1.5 points, at T = 4 nothing at all. The code is loss = 0.5 × hard + 0.5 × soft. What do you suspect?",
      points: [P("The factor T² is missing", "t²", "t^2", "squared", "16"), P("At T = 4, the soft part has only about 1/16 of its gradient", "1/16", "sixteen", "weaker", "smaller"), P("Add it and test again with the same balance", "again", "repeat", "add")],
      model: "The factor T² seems to be missing. Dividing the scores by 4 shrinks the soft part's gradients to about 1/16, so at T = 4 the student is learning almost only from the hard labels. That fits a gain of zero. I'd multiply the soft loss by T², repeat the run at 1, 2 and 4, and keep the 0.5 balance the same. I'd also check that both teacher and student are softened with the same T, since that's the second common mistake." },
    { q: "A colleague distils a chat model by sending prompts to a commercial API and training on the answers. They ask you which distillation temperature to set in the training loss. What do you say?",
      points: [P("Without probabilities, there's nothing to soften", "no probabilities", "nothing to soften", "only text", "without"), P("The API's temperature controls variety of the answers", "variety", "varied", "sampling"), P("Better use of time: filter and check the answers", "filter", "check", "clean", "quality"), P("Check the terms of use", "terms", "licence", "allowed")],
      model: "In this setup there's nothing to soften. You get only text and no probabilities, so the loss is ordinary training on the answers. The API has a setting of the same name, but it controls how varied the answers are. A low value gives consistent answers. A middle value with several samples per prompt gives more variety, if you then filter. I'd put the time into filtering out wrong answers, since that decides the quality. And first check that the provider's terms allow it." }]
});
POST("distillation", 2, {
  id: "sequence-distillation", title: "Sequence distillation: learning from written answers", short: "From answers", rel: ["filtering-outputs", "qlora"],
  subs: ["Text as the lesson", "Why text is enough", "What it costs", "Showing the working", "The gap in practice", "Prompts decide"],
  summary: "Let a strong model write good answers to your real questions, then train a small model on them. It needs no access to the inside of the teacher, and it's how most distillation is done today.",
  intro: "Imagine learning to cook from a chef who never explains anything, but whose finished dishes you may taste every day. You'd still get quite good. Sequence distillation works like that: the student sees only the result, thousands of times.",
  sections: [
    { h: "The simplest form", p: [
      "Collect prompts. Have the teacher answer them. Train the student on the pairs, exactly as in ordinary fine-tuning. That's all.",
      "There's no matching of probabilities, so teacher and student can have different sizes, vocabularies and even makers. An API is enough."] },
    { h: "Why text is enough", p: [
      "It seems wasteful to throw away the teacher's probabilities. But for whole texts, the teacher's best answer has a special advantage: it's **consistent**. People write the same thing in a hundred ways, and a small model gets lost trying to imitate them all.",
      "The teacher picks one clear way and sticks to it. The student no longer has to learn the full variety, only one good path. The idea comes from translation, where small models trained on a big model's translations did better than those trained on human ones."] },
    { h: "A worked example", p: [
      "You want 50,000 answers. Each prompt has 500 tokens and each answer 300. At $3 per million input tokens and $15 per million output tokens, one costs $0.0015 + $0.0045 = $0.006. All together that's $300.",
      "Sampling four answers per prompt and keeping the best costs $1,200 at most, and less if the input is cached. Compare that with people: at two dollars per answer it would be $100,000. So the data is cheap. The expensive part is finding out which answers are good."],
      c: `def dataset_cost(prompts, tokens_in, tokens_out, samples=1, price_in=3, price_out=15):
    per_sample = (tokens_in * price_in + tokens_out * price_out) / 1e6
    return prompts * samples * per_sample

print(round(dataset_cost(50_000, 500, 300)))              # 300
print(round(dataset_cost(50_000, 500, 300, samples=4)))   # 1200` },
    { h: "Showing the working", p: [
      "If you train only on final answers to hard problems, the student learns to guess. If the teacher writes out its steps, the student learns the way there. This works even though the student never sees any probabilities.",
      "Reasoning models made this popular. Their long solutions, filtered for correct results, turn small models into surprisingly good problem solvers. It makes training data longer, though, and the student's answers as well."] },
    { h: "The gap in practice", p: [
      "In training, the student always continues from a perfect beginning written by the teacher. In use, it continues from **its own** words. If it makes a small mistake early on, it's in a situation it never practised.",
      "**On-policy distillation** closes this gap. The student writes, and the teacher marks or corrects that text. It costs more, because the teacher has to work along during training, but it teaches the student to recover from its own mistakes."] },
    { h: "What people get wrong", p: [
      "**“The student sounds like the teacher, so it's as good.”** Style is learned first and ability last. Studies found that copied chat models fooled people with confident tone while being wrong much more often. Test facts, not the impression.",
      "**“Any prompts will do.”** The student is good where it has practised. Use real questions from your users, including the odd ones.",
      "**“More answers per prompt beat more prompts.”** Usually new prompts bring more, unless you use the extra answers for choosing the best."] },
    { h: "When this matters in your work", p: [
      "When you do one job very often with a large model and the prompt has settled. Your logs already contain the prompts, and perhaps the answers too, if your users and the provider's terms allow it.",
      "Start with 1,000 to 5,000 good pairs and a small open model with LoRA. If it reaches 90% of the teacher's score, more data is worthwhile. If it reaches 60%, look at the examples first."] }],
  uses: [
    { h: "Taking over a settled job", p: "Summaries of calls or product texts, where a large model has worked well for months and the volume keeps growing." },
    { h: "Small reasoning models", p: "Models for a laptop learn from the written solutions of large ones and solve school and competition maths." }],
  cases: [C("DeepSeek", "DeepSeek had its large reasoning model R1 write solutions and kept about 800,000 samples. With them it trained six smaller open models with 1.5 to 70 billion parameters, using nothing but ordinary fine-tuning. The company also tried reinforcement learning directly on a 32B model. The distilled model of the same size did clearly better. The small models were released together with the big one.", "https://arxiv.org/abs/2501.12948", "DeepSeek: R1 paper")],
  research: [
    L("Distilling Step-by-Step", "https://arxiv.org/abs/2305.02301", "Small models trained on a large one's reasoning beat it on some tasks, with less data."),
    L("DeepSeek-R1", "https://arxiv.org/abs/2501.12948", "The best-known example of distilling reasoning through text."),
    L("The False Promise of Imitating Proprietary LLMs", "https://arxiv.org/abs/2305.15717", "Shows how imitation copies the style far better than the ability."),
    L("On-Policy Distillation", "https://arxiv.org/abs/2306.13649", "Trains on the student's own text with the teacher's feedback.")],
  links: [],
  cards: [
    Q("What do you need from the teacher for sequence distillation?", "Only its written answers, so an API is enough.", ["Only its written answers", "Its full probabilities", "Its weights and vocabulary", "Its training data"], ["text|answer|output|written"]),
    Q("Why can a teacher's answers be better training data than human ones?", "They're consistent: one clear way of answering in place of a hundred.", ["They follow one consistent way", "They are always correct", "They are longer on average", "They contain rarer words"], ["consisten|one way|same way|uniform"]),
    Q("What does the student learn quickest, and why is that a trap?", "The style. It then sounds good while its facts may be wrong.", ["Style: it sounds better than it is", "Facts: it can't put them into words", "Length: its answers never end", "Order: it repeats the training data"], ["style|tone|sound"]),
    Q("What gap does on-policy distillation close?", "In training the student continues perfect text, in use its own. On-policy, it practises on its own text.", ["The student practises on its own text", "The student sees more of the teacher's text", "The teacher gets smaller step by step", "The teacher learns from the student"], ["own|itself|its text|mistake"]),
    Q("Why train on worked steps and not only on results?", "The student learns the way to the answer. From results alone it learns to guess.", ["It learns the way and not just guessing", "Steps are cheaper to produce", "Results alone can't be tokenized", "Steps make the answers shorter"], ["way|steps|how|guess|reason"]),
    Q("Where should the prompts come from?", "From real use, including unusual ones, because the student is good only where it has practised.", ["From real use, odd cases included", "From public benchmarks", "From the teacher's own ideas alone", "From the simplest cases only"], ["real|user|log|product|actual"])],
  scenarios: [
    { q: "A travel portal has 200,000 hotel descriptions written by a large model every month. Quality is good and the bill is $6,000. How would you move this to a small model?",
      points: [P("Use saved inputs and approved outputs as training pairs", "pairs", "approved", "existing", "logs"), P("Filter out weak or wrong texts", "filter", "check", "remove"), P("Compare blind with the large model on new hotels", "blind", "compare", "held-out", "new hotels"), P("Move over step by step and check facts", "step by step", "share", "gradual", "facts")],
      model: "This suits distillation well: one job, high volume, a settled prompt. I'd check the terms, then take about 5,000 existing pairs of hotel data and description, and remove those that invent facts or were corrected by staff. With them I'd train a small open model using LoRA. Editors compare its texts blind with the large model's on new hotels, and a script checks that pool, stars and distances match the data. If it holds up, I'd move 10% of the volume first, then the rest." },
    { q: "A start-up shows you its small model, trained on 100,000 answers from a leading chatbot. Testers say it feels just as good. Before you invest, what do you check?",
      points: [P("Style is copied sooner than ability", "style", "tone", "impression"), P("Test on tasks with checkable answers", "checkable", "facts", "maths", "correct"), P("Test outside the training prompts", "outside", "new", "unseen"), P("Rights: did the terms allow training on it?", "terms", "allowed", "licen", "rights")],
      model: "“Feels just as good” is what imitation delivers first. Style is copied quickly, ability only slowly. I'd test on tasks with checkable answers: facts, calculations, code that has to run, and questions from outside the training topics. Then I'd compare it blind with the original and with the small base model without the training. If it only beats the base in tone, not much is there. Finally I'd have the chatbot's terms checked, because many of them don't allow training competing models." }]
});
POST("distillation", 3, {
  id: "filtering-outputs", title: "Filtering: only the good answers", short: "Filtering outputs", rel: ["sequence-distillation", "validating-a-judge"],
  subs: ["Mistakes multiply", "Three kinds of check", "Doing the sum", "What filters distort", "Keep the hard cases", "Fewer but better"],
  summary: "A student copies everything, mistakes included. Checking the teacher's answers and throwing the bad ones away is usually the most valuable step in distillation.",
  intro: "A teacher who's wrong one time in seven isn't a bad teacher, as long as someone checks. Without that, the student learns the wrong answers with the same diligence as the right ones. And it won't stay at one in seven, since it adds mistakes of its own.",
  sections: [
    { h: "Why mistakes weigh so much", p: [
      "Training has no sense of doubt. An invented fact in polished language is just as good an example as a true one. If mistakes follow a **pattern**, it's worse: the student learns the pattern and makes the mistake reliably.",
      "Random slips partly cancel out. But a teacher that always reads a form's date in the wrong order passes that on completely."] },
    { h: "Three kinds of check", p: [
      "**Exact checks** are the best. Does the code run? Is the sum right? Is the JSON valid, and does the quote really appear in the document? These cost almost nothing and are never in a bad mood.",
      "**Agreement** is the second kind. Ask the teacher five times and keep the answer if four agree. The third is a **judge**, another model with clear criteria. It covers what the others can't, but it makes mistakes itself, so check it against a sample marked by people."] },
    { h: "A worked example", p: [
      "The teacher writes 10,000 answers and 15% are wrong: 1,500. Your filter catches 80% of the wrong ones, and by mistake also throws out 5% of the good ones.",
      "That leaves 300 wrong and 8,075 good. The share of mistakes has dropped from 15% to **3.6%**. You lost 425 good answers, which would cost about $3 to replace. That's nearly always a good deal, so be strict."],
      c: `def after_filter(n, wrong, caught, good_lost):
    bad = n * wrong * (1 - caught)
    good = n * (1 - wrong) * (1 - good_lost)
    return round(bad), round(good), f"{bad / (bad + good):.1%}"

print(after_filter(10_000, 0.15, 0.80, 0.05))   # (300, 8075, '3.6%')
print(after_filter(10_000, 0.15, 0.95, 0.30))   # (75, 5950, '1.2%')` },
    { h: "What a filter distorts", p: [
      "Every filter has a taste. A judge that likes long answers gives you a long-winded student. Agreement favours easy questions, because the teacher is consistent there. So a set that is clean can also be **lopsided**.",
      "Before and after filtering, compare the shares by topic, length and difficulty. If hard cases fall from 20% to 4%, you've quietly removed what the student needed most."] },
    { h: "Saving the hard cases", p: [
      "Don't just throw hard questions away. Ask the teacher again, up to ten times, until an answer passes the check. That way you keep the question with a good answer.",
      "If none passes, it's a job for a person. Fifty of these answered by hand can do more than 5,000 further easy ones. They also show where the teacher itself has reached its limit."] },
    { h: "What people get wrong", p: [
      "**“More data evens out the mistakes.”** Only random ones. Repeated ones are learned better with more data.",
      "**“The teacher can mark itself.”** It's useful as a first pass, but it overlooks its own habits. Use a different model or an exact check.",
      "**“The filter is good, because the student got better.”** Read 50 rejected and 50 accepted answers. It takes an hour and nearly always turns up a rule that's too strict or too loose."] },
    { h: "When this matters in your work", p: [
      "Whenever a model writes training data for you, and for test data all the more. Set aside at least as much time for checking as for generating.",
      "Keep the raw answers along with the reason for each rejection. If you change a rule later, you can filter again without paying the teacher a second time."] }],
  uses: [
    { h: "Code and maths", p: "Only solutions that pass the tests go into training. This works so well because the check is exact." },
    { h: "Extracting from documents", p: "Every value has to appear in the source text. A simple text search finds most invented entries." }],
  cases: [C("Hugging Face", "For Distil-Whisper, a smaller speech model, Whisper itself wrote the transcripts of a large collection of recordings. It sometimes skips or invents text. So the team compared its transcript with an existing one and dropped the example if too many words differed. A simple rule of thumb was enough. The result has 51% fewer parameters, is 5.8 times faster and stays within 1% of the original's error rate. It even invents less text on long recordings.", "https://arxiv.org/abs/2311.00430", "Hugging Face: Distil-Whisper")],
  research: [
    L("AlpaGasus", "https://arxiv.org/abs/2307.08701", "A judge kept 9,000 of 52,000 examples, and the model trained on those was better than with all of them."),
    L("Distil-Whisper", "https://arxiv.org/abs/2311.00430", "Shows how far a single simple filter can take you."),
    L("Not All Correct Answers Are Equal", "https://arxiv.org/abs/2505.14464", "Even among correct solutions, it matters which teacher wrote them."),
    L("FineWeb", "https://arxiv.org/abs/2406.17557", "Filtering at the scale of the whole web, with every step measured.")],
  links: [],
  cards: [
    Q("Which mistakes of the teacher are the most dangerous?", "Those that follow a pattern, because the student learns to make them reliably.", ["Those that follow a pattern", "Those that happen at random", "Those in very long answers", "Those in rare languages"], ["pattern|systematic|repeat|consistent|always"]),
    Q("Which kind of check do you use first if you can?", "An exact one, such as running the code or finding the quote in the source.", ["An exact one, like running code", "A judge model with a long prompt", "The teacher's own confidence", "A vote among several people"], ["exact|run|code|test|rule|automatic"]),
    Q("10,000 answers, 15% wrong. The filter catches 80% of those and loses 5% of the good ones. What share is still wrong?", "300 of 8,375, so about 3.6%.", ["About 3.6%", "About 3.0%", "About 12%", "About 0.8%"], ["3.6|3.5|4"]),
    Q("How can a filter make a dataset worse although each kept answer is right?", "It can remove hard or unusual cases, so the mix becomes lopsided.", ["It removes hard cases too often", "It makes the dataset too large", "It changes the text of the answers", "It teaches the student to filter"], ["hard|unusual|mix|lopsided|skew|bias|divers"]),
    Q("A hard question gets rejected. What's better than deleting it?", "Asking the teacher again until an answer passes, or having a person answer it.", ["Ask again, or let a person answer", "Keep it with the wrong answer", "Replace it with an easier one", "Lower the bar for all questions"], ["again|person|human|retry|resample|by hand"]),
    Q("Why keep rejected answers and the reason?", "So you can filter again with new rules without paying the teacher twice.", ["To filter again under new rules", "To train the student on them later", "To prove the teacher's mistakes", "To make the dataset look larger"], ["again|later|rule|re-filter|new"])],
  scenarios: [
    { q: "A team has 60,000 questions answered by a strong model and wants to start training tomorrow. A spot check of 100 finds 12 mistakes, 9 of them in dates. What do you advise?",
      points: [P("The date mistakes are a pattern, which the student will learn", "pattern", "repeated", "same kind", "systematic"), P("Find the cause and write an exact check for dates", "exact", "check", "rule", "script"), P("Have the affected answers written again", "again", "regenerat", "rewrite"), P("Take another sample before training", "sample", "second", "another")],
      model: "I'd wait a day. Twelve in 100 means about 7,000 wrong answers, and nine of the twelve are of the same kind. Repeated mistakes are what a student learns best. I'd look at the nine: probably day and month are swapped. A script can compare each date with the source text and flag all the affected answers. Those get written again with a clearer prompt. Then I'd take a new sample of 200. Once it's below 2% or 3%, the training can start." },
    { q: "After strict filtering with a judge model, your student answers simple questions very well, but fails on complicated ones and has become very wordy. What happened?",
      points: [P("The filter mostly removed hard cases", "hard", "complicated", "removed"), P("The judge prefers long answers", "long", "length", "prefers"), P("Compare the mix before and after filtering", "before and after", "compare", "mix", "share"), P("Resample hard questions and add human answers; adjust the judge", "again", "human", "adjust", "resample")],
      model: "The filter has shaped the student. Hard questions fail a strict judge more often, so few of them were left, and the judge probably prefers long answers. I'd compare the shares by difficulty and length before and after filtering, which should show both. Then I'd have the teacher answer the removed hard questions several more times, and have people write those it can't do. The judge gets a clear rule on length, and I'd check it against 100 answers marked by people before I use it again." }]
});
POST("distillation", 4, {
  id: "distil-or-quantize", title: "Distillation or quantization?", short: "Distil or quantize", rel: ["memory-arithmetic", "checking-for-damage"],
  subs: ["Smaller or coarser", "How they add up", "Effort and risk", "What gets lost", "Where pruning fits", "The right order"],
  summary: "Quantization stores the same model in fewer bits and takes an hour. Distillation trains a smaller model and takes weeks. Try the cheap one first, and use both if you need to go further.",
  intro: "Your suitcase won't close. You can press everything tighter, or you can pack fewer things. Quantization presses. Distillation chooses what comes along. Both work, and when it gets really tight you do one and then the other.",
  sections: [
    { h: "Smaller or just coarser", p: [
      "**Quantization** keeps the model with all its layers and parameters. Each number takes 8 or 4 bits and no longer 16. The model can do nearly the same as before, for every task.",
      "**Distillation** creates a new, smaller model with fewer parameters. It learns selected abilities from the large one. It can match it on your task and at the same time be much weaker at everything else."] },
    { h: "A worked example", p: [
      "A model with 70 billion parameters takes 140 GB in 16 bits. Quantized to 4 bits it's about 35 GB, a quarter. Distilled into an 8B model, it's 16 GB in 16 bits. Both together give 4 GB.",
      "When a model writes, speed depends mostly on how many bytes are read per token. So compared with the original, the 4-bit version is up to 4 times faster, the small model nearly 9 times, and both together up to 35 times. In practice it's less, but the order holds."],
      c: `def gb(billions, bits):
    return billions * bits / 8

start = gb(70, 16)
for name, size in {"original": start, "4-bit": gb(70, 4),
                   "8B student": gb(8, 16), "8B in 4 bits": gb(8, 4)}.items():
    print(f"{name:13} {size:5.0f} GB  up to {start / size:4.1f}x faster")` },
    { h: "Effort and risk", p: [
      "You can quantize in an hour, and ready-made versions of popular models are often online. If it goes wrong, you go back to the original. You need no training data, only a few examples for calibration and a good test.",
      "Distilling takes data, filtering, training runs and someone who looks after the result. And when the teacher gets better, you have to do it again. That only pays with high volume or strict limits, such as a phone."] },
    { h: "What gets lost", p: [
      "Quantization damages a little of everything. It usually shows first in arithmetic, long texts and rare languages. At 8 bits, you'll hardly notice.",
      "Distillation loses in a different way: **abruptly, at the edge**. Inside the practised task the student is excellent. One step outside, it can fail completely and still sound sure of itself. So test quantized models broadly, and distilled ones especially at the edges."] },
    { h: "And pruning?", p: [
      "Pruning cuts out parts that matter least: single weights, or whole layers. Cutting alone hurts. But if you then distil from the original, the model recovers much of its ability.",
      "This is a clever middle way. The student doesn't start from zero but as a trimmed version of its teacher, so it needs far less training."] },
    { h: "What people get wrong", p: [
      "**“We have to choose one.”** They're different levers. Most small models in use are both distilled and quantized.",
      "**“A 4-bit 70B model and an 8B student are about the same.”** They differ in size by a factor of two, and even more in what they can do. The large one knows much more. The small one is faster.",
      "**“Quantize first, then distil from it.”** It's better the other way round. The teacher should be as good as possible, and the student is quantized at the end."] },
    { h: "When this matters in your work", p: [
      "Go step by step. First 8 bits, because it's nearly free. Then 4 bits with a careful test. If that isn't enough, check if a **ready-made smaller model** with a good prompt will do. Only then distil.",
      "Set a goal in numbers beforehand, such as “under 300 ms and at most 2 points worse”. Otherwise you'll keep optimising long after it's good enough."] }],
  uses: [
    { h: "Phones", p: "A small model, trained with a large one's help and then squeezed to 4 bits or less, fits into the memory an app may use." },
    { h: "Two-stage services", p: "A small student answers the easy requests, and a quantized large model takes the difficult ones." }],
  cases: [C("NVIDIA", "NVIDIA turned Llama 3.1 8B into a 4B model. In one version it removed 16 of the 32 layers. In another it kept the layers and made them narrower. Then the 8B model trained its trimmed copy, with 94 billion tokens in total. The version with fewer layers ran 2.7 times as fast as the original, the narrower one 1.8 times, and the narrower one was more accurate. Storing them in 8 bits brought about another 1.3 times.", "https://developer.nvidia.com/blog/how-to-prune-and-distill-llama-3-1-8b-to-an-nvidia-llama-3-1-minitron-4b-model", "NVIDIA: Pruning and distilling Llama 3.1 8B")],
  research: [
    L("Compact Language Models via Pruning and Knowledge Distillation", "https://arxiv.org/abs/2407.14679", "NVIDIA's recipe for trimming and distilling, with tests of what to cut."),
    L("LLM Pruning and Distillation in Practice", "https://arxiv.org/abs/2408.11796", "The Minitron approach applied to Llama 3.1 and Mistral models."),
    L("Gemma 2", "https://arxiv.org/abs/2408.00118", "Google trained its smaller models by distillation right from pretraining."),
    L("A Survey of Low-bit Large Language Models", "https://arxiv.org/abs/2409.16694", "The other side: what is possible with fewer bits alone.")],
  links: [],
  cards: [
    Q("What stays the same in quantization and changes in distillation?", "The number of parameters. Quantization keeps the model, distillation makes a new, smaller one.", ["The number of parameters", "The number of bits per weight", "The need for a good test", "The size on disk"], ["parameter|architecture|layers|model"]),
    Q("A 70B model in 16 bits takes 140 GB. What does an 8B student in 4 bits take?", "8 × 4 ÷ 8 = 4 GB.", ["4 GB", "8 GB", "16 GB", "35 GB"], ["4"]),
    Q("Which do you try first, and why?", "Quantization. It takes an hour, needs no training data and can be undone.", ["Quantization: quick and easy to undo", "Distillation: it saves the most", "Quantization: it improves accuracy", "Distillation: it needs no testing"], ["quantiz"]),
    Q("How do the losses of the two differ?", "Quantization weakens a little of everything. Distillation is strong at its task and fails abruptly outside it.", ["A little everywhere versus abruptly at the edge", "Abruptly at the edge versus a little everywhere", "Only speed versus only accuracy", "Only in training versus only in use"], ["everywhere|everything|little|slight", "outside|edge|task|abrupt|narrow"]),
    Q("Why distil after pruning?", "Cutting hurts the model, and training with the original as teacher brings much of it back.", ["To recover what the cut damaged", "To cut away even more layers", "To reduce the bits per weight", "To make the teacher smaller"], ["recover|repair|back|restore|damage"]),
    Q("In which order do you combine them?", "Distil with the best teacher first, and quantize the finished student at the end.", ["Distil first, quantize at the end", "Quantize the teacher, then distil", "Both at the same time, always", "Quantize twice, then distil"], ["distil|first|then|last|end"])],
  scenarios: [
    { q: "An app should summarise voice notes on the phone, offline, with at most 2 GB for the model. Today a 32B model does it on a server. How do you get there?",
      points: [P("Even in 4 bits, 32B is 16 GB, so quantizing isn't enough", "16 gb", "not enough", "still too"), P("Use a student of about 3B, trained on the large model's summaries", "3b", "student", "distil"), P("Then quantize it to 4 bits: about 1.5 GB", "4 bits", "4-bit", "1.5"), P("Test with real notes on a real phone", "real", "test", "phone")],
      model: "Quantizing alone won't do it. At 4 bits the 32B model is still 16 GB. So we need a much smaller one: about 3B parameters, which is 1.5 GB in 4 bits and leaves a little room. First I'd test if a ready-made 3B model with a good prompt will do. If not, I'd have the large model write summaries of several thousand notes, filter them, and train the small one with LoRA. Quantize at the end, then test with real, mumbled notes on an average phone." },
    { q: "A firm has distilled a model for its insurance questions, and it scores 95%. Now the travel department wants to use it as well, “since it's so good”. What do you tell them?",
      points: [P("The student is strong only where it practised", "only where", "practised", "trained on", "insurance"), P("Outside, it can fail while sounding confident", "confident", "sure", "abrupt"), P("Test with travel questions first", "test", "travel questions"), P("Use the large model or train on their data", "large model", "own data", "adapter", "retrain")],
      model: "The 95% holds for insurance questions and says nothing about travel. A distilled model is strong where it practised, and outside it can fail suddenly while sounding just as sure. I'd collect 100 real travel questions and compare it with the original large model. I expect a clear gap. Until then, the department should use the large model, quantized if cost is an issue. If the volume grows, they can get a student or an adapter of their own, trained on travel examples." }]
});
POST("distillation", 5, {
  id: "licence-terms", title: "Licence terms: are you allowed to do this?", short: "Licence terms", rel: ["sequence-distillation", "fine-tuning-or-rag"],
  subs: ["Two sets of rules", "What “compete” means", "Open isn't always free", "Whose data it is", "Keeping a record", "If you find a problem"],
  summary: "Many providers don't let you train competing models on their output, and open models have conditions too. Find out before you collect data, because a trained model can't be untrained.",
  intro: "The technical part of distillation takes a few weeks. The question of whether it was allowed can surface two years later, when a buyer's lawyers go through your company. An hour of reading at the start is the best-paid hour of the project. This lesson isn't legal advice, but it shows which questions to ask.",
  sections: [
    { h: "Two sets of rules", p: [
      "**Terms of use** apply when you call a model through an API. That's a contract: the provider says what you may do with the output. The question of who owns the text is separate from this. You can own an output and still have agreed not to train on it.",
      "**Licences** apply when you download weights. They say whether you may use, change and pass on the model, and sometimes also what's allowed with its output."] },
    { h: "The usual line: competing", p: [
      "Several large providers forbid using output to develop models that **compete** with theirs. Anthropic's help page, for instance, says you can train a model that doesn't compete, with examples such as sorting content, summarising or semantic search. It rules out general chatbots and models for open-ended text without written permission.",
      "The line between them isn't always sharp. A small classifier for your own tickets is far from it. A writing assistant that you sell is close. If you're close, ask the provider in writing."] },
    { h: "Open doesn't mean without conditions", p: [
      "**MIT** and **Apache 2.0** allow nearly everything, including training on output and selling the result. DeepSeek's R1 is under MIT, and the company expressly allows distillation.",
      "Other “open” models come with their own licence. It may require you to name the model, limit very large companies or exclude certain uses. The student can inherit conditions as well: from the **teacher**, from the **base model** you start with, and from the **data**. You have to meet all three."] },
    { h: "A worked example", p: [
      "A firm wants a small model that sorts support messages. The teacher is a commercial API, the base model is under Apache 2.0, and the messages come from customers.",
      "Teacher: sorting for your own use doesn't compete, so it's fine under many terms, but check yours. Base: allowed. Data: here is the snag. The privacy notice says messages are used “to answer your request”, and says nothing about training. So the obstacle isn't the AI provider but the firm's own promise to customers. That has to be settled first."] },
    { h: "Keep a record", p: [
      "For every dataset, write down which model produced it, in which version, on what date, under which terms, and what the input was. Save a copy of the terms, because they change.",
      "This takes minutes if you do it straight away, and it's nearly impossible afterwards. Store it with the data, not in a document that nobody finds."],
      c: `source = {
    "teacher": "model name and exact version",
    "terms": "terms-2026-12-30.pdf",       # a saved copy
    "allowed_for": ["internal classifier"],
    "inputs": "support messages, consent checked",
    "made_on": "2026-12-30",
}

def may_use(source, purpose):
    return purpose in source["allowed_for"]

print(may_use(source, "internal classifier"), may_use(source, "product we sell"))
# True False` },
    { h: "What people get wrong", p: [
      "**“Everyone does it.”** That may be so. It won't help you when a customer or buyer asks for proof.",
      "**“It can't be proven.”** Students sometimes repeat their teacher's phrases, even its name. Providers also notice unusual numbers of requests, and may block accounts.",
      "**“The dataset was free to download.”** Whoever uploaded it may not have had the rights. Check where it came from, not just what the page says."] },
    { h: "When this matters in your work", p: [
      "Before the first request to the teacher, not before launch. Ask three questions: what does the teacher allow, what does the base model allow, and what did we promise the people in the data?",
      "If one answer is unclear, there's often a simple way round: use a teacher with an open licence. Today's good open models are strong enough for most narrow tasks, and the question doesn't come up."] }],
  uses: [
    { h: "Company sales", p: "Buyers ask where models and training data come from. Clean records speed things up, and gaps lower the price." },
    { h: "Public contracts", p: "Authorities and large customers often want written proof that a model's training data was used legally." }],
  cases: [C("OpenAI and DeepSeek", "In January 2025 OpenAI told the Financial Times that it had seen “some evidence” that DeepSeek may have distilled its models. OpenAI's terms don't allow using output to develop competing models. The details of the evidence weren't made public in that report. The case shows how hard such rules are to enforce once text has left the platform, and also how quickly the accusation alone makes headlines.", "https://www.itpro.com/technology/artificial-intelligence/deepseek-accused-of-training-its-models-on-openais-content", "ITPro: DeepSeek accused of training on OpenAI's content")],
  research: [
    L("The Data Provenance Initiative", "https://arxiv.org/abs/2310.16787", "Checked over 1,800 datasets. Licences were often missing or given wrongly."),
    L("Permissive-Washing in the Open AI Supply Chain", "https://arxiv.org/abs/2602.08816", "A recent look at how often open licences are passed along without what they require."),
    L("The False Promise of Imitating Proprietary LLMs", "https://arxiv.org/abs/2305.15717", "Why copying a rival's chatbot brings less than hoped, even apart from the law."),
    L("Subliminal Learning", "https://arxiv.org/abs/2507.14805", "Traits of a teacher can pass on in ways that no one notices when reading the data.")],
  links: [L("Can I use my outputs to train an AI model?", "https://support.claude.com/en/articles/12326764-can-i-use-my", "Anthropic's rules in plain words, with examples of what is and isn't allowed.")],
  cards: [
    Q("Which question comes before the first request to the teacher?", "Whether its terms allow training on its output for your purpose.", ["Do its terms allow this training?", "Which temperature works best?", "How many answers do we need?", "Which base model is fastest?"], ["terms|allow|licen|permit"]),
    Q("You own the text an API gave you. May you train any model on it?", "Not necessarily. You may have agreed in the terms not to train competing models.", ["No, the terms may still limit it", "Yes, ownership settles everything", "Yes, if the text is over a year old", "No, output can never be used at all"], ["no|not|terms|limit"]),
    Q("From which three places can conditions reach your student model?", "From the teacher, the base model and the data.", ["Teacher, base model and data", "Teacher, hardware and cloud", "Base model, users and app store", "Data, programming language and test"], ["teacher", "base", "data"]),
    Q("What's special about models under MIT or Apache 2.0?", "They allow nearly everything, including training on their output.", ["They allow nearly every use", "They forbid commercial use", "They may only be used unchanged", "They require you to publish your data"], ["allow|free|nearly|everything|any"]),
    Q("Why save a copy of the terms?", "They change, and you need to show what applied when you made the data.", ["Terms change over time", "Copies are required by law", "The provider deletes accounts", "The student is trained on them"], ["change|applied|time|date|prove"]),
    Q("You use a dataset marked “free to use”. What do you still check?", "Whether the person who uploaded it had the rights, and where it came from.", ["Where it really came from", "How often it was downloaded", "Whether it has a nice format", "How large the file is"], ["where|origin|source|rights|came from|proven"])],
  scenarios: [
    { q: "Your start-up sells a writing assistant. A developer suggests collecting 200,000 answers from a leading chatbot, training an open model on them and dropping the API. What do you say?",
      points: [P("This product probably competes, which many terms forbid", "compet", "forbid", "terms", "not allowed"), P("Risks: blocked account, legal trouble, problems with investors", "blocked", "investor", "legal", "risk"), P("Use a teacher with an open licence", "open", "mit", "apache"), P("Or ask for written permission and keep records", "written", "in writing", "permission", "record")],
      model: "I'd stop this before the first request. A writing assistant that we sell very likely counts as competing, and many providers' terms rule that out. We'd risk a blocked account and an awkward question from every investor. And we couldn't take the training back out of the model. There's a clean way: use a strong open model under MIT or Apache 2.0 as the teacher, along with texts our users have agreed to share. We save the terms and the source of every dataset. If we still want that chatbot, we ask in writing." },
    { q: "During due diligence, a buyer asks which data your three-year-old classifier was trained on. Nobody remembers exactly. There was “some API” and “something from the internet”. What do you do?",
      points: [P("Be open about it and don't guess", "open", "honest", "don't guess", "say so"), P("Reconstruct from invoices, logs and code", "invoice", "logs", "code", "reconstruct"), P("Train a replacement with documented data", "replace", "retrain", "new model"), P("Keep records from now on", "record", "from now", "document")],
      model: "I'd say openly that the record is incomplete, because a guess that turns out wrong does more harm. Then I'd reconstruct what I can from old invoices, code and storage: which API, which months, which terms. In parallel, I'd plan a replacement. A classifier can often be retrained within weeks using an open teacher and our own data with clear consent. The buyer then sees a problem with a date for its solution. And from today, each dataset gets a source record, saved right beside it." }]
});
