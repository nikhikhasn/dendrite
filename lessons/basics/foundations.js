/* The fundamentals: three parent topics and their lessons. They come before everything else on the Learn page.
   needs = ids of the lessons a post builds on. A post shows them until they've been read (see NEEDS at the end). */
{
const list = [], HUB = (parent, post) => list.push({ hub: true, basics: true, parent, title: parent, track: "Fundamentals", ...post }), BASIC = (parent, post) => list.push({ basics: true, parent, track: "Fundamentals", ...post });

/* ---------- Fundamentals ---------- */
HUB("Fundamentals", {
  id: "fundamentals", short: "Fundamentals", rel: ["unsupervised-learning", "reinforcement-learning"],
  summary: "A map of the field: what AI and machine learning are, how a machine can learn from data, and which older subjects the whole thing stands on.",
  intro: "A bakery has to decide tonight how many croissants to bake for tomorrow. Bake too few and customers leave. Bake too many and they go in the bin. This small question contains nearly everything this field is about: data, a guess about the future, and a decision that costs money when it's wrong.",
  sections: [
    { h: "It all starts with decisions", p: [
      "People used mathematics to make better decisions long before there were computers that learn. Four subjects grew out of this, and they still work together:",
      "**Statistics** asks what the data really shows and how sure we can be. **Operations research** looks for the best choice under limits, such as routes, timetables and stock. **Control theory** keeps a system on course by measuring and correcting, like a thermostat or an autopilot. **Artificial intelligence** builds systems that do things we'd call intelligent in a person."] },
    { h: "One question, four views", p: [
      "Back to the bakery. On the last eight days it could have sold 40, 45, 50, 50, 55, 60, 65 and 75 croissants. **Statistics** says: 55 on average, with a wide spread. **Machine learning** predicts tomorrow from the weekday and the weather.",
      "**Operations research** then decides. A croissant costs $0.50 and sells for $2, so a missed sale loses $1.50 and an unsold one $0.50. It's cheaper to have a few too many. The best number is the one that is enough on 1.50 / (1.50 + 0.50) = 75% of days: about 61. **Control** checks at 10 a.m. how sales are going and puts another tray in if needed."],
      c: `import numpy as np

sold = [40, 45, 50, 50, 55, 60, 65, 75]
missed, wasted = 1.50, 0.50               # cost of one too few, one too many

print(np.mean(sold))                                       # 55.0
print(np.quantile(sold, missed / (missed + wasted)))       # 61.25` },
    { h: "AI, machine learning, deep learning", p: [
      "These three words are often mixed up, but they fit inside each other. **AI** is the widest. A chess program with hand-written rules is AI too. **Machine learning** is the part of AI where nobody writes the rules. The program gets examples and finds the rules itself.",
      "**Deep learning** is the part of machine learning that uses neural networks with many layers. Language models such as Claude are deep learning. All other methods, such as linear regression or k-nearest neighbours, are sometimes called **shallow learning**. They're older, quicker, and still the right choice surprisingly often."] },
    { h: "Four ways to learn", p: [
      "**Supervised learning:** every example comes with the right answer. If the answer is a number, such as a price, it's called **regression**. If it's a category, such as spam or not spam, it's **classification**.",
      "**Unsupervised learning:** there are no answers, only data. The method looks for groups, for things that occur together, or for a simpler description. **Semi-supervised learning** lies in between: a few examples have answers and most don't.",
      "**Reinforcement learning:** there's no list of examples at all. The system tries things, gets a reward or not, and learns which actions pay off."] },
    { h: "How to tell which one you need", p: [
      "Ask what you have and what you want. Past cases with known results, and you want the result for a new case? Supervised. A pile of data and the question “what's in there?” Unsupervised. Answers for 200 out of 100,000 cases? Semi-supervised. A series of decisions where you only see later if they were good? Reinforcement learning.",
      "Many real systems combine them. A language model first learns by predicting the next word of a text, then from examples written by people, and finally through rewards."] },
    { h: "What every project has in common", p: [
      "Whatever the method, the steps are the same: ask a precise question, collect data, choose a **simple baseline**, train, and test on data the model has never seen. Then watch it in real use, because the world changes.",
      "Most of the time goes into the question and the data, not into the model. A simple model with good data nearly always beats a clever one with poor data."] },
    { h: "What people get wrong", p: [
      "**“AI means neural networks.”** They're one tool among many. For a table with 2,000 rows, a line or a few decision trees are often better.",
      "**“A prediction is a decision.”** The model says 55. Whether you bake 55 or 61 depends on what mistakes cost, and no model learns that by itself.",
      "**“More data solves it.”** Only if it's the right data. A million sales from summer say little about December."] },
    { h: "Where to go from here", p: [
      "Next comes **linear regression**, the simplest model that really learns. After it, gradient descent shows how learning works, and overfitting shows how it goes wrong. With logistic regression you're one step away from neural networks.",
      "Everything later on this site rests on these few ideas. A language model is, at its heart, a very large classifier trained with gradient descent."] }],
  uses: [
    { h: "Shops and logistics", p: "Machine learning forecasts demand. Operations research turns it into orders, shifts and routes." },
    { h: "Medicine", p: "Statistics shows if a treatment works. A classifier points out scans that a doctor should look at first." }],
  cases: [C("Google", "Cooling a data centre takes a lot of electricity, and the pumps, chillers and fans influence each other in ways nobody can calculate by hand. In 2016 DeepMind trained neural networks on readings from thousands of sensors to predict how efficient the building would be. Two further models predicted temperature and pressure for the next hour, so that no suggestion would break a limit. The energy for cooling fell by up to 40%. All four subjects are in there: statistics in the data, learning in the prediction, optimisation in the choice, and control in the operation.", "https://deepmind.google/blog/deepmind-ai-reduces-google-data-centre-cooling-bill-by-40/", "DeepMind: Reducing Google's data centre cooling bill")],
  research: [
    L("To Explain or to Predict?", "https://arxiv.org/abs/1101.0891", "Why statistics and machine learning ask different questions of the same data."),
    L("Machine Learning for Combinatorial Optimization", "https://arxiv.org/abs/1811.06128", "How learning and operations research help each other."),
    L("Controlling Commercial Cooling Systems Using Reinforcement Learning", "https://arxiv.org/abs/2211.07357", "The cooling idea in other buildings, with savings of 9% and 13%."),
    L("Challenges in Deploying Machine Learning", "https://arxiv.org/abs/2011.09926", "What goes wrong between a good model and real use, with many cases.")],
  links: [],
  cards: [
    Q("How do AI, machine learning and deep learning relate?", "They nest: deep learning is a part of machine learning, which is a part of AI.", ["Deep learning is in ML, and ML in AI", "AI is in ML, and ML in deep learning", "ML and AI are rivals to deep learning", "All three mean the same thing"], ["part|inside|nest|subset|in ml", "ai"]),
    Q("What makes machine learning different from other AI?", "Nobody writes the rules. The program finds them from examples.", ["It finds the rules from examples", "It always uses neural networks", "It needs no data to start with", "It follows rules written by experts"], ["example|data|finds|learns"]),
    Q("What's the difference between regression and classification?", "Regression predicts a number and classification a category.", ["A number versus a category", "A category versus a number", "Labelled versus unlabelled data", "Shallow versus deep learning"], ["number|continuous", "categor|class"]),
    Q("You have 100,000 photos, 200 of them labelled. Which kind of learning fits?", "Semi-supervised learning: a few answers and much data without them.", ["Semi-supervised learning", "Reinforcement learning", "Unsupervised learning", "Control theory"], ["semi"]),
    Q("What does operations research add to a prediction?", "The best decision under limits and costs.", ["The best decision, given the costs", "A test of whether data is random", "A constant correction while running", "Labels for new examples"], ["decision|choice|best|optim"]),
    Q("A forecast says 55 croissants. Why might 61 be the right number to bake?", "A missed sale costs more than an unsold croissant.", ["Missing a sale costs more than waste", "Forecasts are always 10% too low", "61 is the largest number ever sold", "Averages leave out the weekend"], ["cost|miss|waste|unsold|lose"])],
  scenarios: [
    { q: "A gym owner says: “We have five years of data on members. I want AI.” After a while you learn that many members quit after three months. How do you turn this into a proper project?",
      points: [P("Precise question: who's likely to quit in the next month?", "who", "likely to", "quit"), P("Supervised classification with past members as examples", "supervised", "classif"), P("Start with a simple baseline", "simple", "baseline", "logistic"), P("Link it to an action and compare costs", "action", "call", "offer", "cost")],
      model: "“I want AI” becomes a question: which members are likely to quit in the next month? For past members we know the answer, so this is supervised learning, and classification since the result is yes or no. I'd start with something simple, such as logistic regression on visits per week, contract and age, and test it on members it hasn't seen. Then comes the decision: whom does the team call? A call costs $5 and a lost member $400, so calling at a 10% risk already makes sense. After two months we compare members who were called with some who weren't." },
    { q: "A hospital wants to use “deep learning” to predict how many beds it will need next week. It has three years of daily numbers in a spreadsheet. A consultant offers a neural network for $200,000. What do you say?",
      points: [P("It's a regression with little data: about 1,000 rows", "1,000", "1,100", "little data", "small"), P("A simple baseline first: same weekday, average, line", "baseline", "same weekday", "simple"), P("Compare both on held-out weeks", "held-out", "unseen", "haven't seen"), P("The decision also depends on costs of too few beds", "cost", "too few", "buffer", "reserve")],
      model: "Three years are about 1,100 daily numbers. That's little for a neural network. I'd first build a baseline in an afternoon: the average of the same weekday in the last four weeks. Then a linear regression with weekday, season and flu numbers. Both get tested on the last three months, which they haven't seen. If the consultant can beat that clearly, we can talk. More important is what follows the forecast: too few beds is far worse than a few empty ones, so the hospital should plan with a reserve and not with the average." }]
});

BASIC("Fundamentals", {
  id: "linear-regression", title: "Linear regression", short: "Linear regression", rel: ["gradient-descent", "dimensionality-reduction"], fig: "What “best” means",
  summary: "Draw the straight line that comes closest to your data, then use it to predict. It's the oldest learning model, and the clearest way to see what learning means.",
  intro: "You're looking for a flat. After ten adverts, you know without calculating: about $400 to start with, and then roughly $10 for each square metre. You've just done linear regression in your head. The computer does the same, only more exactly.",
  sections: [
    { h: "A line with two knobs", p: [
      "The model is one line: prediction = **slope** × input + **intercept**. The slope says how much the result changes when the input goes up by one. The intercept is where the line starts.",
      "These two numbers are called **parameters** or **weights**. Learning means nothing more than finding good values for them. A large language model does the same, with hundreds of billions of knobs."],
      f: "ŷ = w · x + b" },
    { h: "What “best” means", p: [
      "For each point you measure how far the line is off. This gap is the **residual**. You square the gaps and take the average, which gives the **mean squared error**. The best line is the one with the smallest value.",
      "Why square? Gaps above and below can't cancel out, and a big mistake counts much more than several small ones. The drawback is that a single crazy value can pull the whole line over."] },
    { h: "A worked example", p: [
      "Four flats: 30 m² for $700, 50 for $900, 70 for $1,150 and 90 for $1,250. The averages are 60 m² and $1,000. For the slope you multiply each flat's distance from both averages, add up (19,000) and divide by the squared distances in size (2,000). That gives **9.5**. The intercept is 1,000 − 9.5 × 60 = **430**.",
      "So a flat of 80 m² should cost 430 + 9.5 × 80 = $1,190. The line misses the four flats by 15, 5, 55 and 35 dollars."],
      c: `import numpy as np

size = np.array([30, 50, 70, 90])
rent = np.array([700, 900, 1150, 1250])

dx, dy = size - size.mean(), rent - rent.mean()
w = (dx * dy).sum() / (dx ** 2).sum()
b = rent.mean() - w * size.mean()
print(w, b, w * 80 + b)                         # 9.5 430.0 1190.0

error = rent - (w * size + b)
r2 = 1 - (error ** 2).sum() / (dy ** 2).sum()
print(error, r2.round(3))                       # [-15.  -5.  55. -35.] 0.976` },
    { h: "How good is the line?", p: [
      "**R²** compares your line with the laziest guess, which is always saying the average. Here it's 0.976, so the line explains about 98% of the differences in rent. At 0, you'd be no better than the average.",
      "R² sounds nice in reports, but the **typical error in dollars** is more useful. “We're usually off by about $35” is something anyone can judge. And measure it on flats that weren't used for the line, or you're fooling yourself."] },
    { h: "More than one input", p: [
      "Rent also depends on the district, the floor and the year it was built. You simply add more terms, each with its own weight: rent = 9 × size + 80 × balcony − 2 × minutes to the station + 400.",
      "Each weight then means: the effect of this input **if the others stay the same**. This works badly when two inputs nearly always change together, such as size and number of rooms. The model can't tell which one deserves the credit, and the weights become unstable, though the prediction may still be fine."] },
    { h: "When a line isn't enough", p: [
      "If the effect bends, you can transform the input. The logarithm of the price or the square of the age often does the trick, and it's still linear regression, because the **weights** enter linearly.",
      "Always plot the residuals. They should look like random dots. If you see a curve or a funnel, the line is missing something."] },
    { h: "What people get wrong", p: [
      "**“The weight shows the cause.”** It shows what goes together in your data. Ice cream sales predict sunburn, but banning ice cream won't help.",
      "**“The line holds everywhere.”** For 80 m² yes, for 500 m² nobody knows. Outside the range of your data, the line is a guess.",
      "**“Linear regression is only for beginners.”** It's used every day in medicine, economics and at every large tech firm, because you can understand and check it."] },
    { h: "When this matters in your work", p: [
      "Whenever you want to predict a number, make this your first attempt. It takes ten minutes and tells you how hard the task is. If a neural network later beats it by only 1%, you'll know what to do.",
      "And learn the words. Weight, error, loss and fit come back in every single topic on this site."] }],
  uses: [
    { h: "Forecasts you can explain", p: "Energy use from the outdoor temperature, or delivery time from the distance. Anyone can check the formula." },
    { h: "Fair comparisons", p: "Researchers take out the effect of age or income, so that what's left shows the effect they're looking for." }],
  cases: [C("Microsoft", "When Microsoft tests a new feature, it compares users who have it with users who don't. The trouble is that people differ hugely anyway: some use the product all day, others once a month. That noise hides small improvements. So the team fits a linear regression that predicts each person's use from their use before the test, and takes that part out. What's left is much calmer. For one product, more than half the measurements then worked as if there had been over 20% more users in the test. For another, it hardly helped.", "https://www.microsoft.com/en-us/research/articles/deep-dive-into-variance-reduction/", "Microsoft: Deep dive into variance reduction")],
  research: [
    L("Benign Overfitting in Linear Regression", "https://arxiv.org/abs/1906.11300", "Even this old model still holds surprises when it has more knobs than data."),
    L("What Learning Algorithm Is In-Context Learning?", "https://arxiv.org/abs/2211.15661", "Suggests that transformers can carry out linear regression inside themselves while reading a prompt."),
    L("Transformers Learn In-Context by Gradient Descent", "https://arxiv.org/abs/2212.07677", "A similar finding, step by step."),
    L("scikit-learn: Machine Learning in Python", "https://arxiv.org/abs/1201.0490", "The library most people use to fit their first line.")],
  links: [],
  cards: [
    Q("What does the slope of a regression line tell you?", "How much the prediction changes when the input goes up by one.", ["The change in output per unit of input", "The output when the input is zero", "The average distance to the points", "The share of points on the line"], ["change|increase|per"]),
    Q("Why are the errors squared before averaging?", "So that plus and minus don't cancel, and big mistakes count more.", ["So signs don't cancel and big errors weigh more", "So that all errors count exactly the same", "So the line passes through every point", "So outliers have less influence"], ["cancel|sign|negative", "big|large|more"]),
    Q("Line: rent = 9.5 × size + 430. What does it say for 80 m²?", "9.5 × 80 + 430 = $1,190.", ["$1,190", "$760", "$1,250", "$34,400"], ["1190|1,190"]),
    Q("What does R² = 0 mean?", "The line is no better than always guessing the average.", ["No better than guessing the average", "The line hits every point exactly", "The inputs and output are identical", "The model has too many inputs"], ["average|mean"]),
    Q("Two inputs nearly always rise together. What happens to their weights?", "They become unstable, since the model can't tell which one deserves the credit.", ["They become unstable and hard to read", "They always become exactly equal", "They both drop to zero", "They become more reliable"], ["unstable|credit|tell|hard|unreliable"]),
    Q("You plot the residuals and see a clear curve. What does it mean?", "The relationship isn't a straight line, so the model is missing something.", ["The model is missing a bend in the data", "The model has fitted the data perfectly", "The data has too few outliers", "The slope has the wrong sign"], ["bend|curve|not linear|missing|straight"])],
  scenarios: [
    { q: "A colleague fits a line to 40 shops: sales = 3 × advertising + 200. R² is 0.8. They conclude: “Each dollar of advertising brings three dollars. Let's double the budget.” What do you say?",
      points: [P("It goes together, but that isn't proof of a cause", "cause", "goes together", "correlat"), P("Larger shops may simply have more of both", "larger", "size", "bigger", "location"), P("Doubling goes beyond the data", "beyond", "outside", "range"), P("Test it: raise the budget in some randomly chosen shops", "test", "random", "experiment")],
      model: "The line shows that shops with more advertising sell more. It doesn't show that the advertising is the cause. Large shops in good locations probably have both, so I'd first add shop size and location as inputs and see how much of the 3 is left. Doubling the budget would also take us beyond the range of the data, and the effect usually flattens out there. I'd suggest a test: raise the budget by 30% in ten randomly chosen shops, leave ten alone, and compare after two months." },
    { q: "You've built a linear model for house prices. Its R² is 0.91. At the first customer, a villa worth $4 million, it's off by $900,000. What went wrong, and what do you do?",
      points: [P("Villas are rare or missing in the data, so it's outside the range", "range", "rare", "few", "missing"), P("Look at errors by price group and at the residuals", "residual", "price group", "by price"), P("Try the logarithm of the price", "log"), P("Say openly where the model doesn't apply", "doesn't apply", "has to do the valuation")],
      model: "R² is an average over all houses and says nothing about villas. There were probably only a few like it in the data, so the line was extended into unknown territory. I'd plot the residuals against price and expect them to grow with it. Then predicting the logarithm of the price often helps, because errors are then measured in percent and not in dollars. I'd test the new version by price group on unseen houses. And until we have more villas, the tool should say above $2 million that a person has to do the valuation." }]
});

BASIC("Fundamentals", {
  id: "gradient-descent", title: "Gradient descent: how a model learns", short: "Gradient descent", rel: ["neural-networks", "lora"], fig: "A worked example",
  summary: "Work out which way is downhill, take a small step, and repeat. This simple loop trains everything from a straight line to the largest language models.",
  intro: "You're standing on a hill in thick fog and want to get to the valley. You can't see it. But you can feel with your foot which way the ground slopes. So you take a step downhill, feel again, and take another one. That's how machines learn.",
  sections: [
    { h: "The landscape", p: [
      "Every setting of a model's weights has a **loss**, a number for how wrong it is. Picture the weights as your position on a map and the loss as the height. Training means finding a low place.",
      "For a straight line, you can calculate the lowest point directly. For a neural network with millions of weights, no such formula exists. So you go step by step."] },
    { h: "The gradient", p: [
      "The **gradient** says, for each weight: if I turn this up a little, how much does the loss rise? A positive value means turning it up makes things worse, so you turn it down. A large value means this weight matters a lot right now.",
      "The step is then: new weight = old weight − **learning rate** × gradient. The minus is there because the gradient points uphill and you want to go down."],
      f: "w ← w − η · ∂L/∂w" },
    { h: "A worked example", p: [
      "One weight, and the loss is (w − 3)². The best value is clearly 3, but let's pretend we don't know. The gradient is 2 × (w − 3). We start at w = 0 with a learning rate of 0.1.",
      "The gradient is −6, so w becomes 0 + 0.6 = **0.6**. Next it's −4.8, so w = **1.08**. Then **1.46**. The steps get smaller by themselves, because the ground flattens near the bottom. After 20 steps you're at 2.97."],
      c: `def descend(rate, steps, w=0.0):
    path = [w]
    for _ in range(steps):
        gradient = 2 * (w - 3)
        w = w - rate * gradient
        path.append(round(w, 2))
    return path

print(descend(0.1, 3))        # [0.0, 0.6, 1.08, 1.46]
print(descend(0.1, 20)[-1])   # 2.97
print(descend(1.0, 4))        # [0.0, 6.0, 0.0, 6.0, 0.0]   jumps back and forth
print(descend(1.1, 4))        # [0.0, 6.6, -1.32, 8.18, -3.22]   flies away` },
    { h: "The learning rate decides", p: [
      "**Too small**, and you'll arrive next year. **Too large**, and you jump over the valley, back and forth, or even higher each time. The code shows both. If the loss suddenly shoots up or turns into “NaN”, this is the first thing to check.",
      "In practice you start gently for a few hundred steps (**warm-up**), go quickly after that, and slow down towards the end. Big steps get you into the right valley, and small ones to its lowest point."] },
    { h: "Not all the data at once", p: [
      "For an exact gradient you'd have to look at all examples before each step. With a billion examples, that's hopeless. So you take a small random group, a **batch** of say 64, and step according to that. This is called **stochastic gradient descent**, SGD.",
      "Each step is a bit off, but you can take thousands of them in the same time. The jitter even helps, because it shakes the model out of poor small dips. One pass through all the data is an **epoch**."] },
    { h: "Adam and friends", p: [
      "Plain SGD uses the same learning rate for every weight. **Momentum** adds a memory: like a rolling ball, the model keeps moving in a direction that has worked. **Adam** also gives every weight its own step size, depending on how large its gradients usually are.",
      "Adam and its relative AdamW are the standard for language models, because they work reasonably well without much tuning."] },
    { h: "What people get wrong", p: [
      "**“You'll get stuck in a bad valley.”** With millions of weights, this rarely happens. There's nearly always some direction that still goes down. Flat areas, where progress is slow, are the more common trouble.",
      "**“The lowest loss is the goal.”** The lowest loss on the **training data** isn't. What counts is how the model does on new data.",
      "**“The model understands its mistakes.”** It only knows the slope under its feet. Nothing in it knows why."] },
    { h: "When this matters in your work", p: [
      "Whenever you train or fine-tune something. Watch the loss curve. If it falls quickly and then flattens, all is well. If it jumps, lower the learning rate. If it barely moves, raise it.",
      "If you only have time to tune one setting, take the learning rate. Try 0.1, 0.01, 0.001 and so on, in steps of ten, and then refine around the best."] }],
  uses: [
    { h: "Every neural network", p: "Image recognition, translation and chat models are all trained by this loop, with gradients from backpropagation." },
    { h: "Ordinary models with much data", p: "Even a straight line is fitted this way when a billion rows don't fit in memory." }],
  cases: [C("Facebook", "In 2017, training a well-known image model took days. Facebook wanted to spread the work over 256 GPUs, which means batches of 8,192 images at once. But large batches had always made models worse. The team found a simple rule: if the batch gets 10 times larger, make the learning rate 10 times larger too. And start with a gentle warm-up, because large steps are dangerous at the beginning. With that, training took one hour and the accuracy was the same. Both tricks are still part of nearly every large training run.", "https://arxiv.org/abs/1706.02677", "Facebook: Training ImageNet in 1 hour")],
  research: [
    L("An Overview of Gradient Descent Optimization Algorithms", "https://arxiv.org/abs/1609.04747", "The clearest summary of SGD, momentum, Adam and more."),
    L("Adam", "https://arxiv.org/abs/1412.6980", "The method behind most of today's training."),
    L("Decoupled Weight Decay Regularization (AdamW)", "https://arxiv.org/abs/1711.05101", "A small correction to Adam that became the standard for language models."),
    L("Identifying and Attacking the Saddle Point Problem", "https://arxiv.org/abs/1406.2572", "Why flat passes and not bad valleys are the usual obstacle.")],
  links: [],
  cards: [
    Q("What does the gradient of a weight tell you?", "How the loss changes if you turn that weight up a little.", ["How the loss changes if it goes up", "How far away the best value is", "How large the weight is just now", "How often the weight was updated"], ["loss|error"]),
    Q("Why is there a minus in w ← w − rate × gradient?", "The gradient points uphill, and you want to go down.", ["The gradient points uphill", "The loss is always negative", "The weights have to shrink", "The rate falls over time"], ["uphill|up|down|increase"]),
    Q("Loss (w − 3)², w = 0, learning rate 0.1. Where is w after one step?", "The gradient is −6, so w = 0 + 0.6 = 0.6.", ["0.6", "−0.6", "3", "6"], ["0.6|.6"]),
    Q("Your loss suddenly jumps to huge values. What do you suspect first?", "The learning rate is too large.", ["The learning rate is too large", "The learning rate is too small", "The batch is too large", "The model has too few weights"], ["learning rate|too large|too high|step"]),
    Q("Why use small batches and not all the data for each step?", "You can take many more steps in the same time, even if each is a bit off.", ["Many quick rough steps beat few exact ones", "Small batches give an exact gradient", "Small batches need no learning rate", "The model would see too much data"], ["many|more steps|quick|fast"]),
    Q("What does Adam do that plain SGD doesn't?", "It gives every weight its own step size.", ["It gives each weight its own step size", "It finds the lowest point in one step", "It works without any gradients", "It uses all the data for every step"], ["own|each weight|every weight|per weight|adapt"])],
  scenarios: [
    { q: "You're fine-tuning a model. After 200 steps the loss drops from 2.1 to 1.4, then shoots up to 9 and stays there. A colleague suggests simply training longer. What do you do?",
      points: [P("The learning rate is probably too large", "learning rate", "too large", "too high"), P("Go back to the last good state", "checkpoint", "go back", "last good", "saved"), P("Lower the rate by 3 to 10 times, add warm-up or clip gradients", "lower", "warm-up", "clip"), P("Check for a broken batch around step 200", "examples around", "broken", "empty text")],
      model: "Training longer won't help, because the model has been thrown out of the valley. The learning rate is probably too large. I'd go back to the saved state from before step 200 and lower the rate to a third or a tenth. A warm-up over the first 100 steps and a limit on gradient size also make such jumps less likely. At the same time I'd look at the examples around step 200. An empty text or a file full of symbols can cause a jump like that too. Then I'd watch the curve for 500 steps before letting it run through." },
    { q: "An intern shows you a training curve: after 10,000 steps the loss has fallen from 4.00 to 3.97. They say: “It's learning, just slowly.” The run costs $50 a day. How do you react?",
      points: [P("That's far too slow; the rate is probably too small", "hardly anything", "too small", "too slow"), P("Stop and run short tests with several rates", "short test", "short runs", "several", "0.001"), P("Check that it can memorise ten examples", "memoris", "ten examples", "tiny set"), P("Compare with the loss of guessing", "guess", "baseline", "random")],
      model: "I'd stop the run. A drop of 0.03 in 10,000 steps means hardly anything is happening. First a quick test: can the model memorise ten examples? If the loss doesn't go to nearly zero, there's a bug, such as frozen weights or mixed-up labels. If it does, I'd start short runs of 500 steps with learning rates of 0.0001, 0.001 and 0.01 and take the largest that falls steadily. It's also worth knowing what pure guessing would score. If that's 4.0, the model has learned nothing so far." }]
});

BASIC("Fundamentals", {
  id: "overfitting", title: "Overfitting and test data", short: "Overfitting", rel: ["evals", "k-nearest-neighbours"],
  summary: "A model can learn its examples by heart and still know nothing. Only data it has never seen shows whether it has understood the pattern.",
  intro: "A student memorises all the answers from last year's exam and gets full marks on it. Then the new exam comes, with new questions, and they fail. Models do exactly this, and they do it as soon as you let them.",
  sections: [
    { h: "Pattern and noise", p: [
      "All data contains two things: a pattern that repeats, and noise that doesn't. Yesterday's sales depended on the weather, and also on a school class that happened to walk past.",
      "A model with many knobs can fit both. It then “explains” the school class as well and expects it again next Tuesday. That is **overfitting**. If the model is too simple and misses even the pattern, it's **underfitting**."] },
    { h: "Never test on what you trained on", p: [
      "So you put some of the data aside before you start. The usual split has three parts. The **training set** is for learning. The **validation set** is for choosing between models and settings. The **test set** is for one honest final check.",
      "Why two sets for checking? If you try 50 settings and take the best one on the validation set, some of its lead is luck. You've overfitted to the validation set. The test set shows what's left."] },
    { h: "A worked example", p: [
      "We take 12 noisy points from a wave and fit three curves: a straight line (degree 1), a gentle curve (degree 4) and a very flexible one (degree 9). Then we measure the typical error on the 12 points, and on 200 new ones.",
      "The line is off by 0.39 and 0.49: too simple, and bad at both. The middle one gets 0.11 and 0.21, close to the noise of 0.2 that nobody can predict. The flexible one is best on the training points with 0.06, and terrible on new ones with **1.38**."],
      c: `import numpy as np

rng = np.random.default_rng(1)
wave = lambda x: np.sin(2 * x)
x_train = rng.uniform(0, 3, 12);  y_train = wave(x_train) + rng.normal(0, .2, 12)
x_new = rng.uniform(0, 3, 200);   y_new = wave(x_new) + rng.normal(0, .2, 200)

for degree in (1, 4, 9):
    fit = np.polyfit(x_train, y_train, degree)
    err = lambda x, y: np.sqrt(np.mean((np.polyval(fit, x) - y) ** 2)).round(2)
    print(degree, err(x_train, y_train), err(x_new, y_new))
# 1 0.39 0.49
# 4 0.11 0.21
# 9 0.06 1.38` },
    { h: "How to recognise it", p: [
      "Draw two curves during training: the error on training data and on validation data. At first both fall. When the training error keeps falling but the validation error **rises**, the memorising has begun.",
      "A large gap between the two means overfitting. Two high values close together mean underfitting. This little diagram answers more questions than any other."] },
    { h: "What helps", p: [
      "**More data** is the best cure, since noise can't be memorised as easily when there's plenty of it. **Stopping early** means taking the model from the point where the validation error was lowest.",
      "**Regularisation** puts a price on complexity, for example by punishing large weights. **Dropout** switches off random parts of a network during training, so that it can't rely on single paths. And sometimes the answer is simply a **smaller model**."] },
    { h: "When data leaks", p: [
      "A **leak** happens when information gets into training that you won't have later. The same patient is in training and test. Or a column “date of cancellation” is used to predict cancellations. The results look brilliant, until the first real day.",
      "Split by person, not by row, and with time series by date: train on the past and test on the future. If a result looks too good, look for the leak before you celebrate."] },
    { h: "What people get wrong", p: [
      "**“100% on the training data is a good sign.”** On its own it says nothing at all.",
      "**“Large models always overfit.”** Curiously, very large networks can fit everything and still do well on new data. This is called **double descent**. The rule of measuring on new data still holds.",
      "**“A test set lasts forever.”** Each time you look at it and change something, it loses value. And the world moves on, so last year's test may no longer match."] },
    { h: "When this matters in your work", p: [
      "Always. Even without training anything: if you adjust a prompt until 20 examples work, you've overfitted the prompt to those 20. Keep another 20 that you only look at in the end.",
      "When someone shows you a number, ask first: “Measured on which data, and did the model see any of it?”"] }],
  uses: [
    { h: "Choosing a model", p: "Validation data shows which of ten candidates really works and which one just got lucky." },
    { h: "Finance", p: "Trading rules that would have worked perfectly in the past nearly always fail. They were fitted to noise." }],
  cases: [C("University of Michigan", "Hundreds of US hospitals used a model from the software maker Epic that warns of sepsis, a dangerous reaction to infection. The maker's documents gave it scores of 0.76 to 0.83, where 1 is perfect and 0.5 is a coin toss. In 2021, researchers in Michigan checked it on 27,697 of their own patients. It scored 0.63. It missed 67% of the patients with sepsis, yet raised the alarm in 18% of all hospital stays. Their conclusion is the same as this lesson's: test a model on your own data before you trust it.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8218233", "Wong and colleagues: External validation of a sepsis model")],
  research: [
    L("Understanding Deep Learning Requires Rethinking Generalization", "https://arxiv.org/abs/1611.03530", "Networks can memorise completely random labels. So why do they learn anything useful?"),
    L("Deep Double Descent", "https://arxiv.org/abs/1912.02292", "Why larger models can get worse first and then better again."),
    L("Do ImageNet Classifiers Generalize to ImageNet?", "https://arxiv.org/abs/1902.10811", "Someone rebuilt a famous test set, and all models did worse on it."),
    L("Model Evaluation, Model Selection, and Algorithm Selection", "https://arxiv.org/abs/1811.12808", "A practical guide to splitting data properly.")],
  links: [],
  cards: [
    Q("What is overfitting?", "The model has learned the noise in its training data and does badly on new data.", ["It learned the noise in its training data", "It's too simple to find the pattern", "It was trained on too much data", "It gives the same answer to everything"], ["noise|memor|heart|new data"]),
    Q("Training error 0.06, error on new data 1.38. What do you have?", "Overfitting, as the gap between the two is huge.", ["Overfitting", "Underfitting", "A good model", "Too much training data"], ["overfit"]),
    Q("Why do you need a test set as well as a validation set?", "You've chosen the best model on the validation set, so part of its lead there is luck.", ["Picking on validation makes its score too rosy", "The validation set is used to learn weights", "Two sets make the average more exact", "The test set is for finding better settings"], ["luck|chosen|picking|choos|rosy|select"]),
    Q("When do you stop training if you stop early?", "When the validation error is lowest, before it starts to rise.", ["When validation error is lowest", "When training error reaches zero", "When both errors are the same", "When the test error starts to rise"], ["validation|lowest"]),
    Q("What is a data leak?", "Training uses information that you won't have when it's used for real.", ["Training uses facts you won't have later", "Training data was stolen by someone", "Some rows are missing from the data", "The model reveals its training data"], ["information|won't have|later|future|test"]),
    Q("How do you split data for a forecast of next month's sales?", "By date: train on the past and test on the most recent part.", ["By date, testing on the latest part", "At random, with 20% for testing", "By shop, with one shop for testing", "By size, testing on the largest sales"], ["date|time|past|recent|latest"])],
  scenarios: [
    { q: "A team proudly shows a model that predicts with 99% accuracy which customers will cancel. The previous one managed 78%. It's meant to go live on Monday. What do you check?",
      points: [P("Too good: suspect a leak", "leak", "too good"), P("Look at which inputs matter most", "inputs", "columns", "feature"), P("Check the split: same customers in both parts? by date?", "split", "same customer", "date", "both"), P("Run it silently alongside first", "alongside", "silent", "pilot", "few weeks")],
      model: "From 78% to 99% is too good to be true, so I'd look for a leak. First I'd ask which inputs matter most. If something like “final invoice sent” is at the top, the model already knows the answer. Then the split: are the same customers in training and test? Was it trained on the past and tested on later months? I'd rebuild the test using only what was known on the day of the prediction. And even if it holds up, I'd first let it run silently for four weeks and compare its predictions with what really happens." },
    { q: "You've improved a prompt for sorting emails for two days until all 30 of your test emails came out right. Now in real use it only gets 80%. Your boss is annoyed. What happened, and how do you go on?",
      points: [P("The prompt was overfitted to the 30 emails", "overfit", "fitted to", "30"), P("Collect more real emails and split them", "collect 200", "split", "real use"), P("Keep a part you look at only at the end", "at the end", "held", "aside", "untouched"), P("Report the honest number with its uncertainty", "honest", "uncertain", "margin", "80%")],
      model: "I overfitted the prompt to those 30 emails. Each change was made to get one of them right, so 100% was no surprise. The 80% is the honest number. I'd now collect 200 emails from real use, with the odd ones included, and label them. I work with 100 of them and leave the other 100 untouched until the end. When a change helps on the first half, I ask if it follows a general rule or just rescues one case. I'd tell my boss what the 80% means, and that next time they'll get a number from emails I haven't tuned on." }]
});

BASIC("Fundamentals", {
  id: "logistic-regression", title: "Logistic regression: yes or no, and how sure", short: "Logistic regression", rel: ["linear-regression", "neural-networks", "soft-labels"], fig: "Where do you draw the line?",
  summary: "Take a linear score and squeeze it into a probability between 0 and 1. That gives you the simplest classifier, and also the last layer of nearly every neural network.",
  intro: "Is this email spam? Will this customer pay? Is this mole harmless? The answer is yes or no, but what you want to know is **how sure**. Logistic regression gives you exactly that: 3%, 50% or 97%.",
  sections: [
    { h: "Why a straight line won't do", p: [
      "You could write 1 for spam and 0 for the rest and fit a line. But a line goes on forever. For some emails it would say 1.7 and for others −0.4. Neither is a probability.",
      "So you keep the line, but bend its result. The **sigmoid** function takes any number and returns one between 0 and 1. Large scores come out near 1, very negative ones near 0, and a score of 0 gives exactly 50%."],
      f: "p = 1 / (1 + e^−(w·x + b))" },
    { h: "A worked example", p: [
      "Will a student pass the exam? Say the model has learned: score = 1.5 × hours of study − 6. With 2 hours the score is −3, which gives 5%. With 4 hours it's 0, so 50%. With 6 hours it's 3, so 95%.",
      "You see the S shape: an extra hour helps a lot in the middle and hardly at all at the ends. Someone who's studied 10 hours will pass anyway."],
      c: `import math

def chance(hours, w=1.5, b=-6):
    return 1 / (1 + math.exp(-(w * hours + b)))

for h in (2, 4, 6):
    print(h, f"{chance(h):.0%}")        # 2 5%   4 50%   6 95%

def loss(p, passed):                    # how badly was the model surprised?
    return -math.log(p if passed else 1 - p)

print(round(loss(0.95, True), 2), round(loss(0.95, False), 2))   # 0.05 3.0` },
    { h: "Learning from surprise", p: [
      "The error is measured differently here. **Log loss**, also called cross-entropy, asks how surprised the model is by the truth. It said 95% and was right: 0.05. It said 95% and was wrong: 3.0, which is 60 times worse. Being wrong **and** sure of it is expensive.",
      "There's no direct formula for the best weights, so gradient descent does the job. The loss has only one valley, so you always arrive. Language models are trained with exactly this loss too, only with 100,000 possible answers and not two."] },
    { h: "Where do you draw the line?", p: [
      "The model gives a probability. For a decision you need a **threshold**. 50% is only a habit. For spam you'd rather let one through than lose an important email, so you take 90%. For cancer screening you'd rather check once too often, so maybe 5%.",
      "The threshold depends on what the two kinds of mistake cost. The model doesn't know that. You do."] },
    { h: "Precision and recall", p: [
      "Of 1,000 emails, 100 are spam. The filter marks 100: 80 are really spam, and 20 are harmless. **Precision** asks: of those marked, how many were right? 80 of 100, so 80%. **Recall** asks: of the real spam, how much did we find? 80 of 100, also 80%.",
      "With a stricter threshold it marks 63 and 60 of them are spam. Precision rises to 95%, and recall drops to 60%. You nearly always trade one for the other."] },
    { h: "Several classes, and reading the weights", p: [
      "For cat, dog or bird, you calculate one score per class and turn them into shares that add up to 100%. This is called **softmax**, and it's the sigmoid's big sister.",
      "The weights are readable. A weight of 1.5 multiplies the **odds** by e^1.5, so about 4.5 for each extra hour. This is why banks and doctors like the method: you can say why someone was turned down."] },
    { h: "What people get wrong", p: [
      "**“It's called regression, so it predicts numbers.”** It predicts a probability, and it's used for classification. The name is historical.",
      "**“99% accuracy is great.”** If 1% of payments are fraud, a model that never raises an alarm gets 99%. With rare cases, look at precision and recall.",
      "**“70% means it's true.”** It means that of 100 such cases, about 70 are. Check whether that holds for your model. This is called **calibration**."] },
    { h: "When this matters in your work", p: [
      "Take it as your first model for every yes or no question. It's quick, small and explainable. It's also a good way to use embeddings: turn texts into vectors, put logistic regression on top, and with a few hundred examples you often have a decent classifier.",
      "And with every classifier, including language models, ask for precision **and** recall. If you're only told one, the other is usually bad."] }],
  uses: [
    { h: "Credit and insurance", p: "The probability that someone will pay, with reasons that can be explained to the customer and the regulator." },
    { h: "Medicine", p: "Risk scores for heart disease and many other illnesses are logistic regressions that fit on a sheet of paper." }],
  cases: [C("Facebook", "Which adverts do you see? For that, Facebook predicts how likely you are to click on each. In 2014 the team described its system. Decision trees first turn the raw data into useful yes or no features, and a logistic regression makes a probability from them. The combination was more than 3% better than either alone, which is a lot at this scale. The last part has another advantage: it can keep learning from every click, while the trees are only rebuilt now and then. Their most useful inputs were simple facts about the past, such as last week's click rate.", "https://ai.meta.com/research/publications/practical-lessons-from-predicting-clicks-on-ads-at-facebook/", "Facebook: Practical lessons from predicting clicks on ads")],
  research: [
    L("On Calibration of Modern Neural Networks", "https://arxiv.org/abs/1706.04599", "Large networks are often too sure of themselves, and a tiny logistic trick repairs it."),
    L("On the Factory Floor", "https://arxiv.org/abs/2209.05310", "How Google predicts ad clicks at huge scale, and what counts besides accuracy."),
    L("Stop Explaining Black Box Models for High Stakes Decisions", "https://arxiv.org/abs/1811.10154", "Argues for readable models such as this one where a lot is at stake."),
    L("Inherent Trade-Offs in the Fair Determination of Risk Scores", "https://arxiv.org/abs/1609.05807", "Shows that a risk score can't be fair in every sense at once.")],
  links: [],
  cards: [
    Q("What does the sigmoid function do?", "It turns any number into a value between 0 and 1.", ["Turns any number into one from 0 to 1", "Turns a probability into yes or no", "Turns several classes into one", "Turns negative numbers into zero"], ["0|between|probab"]),
    Q("Score = 1.5 × hours − 6. What's the probability at 4 hours?", "The score is 0, so 50%.", ["50%", "0%", "95%", "6%"], ["50|half|0.5"]),
    Q("When is the log loss especially large?", "When the model is very sure and wrong.", ["When it's sure and wrong", "When it's unsure and wrong", "When it's sure and right", "When it's unsure and right"], ["sure|confident", "wrong"]),
    Q("What's the difference between precision and recall?", "Precision: how many of those marked are right. Recall: how many of the real ones were found.", ["Right among the marked, found among the real", "Found among the real, right among the marked", "Right among all, wrong among all", "Correct on training, correct on test data"], ["marked|flagged|predicted", "real|found|actual"]),
    Q("1% of payments are fraud. A model has 99% accuracy. Why may it be useless?", "It could simply always say “no fraud”.", ["It may just always say “no fraud”", "It may have too many weights", "It needs at least 99.9%", "It was tested on too few payments"], ["always|never|no fraud"]),
    Q("What decides where to put the threshold?", "What the two kinds of mistake cost.", ["The cost of each kind of mistake", "The number of training examples", "The size of the weights", "The value 0.5, for all tasks"], ["cost|mistake|consequence|worse"])],
  scenarios: [
    { q: "Your model flags suspicious insurance claims. At a threshold of 50% it finds 40% of the fraud, and 9 of 10 flagged claims really are fraud. The boss wants to “find much more”. What do you suggest?",
      points: [P("Lower the threshold: recall rises, precision falls", "lower", "threshold"), P("Work out costs: check of a claim against undetected fraud", "cost", "check", "worth"), P("How many cases can the team check?", "team", "capacity", "per day", "per week"), P("For more of both, better data or inputs", "better data", "inputs", "features", "more data")],
      model: "We can find more by lowering the threshold. Then recall rises, but more honest customers end up in the pile. Where the best point lies is a matter of costs. If checking a claim costs $50 and an undetected fraud $3,000, a check pays off from a probability of about 2%. The limit is then how many cases the team can manage. I'd draw up a table with three thresholds, with fraud found, false alarms and hours per week for each. If the boss wants more fraud **and** fewer false alarms, a threshold won't do it. We'd need better inputs." },
    { q: "A clinic uses a logistic regression with a threshold of 50% to warn of a rare, dangerous disease. Accuracy is 98%. In one year, 20 people had the disease, and the model warned of one. What do you explain to the management?",
      points: [P("98% comes from the many healthy people", "healthy", "rare", "never warn"), P("Recall is 1 of 20, 5%", "5%", "1 of 20", "recall"), P("Use a much lower threshold, as a missed case is worse", "lower", "threshold"), P("Test on past data how many false alarms this brings", "last year's data", "false alarm")],
      model: "The 98% is misleading. Because the disease is rare, a model that never warns would score about the same. What matters is recall: it found one of 20, which is 5%. For such a disease a missed patient is far worse than an extra blood test, so a threshold of 50% makes no sense. I'd check on last year's data what happens at 10%, 5% and 2%: how many of the 20 we'd have found, and how many healthy people would have been tested as well. The doctors then choose the point. And from now on we report precision and recall, not accuracy." }]
});

BASIC("Fundamentals", {
  id: "k-nearest-neighbours", title: "K-nearest neighbours: ask the most similar cases", short: "Nearest neighbours", rel: ["embeddings", "k-means"],
  summary: "To judge a new case, look at the most similar old ones and take a vote. There's no training at all, and the idea lives on in every vector search.",
  intro: "What's a house worth? An estate agent doesn't use a formula. They look for three similar houses nearby that were sold recently and take the middle. That's k-nearest neighbours, KNN for short, with k = 3.",
  sections: [
    { h: "The whole method in three steps", p: [
      "Keep all past examples. When a new case arrives, measure the **distance** to each of them. Take the k closest and let them decide: a **vote** for a category, the **average** for a number.",
      "Nothing is learned beforehand. The data **is** the model. That's why it's also called a lazy learner. The work comes later, with every single question."] },
    { h: "What does “near” mean?", p: [
      "Usually the straight-line distance, just like with a ruler, only with more than two dimensions. For texts and images people compare the angle between vectors, known as cosine similarity.",
      "Choosing the inputs and the distance is the real decision here. If you compare houses by colour, you'll get neighbours, but useless ones."],
      f: "distance(a, b) = √( Σ (aᵢ − bᵢ)² )" },
    { h: "A worked example: the scale trap", p: [
      "You're looking for customers similar to someone aged 26 with an income of $41,500. A is 25 and earns $40,000. B is 60 and earns $41,000. C is 27 and earns $45,000. Calculated plainly, B is by far the closest, with a distance of about 501. A comes out at 1,500.",
      "That's nonsense. Income has big numbers, so age hardly counts. If you first divide by the typical spread (15 years and $15,000), A is closest with 0.12, then C with 0.24, and B is far away with 2.27. So **always scale** your inputs."],
      c: `import numpy as np

people = {"A": (25, 40000), "B": (60, 41000), "C": (27, 45000)}
query = np.array([26, 41500])
spread = np.array([15, 15000])

for name, p in people.items():
    gap = np.array(p) - query
    print(name, round(np.linalg.norm(gap)), np.linalg.norm(gap / spread).round(2))
# A 1500 0.12
# B 501 2.27
# C 3500 0.24` },
    { h: "Choosing k", p: [
      "With **k = 1**, a single odd neighbour decides. That's overfitting: every slip in the data has its own little territory. With a **very large k**, everyone votes and the most common class always wins. That's underfitting.",
      "Try several values on validation data. Odd numbers such as 5 or 11 avoid ties when there are two classes. You can also give closer neighbours a bigger vote."] },
    { h: "The curse of dimensionality", p: [
      "With two inputs, “near” is easy to picture. With 500 random ones, something strange happens: all points are about **equally far** from each other. Then the nearest neighbour isn't really near, and the method guesses.",
      "It helps to use few inputs that matter, or a good **embedding**. This is a vector made by a neural network so that similar things really do lie close together."] },
    { h: "Slow when it counts", p: [
      "Other models are slow to train and quick to answer. KNN is the reverse. With ten million examples, that's ten million distances per question.",
      "The solution is **approximate** search. Clever indexes look at only a tiny part of the data and nearly always find the right neighbours. This is exactly what vector databases do when a chatbot searches your documents. So you've already met KNN there, under another name."] },
    { h: "What people get wrong", p: [
      "**“No training, so no overfitting.”** With k = 1 it's perfect on its own training data, since every point is its own nearest neighbour. You still need a test set.",
      "**“It's the same as k-means.”** They only share a letter. KNN uses known answers to judge a new case. K-means finds groups without any answers.",
      "**“Outdated.”** On its own rarely the best, but combined with good embeddings it's everywhere."] },
    { h: "When this matters in your work", p: [
      "As a quick baseline, and wherever “similar cases” are an answer in themselves. A doctor or a support agent trusts five real earlier cases more than a number from a black box.",
      "It's also practical when things change often. A new example works straight away, and to forget one you delete it. No retraining is needed."] }],
  uses: [
    { h: "Recommendations", p: "“Customers like you also bought”: find similar people or products and show what they liked." },
    { h: "Spotting the unusual", p: "If even the nearest neighbours are far away, the case is new or odd. That's a simple alarm for fraud or faults." }],
  cases: [C("Zillow", "On Zillow, a home's page shows similar homes. To find them, a neural network turns every home into a list of 25 numbers, using location, price, size and type. It learned what “similar” means from visitors: homes that the same person clicked on one after another should lie close together. After that it's plain nearest-neighbour search. In a test with homes in Washington State, the ranking was 21% better than comparing the raw data directly. It also works for homes listed only a minute ago, because no clicks are needed for them.", "https://www.zillow.com/tech/embedding-similar-home-recommendation", "Zillow: Home embeddings for similar home recommendations")],
  research: [
    L("HNSW: Approximate Nearest Neighbor Search", "https://arxiv.org/abs/1603.09320", "The index behind many vector databases."),
    L("Billion-scale Similarity Search with GPUs", "https://arxiv.org/abs/1702.08734", "Searches a billion vectors, and became the FAISS library."),
    L("Generalization through Memorization (kNN-LM)", "https://arxiv.org/abs/1911.00172", "A language model that looks up similar passages for each word."),
    L("Deep k-Nearest Neighbors", "https://arxiv.org/abs/1803.04765", "Uses neighbours inside a network to see when it's unsure.")],
  links: [],
  cards: [
    Q("What happens when you “train” a KNN model?", "Nothing, the examples are just stored.", ["The examples are just stored", "The k centres are calculated", "A weight per input is learned", "The distances are all sorted"], ["stor|nothing|kept|saved"]),
    Q("Why do you have to scale the inputs?", "Otherwise the input with the largest numbers decides the distance alone.", ["Or the biggest numbers dominate", "Or distances would be negative", "Or k would have to be even", "Or the vote would end in a tie"], ["largest|biggest|dominat|big number"]),
    Q("What goes wrong with k = 1?", "Single odd examples decide, so it overfits.", ["Single odd examples decide", "The most common class always wins", "The distances all become equal", "The search takes far longer"], ["odd|overfit|noise|outlier|single"]),
    Q("What is the curse of dimensionality?", "With very many inputs, all points are about equally far apart.", ["All points become about equally far", "All points become about equally near zero", "Each input needs its own k", "Each question needs more neighbours"], ["equal|same dist|far"]),
    Q("How does KNN differ from k-means?", "KNN uses known answers for a new case. K-means finds groups without answers.", ["KNN uses known answers, k-means has none", "K-means uses known answers, KNN has none", "KNN is for text, k-means for numbers", "They are two names for one method"], ["answer|label", "group|without|none|no "]),
    Q("Why do vector databases search only approximately?", "Comparing with every stored example for each question would be far too slow.", ["Checking every example is too slow", "Exact neighbours give worse answers", "Exact distances can't be computed", "Embeddings have too few numbers"], ["slow|every|all|speed"])],
  scenarios: [
    { q: "A clinic wants to find similar past patients for each new one, using KNN on 300 columns: age, weight, lab values, postcode and patient number. The doctors say the results are useless. How do you help?",
      points: [P("Remove meaningless columns such as the patient number", "patient number", "remove", "postcode"), P("Scale the inputs", "scale", "spread"), P("Too many dimensions; choose the important ones with the doctors", "dimension", "choose", "few", "important"), P("Let doctors rate the results and compare versions", "rate", "judge", "compare")],
      model: "Three things probably come together. The patient number is meaningless but has huge numbers, so it may be deciding everything on its own. The columns aren't scaled either, so one lab value in the thousands counts more than age. And with 300 dimensions, everyone is about equally far apart. I'd sit down with two doctors, choose the 10 to 15 values that matter for the illness, and scale them by their spread. Then the doctors rate the five neighbours for 30 patients, old version against new, without knowing which is which. That gives us a number to improve on." },
    { q: "Your support tool shows agents the five most similar earlier tickets. With 20,000 tickets it was fast. Now there are 8 million, and each search takes 12 seconds. What do you do, and what do you watch out for?",
      points: [P("Use an approximate index such as HNSW", "approximate", "index", "hnsw"), P("Measure how many of the true neighbours it finds", "recall", "true neighbours", "how many", "exact"), P("Filter first or tidy up: product, age, duplicates", "filter", "old", "duplicate", "product"), P("Check the speed at peak times", "peak", "milliseconds", "speed")],
      model: "At the moment each search compares the question with all 8 million tickets. An approximate index such as HNSW looks at only a few thousand and answers in milliseconds. In return, it sometimes misses a neighbour. So I'd take 500 real questions, search them once exactly, and check what share of the true five the index finds. At 95% or more, no agent will notice. I'd also filter by product before searching and clear out duplicates and very old tickets. That makes it faster **and** the results better. Finally I'd test the speed on a Monday morning, when everyone's searching." }]
});

BASIC("Fundamentals", {
  id: "semi-supervised-learning", title: "Semi-supervised learning: a few answers go a long way", short: "Semi-supervised", rel: ["filtering-outputs", "k-means"],
  summary: "Data is plentiful and labels are expensive. Semi-supervised learning uses a handful of labelled examples to make sense of a mountain of unlabelled ones.",
  intro: "A child hears “dog” perhaps ten times while someone points at one. After that, they see thousands of dogs that nobody names, and get better and better at recognising them. A few labels plus a lot of looking is enough. That's the idea behind this kind of learning.",
  sections: [
    { h: "The most common situation in real life", p: [
      "A hospital has 500,000 X-rays, but a specialist has described only 800. A shop has millions of reviews and nobody has sorted them. Labels take time, money and experts.",
      "With **supervised** learning you'd use the 800 and ignore the rest. With **unsupervised** learning you'd use all of them but wouldn't know what the groups mean. Semi-supervised learning uses both."] },
    { h: "Why unlabelled data helps", p: [
      "It shows the **shape** of the data. Picture two clouds of points with one label in each. From the two labels alone, you'd draw the border exactly halfway between them, which may cut right through a cloud. If you see the clouds, you'll draw it through the gap.",
      "So everything rests on an assumption: things that lie close together belong to the same class. If that isn't true, unlabelled data does **harm**."] },
    { h: "Self-training: the simplest method", p: [
      "Train on the few labels. Let the model predict the unlabelled examples. Keep the predictions it's sure about as **pseudo-labels**, and train again on everything. Repeat.",
      "The danger is obvious: the model believes its own mistakes. That's why the **threshold** matters. If you accept only predictions above 95%, you get fewer new examples but cleaner ones."] },
    { h: "A worked example", p: [
      "500 points from two overlapping groups, and only **one** label per group. A classifier that goes by the nearer labelled point gets 72% right. Then we let it label all the points itself, calculate the centre of each group, and repeat.",
      "After one round it's at 89%, and after five at 94%. No one has added a single label. The only new information was the shape of the clouds."],
      c: `import numpy as np

rng = np.random.default_rng(3)
truth = rng.integers(0, 2, 500)
points = rng.normal(size=(500, 2))
points[:, 0] += 3 * truth                                   # two clouds

centres = np.array([points[truth == c][0] for c in (0, 1)])   # one label each
for step in range(6):
    guess = ((points[:, None] - centres) ** 2).sum(2).argmin(1)
    print(step, f"{(guess == truth).mean():.0%}")
    centres = np.array([points[guess == c].mean(0) for c in (0, 1)])
# 0 72%   1 89%   2 92%   3 93%   4 94%   5 94%` },
    { h: "Consistency: the same picture, slightly changed", p: [
      "A second idea: if you tilt a photo a little or crop it, it's still a cat. So the model should give the same answer to both versions, and you can train for that **without knowing** what's in the picture.",
      "Methods such as FixMatch combine the two. The model labels a slightly changed picture. If it's sure enough, it has to give the same answer for a heavily changed version. In the paper, 250 labelled pictures were enough for about 95% on a well-known set with ten classes."] },
    { h: "Its relatives", p: [
      "**Self-supervised learning** needs no labels at all, because the data provides its own question: guess the next word, or fill in the gap. This is how language models get their knowledge. A few labelled examples afterwards then go a long way.",
      "**Active learning** turns it round. The model picks out the cases where a person's label would help most, usually those it's least sure about. The two work well together: the model labels the easy cases and people the hard ones."] },
    { h: "What people get wrong", p: [
      "**“Unlabelled data is always free improvement.”** If it comes from elsewhere, say other hospitals or other kinds of picture, results can get worse.",
      "**“Compare it with the old model.”** Compare it with a good supervised model that was tuned with equal care on the same few labels. Sometimes that's all you needed.",
      "**“You can skimp on the test.”** Pseudo-labels are never for testing. Your few hundred real labels are most precious there."] },
    { h: "When this matters in your work", p: [
      "When you have at least ten times more unlabelled data than labelled, and both come from the same source. First try the cheaper route: a pretrained model or embeddings with your few labels on top. That often gets you most of the way.",
      "And work out what labels really cost. If an expert can label 500 more in two days, that's sometimes simpler than any clever method."] }],
  uses: [
    { h: "Medical images", p: "A few scans described by specialists, together with many that nobody has looked at in detail." },
    { h: "Speech in small languages", p: "There are plenty of recordings but few transcripts. The model writes the missing ones and learns from the good ones." }],
  cases: [C("Google Search", "Google had good experience with this method for images and tried it on Search in 2020. A teacher model based on BERT judged how well results fit a query, for a huge number of pairs nobody had rated. A new model of the same size or larger learned from these pseudo-labels, and finally a small, fast one was trained from it for daily use. Google calls it the first success of semi-supervised learning at that scale. It was one of the biggest improvements among the top Search launches of that year.", "https://research.google/blog/from-vision-to-language-semi-supervised-learning-in-action-at-scale/", "Google: Semi-supervised learning in action at scale")],
  research: [
    L("Self-training with Noisy Student", "https://arxiv.org/abs/1911.04252", "300 million unlabelled pictures helped set a record on ImageNet."),
    L("FixMatch", "https://arxiv.org/abs/2001.07685", "Pseudo-labels and consistency in one simple method."),
    L("Realistic Evaluation of Deep Semi-Supervised Learning", "https://arxiv.org/abs/1804.09170", "A sober look: simple baselines are often underrated."),
    L("Big Self-Supervised Models are Strong Semi-Supervised Learners", "https://arxiv.org/abs/2006.10029", "Learn without labels first, then a few labels are enough.")],
  links: [],
  cards: [
    Q("What data does semi-supervised learning use?", "A few labelled examples and many unlabelled ones.", ["Few labelled and many unlabelled", "Many labelled and few unlabelled", "Only unlabelled examples", "Only rewards for actions"], ["few|some|little", "unlabel|many|without"]),
    Q("Which assumption must hold for unlabelled data to help?", "Things that lie close together belong to the same class.", ["Close points share the same class", "All the classes are equally common", "Labels are never wrong", "The groups have the same shape"], ["close|near|similar|same class"]),
    Q("What is a pseudo-label?", "A prediction by the model that is then used as if it were a real label.", ["A model's prediction used as a label", "A label that a person got wrong", "A label for a made-up example", "A label used only for testing"], ["predict|model"]),
    Q("What is the main danger of self-training?", "The model learns from its own mistakes and becomes sure of them.", ["It reinforces its own mistakes", "It forgets the unlabelled data", "It needs more and more labels", "It ends with only one example"], ["own|mistake|error"]),
    Q("How can you train on a picture without knowing what it shows?", "Demand the same answer for two changed versions of it.", ["Ask for the same answer when it's changed", "Ask for a random answer each time", "Leave out the loss for that picture", "Use its file name as the label"], ["same|consisten"]),
    Q("What does active learning do differently?", "It chooses which cases a person should label, usually the least certain ones.", ["It picks which cases people should label", "It labels all the cases by itself", "It learns only from rewards", "It removes the uncertain cases"], ["pick|choos|select|which", "person|people|human|label"])],
  scenarios: [
    { q: "A firm that inspects wind turbines has 200,000 photos, 600 of them marked “crack” or “no crack” by an engineer. More labels cost $4 each. The budget is $6,000. What's your plan?",
      points: [P("Set aside some real labels for the test", "test", "aside", "held"), P("Start from a pretrained model as the baseline", "pretrained", "baseline"), P("Pseudo-labels for sure cases, engineer for unsure ones", "pseudo", "unsure", "active"), P("Compare with the supervised model; watch missed cracks", "compare", "recall", "missed")],
      model: "First I'd set aside 200 of the 600 labels for testing and never touch them otherwise. With the other 400 I'd fine-tune a pretrained image model. That's the baseline. Then it goes through the 200,000 photos. Where it's more than 95% sure, I use its answer as a pseudo-label. Where it's unsure, the engineer looks: $4,000 pays for 1,000 well-chosen photos. Then I train again and compare on the 200, above all how many cracks are missed, since that's the expensive mistake. The remaining $2,000 go into more test labels, because cracks are rare." },
    { q: "Your model for sorting reviews was at 84%. After self-training on a million unlabelled reviews from another website, it's at 79%, although it's now much more confident. What happened?",
      points: [P("Other source: the data doesn't match", "other", "different", "source", "match"), P("Its own mistakes were reinforced", "mistake", "reinforc", "own"), P("Use reviews from your own site and a stricter threshold", "own site", "own reviews", "threshold", "stricter"), P("Check a sample of pseudo-labels by hand", "sample", "by hand", "check")],
      model: "Two things probably came together. The reviews come from a different website, with other products and another tone, so “close together means same class” no longer holds. And the model has taken its mistakes for the truth and confirmed them a million times. That explains why it's more certain and worse. I'd go back to the 84% version and use only unlabelled reviews from our own site. I'd raise the threshold to 95% and balance the classes. Before training I'd check 200 pseudo-labels by hand. If more than 5% are wrong, it isn't worth it yet." }]
});

window.BASICS = { list, HUB, BASIC };
}
