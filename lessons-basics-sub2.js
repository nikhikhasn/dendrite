/* Optional posts under Logistic regression, K-nearest neighbours and Semi-supervised learning. */
POST("logistic-regression", 0, {
  id: "calibration", title: "Calibration: does 90% mean 90%?", short: "Calibration", rel: ["decision-threshold", "prediction-intervals"],
  subs: ["What calibrated means", "Good at ranking, bad at numbers", "Measuring it", "Repairing it", "Language models", "When it drifts"],
  summary: "A model can sort cases perfectly and still give the wrong probabilities. Checking takes five minutes, and the repair is often a single number.",
  intro: "A weather service says “70% rain” on a hundred days. If it rains on about 70 of them, you can trust it. If it rains on 95, it's still useful, but you'll soon stop believing the number.",
  sections: [
    { h: "What calibrated means", p: [
      "A model is **calibrated** if its probabilities come true as often as they say. Of all cases with 90%, about 90% should be right. Of all those with 20%, about 20%.",
      "This is about groups, never about one case. A single wet day proves nothing about a forecast of 30%."] },
    { h: "Good at ranking, bad at numbers", p: [
      "Take a good model and halve all its probabilities. The order of the cases stays the same, and so does every measure that only looks at the order. But all the numbers are now wrong.",
      "If you only want the ten most urgent cases, that doesn't matter. If you calculate with the numbers, such as “probability × damage”, it matters a lot."] },
    { h: "A worked example: measuring it", p: [
      "Sort the predictions into groups and compare what was said with what happened. In 100 cases the model said 60%, and 62 were right. That's fine. In 100 cases it said 80%, but only 71 were right. In 200 cases it said 95%, and just 164 were right, so 82%.",
      "The gaps are 2, 9 and 13 points. Weighted by the number of cases, that makes **9.25 points**. This is the **expected calibration error**, ECE. The model is most wrong exactly where it's most certain."],
      c: `groups = [(0.60, 100, 62), (0.80, 100, 71), (0.95, 200, 164)]   # said, cases, right
total = sum(n for _, n, _ in groups)
for said, n, right in groups:
    print(f"said {said:.0%}, was {right / n:.0%}")
ece = sum(n * abs(said - right / n) for said, n, right in groups) / total
print(f"{ece:.4f}")
# said 60%, was 62%
# said 80%, was 71%
# said 95%, was 82%
# 0.0925` },
    { h: "Repairing it", p: [
      "Logistic regression is usually close to calibrated on data like its training data. Large neural networks often aren't: they can go on pushing towards 100% long after they've stopped getting better.",
      "The simplest repair is **temperature scaling**. Divide all scores by one number before they become probabilities. Above 1, everything gets more modest. You find this number on validation data. The order doesn't change, so accuracy stays exactly the same.",
      "If the error isn't that regular, you can learn a small curve that translates “said” into “was”."] },
    { h: "Language models", p: [
      "Before their final training, large models are often surprisingly well calibrated on multiple-choice questions. The training that makes them pleasant to talk to can spoil this.",
      "And there's a trap: if you **ask** a model how sure it is, you get a sentence that sounds right, not a measurement. Check it against reality, just like any other number."] },
    { h: "What people get wrong", p: [
      "**“Calibrated means good.”** A weather service that says “30%” every day, in a place where it rains on 30% of days, is perfectly calibrated and useless.",
      "**“It was fine last year.”** If fraud becomes twice as common, all the numbers shift. Check regularly.",
      "**“It's right on average.”** It can be too high for one group of customers and too low for another. Check the groups that matter."] },
    { h: "When this matters in your work", p: [
      "Whenever a probability is used in a calculation, shown to people, or decides who gets checked. Draw the simple picture first: said on one axis, happened on the other. Points on the diagonal are good.",
      "You need enough cases for this. With 10 per group, the picture is mostly chance."] }],
  uses: [
    { h: "Passing on to people", p: "“Answer alone above 95%, otherwise ask a colleague” only works if 95% really means 95%." },
    { h: "Bidding for adverts", p: "The bid is the probability of a click times its value. Probabilities that are twice too high double the bill." }],
  cases: [C("OpenAI", "In its report on GPT-4, OpenAI compared how sure the model was of its answers with how often it was right, using a large test with multiple-choice questions. The base model was very well calibrated: its confidence and its hit rate lay almost on the diagonal. After the further training that turned it into a helpful assistant, this got clearly worse. So the friendlier version was less able to tell what it knew.", "https://arxiv.org/abs/2303.08774", "OpenAI: GPT-4 technical report")],
  research: [
    L("On Calibration of Modern Neural Networks", "https://arxiv.org/abs/1706.04599", "Showed the problem and made temperature scaling popular."),
    L("Language Models (Mostly) Know What They Know", "https://arxiv.org/abs/2207.05221", "Tests whether models can judge their own answers."),
    L("GPT-4 Technical Report", "https://arxiv.org/abs/2303.08774", "Contains the before-and-after picture."),
    L("Inherent Trade-Offs in the Fair Determination of Risk Scores", "https://arxiv.org/abs/1609.05807", "Why calibration can conflict with other ideas of fairness.")],
  links: [],
  cards: [
    Q("When is a model calibrated?", "When things it calls 90% likely happen about 90% of the time.", ["Its 90% cases come true 90% of the time", "It's right in at least 90% of all cases", "It never says more than 90%", "It gives each class the same share"], ["90%"]),
    Q("You halve all probabilities of a model. What changes?", "The numbers are wrong, but the order of the cases stays the same.", ["The numbers, but not the order", "The order, but not the numbers", "Both the numbers and the order", "Neither of the two"], ["order|rank", "number|probabilit"]),
    Q("It said 95% in 200 cases, and 164 were right. What do you conclude?", "It's too sure of itself, because only 82% were right.", ["It's too sure of itself", "It's too modest", "It's well calibrated", "It has too few cases to say"], ["too sure|overconfident|too high"]),
    Q("What does temperature scaling change?", "It divides all scores by one number, so the probabilities become more modest.", ["It divides all scores by one number", "It retrains the last layer", "It removes uncertain cases", "It sets a new threshold for each class"], ["one number|divide|single"]),
    Q("Why isn't “How sure are you?” a good measurement for a language model?", "It produces a plausible sentence, not a measured probability.", ["The answer is just plausible text", "The answer is always 100%", "The question confuses the model", "The model refuses to answer it"], ["plausible|sentence|text"]),
    Q("A forecast says “30%” every day, and it rains on 30% of days. What's wrong with it?", "It's calibrated but useless, since it can't tell days apart.", ["It can't tell the days apart", "It isn't calibrated", "It's too sure of itself", "It uses too many inputs"], ["apart|distinguish|useless|same"])],
  scenarios: [
    { q: "Your support bot answers alone if it's more than 90% sure. Customers complain about wrong answers. The log shows: of the answers above 90%, 74% were right. What do you do?",
      points: [P("The number doesn't mean what it says", "too sure", "doesn't mean", "calibrat"), P("Raise the limit now, as a quick fix", "raise", "for now", "straight away"), P("Rescale with real cases", "temperature", "rescale", "translate"), P("Check again later and per topic", "every month", "per topic", "each topic")],
      model: "The bot is too sure of itself. Its 90% really means 74%. As a quick fix for now, I'd look in the log for the limit above which 95% were actually right, perhaps at 98%, and raise it to that. More conversations go to people, but the errors stop. Then I'd rescale the scores using a few hundred checked answers, for example with a temperature, so that 90% means 90% again. I'd look at each topic separately, because refunds may be fine and technical questions far off. And I'd repeat the check every month, since questions change." },
    { q: "An insurer uses a model for the probability of damage. In total the average fits exactly: 5% predicted, 5% happened. Is everything fine?",
      points: [P("The average can hide errors that cancel out", "cancel", "hide", "average"), P("Check by groups of predicted probability", "low", "high", "group"), P("Check by region, age and so on", "region", "age"), P("Consequence: unfair prices, wrong customers leave", "pay too much", "leave", "price")],
      model: "Not necessarily. The average can hide errors that cancel each other out. Perhaps it says 2% for careful drivers, and really it's 1%, while for risky ones it says 8% and it's 12%. I'd sort the predictions into ten groups from low to high, and compare said with happened. Then I'd do the same by region and age. This costs real money: careful customers pay too much and leave, and the risky ones find us cheap and stay. After a year the average won't fit any more either." }]
});
POST("logistic-regression", 1, {
  id: "decision-threshold", title: "Choosing the threshold by what mistakes cost", short: "Decision threshold", rel: ["calibration", "rare-classes"],
  subs: ["Two mistakes, two prices", "The formula", "If you can't name prices", "Limited capacity", "A third option", "Keeping it up to date"],
  summary: "A model gives a probability, but you have to act. If you know what each kind of mistake costs, one short formula tells you where to draw the line.",
  intro: "There's a 20% chance of rain. Do you take an umbrella? If it's in your bag anyway, yes. If you'd have to go home for it, no. The probability is the same in both cases. Only the cost is different.",
  sections: [
    { h: "Two mistakes, two prices", p: [
      "A **false alarm** is when you act although there was no need. A **miss** is when you don't act although you should have. They hardly ever cost the same.",
      "A blocked honest customer costs a sale and some goodwill. A missed fraud costs the goods and a fee. As long as nobody has written down these two amounts, any argument about the threshold is a matter of taste."] },
    { h: "The formula", p: [
      "Act when the expected damage from doing nothing is larger than from acting. Rearranged, this gives: **threshold = cost of a false alarm / (cost of a false alarm + cost of a miss)**.",
      "If both cost the same, it's 50%. If a miss is nine times as bad, it's 10%. That's all there is to it, as long as the probabilities are calibrated."] },
    { h: "A worked example: a $26 sale", p: [
      "The payment company Stripe works through this case in its guide. A shop sells something for $26 and earns 8%, so **$2.08**. If the payment is fraud, it loses the goods, worth $23.92, plus a $15 fee. That's **$38.92**.",
      "So a false alarm costs $2.08 and a miss $38.92. The threshold is 2.08 / 41 = **5%**. The shop should block payments that are probably honest! With such a small margin, one fraud eats the profit from almost 19 good sales.",
      "Software with an 80% margin comes out quite differently. There a false alarm costs $20.80, a miss $20.20, and the threshold is about 51%."],
      c: `def threshold(price, margin, fee=15):
    false_alarm = price * margin
    miss = price * (1 - margin) + fee
    return false_alarm / (false_alarm + miss)

print(f"{threshold(26, 0.08):.1%}")   # 5.1%
print(f"{threshold(26, 0.80):.1%}")   # 50.7%` },
    { h: "If you can't name prices", p: [
      "Often there's no price for a mistake, for example in medicine. Then turn it round and ask: how many false alarms would you accept to find one more real case? “Ten” means the threshold is 1 in 11, so about 9%.",
      "Or fix one side: “We must find at least 95% of cases.” Then take the strictest threshold that still does it, and see how many false alarms remain."] },
    { h: "Limited capacity, and a third option", p: [
      "If your team can check 50 cases a day, the threshold isn't a number at all. Take the **top 50**. A better model then means more hits among them.",
      "You also don't have to choose between yes and no. Between “clear” and “block” there's room for **asking**: an extra confirmation, a phone call, a person. Two thresholds, with a check in between, are often much cheaper than one."] },
    { h: "What people get wrong", p: [
      "**“We'll take the best F1 score.”** F1 treats both mistakes in a fixed way that has nothing to do with your costs.",
      "**“Our threshold is 0.5.”** Usually that means nobody ever thought about it.",
      "**“The model needs retraining.”** If only the costs change, moving the threshold is enough. It takes a minute."] },
    { h: "When this matters in your work", p: [
      "In every system that acts on a score. Sit down with the people who bear the cost, and write down both amounts, even if they're rough. Then try out half and double. If the decision hardly changes, rough is good enough.",
      "Keep the threshold as a setting outside the model, with a date and a reason."] }],
  uses: [
    { h: "Moderation", p: "Remove at once above 98%, show to a person above 60%, and leave the rest." },
    { h: "Maintenance", p: "A needless inspection costs $200, a broken lift $20,000. So you check from about 1%." }],
  cases: [C("Stripe", "Stripe scores each card payment for fraud. In its guide, it explains why the right threshold differs from shop to shop. If you raise it, fewer honest customers are blocked but more fraud gets through. Shops with small margins should block early, since each fraud costs them the profit of many sales. Software firms with high margins can let more through. Those who want to can set the limit themselves, add their own rules, and have cases in between checked by a person.", "https://stripe.com/en-gb-us/radar/guide", "Stripe: A primer on machine learning for fraud detection")],
  research: [
    L("Thresholding Classifiers to Maximize F1 Score", "https://arxiv.org/abs/1402.1892", "Where the best F1 threshold lies, and why it can surprise you."),
    L("Equality of Opportunity in Supervised Learning", "https://arxiv.org/abs/1610.02413", "Thresholds that give different groups the same chance."),
    L("Delayed Impact of Fair Machine Learning", "https://arxiv.org/abs/1803.04383", "How a threshold changes people's situation over time."),
    L("On Calibration of Modern Neural Networks", "https://arxiv.org/abs/1706.04599", "The condition that must hold for the formula to work.")],
  links: [],
  cards: [
    Q("A false alarm costs $10 and a miss $90. Where's the threshold?", "10 / (10 + 90) = 10%.", ["10%", "90%", "50%", "11%"], ["10%|10 %|0.1"]),
    Q("Why should a shop with an 8% margin block at only 5% risk of fraud?", "One fraud eats the profit of many good sales.", ["One fraud wipes out many sales", "Honest customers come back anyway", "Its customers are more dishonest", "Blocking brings in extra fees"], ["many|profit|wipes"]),
    Q("What must be true of the probabilities for the formula to work?", "They must be calibrated.", ["They must be calibrated", "They must be above 50%", "They must add up to 1,000", "They must come from a neural network"], ["calibrat"]),
    Q("Your team can check exactly 50 cases a day. How do you choose?", "Take the 50 with the highest scores.", ["Take the 50 highest scores", "Take all above 50%", "Take 50 at random", "Take the first 50 that arrive"], ["highest|top"]),
    Q("What's the advantage of two thresholds?", "Uncertain cases in between can be checked and not simply decided.", ["Unclear cases can be checked", "The model needs less data", "No more mistakes can happen", "Both classes become equal"], ["check|person|between|unclear"]),
    Q("Only the cost of a miss changes. What do you have to do?", "Move the threshold. The model can stay as it is.", ["Move the threshold", "Retrain the model", "Collect new labels", "Change the inputs"], ["threshold"])],
  scenarios: [
    { q: "A clinic uses a model to find patients who may fall. A visit from a nurse costs $20, a fall costs about $8,000 and a lot of suffering. The threshold is set at 50%. What do you suggest?",
      points: [P("Calculate: 20 / 8,020 = about 0.25%", "0.25", "20 /", "far below"), P("A visit doesn't prevent every fall", "prevent", "one in", "helps"), P("How many visits can the nurses manage?", "manage", "how many visits", "capacity"), P("Check calibration for low probabilities", "calibrat", "do about 2% really fall")],
      model: "By cost alone, the threshold would be 20 / (20 + 8,000), about 0.25%, so far below 50%. But a visit doesn't prevent every fall. If it helps in one case out of five, a miss effectively costs $1,600, and the threshold is about 1.2%. Even that might mean visiting nearly everyone. So I'd ask how many visits the nurses can manage per shift, say 30, and take the 30 with the highest risk. Beforehand I'd check whether the low probabilities are right: of the patients with 2%, do about 2% really fall?" },
    { q: "Sales wants the lead filter “less strict”, and the call centre wants it “stricter”. Both are annoyed. How do you settle it?",
      points: [P("Ask both for the costs", "cost", "how much", "minutes"), P("Calculate the threshold from them", "threshold", "divide", "/"), P("Show the consequences in numbers", "per week", "calls", "would mean"), P("Perhaps a middle group treated differently", "email", "middle", "in between")],
      model: "I'd stop discussing strictness and ask for two numbers. A call takes 15 minutes, so about $10. A missed customer costs the average profit, say $400, times the chance of winning them when we call, say a quarter: $100. That gives a threshold of 10 / 110, around 9%. Then I'd show both teams what it would mean per week: so many calls, so many expected customers. If the call centre can't do it, there's a middle way: calls above 15%, and an automatic email in between. In three months we'll check whether the two numbers were right." }]
});
POST("logistic-regression", 2, {
  id: "rare-classes", title: "Rare classes: finding the one in a thousand", short: "Rare classes", rel: ["decision-threshold", "active-learning"],
  subs: ["Why accuracy fails", "The false alarm flood", "Resampling", "Repairing the probabilities", "Weights and focal loss", "More real cases"],
  summary: "Fraud, faults and rare diseases drown in normal cases. Understanding the arithmetic matters more than any clever method for balancing the data.",
  intro: "You're looking for a needle in a haystack, and you have an excellent needle detector. It only gets it wrong once in a hundred stalks. Unfortunately, the haystack has a million of them.",
  sections: [
    { h: "Why accuracy fails", p: [
      "If one payment in a thousand is fraud, “never fraud” is right 99.9% of the time. A model that really finds something may well score lower. So accuracy points you in the wrong direction.",
      "Look at **precision** and **recall** for the rare class, and at a curve showing both at every threshold. Popular curves that count the huge number of normal cases often look wonderful and mean little here."] },
    { h: "A worked example: the flood of false alarms", p: [
      "Your test finds 99% of all frauds and gives a false alarm for only 1% of honest payments. Out of a million payments, 1,000 are fraud.",
      "It finds 990 of them. But 1% of 999,000 honest ones is **9,990 false alarms**. So of all alarms, only 990 / 10,980 are real: **9%**. The test isn't bad. The rare class is just very rare.",
      "To reach a precision of 50%, the false alarm rate would have to be ten times lower."] },
    { h: "Resampling: use it for the right reason", p: [
      "**Undersampling** throws away many normal cases. If you have a billion of them, you'll hardly miss any, and training becomes 100 times cheaper. **Oversampling** shows the rare cases several times.",
      "Both make the model say “fraud” more often. But you can get the same effect by simply **moving the threshold**. One careful study found that balancing helps weak models and brings little for strong ones."] },
    { h: "Repairing the probabilities", p: [
      "After undersampling, the model lives in a world with far too much fraud, and its probabilities are too high. If you kept 10% of the normal cases, a reported 30% really means **4.1%**.",
      "You can calculate it back, as shown here. Or you give each kept case a weight of 10 in training, since it stands for ten."],
      c: `def true_probability(p, kept):
    """p from a model trained with only a share \`kept\` of the normal cases"""
    return p / (p + (1 - p) / kept)

for p in (0.3, 0.9):
    print(p, round(true_probability(p, 0.1), 3))
# 0.3 0.041
# 0.9 0.474` },
    { h: "Weights and focal loss", p: [
      "Instead of changing the data, you can change the **loss**: a mistake on a rare case counts 50 times as much. Almost every library has a setting for this.",
      "**Focal loss** goes further. It turns down everything the model already gets right with ease. A million obvious cases can then no longer drown out the few difficult ones. It was invented for finding objects in pictures, where nearly every spot is “nothing here”."] },
    { h: "What people get wrong", p: [
      "**“We balance the test set too.”** Never. The test must look like real life, or the precision is a fantasy.",
      "**“We'll make artificial cases.”** Methods that mix two real frauds into a third can help a little. With only 20 real ones, they mostly repeat what you already have.",
      "**“AUC is 0.98, so we're done.”** See the example above. Ask how many alarms per day, and how many of them are right."] },
    { h: "When this matters in your work", p: [
      "The best cure is **more real rare cases**: older data, other branches, or a targeted search. Fifty more often help more than any trick.",
      "If you have almost none, turn the problem round: learn what's normal, and report what doesn't fit."] }],
  uses: [
    { h: "Quality control", p: "One bad part in 5,000. The camera sorts out 50 suspects, and a person looks at those." },
    { h: "Two stages", p: "A cheap model discards 99% of the clear cases. An expensive one takes a close look at the rest." }],
  cases: [C("Google", "Most Google searches end without a click on an advert, so clicks are the rare class. For its click model, Google kept every search with at least one click and only a share of the others. So that the probabilities still came out right, each kept search without a click got a matching weight: if one in ten is kept, it counts ten times. That saves a great deal of computing, and the model learns, on average, the same as from all the data.", "https://research.google/pubs/ad-click-prediction-a-view-from-the-trenches/", "Google: Ad click prediction, a view from the trenches")],
  research: [
    L("To SMOTE, or Not to SMOTE?", "https://arxiv.org/abs/2201.08528", "Finds that balancing hardly helps strong models."),
    L("SMOTE", "https://arxiv.org/abs/1106.1813", "The classic method for making artificial rare cases."),
    L("Focal Loss for Dense Object Detection", "https://arxiv.org/abs/1708.02002", "Turns down the easy cases in the loss."),
    L("A Systematic Study of the Class Imbalance Problem", "https://arxiv.org/abs/1710.05381", "For image networks, oversampling did best.")],
  links: [],
  cards: [
    Q("One payment in 1,000 is fraud. What accuracy does “never fraud” get?", "99.9%.", ["99.9%", "50%", "0.1%", "90%"], ["99.9"]),
    Q("A test finds 99% of frauds with 1% false alarms. Why are most alarms still wrong?", "There are so many honest payments that 1% of them outnumbers the frauds.", ["1% of the many honest ones is a lot", "1% of the frauds are missed", "The threshold was set too high", "The test has seen too few frauds"], ["many|outnumber|a lot"]),
    Q("What does undersampling do to the probabilities?", "It makes the rare class look too likely, so they're too high.", ["They become too high", "They become too low", "They stay correct", "They all become 50%"], ["high"]),
    Q("You keep one normal case in ten. How do you keep training correct?", "Give each kept case a weight of ten.", ["Give each kept case a weight of ten", "Give each rare case a weight of ten", "Train ten times on the same data", "Raise the threshold to ten percent"], ["weight|ten"]),
    Q("What does focal loss do?", "It turns down cases the model already gets right easily.", ["It turns down easy cases", "It removes wrong labels", "It copies the rare cases", "It focuses on the largest class"], ["easy|easily"]),
    Q("Should you balance the test set?", "No, it has to look like real life, or the precision is meaningless.", ["No, it must look like real life", "Yes, exactly half and half", "Yes, but only for small datasets", "Yes, if training was balanced"], ["no"])],
  scenarios: [
    { q: "Your model for fraudulent claims shows 85% precision in the test. In practice, only 6% of its alarms are right. Staff are furious. What happened?",
      points: [P("The test was balanced, reality isn't", "balanced", "half and half", "50"), P("Test again with the real share", "real share", "real life", "as in reality"), P("Set the threshold by capacity or cost", "threshold", "strict", "top"), P("Learn from the false alarms", "each false alarm", "learn", "feed")],
      model: "I suspect the test was balanced, with half fraud and half honest claims. In reality perhaps one in 200 is fraud, so even a small false alarm rate produces a flood. I'd test again on a complete month with the real share. The precision there will be close to what the staff see. Then I'd set a stricter threshold: the team gets the top 20 cases a day, not everything above 50%. And I'd use the checked cases. Each false alarm is now a labelled example of an honest claim that looks suspicious, and those are the most valuable ones for the next training." },
    { q: "You're to detect a machine fault that has happened 7 times in two years. There are millions of normal readings. How do you go about it?",
      points: [P("7 cases are too few for a classifier", "too few", "seven", "7"), P("Learn normal behaviour and report deviations", "normal", "deviat", "unusual"), P("Keep the 7 cases for testing", "test", "would it have"), P("Agree how many false alarms are acceptable", "false alarms", "a week", "per week")],
      model: "Seven cases are too few to train a classifier. It would learn these seven by heart. So I'd model normal behaviour from the millions of normal readings and report what's unusual. I'd use the seven faults only for testing: would it have raised an alarm in the hours before each one? I'd ask the technicians what they noticed back then, such as heat or vibration, because that tells me which readings matter. And we'd agree on how many false alarms are acceptable, say one a week. Every real fault from now on gets recorded carefully." }]
});
POST("k-nearest-neighbours", 0, {
  id: "distance-measures", title: "Distance measures: what does “similar” mean?", short: "Distance measures", rel: ["vector-representation", "dimension-curse"],
  subs: ["Ruler or angle", "Dot product", "Lists and sets", "Words and yes or no", "Learned distances", "How to choose"],
  summary: "Two vectors can be neighbours by one measure and strangers by another. The choice decides what your search finds.",
  intro: "How far is it from your flat to the station? 800 metres as the crow flies, 1.4 kilometres on foot, 6 minutes by bike. All three are right, and which one you need depends on whether you're a bird.",
  sections: [
    { h: "Ruler or angle", p: [
      "**Euclidean distance** is the ruler: a straight line between two points. The size of the numbers counts.",
      "**Cosine similarity** looks only at the **angle**. Two arrows in the same direction are equal, even if one is ten times longer. That's useful for texts: a long and a short article on football point the same way."] },
    { h: "A worked example", p: [
      "Your search vector is (1, 1). A is (10, 10) and B is (1, 0). By the ruler, B is much closer: 1.0 against 12.7. By the angle, A is a perfect match with 1.0, and B only gets 0.71.",
      "So which one's right? If the numbers are “purchases of coffee and tea”, then A likes the same mix as you, just more of it. B is about as small a customer as you are, but drinks no tea. It depends on what you want to know."],
      c: `import numpy as np

q, a, b = np.array([1, 1]), np.array([10, 10]), np.array([1, 0])
ruler = lambda x, y: np.linalg.norm(x - y)
angle = lambda x, y: x @ y / (np.linalg.norm(x) * np.linalg.norm(y))

print(ruler(q, a).round(1), ruler(q, b).round(1))   # 12.7 1.0
print(angle(q, a).round(2), angle(q, b).round(2))   # 1.0 0.71
print(q @ a, q @ b)                                 # 20 1` },
    { h: "The dot product", p: [
      "The **dot product** multiplies pairs and adds up. It rewards the same direction **and** length. In recommendation systems, length often stands for popularity, and then this is just what you want.",
      "If you first bring all vectors to length 1, all three measures give the **same order**. Many embedding models already do that. Then you can take the fastest one, which is the dot product."] },
    { h: "Lists, words, and yes or no", p: [
      "**Jaccard** compares two sets: what they share, divided by everything that's in either. Two shoppers with 3 products in common out of 10 different ones get 0.3.",
      "**Edit distance** counts how many letters must be changed. “Meier” and “Maier” are 1 apart. That finds typing errors.",
      "**Hamming** counts the positions that differ in two lines of zeros and ones. Computers do this extremely quickly, so people compress vectors for it."] },
    { h: "Learned distances", p: [
      "Often no formula knows what counts as similar for you. Then you **learn** it: show a network pairs that belong together and pairs that don't, until it puts the right ones close to each other. That's how face recognition works, and that's how embeddings are made.",
      "Use the measure the model was trained with. It's in the description, and another one can make the results noticeably worse."] },
    { h: "What people get wrong", p: [
      "**“Cosine is always right for embeddings.”** Researchers at Netflix showed that, for some models, it gives almost arbitrary values. Test it on your own examples.",
      "**“0.8 means 80% similar.”** The number means nothing on its own. In some models, even unrelated texts get 0.7. Only comparisons count.",
      "**“Mixed columns just go in together.”** Age, city and income need sensible scaling, and “city” needs a measure of its own."] },
    { h: "When this matters in your work", p: [
      "Before any search for similar things. Take 20 examples, write down by hand what should be found, and compare two or three measures. This takes an hour and saves weeks.",
      "Also check that your database uses the same measure as your model. That's a classic mistake, and no error message warns you."] }],
  uses: [
    { h: "Finding duplicate customers", p: "Edit distance for the name, exact match for the date of birth." },
    { h: "Similar documents", p: "Cosine on embeddings, because the length of a text says nothing about its topic." }],
  cases: [C("Google", "Many of Google's searches compare embeddings by dot product. With billions of vectors, each has to be compressed, and that causes errors. Google noticed that not every error is equally bad. For a high dot product, errors **along** the vector do much more harm than errors sideways. So its library ScaNN accepts larger errors on average, but puts them where they don't hurt. In a public comparison, it answered about twice as many queries per second as the next best library.", "https://research.google/blog/announcing-scann-efficient-vector-similarity-search?hl=hr", "Google Research: Announcing ScaNN")],
  research: [
    L("Is Cosine-Similarity of Embeddings Really About Similarity?", "https://arxiv.org/abs/2403.05440", "The warning from Netflix, with proof."),
    L("Accelerating Large-Scale Inference with Anisotropic Vector Quantization", "https://arxiv.org/abs/1908.10396", "The paper behind ScaNN."),
    L("FaceNet", "https://arxiv.org/abs/1503.03832", "Learns a space where distance means “same person or not”."),
    L("HNSW: Approximate Nearest Neighbor Search", "https://arxiv.org/abs/1603.09320", "An index that works with many different measures.")],
  links: [],
  cards: [
    Q("What does cosine similarity ignore?", "The length of the vectors. Only the direction counts.", ["The length of the vectors", "The direction of the vectors", "The number of dimensions", "The sign of the numbers"], ["length|size|magnitude"]),
    Q("Search (1, 1), A = (10, 10), B = (1, 0). Which is closest by angle, and which by ruler?", "A by angle, B by ruler.", ["A by angle, B by ruler", "B by angle, A by ruler", "A by both measures", "B by both measures"], ["a by angle", "b by ruler"]),
    Q("All vectors have length 1. How do cosine, dot product and Euclidean differ?", "They all give the same order.", ["They give the same order", "Only cosine still works", "Euclidean reverses the order", "The dot product becomes zero"], ["same"]),
    Q("Two shoppers share 3 products out of 10 different ones. What's the Jaccard value?", "3 / 10 = 0.3.", ["0.3", "0.6", "3", "0.7"], ["0.3|30%"]),
    Q("Which measure finds “Meier” when someone types “Maier”?", "Edit distance.", ["Edit distance", "Cosine similarity", "Jaccard over whole words", "The dot product"], ["edit"]),
    Q("Two texts have a similarity of 0.8. What does this tell you on its own?", "Very little. Only the comparison with other pairs counts.", ["Little without a comparison", "They share 80% of their words", "They're 80% about the same topic", "One was copied from the other"], ["little|nothing|compar"])],
  scenarios: [
    { q: "Your search for similar products keeps showing the same three bestsellers, whatever people look at. It uses the dot product. What's going on?",
      points: [P("Popular items have long vectors", "long vector", "length", "longer"), P("Try cosine or bring vectors to length 1", "cosine", "length 1"), P("Or combine both on purpose", "mix", "combine", "a little"), P("Test with example products and real users", "20 products", "examples", "a/b")],
      model: "The dot product also rewards length. Bestsellers were seen in training very often and probably have long vectors, so they win against everything. I'd first check that by sorting the products by vector length. Then I'd bring all vectors to length 1, which gives cosine similarity, and look at the results for 20 products I know well. A little popularity may be good, because obscure items sell badly. I'd rather add that on purpose, as a small extra weight I can control. Whether it helps, an A/B test will show." },
    { q: "You want to find similar patients: age, blood pressure, 40 diagnoses (yes or no) and a doctor's text. A colleague suggests: “Everything into one vector, then cosine.” What do you think?",
      points: [P("Different kinds of data need different measures", "different kinds", "own measure", "each part"), P("Scale the numbers", "scale", "spread"), P("Jaccard for diagnoses, embeddings for text", "jaccard", "embedding"), P("Weights by doctors or learned, then test", "doctors", "weights")],
      model: "I'd advise against it. These are three different kinds of data. In one vector, blood pressure would drown out everything, just because 140 is larger than 1. I'd give each part its own measure: the numbers scaled by their spread, Jaccard for the diagnoses, since what two patients share counts and not the 35 things neither has, and cosine on embeddings for the text. Then I'd add the three with weights. Doctors can suggest these, and I'd check with 50 cases: do they find the suggested patients similar? If we have enough such judgements, we can learn the weights from them." }]
});
POST("k-nearest-neighbours", 1, {
  id: "dimension-curse", title: "The curse of dimensionality", short: "Curse of dimensions", rel: ["distance-measures", "pca-step-by-step"],
  subs: ["Space grows too fast", "Everything is far away", "Why real data survives", "What to do", "Overfitting's cousin", "Checking your data"],
  summary: "With every extra column, space gets emptier and neighbours get more distant. Real data often escapes, because it only uses a small part of that space.",
  intro: "Lose a coin on a line 100 metres long, and you'll find it in two minutes. On a football pitch it takes all day. In a building of 100 floors the size of that pitch, forget it. You've only added two dimensions.",
  sections: [
    { h: "Space grows too fast", p: [
      "Divide a line into 10 pieces, and 10 points are enough to have one in each. A square needs 100 cells, a cube 1,000. With 10 columns, it's 10 billion.",
      "So you never have enough data to fill such a space. Nearly all of it is **empty**, and a new case nearly always lands where no one has been before."] },
    { h: "Everything is far away", p: [
      "How far do you have to reach to catch 1% of evenly spread points? In 2 dimensions, a square with sides 10% of the range is enough. In 10 dimensions, you need **63%** of each side. In 100, it's 95%.",
      "Your “neighbourhood” is then practically everything, and the average of the neighbours is simply the average."] },
    { h: "A worked example", p: [
      "We scatter 1,000 random points and compare the nearest with the farthest. In 2 dimensions the nearest is at 1% of the farthest distance, so “near” really means something. In 100 dimensions it's 71%, and in 1,000 it's **89%**.",
      "The nearest is hardly nearer than the farthest. If a little noise is added, it's a matter of luck who's first."],
      c: `import numpy as np

for d in (2, 10, 100, 1000):
    rng = np.random.default_rng(0)
    points, me = rng.random((1000, d)), rng.random(d)
    dist = np.linalg.norm(points - me, axis=1)
    print(d, round(dist.min() / dist.max(), 2))
# 2 0.01
# 10 0.22
# 100 0.71
# 1000 0.89` },
    { h: "Why real data survives", p: [
      "But then why does search with 1,536 numbers per text work so well? Because real data isn't scattered at random. Take all possible pictures of 200 × 200 pixels: nearly all are grey noise. Faces fill only a tiny, thin sheet in that huge space.",
      "What counts is the **intrinsic dimension**, so how many directions the data really uses. For well-known picture collections it's in the dozens, although they have thousands of pixels."] },
    { h: "What to do", p: [
      "**Fewer columns.** Each useless one adds noise to every distance. Throw out what doesn't matter.",
      "**Compress**, with PCA or with an embedding that has learned what's important.",
      "**Another model.** Decision trees look at one column at a time and simply ignore the useless ones.",
      "**Assume something.** Linear models need far less data, because they don't need neighbours. They pay for it with their straight line."] },
    { h: "What people get wrong", p: [
      "**“More information can't hurt.”** For methods based on distance, it certainly can. Ten good columns and 200 random ones are worse than the ten alone.",
      "**“High-dimensional means hopeless.”** It depends on the intrinsic dimension, not on the number of columns.",
      "**“More data solves it.”** For each extra dimension you'd need ten times as much. You can't keep up."] },
    { h: "When this matters in your work", p: [
      "With KNN, k-means, search and anomaly detection, so wherever distances are measured. Do the check from the example with your own data: how far is the nearest compared with a typical one? If it's 90%, don't trust your neighbours.",
      "Then add columns one at a time and measure each time. That often leads to an amazingly short list."] }],
  uses: [
    { h: "Choosing sensors", p: "Out of 300 readings, 12 are enough to recognise the machine's state. The rest was noise." },
    { h: "Smaller embeddings", p: "If 256 numbers find the same neighbours as 1,536, the search gets six times cheaper." }],
  cases: [C("Spotify", "Spotify describes songs as vectors and searches for neighbours to recommend music. In principle you'd have to compare with every song. That works around the curse only because the vectors were learned, and similar songs really do lie together. Spotify's library Voyager doesn't check everything but follows a network of neighbours. The company says it's more than ten times as fast as its predecessor Annoy at the same accuracy, and needs up to four times less memory.", "https://engineering.atspotify.com/introducing-voyager-spotifys-new-nearest-neighbor-search-library", "Spotify: Introducing Voyager")],
  research: [
    L("The Intrinsic Dimension of Images and Its Impact on Learning", "https://arxiv.org/abs/2104.08894", "Measures how few directions real pictures use."),
    L("Intrinsic Dimension of Data Representations in Deep Neural Networks", "https://arxiv.org/abs/1905.12784", "Networks that squeeze data into fewer directions do better on new data."),
    L("The Faiss Library", "https://arxiv.org/abs/2401.08281", "How large-scale vector search is built in practice."),
    L("HNSW: Approximate Nearest Neighbor Search", "https://arxiv.org/abs/1603.09320", "The neighbour network that Voyager uses.")],
  links: [],
  cards: [
    Q("Why is a space with many dimensions nearly empty?", "The number of cells grows much faster than any amount of data.", ["Cells grow faster than the data", "Data shrinks when columns are added", "Points attract each other", "Most columns contain only zeros"], ["grow|faster"]),
    Q("In 1,000 random dimensions, the nearest point is at 89% of the farthest distance. What does this mean?", "“Nearest” hardly means anything any more.", ["“Nearest” means almost nothing", "The nearest point is a good match", "89% of the points are neighbours", "The distances were calculated wrongly"], ["nothing|hardly|little"]),
    Q("What is the intrinsic dimension?", "The number of directions the data really uses.", ["How many directions the data really uses", "How many columns the table has", "How many points are needed", "How many clusters there are"], ["really|actual"]),
    Q("Why does search with 1,536 numbers per text still work?", "Texts fill only a small part of that space.", ["Texts use only a small part of it", "1,536 is still a small number", "The database holds every possible text", "Cosine has no dimensions"], ["small|part|few"]),
    Q("You add 200 random columns to 10 good ones. What happens to KNN?", "It gets worse, because the noise enters every distance.", ["It gets worse", "It gets better", "It stays the same", "It only gets slower"], ["worse"]),
    Q("Why do decision trees suffer less?", "They look at one column at a time and ignore useless ones.", ["They look at one column at a time", "They use a different distance", "They need more memory", "They only work with few columns"], ["one column|ignore|single"])],
  scenarios: [
    { q: "Your recommender uses KNN with 12 customer features. A colleague adds 300 more, “the more, the better”. The recommendations get worse. Explain why, and what you'd do.",
      points: [P("Each useless column adds noise to the distance", "noise", "useless"), P("Neighbours become equally far", "equally far", "same distance", "hardly nearer"), P("Add columns one at a time and test", "one at a time", "one by one", "groups"), P("Or compress or learn an embedding", "embedding", "pca", "compress")],
      model: "KNN adds up the differences over all columns. The 12 good ones are now up against 300 others, most of which are noise for this task. So the noise decides who's a neighbour, and all customers end up at about the same distance. I'd go back to the 12 and add the new ones in small groups, keeping only what improves the result on validation data. If there really is something in the 300, I'd train a small network that turns all of them into an embedding of 32 numbers. It learns by itself what matters for similar purchases, and KNN then works on that." },
    { q: "A vendor offers embeddings with 8,192 numbers in place of your 768, “ten times as much detail”. How do you decide?",
      points: [P("More numbers aren't more useful information by themselves", "by themselves", "doesn't mean", "not automatically"), P("Test on your own search questions", "our own", "own questions", "200"), P("Costs: memory and speed about ten times higher", "memory", "slower", "cost"), P("Try the new model cut down", "shorten", "cut", "smaller")],
      model: "More numbers don't mean more useful information by themselves. What counts is whether the right documents are found. I'd take 200 of our own questions with known answers and compare how often each model has the right one among the first five. Then the cost: memory grows about ten times, and the search gets slower. If the new one finds 91% against 89%, I'd hardly pay for that. I'd also check whether its vectors can be shortened, since some models are trained for this. If 1,024 of the 8,192 numbers give nearly the same result, that would be a good compromise." }]
});
POST("k-nearest-neighbours", 2, {
  id: "neighbour-recommendations", title: "“Customers also bought”: neighbours as advice", short: "Also bought", rel: ["distance-measures", "association-rules"],
  subs: ["Neighbours of people", "Neighbours of things", "Correcting for bestsellers", "The cold start", "Feedback loops", "Measuring success"],
  summary: "One of the most successful recommendation methods is simply nearest neighbours. The trick was to compare products instead of people.",
  intro: "In a good bookshop, the owner sees what you're holding and says: “People who liked that usually like this one too.” They don't know your age or income. They've just watched many customers with the same book in their hands.",
  sections: [
    { h: "Neighbours of people", p: [
      "The first idea: find customers with a similar history and recommend what they bought and you didn't. This is called **collaborative filtering**, because customers help each other without knowing it.",
      "It has two problems. You'd have to compare with millions of people while the page is loading. And most have bought so little that the comparison is based on two or three products."] },
    { h: "Neighbours of things", p: [
      "The second idea turns the table round. Which **products** are bought by the same people? A product has thousands of buyers, so the comparison is reliable. And it changes slowly, so you can work it out overnight.",
      "During your visit there's hardly anything left to do: take your last few purchases, look up the neighbours of each, and merge the lists."] },
    { h: "A worked example: correcting for bestsellers", p: [
      "100 people bought a tent. 30 of them also bought a sleeping mat, and 60 also bought a certain bestseller. Is the bestseller the better match?",
      "The mat was bought by 40 people altogether, the bestseller by 900. We divide the shared buyers by the square root of both totals. The mat gets **0.47** and the bestseller **0.20**. Three quarters of all mat buyers have the tent, but the bestseller is just in everyone's basket."],
      c: `from math import sqrt

tent = 100
for name, buyers, both in (("mat", 40, 30), ("bestseller", 900, 60)):
    print(name, round(both / sqrt(tent * buyers), 2))
# mat 0.47
# bestseller 0.2` },
    { h: "The cold start", p: [
      "A new product has no buyers and thus no neighbours. So nobody sees it, and it stays that way. The same goes for new customers.",
      "Three things help: use the **content** at first, such as category, text and picture. Give new items a few guaranteed places. Or just show new customers what's popular, and learn from their first clicks."] },
    { h: "Going round in circles", p: [
      "Whatever you recommend gets bought more often. Then it's recommended even more. After a year, the data shows your own recommendations and no longer what people really like.",
      "So always show **a little chance**: a few places for things the system isn't sure about. This costs some sales today and keeps the data honest."] },
    { h: "What people get wrong", p: [
      "**“Neural networks have long been better.”** One team tried to repeat 18 published neural methods. Only 7 could be reproduced, and 6 of those were often beaten by simple methods such as nearest neighbours.",
      "**“Similar is good.”** Someone who's just bought a washing machine doesn't need a second one.",
      "**“Stars tell the truth.”** People mostly rate what they chose themselves. What they do says more than what they click."] },
    { h: "When this matters in your work", p: [
      "As a first version for “similar items”: a table with counts, one formula, and an update every night. You'll have it running in a week, and it's hard to beat.",
      "Hide the last purchase of each customer and check whether it's in your top ten. Then test with real people, because only that shows whether the recommendation **caused** the purchase."] }],
  uses: [
    { h: "Reading on", p: "Under an article: what readers of this article also read. It works without a login." },
    { h: "Spare parts", p: "Workshops that order this pump usually need the seal as well." }],
  cases: [C("Amazon", "In 1998 Amazon switched from similar customers to similar products. The table of neighbours was worked out in advance, so a page only had to look it up. Counting how often two things are bought together wasn't enough, though, because then bestsellers always win. The question is: do buyers of A buy B more often than you'd expect? Later the team found that frequent buyers distorted this expectation. Once that was put right, recommendations got much better.", "https://amazon.science/the-history-of-amazons-recommendation-algorithm", "Amazon Science: The history of Amazon's recommendation algorithm")],
  research: [
    L("Are We Really Making Much Progress?", "https://arxiv.org/abs/1907.06902", "Simple methods often beat new neural ones."),
    L("Neural Collaborative Filtering vs. Matrix Factorization Revisited", "https://arxiv.org/abs/2005.09683", "A plain dot product, well tuned, is hard to beat."),
    L("Item2Vec", "https://arxiv.org/abs/1603.04259", "Learns product vectors from baskets, as if they were sentences."),
    L("Recommendations as Treatments", "https://arxiv.org/abs/1602.05352", "How to learn from data that your own system has distorted.")],
  links: [],
  cards: [
    Q("Why compare products and not customers?", "Products have many buyers and change slowly, so it can be prepared in advance.", ["Reliable, and can be prepared in advance", "Products have fewer columns", "Customers don't like being compared", "Products are always bought twice"], ["advance|prepared|reliable"]),
    Q("60 tent buyers have the bestseller, 30 have the mat. Why does the mat still win?", "Nearly all mat buyers have the tent, but everybody buys the bestseller.", ["The bestseller is bought by everyone", "The mat is cheaper than the bestseller", "The mat was bought more recently", "The bestseller has fewer buyers"], ["everyone|everybody|anyway"]),
    Q("What is the cold start?", "New products or customers have no history, so there are no neighbours.", ["New items have no history", "The server is slow after a restart", "Winter products sell badly", "Old products are forgotten"], ["new"]),
    Q("How do recommendations distort their own data?", "What's shown gets bought more, and is then shown even more.", ["What's shown gets bought more", "What's bought gets deleted", "Customers rate everything lower", "Popular items lose their buyers"], ["shown|recommended"]),
    Q("What helps against that loop?", "Leaving a few places for chance or uncertain items.", ["Some places for chance", "Only showing bestsellers", "Updating less often", "Asking for more stars"], ["chance|random|uncertain"]),
    Q("What did the check of 18 neural recommenders find?", "Few could be reproduced, and most of those often lost to simple methods.", ["Simple methods often won", "Neural methods always won", "All 18 gave the same results", "None of them needed any data"], ["simple"])],
  scenarios: [
    { q: "You're to build “customers also bought” for a small online shop with 3,000 products and 20,000 orders. An agency offers a neural system for $60,000. What do you suggest?",
      points: [P("Start with product neighbours from counts", "count", "neighbours", "simple"), P("Correct for bestsellers and demand a minimum", "bestseller", "at least"), P("Fall back to category for rare products", "category", "few orders"), P("A/B test, then decide on more", "test", "a/b", "half")],
      model: "I'd start with the simple version. From 20,000 orders I count which products are bought by the same people, divide by popularity so that bestsellers don't win everywhere, and demand at least five shared buyers. Many of the 3,000 products will have too few orders for that, so I'd show items from the same category there. A nightly job is enough. Then I'd run an A/B test: half the visitors see it. If the basket grows, we know what the box is worth, and what an improvement could bring at most. I doubt that this would justify $60,000 with so little data." },
    { q: "Your news site recommends articles by neighbours. After six months, editors complain: “It's always the same five topics.” What do you do?",
      points: [P("A loop: shown gets clicked, clicked gets shown", "loop", "clicked", "more often"), P("Places for new and other topics", "one place", "places", "reserve"), P("Limit per topic", "at most", "limit", "per topic"), P("Measure more than clicks: return visits", "come back", "return", "not only clicks")],
      model: "That's a typical loop. What's shown is clicked, and what's clicked is shown more often. New articles hardly stand a chance, because they have no neighbours yet. I'd reserve one of five places for fresh or random articles and use those clicks to learn from. For the other four, I'd allow at most two from the same topic. For new articles, I'd find neighbours by content, using embeddings of the text. And I'd measure not only clicks but whether readers come back in the following week. I expect clicks to fall a little and return visits to rise, and I'd tell the editors that beforehand." }]
});
POST("semi-supervised-learning", 0, {
  id: "pseudo-labels", title: "Pseudo-labels: a model as its own teacher", short: "Pseudo-labels", rel: ["filtering-outputs", "calibration"],
  subs: ["The loop", "Which guesses to keep", "Believing your own mistakes", "Balance", "Teacher and student", "Does it really help?"],
  summary: "A model labels data itself and learns from it. That sounds like pulling yourself up by your own hair, but it works, if you're strict about which labels to keep.",
  intro: "You're learning a language. You know 500 words, and you read a novel. Some unknown words become clear from the sentence. You add those, and on the next page you understand more. But if you guess wrongly and write it down as a fact, you'll be wrong for years.",
  sections: [
    { h: "The loop", p: [
      "**1.** Train on the few real labels. **2.** Let the model predict the unlabelled data. **3.** Keep what it's sure about as **pseudo-labels**. **4.** Train on both together. **5.** Repeat, perhaps two or three times.",
      "Why does it learn anything new from its own guesses? Because the new examples look different. It's sure about a cat in good light, and learns from similar pictures how a cat looks in the shade."] },
    { h: "A worked example: which guesses to keep", p: [
      "You have 10,000 unlabelled examples. If you keep **everything**, 82% are right. That's 1,800 wrong labels in your training data. If you keep only those above 80% confidence, you have 7,000, of which 490 are wrong. Above 95%, there are 4,000, with only **80** wrong.",
      "So a strict limit brings fewer examples but much cleaner ones. The drawback: what remains are the easy cases, which the model knew already. The best limit lies in between, and only real validation data can show you where."] },
    { h: "Believing your own mistakes", p: [
      "If the model takes all huskies for wolves, and is sure of it, then hundreds of huskies go into training as wolves. In the next round it's even more certain. This is called **confirmation bias**.",
      "It helps to show the model **changed** versions in training, for example cropped, tilted or with noise, so that it can't just repeat itself. Fresh pseudo-labels in each round help too, and so does making sure that every batch contains some real labels."] },
    { h: "Keep the balance", p: [
      "A model is usually surest about the most common class. If you simply take the surest predictions, you get 3,900 cats and 100 lynxes.",
      "So take the best ones **per class**, for example the top 500 of each. Large projects do it this way almost without exception."] },
    { h: "Teacher and student", p: [
      "It works even better with two roles. A large **teacher** labels, a second model, the **student**, learns from these labels. After that it's trained once more on the **real** labels only, to correct what was wrong.",
      "If the student is smaller, you've also compressed the knowledge into a fast model. This is closely related to distillation."] },
    { h: "What people get wrong", p: [
      "**“Validation with pseudo-labels.”** Then you're measuring whether the model agrees with itself. It always does.",
      "**“If it's sure, it's right.”** Only if it's calibrated. Check a sample of 100 by hand.",
      "**“The more rounds, the better.”** Mostly two or three help. After that the errors grow faster than the knowledge."] },
    { h: "When this matters in your work", p: [
      "If your first model is already decent, say better than 75%, and you have lots of unlabelled data **from the same source**. If the first model is poor, it only teaches itself nonsense.",
      "Always compare with the simple alternative: how good would it be if someone labelled 500 more examples by hand over two days?"] }],
  uses: [
    { h: "Speech recognition", p: "A model writes down thousands of hours of audio, and a new one learns from the clearest parts." },
    { h: "Text in your own field", p: "300 labelled complaints and 50,000 without labels become a solid classifier." }],
  cases: [C("Facebook", "In 2019 Facebook trained a large teacher model and let it sort through about a billion public Instagram pictures. For each category, the pictures it was most sure of were kept. A smaller student learned from those, and was then polished on the properly labelled data. The student, a network of ordinary size, reached 81.2% on the ImageNet test. Facebook called that a new best for a network of this kind.", "https://ai.meta.com/blog/billion-scale-semi-supervised-learning/", "Meta AI: Billion-scale semi-supervised learning")],
  research: [
    L("Billion-scale Semi-supervised Learning for Image Classification", "https://arxiv.org/abs/1905.00546", "Facebook's recipe, with practical advice."),
    L("Pseudo-Labeling and Confirmation Bias", "https://arxiv.org/abs/1908.02983", "How to stop a model from believing its own errors."),
    L("Self-training with Noisy Student", "https://arxiv.org/abs/1911.04252", "Makes learning harder for the student on purpose."),
    L("FixMatch", "https://arxiv.org/abs/2001.07685", "Pseudo-labels from easy versions, training on hard ones.")],
  links: [],
  cards: [
    Q("Where do pseudo-labels come from?", "From the model's own confident predictions.", ["From the model's own predictions", "From untrained helpers", "From the validation data", "From a random generator"], ["model|own|predict"]),
    Q("10,000 examples, 82% right. How many wrong labels do you get if you keep them all?", "1,800.", ["1,800", "820", "180", "8,200"], ["1,800|1800"]),
    Q("What's the drawback of a very strict limit?", "Mostly easy cases remain, which the model already knew.", ["Mostly easy cases remain", "Mostly wrong labels remain", "The training takes longer", "The real labels are lost"], ["easy|already"]),
    Q("What is confirmation bias here?", "The model learns its own mistakes and becomes surer of them.", ["It grows surer of its own mistakes", "It only accepts human labels", "It forgets the first examples", "It confirms each label twice"], ["mistake|error"]),
    Q("Why choose the best predictions per class?", "Otherwise the most common class takes nearly all the places.", ["Otherwise common classes dominate", "Otherwise rare classes dominate", "Otherwise training takes too long", "Otherwise no labels are wrong"], ["common|frequent|domina"]),
    Q("What happens to the student at the end?", "It's trained once more on the real labels only.", ["It's trained on the real labels", "It's trained on the wrong labels", "It replaces the validation data", "It's combined with the teacher"], ["real"])],
  scenarios: [
    { q: "You have 500 labelled and 100,000 unlabelled support messages in 8 topics. Your first model gets 78%. Describe how you'd use pseudo-labels.",
      points: [P("Set aside real labels for testing first", "set aside", "keep 200", "aside"), P("A high limit, balanced by topic", "per topic", "each topic", "limit"), P("Check a sample by hand", "by hand", "read 100", "sample"), P("Compare after each round and stop in time", "round", "stop")],
      model: "First I'd set aside 200 of the 500 real labels for testing, and they stay there. Then the model predicts the 100,000. I'd keep those above 95%, but at most 1,000 per topic, so that the common ones don't crowd out the rest. I'd read 100 of them by hand. If more than about five are wrong, I raise the limit. Then I train on both, giving the real labels more weight, and test. If it improves, I do a second round with fresh predictions. If it doesn't, I stop. As a comparison, I'd check what we get from embeddings and simple logistic regression on the 300 real ones." },
    { q: "After three rounds of self-training, your model says “99% confident” almost everywhere. On new real data, it's worse than at the beginning. What went wrong?",
      points: [P("It has learned its own errors", "own errors", "own mistakes", "itself"), P("Confidence isn't proof", "confidence", "sure"), P("Go back to the first model with a stricter choice", "go back", "first model", "start again"), P("Changed inputs, more weight on real labels", "changed", "noise", "real labels")],
      model: "The model has taught itself its own mistakes. What it guessed wrongly in round one was a fact in round two, and by round three it was sure of it. The confidence therefore says nothing any more. I'd go back to the first model and look at which classes got worse, because that's where the wrong labels came in. Then I'd do one careful round: a stricter limit, equal numbers per class, changed inputs so that it can't just repeat itself, and more weight on the real labels. After each round, only the real test data decides whether we continue. That was probably missing here." }]
});
POST("semi-supervised-learning", 1, {
  id: "active-learning", title: "Active learning: ask only what's worth asking", short: "Active learning", rel: ["pseudo-labels", "calibration"],
  subs: ["Which question is worth it", "Uncertainty", "Not ten of the same", "Several models", "The trap", "Stopping"],
  summary: "Labels cost time. If the model picks which examples a person should label, you often need far fewer for the same result.",
  intro: "In the game of twenty questions, nobody starts with “Is it my neighbour's cat?”. You ask “Is it alive?”, because either answer rules out half of all possibilities. Good questions split what you don't know.",
  sections: [
    { h: "Which question is worth it", p: [
      "Normally you label a **random** sample. Most of it is boring: the model would have got those cases right anyway.",
      "With **active learning**, you go in rounds. Train on a few labels, let the model look through the unlabelled data, choose the most useful examples, have a person label them, and train again."] },
    { h: "A worked example: why it can be so strong", p: [
      "1,000 emails are lined up by length. Up to some length they're all “short”, beyond that all “long”, and you're looking for the border.",
      "At random, you'd have to label hundreds until you had it pinned down. Or you always ask about the one in the **middle** of what's still open. After 10 questions you have it exactly, because 2 to the power of 10 is 1,024.",
      "Real problems aren't that tidy. But savings of half or more do happen."],
      c: `def questions(n, border):
    low, high, asked = 0, n, 0
    while low < high:
        middle = (low + high) // 2
        asked += 1                      # a person labels this one
        if middle < border: low = middle + 1
        else: high = middle
    return asked

print(max(questions(1000, b) for b in range(1000)))   # 10` },
    { h: "Uncertainty", p: [
      "The simplest rule: ask where the model wavers most. If it says 98%, 51%, 85% and 3% for four emails, take the one with 51%.",
      "With several classes, look at the gap between first and second place. “Cat 45%, lynx 43%” is a better question than “cat 45%, and the rest spread over many”."] },
    { h: "Not ten of the same", p: [
      "If you pick the 100 most uncertain examples, you may get 100 nearly identical pictures from the same foggy morning. One would have been enough.",
      "So mix in **variety**: group the candidates first, and take some from each group. And think of rare classes, which should be among them too."] },
    { h: "Several models", p: [
      "One model alone is often sure and wrong. A better sign is **disagreement**: train several that differ only in their random start. Where they contradict each other, something is missing in the training data.",
      "It costs more computing, but labels by experts are usually more expensive."] },
    { h: "The trap", p: [
      "Your labelled data is no longer a fair picture of reality. It's full of borderline cases. If you use it for **testing**, the model looks worse than it is, and shares such as “30% are complaints” are plain wrong.",
      "So set aside a **random** test set at the start and never touch it. Also mix 10 to 20% random examples into each round, to find mistakes the model is sure about."] },
    { h: "What people get wrong", p: [
      "**“Uncertain means useful.”** Sometimes it's just an unreadable photo that people can't judge either.",
      "**“We'll save 90%.”** Papers like to report the best cases. Always run random selection alongside.",
      "**“We'll do it forever.”** Stop when a new round hardly helps any more."] },
    { h: "When this matters in your work", p: [
      "If a label costs more than about a dollar, or only an expert can give it. With cheap labels, the effort isn't worth it.",
      "A simple start: each Friday, look at the 50 cases where your model was least certain that week, and add them to the training data."] }],
  uses: [
    { h: "Medicine", p: "A specialist only sees the 200 X-rays the model isn't sure about, not all 10,000." },
    { h: "Contracts", p: "Lawyers label the clauses on which three models disagree." }],
  cases: [C("NVIDIA", "Self-driving cars record far more than anyone can label. NVIDIA tested on 2 million night-time pictures whether a machine chooses better than people. Eight models with different random starts looked at each picture, and where they disagreed, it was selected. Experts picked the same number by hand, about 19,000. With the machine's choice, detection of people improved three times as much as with the hand-picked ones, and that of bicycles about four times as much. Labelling cost about the same.", "https://medium.com/nvidia-ai/scalable-active-learning-for-autonomous-driving-a-practical-implementation-and-a-b-test-4d315ed04b5f", "NVIDIA: Scalable active learning for autonomous driving")],
  research: [
    L("Scalable Active Learning for Object Detection", "https://arxiv.org/abs/2004.04699", "The paper on NVIDIA's test."),
    L("Deep Bayesian Active Learning with Image Data", "https://arxiv.org/abs/1703.02910", "Uses a network's doubts to choose pictures."),
    L("Active Learning for CNNs: A Core-Set Approach", "https://arxiv.org/abs/1708.00489", "Looks for variety, not only for uncertainty."),
    L("A Survey of Deep Active Learning", "https://arxiv.org/abs/2009.00236", "An overview of the whole field.")],
  links: [],
  cards: [
    Q("Which examples does active learning choose?", "Those whose label would teach the model the most.", ["Those that would teach it the most", "Those it's most certain about", "Those that are oldest", "Those that are easiest to label"], ["most|useful|uncertain"]),
    Q("The model says 98%, 51%, 85% and 3%. Which do you label?", "The one with 51%, where it's most uncertain.", ["The one with 51%", "The one with 98%", "The one with 3%", "The one with 85%"], ["51"]),
    Q("Why mix in variety?", "The most uncertain examples are often nearly identical.", ["Uncertain ones are often alike", "Uncertain ones are often wrong", "Variety makes labelling faster", "Variety replaces the test set"], ["alike|identical|similar|same"]),
    Q("How do several models help to choose?", "Where they disagree, something is missing in the data.", ["Their disagreement shows gaps", "Their average is always right", "They share the labelling work", "They need no labels at all"], ["disagree|contradict"]),
    Q("Why can't you test on the actively chosen data?", "It's full of borderline cases and not a fair picture.", ["It's full of borderline cases", "It contains too many easy cases", "It has no labels", "It's too large to test on"], ["borderline|hard|difficult"]),
    Q("Why add some random examples to each round?", "To find mistakes the model is sure about.", ["To find confident mistakes", "To make the labelling cheaper", "To keep the model uncertain", "To avoid needing a test set"], ["mistake|error"])],
  scenarios: [
    { q: "A law firm wants to find risky clauses. A lawyer can label 40 clauses an hour at $300, and there are 80,000 clauses. How do you plan the labelling?",
      points: [P("A random test set first", "random", "test set"), P("Rounds chosen by uncertainty and variety", "uncertain", "different", "variety"), P("Compare with random selection", "compare", "alongside"), P("Stop when it no longer pays", "stop", "no longer", "$7.50")],
      model: "Each label costs $7.50, so choosing well pays off. I'd begin with 300 random clauses: 200 as a test set that's never touched, 100 for the first model. Then rounds of 100. The model suggests clauses it's uncertain about, spread over different types of contract, plus 15 random ones. After each round we measure on the test set. In the first two rounds, I'd let random selection run alongside to compare, or we won't know whether the effort helps. When a round, so $750, brings less than a point, we stop. I'd guess we'll need 600 to 1,000 labels in total, and not 80,000." },
    { q: "After five rounds of active learning, your test accuracy falls from 88% to 79%. The team wants to stop: “It's getting worse!” What do you check?",
      points: [P("Was the test set changed, too?", "test set", "test data"), P("New borderline cases make the test harder", "harder", "borderline", "difficult"), P("Measure all versions on the same random test", "same", "random", "both versions"), P("Check the quality of the new labels", "labels", "two people", "quality")],
      model: "My first question is what we're testing on. If part of the newly labelled data also goes into the test set each round, the test keeps getting harder, because these are all borderline cases. Then the model can improve while the number falls. I'd test the model from round one and the current one on the same random data, and only this comparison counts. If the new one really is worse, I'd look at the labels: with borderline cases, people often disagree. I'd have 50 of them labelled by two people. If they only agree on 70%, we need clearer rules before we carry on." }]
});
POST("semi-supervised-learning", 2, {
  id: "self-supervised-learning", title: "Self-supervised learning: the data asks itself", short: "Self-supervised", rel: ["pseudo-labels", "transfer-learning"],
  subs: ["Making your own exercises", "Guessing what's hidden", "Same or different", "Why it teaches so much", "Then a few labels", "Limits"],
  summary: "Hide part of the data and let the model guess it. This gives endless exercises without a single label, and it's how today's large models learn.",
  intro: "Cover a word in a novel with your thumb and guess it. You can do that with every word of every book, and nobody has to prepare the exercises for you. The solution is under your thumb.",
  sections: [
    { h: "Making your own exercises", p: [
      "Supervised learning needs a person who writes down the answers. **Self-supervised learning** takes the answers from the data itself: hide something, let the model guess, uncover it, and correct.",
      "Technically that's ordinary training with a loss and gradient descent. Only the labels are free. That's why it scales to trillions of words."] },
    { h: "Guessing what's hidden", p: [
      "**The next word:** GPT, Claude and Llama learn this way. **Words in the middle:** BERT hides 15% of the words and uses the context on both sides.",
      "It works with **pictures** as well. There you can hide 75% of the squares, because neighbouring pixels give so much away. With only 15% hidden, the exercise would be too easy, and the model would just copy the colours next door."] },
    { h: "A worked example: how many exercises?", p: [
      "“The cat sat on the mat” has six words. If the model always guesses the next one, this sentence alone gives **five** exercises.",
      "A person might label 1,000 texts a day as positive or negative. That's 1,000 bits of teaching at most. The same 1,000 texts with 300 words each give about **300,000** exercises, at no cost."],
      c: `words = "The cat sat on the mat".split()
for i in range(1, len(words)):
    print(" ".join(words[:i]), "->", words[i])
# The -> cat
# The cat -> sat
# The cat sat -> on
# The cat sat on -> the
# The cat sat on the -> mat` },
    { h: "Same or different", p: [
      "A second family makes **pairs**. Take a photo and change it twice, by cropping and recolouring. Both versions should get similar vectors, and those of other photos different ones. That's called **contrastive** learning.",
      "The choice of changes decides what is learned. If you change the colours, colour becomes unimportant. That's great for cars and bad for telling ripe from unripe tomatoes."] },
    { h: "Why it teaches so much", p: [
      "To complete “The capital of Peru is ...”, you need knowledge. For “She put the ice in the sun, and it ...”, you need some physics. Nobody taught this directly. It's just useful for guessing.",
      "So the exercise itself is only a pretext. What you're after is the **inner representation** that forms along the way."] },
    { h: "Then a few labels", p: [
      "After that you **fine-tune** with a small number of real labels. The model already knows how language or images work, and only has to learn what you want from it.",
      "That's why the split pays off: one expensive training with no labels, then many cheap ones for different tasks."] },
    { h: "What people get wrong", p: [
      "**“It's the same as unsupervised learning.”** It's a close relative. But there's a clear right answer here, which is why the methods of supervised learning work.",
      "**“No labels, so no bias.”** The model learns everything that's in the data, prejudices included.",
      "**“I'll do that myself.”** With 50,000 texts, a ready-made model with fine-tuning is almost always better."] },
    { h: "When this matters in your work", p: [
      "Usually you're the one who benefits: take a pretrained model and add your few labels.",
      "Doing it yourself is worth it if you have **a lot** of unusual data for which there's no model, such as machine sounds, satellite pictures or log files. Then training on hidden parts first can cut the number of labels you need by a lot."] }],
  uses: [
    { h: "Machine sounds", p: "First learn from 10,000 hours of normal running. Then 50 recorded faults are enough to recognise them." },
    { h: "Rare languages", p: "Lots of radio recordings, hardly any transcripts. Learn from the sound first, then from the few texts." }],
  cases: [C("Meta", "Speech recognition used to need thousands of hours that somebody had typed out. Meta's wav2vec 2.0 first listens to speech without any text. About half of the sound is hidden, and the model has to pick out the right missing piece from several candidates. It learned from 53,000 hours of recordings in this way. After that, just ten minutes of transcribed speech were enough for a word error rate of 5.2% on clear recordings and 8.6% on noisy ones.", "https://ai.meta.com/blog/wav2vec-20-learning-the-structure-of-speech-from-raw-audio/", "Meta AI: wav2vec 2.0")],
  research: [
    L("wav2vec 2.0", "https://arxiv.org/abs/2006.11477", "Learning speech from raw sound."),
    L("BERT", "https://arxiv.org/abs/1810.04805", "Hidden words in the middle of a text."),
    L("SimCLR", "https://arxiv.org/abs/2002.05709", "Two versions of the same photo should look alike to the model."),
    L("Masked Autoencoders Are Scalable Vision Learners", "https://arxiv.org/abs/2111.06377", "Hides 75% of every picture.")],
  links: [],
  cards: [
    Q("Where do the labels come from in self-supervised learning?", "From the data itself, by hiding a part of it.", ["From the data itself", "From paid experts", "From a larger model", "From the users' clicks"], ["data itself|itself|hid"]),
    Q("A sentence has six words. How many “next word” exercises does it give?", "Five.", ["Five", "Six", "One", "Fifteen"], ["five|5"]),
    Q("Why hide 75% of a picture but only 15% of a text?", "Neighbouring pixels give so much away that less would be too easy.", ["Pixels give away their neighbours", "Pictures have fewer details", "Texts are always longer", "Pictures need fewer weights"], ["neighbour|easy|give away"]),
    Q("In contrastive learning you change the colours of photos. What does the model learn from this?", "That colour doesn't matter.", ["That colour doesn't matter", "That colour matters most", "How to restore the colours", "Which colours are most common"], ["doesn't matter|unimportant|ignore"]),
    Q("What's the real goal of guessing hidden parts?", "The inner representation that forms while learning it.", ["A useful inner representation", "Perfectly restored data", "A list of missing words", "Smaller files on the disk"], ["representation|understanding|features"]),
    Q("What usually comes after self-supervised training?", "Fine-tuning with a small number of real labels.", ["Fine-tuning with few labels", "Training again from scratch", "Deleting the training data", "Hiding all of the data"], ["fine-tun|label"])],
  scenarios: [
    { q: "A wind farm has 5 years of sensor data from 200 turbines, but only 60 recorded faults. How would you use self-supervised learning?",
      points: [P("Exercise: predict hidden or next readings", "hidden", "next", "hide"), P("Learn normal running from all the data", "normal", "all the data", "five years"), P("Then the 60 faults for fine-tuning and testing", "60", "fine-tun", "faults"), P("Compare with something simple", "simple", "limits", "threshold")],
      model: "First I'd create an exercise from the data itself: hide two hours of the readings, and let the model fill them in from what's around them and from the other sensors. From five years and 200 turbines, it learns very well what normal running looks like. That's already useful, because where it guesses badly, something is unusual. Then I'd use 40 of the 60 faults for fine-tuning and keep 20 from other turbines for testing. As a comparison, I'd take simple limits, such as “bearing above 80 degrees”. If the large model warns only slightly earlier than that, the effort isn't worth it." },
    { q: "Your team wants to pretrain its own language model on 40,000 internal documents, “because our language is special”. What do you advise?",
      points: [P("40,000 documents are very little", "very little", "far too little", "tiny"), P("Existing models with retrieval or fine-tuning", "retriev", "fine-tun", "existing"), P("Perhaps continue training an open model", "continue", "open model"), P("Measure whether the language is really a problem", "test", "measure", "50 questions")],
      model: "40,000 documents are perhaps 40 million words. Large models learn from trillions, so from scratch this would be far too little. First I'd check whether the special language is a problem at all: 50 questions with our technical terms to a good existing model, with the right documents attached through retrieval. That's often enough, because the explanation is in the text. If it stumbles over certain terms, we can add a glossary or fine-tune. Only if that fails too would I continue training an open model on our documents. That costs a small fraction of a new one and keeps everything it already knows." }]
});
