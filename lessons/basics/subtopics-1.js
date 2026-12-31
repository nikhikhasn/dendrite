/* Optional posts under Linear regression, Gradient descent and Overfitting. */
POST("linear-regression", 0, {
  id: "regression-outliers", title: "Outliers: when one point bends the line", short: "Outliers in a line", rel: ["fair-comparisons", "overfitting"],
  subs: ["Why one point has so much pull", "Error or real?", "Leverage", "Counting errors differently", "Capping", "Reporting it honestly"],
  summary: "Squared errors give extreme points enormous power. One typing mistake can turn a rising line into a falling one, and there are simple ways to stop that.",
  intro: "Ten friends share a restaurant bill, and one of them ordered the lobster. “We each spent about $60” is now correct and still tells you nothing about anyone at the table. A regression line has the same weakness, only worse.",
  sections: [
    { h: "Why one point has so much pull", p: [
      "The line tries to keep the **squared** errors small. A point that's 10 away costs 100. A point that's 100 away costs 10,000. So the line would rather be a little wrong for everyone than very wrong for one.",
      "How much a point can pull also depends on **where** it is. In the middle of the data, it lifts the line a bit. At the far end, it works like a hand on a long lever and turns the whole line. This is called **leverage**."] },
    { h: "A worked example: a missing zero", p: [
      "Take four flats of 30, 50, 70 and 90 m² for $700, $900, $1,150 and $1,250. The best slope is $9.50 per square metre. Now a fifth flat is added: 100 m² for $1,200. But someone typed **120**.",
      "The slope falls to **−2.8**. According to this line, larger flats are cheaper. One wrong entry out of five was enough.",
      "The Theil-Sen method takes the slope between every pair of points and picks the middle one. It gives 6.9. That's not perfect, but it's a sensible line again."],
      c: `import numpy as np
from itertools import combinations

size = np.array([30, 50, 70, 90, 100])
rent = np.array([700, 900, 1150, 1250, 120])     # the last one is a typo

print(round(np.polyfit(size, rent, 1)[0], 1))    # -2.8
slopes = [(rent[j] - rent[i]) / (size[j] - size[i])
          for i, j in combinations(range(5), 2)]
print(round(np.median(slopes), 1))               # 6.9` },
    { h: "Error or real?", p: [
      "Before you do anything, look at the point. Is it a **typing error**? Correct it, or take it out. Is it from **another world**, such as a castle among flats? Then it doesn't belong to your question.",
      "Or is it **real and important**? The one customer who spends a hundred times more than the others is no mistake. If you delete them, your forecast will be neat and your budget wrong."] },
    { h: "Three gentler ways", p: [
      "**Count errors differently.** With absolute errors, a point 10 times further away costs 10 times more, not 100 times. The **Huber loss** combines both: squares for small errors, absolute values for large ones.",
      "**Cap the values.** Everything above the 99th percentile is set to that percentile. This is called winsorizing.",
      "**Change the scale.** With incomes or prices, the logarithm often turns a wild tail into something well behaved."] },
    { h: "What people get wrong", p: [
      "**“More than three standard deviations away: delete.”** The outlier itself makes the standard deviation larger, so it can hide behind its own size. The median is safer to measure from.",
      "**“Without this point the result looks better.”** That's a reason to be suspicious, not a reason to delete.",
      "**“More data solves it.”** Only if the share of bad entries is small. A thousand flats with fifty typos have the same problem."] },
    { h: "When this matters in your work", p: [
      "Whenever people type in data, sensors fail or money is involved. Draw the points before you trust any line.",
      "Fit it twice, with and without the extreme points. If both lines say roughly the same, you can relax. If they don't, **that** is your finding, and you should show both."] }],
  uses: [
    { h: "Revenue per user", p: "A few large customers can hide or fake the effect of a new feature, so their values are often capped." },
    { h: "Sensor readings", p: "A loose cable reports −999. A robust fit ignores it until someone tightens the screw." }],
  cases: [C("Spotify", "Spotify sells its experiment platform under the name Confidence, and its documentation explains capping. In its example, ten users who spend $10,000 each add more noise than the 500,000 users at the bottom combined. Cutting such values off at the 95th, 99th or 99.5th percentile gives tighter results. The price is lost information about your best customers. Spotify advises choosing the limit before you see any results, because choosing it afterwards can bias them.", "https://confidence.spotify.com/glossary/metric-capping", "Spotify Confidence: Metric capping")],
  research: [
    L("A General and Adaptive Robust Loss Function", "https://arxiv.org/abs/1701.03077", "One formula that covers squared, Huber-like and even more forgiving losses."),
    L("Measuring Average Treatment Effect from Heavy-tailed Data", "https://arxiv.org/abs/1905.09252", "How to handle extreme values in online experiments."),
    L("Sever", "https://arxiv.org/abs/1803.02815", "Makes ordinary training resistant to corrupted examples."),
    L("Robust Estimators in High Dimensions", "https://arxiv.org/abs/1604.06443", "The theory of averages that survive bad data in many dimensions.")],
  links: [],
  cards: [
    Q("Why do outliers have so much power over a normal regression line?", "Errors are squared, so a far point costs far more than many near ones.", ["Because errors are squared", "Because errors are averaged", "Because outliers count twice", "Because the line starts at them"], ["squar"]),
    Q("Where does a wrong point turn the line the most?", "At the far end of the input range, where it has high leverage.", ["At the far end of the inputs", "Exactly in the middle", "Close to the line itself", "Wherever most points are"], ["end|edge|extreme"]),
    Q("How does Theil-Sen find its slope?", "It takes the median of the slopes between all pairs of points.", ["Median slope of all pairs", "Average slope of all pairs", "Slope of the two furthest points", "Slope after removing the largest point"], ["median|middle"]),
    Q("What does the Huber loss do?", "It squares small errors and counts large ones only in proportion.", ["Squares small errors, not large ones", "Squares large errors, not small ones", "Removes every error above a limit", "Adds a penalty for steep slopes"], ["small"]),
    Q("Why is “more than three standard deviations” a weak rule?", "The outlier inflates the standard deviation and can hide itself.", ["The outlier inflates that measure itself", "It only works with negative numbers", "It removes exactly half of the data", "It needs at least a million points"], ["inflat|larger|hide"]),
    Q("When should the limit for capping be chosen?", "Before you see the results, or the choice can bias them.", ["Before seeing the results", "After seeing the results", "Once the largest value is known", "When the result isn't significant"], ["before"])],
  scenarios: [
    { q: "You predict monthly spending per customer. Two of 5,000 customers spend 200 times the average. The line changes completely depending on whether they're included. What do you do?",
      points: [P("Look at the two: real or an error?", "real", "error", "who they are"), P("Treat them separately if they're real", "separate", "own", "individually"), P("Use a robust loss, a cap or a logarithm for the rest", "robust", "cap", "logarithm"), P("Show the result with and without them", "with and without", "both")],
      model: "First I'd find out who they are. If it's an error, such as a currency mix-up, I'd correct it. If they're real, perhaps two companies among private customers, I'd plan for them separately, since two customers can simply be asked about their plans. For the other 4,998 I'd fit a line on the logarithm of the spending, or use a robust loss. In the report I'd show the result with and without the two, so that nobody is surprised later by a budget that depends on two people." },
    { q: "A colleague removed 8% of the data as “outliers” and is pleased that R² rose from 0.60 to 0.91. What do you ask?",
      points: [P("By what rule, and was it set beforehand?", "rule", "beforehand", "in advance"), P("Removing misfits always raises R²", "always", "automatically", "of course"), P("Test on data where nothing was removed", "nothing removed", "untouched", "new data"), P("Is there a pattern among the removed points?", "in common", "pattern", "same region")],
      model: "I'd ask by what rule the points were removed, and whether it was fixed beforehand. If you take out whatever lies far from the line, R² always rises, so the 0.91 proves nothing. Then I'd look at the 8% themselves: do they have something in common, such as one shop or one month? Then we've found a missing input, not outliers. Finally I'd test both versions on new data with nothing removed, because in real life the strange cases arrive too." }]
});
POST("linear-regression", 1, {
  id: "confounders", title: "Confounders: the third thing behind both", short: "Confounders", rel: ["rules-to-tests", "regression-outliers"],
  subs: ["What a confounder is", "Controlling for it", "What you can't measure", "Controlling too much", "Experiments", "Predicting or changing"],
  summary: "Two things can rise together because a third one drives both. Regression can account for it, but only if you know about it and have measured it.",
  intro: "Towns with more fire engines have more fires. Should they sell the engines? Of course not. Bigger towns have more of both. In this example everyone sees the third thing at once. In a sales report, almost nobody does.",
  sections: [
    { h: "What a confounder is", p: [
      "A **confounder** is something that influences both your input and your result. The size of the town drives the number of engines and the number of fires. That creates a link between the two, though neither causes the other.",
      "A regression weight doesn't know this. It describes what goes together, and we read it as “if I do more of this, I get more of that”."] },
    { h: "A worked example: ads and ice cream", p: [
      "A shop advertises a lot in summer. In winter it spends 1 or 2 and sells 10 or 11. In summer it spends 5 or 6 and sells 30 or 31. A simple line says each extra unit of ads brings **4.8** more sales.",
      "But look within one season: from 1 to 2, sales rise by exactly 1. From 5 to 6, also by 1. So the true effect is **1**. The rest was the sun. If you add “summer” as a second input, the regression finds it by itself."],
      c: `import numpy as np

ads    = np.array([1, 2, 5, 6])
summer = np.array([0, 0, 1, 1])
sales  = np.array([10, 11, 30, 31])
ones   = np.ones(4)

fit = lambda *cols: np.linalg.lstsq(np.stack(cols, 1), sales, rcond=None)[0]
print(fit(ads, ones)[0].round(1))            # 4.8
print(fit(ads, summer, ones)[0].round(1))    # 1.0` },
    { h: "What you can't measure", p: [
      "Adding the third thing as an input is called **controlling** for it. That only works if you thought of it and have it in your data. Motivation, health and trust are rarely in a table.",
      "So “we controlled for everything” really means “for everything we had”. The gap that remains can be small or huge, and the regression itself won't tell you which."] },
    { h: "Controlling too much", p: [
      "It can also go wrong the other way. Suppose training makes staff faster, and faster staff sell more. If you control for speed, the training seems to have no effect, because you've removed the very path it works through.",
      "So don't throw in every column. Draw a small picture with arrows first: what influences what? Control for things that come **before** your input, not for its results."] },
    { h: "The clean way: an experiment", p: [
      "If **chance** decides who gets the advert, season, wealth and mood are spread evenly over both groups, including everything you never thought of. Any difference that's left comes from the advert, apart from luck.",
      "That's why companies run A/B tests although they have mountains of data. A small experiment can be worth more than a huge table."] },
    { h: "What people get wrong", p: [
      "**“With enough data, it sorts itself out.”** More data makes the wrong number more precise.",
      "**“Then regression is useless.”** Not for **predicting**. If you only want to know how many fires a town will have, count the engines. The trouble starts when you want to **change** something.",
      "**“Correlation is never causation.”** Sometimes it is. You just need more than the correlation to know."] },
    { h: "When this matters in your work", p: [
      "Each time a chart says “users who do X stay longer” and someone wants to push everyone towards X. Perhaps loyal users simply do more of everything.",
      "Ask: who chose to do X, and how do these people differ? If you can, test it. If you can't, name the confounders you know and say that others may remain."] }],
  uses: [
    { h: "Feature adoption", p: "People who use the calendar cancel less often. A test shows whether the calendar keeps them, or whether loyal people like calendars." },
    { h: "Medicine", p: "Patients on a strong drug die more often, because doctors give it to the sickest. You need to compare similar patients." }],
  cases: [C("eBay", "eBay paid search engines for adverts and believed they were hugely profitable. A regression of sales on ad spending gave a return of over 4,000%, and still over 1,600% after controlling for region and date. Then economists switched the ads off in 30% of the regions, chosen for an experiment. The measured return was about −63%. Most people who clicked would have come anyway: when ads for the word “eBay” itself were stopped, 99.5% of that traffic arrived through the normal results.", "https://faculty.haas.berkeley.edu/stadelis/BNT_ECMA_rev.pdf", "Blake, Nosko and Tadelis: Paid search effectiveness")],
  research: [
    L("To Explain or to Predict?", "https://arxiv.org/abs/1101.0891", "Why a good forecast and a true cause are two different goals."),
    L("Double/Debiased Machine Learning", "https://arxiv.org/abs/1608.00060", "Uses machine learning to control for many inputs without distorting the effect."),
    L("DoWhy", "https://arxiv.org/abs/2011.04216", "A Python library that makes you state your assumptions first."),
    L("Towards Causal Representation Learning", "https://arxiv.org/abs/2102.11107", "How cause and effect could help machine learning in general.")],
  links: [],
  cards: [
    Q("What is a confounder?", "Something that influences both the input and the result.", ["It influences both input and result", "It lies between input and result", "It's an input with a wrong value", "It's a result measured twice"], ["both"]),
    Q("Ads seem to bring 4.8 sales per unit, but only 1 within each season. What's the true effect?", "1, because the rest came from the season.", ["1", "4.8", "3.8", "5.8"], ["1"]),
    Q("Why can't regression control for everything?", "It can only use what you've thought of and measured.", ["It only knows what you've measured", "It allows two inputs at most", "It ignores inputs that are yes or no", "It needs equal numbers in each group"], ["measured|data|have"]),
    Q("Training makes staff faster, and speed raises sales. What happens if you control for speed?", "The effect of training disappears, because it works through speed.", ["The effect of training disappears", "The effect of training doubles", "The confounder is removed", "Nothing, since speed isn't an input"], ["disappear|vanish|hide|remove"]),
    Q("Why does a random split deal with unknown confounders too?", "Chance spreads them evenly over both groups.", ["Chance spreads them evenly", "Chance removes them from the data", "The groups know nothing of the test", "The groups are always very large"], ["even|equal|balance|spread"]),
    Q("When is a confounded link still useful?", "When you only want to predict and not change anything.", ["When you only want to predict", "When you want to change something", "When the data is very large", "When the effect is negative"], ["predict|forecast"])],
  scenarios: [
    { q: "Your app's data shows: users who add three friends in the first week stay twice as long. The team wants to push every new user to add three friends. What do you say?",
      points: [P("Keen users may do both", "keen", "motivated", "anyway"), P("Run a random test of the push", "random", "half", "test"), P("Measure staying, not the number of friends", "stay", "still here", "retention"), P("Watch for side effects of pushing", "annoy", "side effect", "spam")],
      model: "It may be a real effect, or keen users may simply do both: add friends and stay. The chart can't tell these apart. So I'd test it. A random half of new users gets the push, the other half doesn't, and after two months we compare how many stay in each half. What counts is staying, not the number of friends, since we can easily push that up without changing anything. I'd also watch whether the push annoys people and more of them leave on day one." },
    { q: "HR reports: “A regression controlling for age and job level shows that people who work from home are promoted less.” The board wants to act on it. What's missing?",
      points: [P("Who chooses to work from home?", "who chooses", "who works from home", "caring"), P("Unmeasured things: department, part-time, manager", "department", "part-time", "manager"), P("Job level may itself be a result of promotion", "job level", "result of"), P("Compare similar people, or a change of rules over time", "similar", "before and after", "over time")],
      model: "The first question is who works from home. Perhaps it's mostly people in certain departments, part-time staff or those caring for children, and none of that is in the model. Job level is also tricky: it's partly the result of earlier promotions, so controlling for it can distort the picture. I'd compare similar people in the same team, and look at a time when the rules changed, before and after. The finding may well be true, and unfairness would be serious. But the measure depends on the cause: biased managers need something different from a department with few senior posts." }]
});
POST("linear-regression", 2, {
  id: "prediction-intervals", title: "Prediction intervals: how sure is the line?", short: "Prediction intervals", rel: ["calibration", "margin-of-error"],
  subs: ["One number isn't enough", "Two kinds of uncertainty", "The simple recipe", "Checking the coverage", "When the range should vary", "Deciding with a range"],
  summary: "A forecast without a range hides what you don't know. There's a simple way to get an honest range from any model, using the errors it has already made.",
  intro: "“The train takes 40 minutes” and “it takes 35 to 90 minutes” lead to different alarm clocks. The first sounds more precise. The second is what you need to catch your flight.",
  sections: [
    { h: "One number isn't enough", p: [
      "A line predicts $1,190 for a flat. It won't be exactly $1,190. A **prediction interval** says: with 90% probability, the rent lies between, say, $1,060 and $1,320.",
      "The range is a promise you can check. Of 100 such ranges, about 90 should contain the true value. If it's 60, the model is too sure of itself."] },
    { h: "Two kinds of uncertainty", p: [
      "**Uncertainty about the line:** with few data points, the line itself could lie differently. More data makes this smaller.",
      "**Noise in the world:** two identical flats have different rents, because one landlord is greedy and another isn't. No amount of data removes that.",
      "The two are often confused. A confidence interval for the **average** rent can be very narrow while the range for **one** flat stays wide."] },
    { h: "A worked example: use your own errors", p: [
      "The simplest recipe works with any model. Keep some data aside, predict it, and write down how far off you were each time. Sort these errors. For 90%, take the one that 90% of cases stay below, and add it on both sides.",
      "With 19 errors you'd take the 18th. The rule is (n + 1) × 0.9, rounded up. This small extra step makes the promise hold for limited data too. The method is called **conformal prediction**."],
      c: `import math

errors = sorted([12, 85, 40, 7, 130, 55, 23, 64, 18, 95,
                 33, 71, 48, 5, 110, 29, 160, 80, 60])   # dollars, on held-out flats
place = math.ceil((len(errors) + 1) * 0.90)
margin = errors[place - 1]
print(place, margin, (1190 - margin, 1190 + margin))
# 18 130 (1060, 1320)` },
    { h: "When the range should vary", p: [
      "This recipe gives everyone the same width. That's often unfair: cheap flats are off by $30 and penthouses by $800.",
      "One solution is to divide each error by the size of the prediction, so the range grows with the price. Another is to train two models for the edges, one for the 5% line and one for the 95% line. This is **quantile regression**, and you can correct it with the same recipe."] },
    { h: "What people get wrong", p: [
      "**“95% is always better than 80%.”** A range from $200 to $5,000 is nearly always right and useless. Choose the level by what a miss costs.",
      "**“We used the training errors.”** Those are too small. The range must come from data the model hasn't seen.",
      "**“The promise lasts forever.”** It only holds as long as new cases resemble the old ones. After a rent law changes, all bets are off."] },
    { h: "When this matters in your work", p: [
      "When someone plans with your number: stock, staff, budgets, delivery times. Often they don't need the middle at all. A shop that must not run out wants the **upper** edge.",
      "Track how often reality falls inside your range. If that share drops, it's an early sign that the world has changed."] }],
  uses: [
    { h: "Delivery times", p: "“Between 18:10 and 18:35” disappoints fewer people than “18:20”." },
    { h: "Finding faults", p: "If a value falls outside the expected range, something unusual is going on, and an alarm goes off." }],
  cases: [C("Uber", "Uber predicts tomorrow's number of completed trips per city from the past 28 days, and wants a range as well. Its team counts three sources of doubt: the model itself, days that look unlike the training data, and plain noise. With only the first, a “95%” range contained the truth just 78% of the time. With the second it was 90%, and with all three about 95%. Uber uses the ranges for alarms: in a sample of 100 metrics, they caught all 17 real problems, and 81% of the alarms were justified.", "https://www.uber.com/blog/neural-networks-uncertainty-estimation", "Uber: Uncertainty estimation in neural networks")],
  research: [
    L("Deep and Confident Prediction for Time Series at Uber", "https://arxiv.org/abs/1709.01907", "The paper behind Uber's method."),
    L("A Gentle Introduction to Conformal Prediction", "https://arxiv.org/abs/2107.07511", "The recipe in this lesson, explained step by step."),
    L("Conformalized Quantile Regression", "https://arxiv.org/abs/1905.03222", "Ranges that become wider where the data is noisier."),
    L("Deep Ensembles", "https://arxiv.org/abs/1612.01474", "Train several networks and use their disagreement as a measure of doubt.")],
  links: [],
  cards: [
    Q("What does a 90% prediction interval promise?", "About 90 of 100 such ranges contain the true value.", ["About 90 of 100 contain the true value", "The prediction is off by at most 10%", "The model is right 90% of the time", "90% of the data was used for training"], ["contain|inside|within"]),
    Q("Which kind of uncertainty doesn't shrink with more data?", "The noise in the world itself.", ["The noise in the world", "The doubt about the slope", "The doubt about the average", "The doubt about the intercept"], ["noise|random"]),
    Q("You have 19 held-out errors, sorted. Which one gives you a 90% range?", "The 18th, because 20 × 0.9 = 18.", ["The 18th", "The 19th", "The 17th", "The 9th"], ["18"]),
    Q("Why not use the errors from the training data?", "They're too small, because the model has seen that data.", ["They're too small", "They're too large", "They can't be sorted", "They're always zero"], ["small|optimis"]),
    Q("How do you get ranges that are wider for expensive flats?", "Scale the errors by the prediction, or train models for the edges.", ["Scale the errors by the prediction", "Raise the level for everyone to 99%", "Remove all the cheap flats", "Use the same margin for all of them"], ["scale|divide|quantile|edges"]),
    Q("The share of true values inside your 90% range falls to 70%. What does this suggest?", "The world has changed and the model no longer fits it.", ["New data differs from the old", "The range has become too wide", "The noise has disappeared", "The model has learned too much"], ["change|differ|drift"])],
  scenarios: [
    { q: "Your model predicts how many meals a canteen will sell tomorrow, with one number. The kitchen complains: some days food runs out, on others it's thrown away. How do you improve this?",
      points: [P("Add a range from past errors", "range", "past errors", "off by"), P("Choose the level by the cost of too few and too many", "cost", "runs out", "waste"), P("Width by weekday or season", "friday", "weekday", "holiday"), P("Check regularly how often it holds", "check", "how often", "track")],
      model: "I'd look at how far the forecast was off on the last 100 days and turn that into a range, such as 380 to 450 meals. Then the kitchen decides which point to cook for. If running out annoys guests more than leftovers cost, they aim near the upper edge. I'd make the width depend on the day, since Fridays and the days before a holiday vary far more. Every month I'd check how often the real number was inside. If it's clearly less than promised, the model needs fresh data." },
    { q: "Your manager says: “Ranges only confuse the board. Give them one number.” How do you respond?",
      points: [P("Give one number, plus what it hides", "one number", "one sentence"), P("Turn the range into a decision", "decision", "plan b", "if it"), P("Say what happens in the bad case", "worst", "bad case", "low end"), P("Past misses as evidence", "last year", "last four", "past")],
      model: "I'd keep it simple but not hide it. The board gets one number with one sentence: “We expect $4.0 million, and in nine of ten cases it will be between 3.4 and 4.6.” Then I'd turn it into a decision: at the low end, we'd have to postpone the new hires, so let's agree now on the date when we check. I'd add how the last four forecasts turned out. If one of them missed by 15%, everybody understands why a single number would be a promise we can't keep." }]
});
POST("gradient-descent", 0, {
  id: "learning-rate-schedules", title: "Learning rate schedules: fast, then careful", short: "Rate schedules", rel: ["batch-size", "momentum-and-adam"],
  subs: ["Why the rate should change", "Warm-up", "Ways down", "Finding the peak", "Reading the curve", "Fine-tuning"],
  summary: "The best step size at the start of training is the wrong one at the end. Schedules raise it gently, keep it high, and then bring it down.",
  intro: "If you drive to a friend's house, you pull out carefully, go fast on the motorway, and crawl along looking for the house number. No single speed would work for the whole trip. Training a model is no different.",
  sections: [
    { h: "Why the rate should change", p: [
      "At the start, the model is far from any good place, so large steps save time. Near the end, large steps are the problem: the model keeps jumping over the lowest point and can't settle.",
      "A **schedule** fixes in advance how the learning rate changes over the steps. It costs no extra computation, and it's one of the cheapest improvements there is."] },
    { h: "Warm-up", p: [
      "In the first steps the weights are random and the gradients are wild. A full-size step here can throw the model somewhere it never recovers from. So you begin near zero and raise the rate in a straight line, over some hundreds or thousands of steps.",
      "**Adam** needs this too. It estimates how large gradients usually are, and after three steps that estimate is worth little."] },
    { h: "Ways down", p: [
      "**Step:** divide by 10 at fixed points. Simple, and long the standard for images.",
      "**Linear:** down in a straight line. You need to know the end in advance.",
      "**Cosine:** slowly at first, faster in the middle, gently at the end. It's the most common choice for language models."] },
    { h: "A worked example: Llama 3", p: [
      "Meta published the numbers for its largest Llama 3 model. The rate climbs to 0.00008 over 8,000 steps, then follows a cosine down to 0.0000008 at step 1,200,000. So the end is 100 times gentler than the peak.",
      "Halfway down, the rate is still half the peak. The warm-up is less than 1% of the whole run."],
      c: `import math

def rate(step, peak=8e-5, end=8e-7, warm=8_000, last=1_200_000):
    if step < warm:
        return peak * step / warm
    part = (step - warm) / (last - warm)
    return end + (peak - end) * 0.5 * (1 + math.cos(math.pi * part))

for s in (4_000, 8_000, 604_000, 1_200_000):
    print(s, f"{rate(s):.1e}")
# 4000 4.0e-05
# 8000 8.0e-05
# 604000 4.0e-05
# 1200000 8.0e-07` },
    { h: "Finding the peak", p: [
      "The peak matters more than the shape. A quick method is the **range test**: start tiny, raise the rate at each step and watch the loss. It falls, falls faster, and then explodes. Take a value clearly below the explosion, for example a third of it.",
      "If you then change the batch size, check again. The two belong together."] },
    { h: "What people get wrong", p: [
      "**“The loss drops when the rate drops, so I should have done it sooner.”** That sudden drop is the model settling. If you do it too early, it settles in a worse place.",
      "**“Adam adapts the rate, so I don't need a schedule.”** Adam balances the weights against each other. The overall size is still up to you.",
      "**“I'll just train a bit longer.”** After a cosine ends, the rate is almost zero. You need a new plan, not more steps."] },
    { h: "When this matters in your work", p: [
      "When you **fine-tune**, start much lower than in the original training, often by 10 to 100 times. The model already knows a lot, and you don't want to wipe it out. A short warm-up and a linear or cosine descent are good defaults.",
      "If a run fails in the first few hundred steps, make the warm-up longer before you change anything else."] }],
  uses: [
    { h: "Fine-tuning a language model", p: "A few hundred warm-up steps and a low peak keep old knowledge intact." },
    { h: "Fixed budgets", p: "If you know you can afford 10,000 steps, a cosine makes sure the model is settled exactly then." }],
  cases: [C("Meta", "Meta describes the training of Llama 3 with 405 billion parameters in detail. It used the AdamW optimiser with a linear warm-up of 8,000 steps to a peak of 8 × 10⁻⁵, then a cosine schedule down to 8 × 10⁻⁷ over 1,200,000 steps. A run like this uses thousands of GPUs for weeks, so nobody can simply try again. The schedule is fixed beforehand, based on tests with much smaller models.", "https://arxiv.org/abs/2407.21783", "Meta: The Llama 3 Herd of Models")],
  research: [
    L("SGDR", "https://arxiv.org/abs/1608.03983", "Brought in the cosine shape, with restarts."),
    L("Cyclical Learning Rates", "https://arxiv.org/abs/1506.01186", "The source of the range test."),
    L("Accurate, Large Minibatch SGD", "https://arxiv.org/abs/1706.02677", "Made warm-up popular for large batches."),
    L("The Llama 3 Herd of Models", "https://arxiv.org/abs/2407.21783", "A complete, published recipe for a very large model.")],
  links: [],
  cards: [
    Q("Why should the learning rate fall towards the end?", "Large steps keep jumping over the lowest point, so the model can't settle.", ["Large steps can't settle at the bottom", "Large steps need more memory", "Small steps are quicker to compute", "Small steps use fewer examples"], ["settle|overshoot|jump"]),
    Q("Why start with a warm-up?", "The first gradients are wild, and big steps could ruin the model.", ["Early gradients are unreliable", "Early gradients are always zero", "The data has to be sorted first", "The hardware is still cold"], ["wild|unreliable|unstable|random"]),
    Q("Halfway down a cosine schedule, how large is the rate?", "About half of the peak.", ["About half the peak", "About a tenth of the peak", "Still the full peak", "Nearly zero"], ["half"]),
    Q("How does a range test find a good peak?", "It raises the rate step by step until the loss explodes, then stays well below.", ["Raise it until the loss explodes", "Lower it until the loss stops falling", "Try the values other teams have used", "Take the average of ten random values"], ["raise|increase", "explode|blows"]),
    Q("A cosine schedule has ended. Why doesn't training a bit longer help?", "The rate is almost zero, so hardly anything changes.", ["The rate is almost zero", "The data has been used up", "The weights are locked", "The loss can't fall any more"], ["zero|tiny|small"]),
    Q("How does the rate for fine-tuning compare with the original training?", "It's usually much lower, so old knowledge isn't wiped out.", ["Usually much lower", "Usually much higher", "Always exactly the same", "It isn't needed at all"], ["lower|smaller"])],
  scenarios: [
    { q: "You're fine-tuning a model. The loss falls for 50 steps, then suddenly jumps and never comes back down. The rate is constant at 0.001. What do you try, and in what order?",
      points: [P("Lower the peak by about ten times", "ten times", "0.0001", "lower"), P("Add a warm-up", "warm-up", "warm up"), P("Clip gradients or look for broken examples", "clip", "broken", "that batch"), P("Go back to the start or an earlier save", "start again", "from the original", "earlier")],
      model: "The jump says the steps are too large. I'd start again from the original weights, because the damaged model won't recover well. First I'd lower the peak ten times, to 0.0001, and add a warm-up over 100 steps, then let it fall with a cosine. If it still jumps, I'd clip the gradients and look at the batch where it happened. Sometimes a single broken example, such as an empty or enormous text, causes it. I'd change one thing at a time, so that I know what helped." },
    { q: "Your training was planned for 20,000 steps with a cosine schedule. At step 20,000 the validation loss is still falling slightly. Your team wants to “run another 20,000”. What do you advise?",
      points: [P("The rate is nearly zero now", "nearly zero", "almost zero"), P("Either a restart with a raised rate or a new run of 40,000", "restart", "new run", "40,000"), P("Compare the cost with the expected gain", "worth", "cost", "gain"), P("Perhaps more or better data helps more", "more data", "better data")],
      model: "Simply continuing won't do much, because the rate is almost zero at the end. We have two real options. We can restart from here with a moderately raised rate and a new descent. Or we do a new run planned for 40,000 steps, which is cleaner but costs the full amount again. Before that, I'd ask whether it's worth it. A curve that falls only slightly at the end suggests a small gain. With the same money, better data may bring more. I'd test the restart first, as it's cheaper." }]
});
POST("gradient-descent", 1, {
  id: "batch-size", title: "Batch size: how many examples per step?", short: "Batch size", rel: ["learning-rate-schedules", "overfitting"],
  subs: ["What a batch decides", "Noise falls slowly", "The point of no return", "Rate and batch together", "When memory is short", "Is small better?"],
  summary: "Larger batches give calmer steps, but each doubling helps less. Knowing where the gain stops saves you a lot of computing time.",
  intro: "You're tasting soup. One spoonful tells you a lot. Three from different places tell you a little more. After thirty spoonfuls you know exactly as much as after ten, and the pot is half empty.",
  sections: [
    { h: "What a batch decides", p: [
      "At each step, the model looks at a random group of examples, averages their gradients and moves. The size of this group is the **batch size**.",
      "A small batch gives a rough direction quickly. A large one gives a better direction, but you wait longer or need more GPUs. So the real question is: **more steps or better steps?**"] },
    { h: "A worked example: noise falls slowly", p: [
      "The error of an average shrinks with the **square root** of the number of examples. So for half the noise you need four times the batch.",
      "Say a batch of 64 has a noise level of 1. With 256 it's 0.5. With 1,024 it's 0.25. You've done 16 times the work per step for a direction that's 4 times as steady. At some point it isn't worth it."],
      c: `for batch in (64, 256, 1024, 4096):
    print(batch, "work", batch // 64, "noise", (64 / batch) ** 0.5)
# 64 work 1 noise 1.0
# 256 work 4 noise 0.5
# 1024 work 16 noise 0.25
# 4096 work 64 noise 0.125` },
    { h: "The point where it stops paying", p: [
      "While the noise is large, doubling the batch nearly halves the number of steps you need. Two GPUs finish in half the time. That's a perfect deal.",
      "Once the direction is already clear, more examples only confirm it. You still need just as many steps, and pay double. Between the two lies the **critical batch size**. It's larger for harder tasks, and grows during training, because the pattern becomes finer as the easy things are learned."] },
    { h: "Rate and batch belong together", p: [
      "A calmer direction lets you take larger steps. With plain SGD, a common rule is: double the batch, double the rate. With Adam, people often use the square root instead, so 1.4 times.",
      "If you change only the batch and leave the rate, you'll take the same small steps, just more expensive ones."] },
    { h: "When memory is short", p: [
      "If a batch of 64 doesn't fit on your GPU, take four of 16, add up the gradients, and step only then. This is **gradient accumulation**. The result is practically the same as with 64. It takes just as much computing, but needs a quarter of the memory.",
      "Watch out with batch normalisation: it calculates with the 16, not with the 64."] },
    { h: "What people get wrong", p: [
      "**“As large as fits on the GPU.”** That makes good use of the hardware, but not always of the examples.",
      "**“Small batches always generalise better.”** Several studies found this, often because the learning rate wasn't adjusted or the large batch got fewer steps. With good tuning, the gap is small.",
      "**“Loss per step shows who wins.”** Compare by examples seen or by time. A step with 4,096 examples **has to** be better than one with 64."] },
    { h: "When this matters in your work", p: [
      "For fine-tuning on one GPU, 8 to 64 is a good range. If the loss is very jumpy, go up. If your GPU is bored, go up too, and raise the rate.",
      "Then check once with half the batch. If you reach the same quality after the same number of **examples**, you're still in the range where every example pays."] }],
  uses: [
    { h: "Renting more GPUs", p: "Below the critical size, twice the hardware means half the time. Above it, you just pay twice." },
    { h: "Small devices", p: "With gradient accumulation, a laptop GPU can train as if it had room for large batches." }],
  cases: [C("OpenAI", "OpenAI looked for a way to predict how large a batch is still useful, without trying them all. The answer is a simple statistic, the gradient noise scale: how much do the gradients of single examples differ, compared with their average? It differs enormously. Between the simple game Pong and the complex game Dota 2, useful batch sizes were more than 10,000 times apart. And during a single training run, the figure often rose by ten times or more.", "https://openai.com/index/how-ai-training-scales", "OpenAI: How AI training scales")],
  research: [
    L("An Empirical Model of Large-Batch Training", "https://arxiv.org/abs/1812.06162", "OpenAI's paper on the critical batch size."),
    L("Don't Decay the Learning Rate, Increase the Batch Size", "https://arxiv.org/abs/1711.00489", "Shows that a growing batch can replace a falling rate."),
    L("On Large-Batch Training for Deep Learning", "https://arxiv.org/abs/1609.04836", "The best-known argument that large batches end in worse places."),
    L("Revisiting Small Batch Training", "https://arxiv.org/abs/1804.07612", "Found the best results with batches between 2 and 32.")],
  links: [],
  cards: [
    Q("By how much must the batch grow to halve the noise?", "Four times, because noise falls with the square root.", ["Four times", "Two times", "Eight times", "Ten times"], ["four|4"]),
    Q("What is the critical batch size?", "The point beyond which more examples per step hardly save any steps.", ["Where larger batches stop paying off", "Where the GPU runs out of memory", "Where the loss begins to rise", "Where every example is used once"], ["pay|save|useful"]),
    Q("You double the batch and leave the learning rate alone. What's the usual result?", "Equally small steps that cost twice as much.", ["The same steps at twice the cost", "Half as many steps at the same cost", "A model with twice the parameters", "Steps that are twice as large"], ["cost|expensive|twice"]),
    Q("How does gradient accumulation work?", "It adds up the gradients of several small batches before one step.", ["It adds up small batches before a step", "It takes a step after every example", "It saves the gradients for next time", "It makes the batch grow over time"], ["add|sum|accumul"]),
    Q("How does the useful batch size usually change during training?", "It grows, because the remaining patterns are finer.", ["It grows", "It shrinks", "It stays the same", "It drops to one"], ["grow|larger|rise|increase"]),
    Q("What's a fair way to compare two batch sizes?", "By examples seen or by time, not by the number of steps.", ["By examples seen or by time", "By the loss after 100 steps", "By the loss on the first batch", "By the number of steps alone"], ["example|time"])],
  scenarios: [
    { q: "You train on one GPU with a batch of 32 in 20 hours. Your company offers eight GPUs, “so it'll be done in 2.5 hours”. What do you need to check?",
      points: [P("The batch becomes 256: still below the critical size?", "256", "critical", "still useful"), P("Adjust the learning rate and warm up", "learning rate", "warm-up"), P("GPUs also need time to exchange data", "exchange", "communicat", "overhead"), P("Compare final quality in a short test", "quality", "short test", "compare")],
      model: "With eight GPUs, the batch per step becomes 256. If that's still below the critical size, I'd need about an eighth of the steps, and 2.5 hours is realistic. If it's above, I'd need more examples in total for the same quality. I'd raise the learning rate with the batch and add a warm-up. The GPUs also have to exchange gradients at every step, so perhaps 3 hours. I'd do a short test first: both setups up to the same number of examples, and compare the validation quality. If 256 is clearly behind, four GPUs may be the better deal." },
    { q: "A colleague's model doesn't fit on the GPU with a batch of 64, so they use 4. The loss is now very jumpy and the results are poor. What do you suggest?",
      points: [P("Accumulate gradients over 16 small batches", "accumulat", "add up", "16"), P("Or lower the learning rate", "lower the learning rate", "lower rate"), P("Batch normalisation suffers with 4", "normalis", "normaliz"), P("Save memory in other ways", "memory", "shorter", "lora")],
      model: "Four examples give a very noisy direction, and the old learning rate is too large for that. The simplest fix is to accumulate gradients: add up 16 batches of 4 and only then take a step. That's like 64, and takes the same time per example. If they'd rather keep 4, they should lower the learning rate. If the model uses batch normalisation, that needs care, since it still sees only 4 examples, and layer normalisation would be steadier. They can also save memory in other ways: shorter inputs, lower precision, or LoRA, where only a small part is trained." }]
});
POST("gradient-descent", 2, {
  id: "momentum-and-adam", title: "Momentum and Adam: smarter steps", short: "Momentum and Adam", rel: ["learning-rate-schedules", "vanishing-gradients"],
  subs: ["The narrow valley", "Momentum", "Adam", "Weight decay", "Newer ideas", "Which one to take"],
  summary: "Plain gradient descent zigzags through narrow valleys. Momentum remembers the direction, and Adam gives every weight its own step size.",
  intro: "Pour water into a long, narrow gutter that slopes only slightly. It sloshes from side to side and hardly moves forward. A heavy ball in the same gutter soon rolls straight down the middle. That's the idea of momentum.",
  sections: [
    { h: "The narrow valley", p: [
      "Loss landscapes are rarely round. In one direction the ground is steep, in another almost flat. The gradient mostly points at the steep wall.",
      "The learning rate must be small enough for the steep direction, or the model bounces out. In the flat direction the same rate is far too small. So it **zigzags** and creeps."] },
    { h: "Momentum", p: [
      "Momentum keeps a running sum of past gradients and moves along that. Pushes to the left and right **cancel out**. Pushes forward **add up**.",
      "A setting, usually 0.9, says how much of the old speed is kept. With 0.9, a steady push grows to ten times its strength. That's why you often need a smaller learning rate when you turn it on."] },
    { h: "A worked example", p: [
      "A valley is 50 times steeper in one direction than in the other. We count the steps until the loss is below 0.01, with a learning rate of 0.03.",
      "Plain gradient descent takes **140** steps. With momentum 0.7 it takes **29**. With 0.9 it's 47: now the ball is so heavy that it rolls past the bottom and has to come back. More isn't always better."],
      c: `import numpy as np

def steps(rate, keep):
    w, speed, steep = np.array([10.0, 1.0]), np.zeros(2), np.array([1, 50])
    for t in range(5000):
        if 0.5 * (steep * w * w).sum() < 0.01:
            return t
        speed = keep * speed + steep * w
        w = w - rate * speed

print([steps(0.03, k) for k in (0, 0.7, 0.9)])   # [140, 29, 47]` },
    { h: "Adam", p: [
      "**Adam** also keeps a momentum. In addition it notes, for every single weight, how large its gradients usually are, and **divides** by that. Weights with small gradients get larger steps, and those with huge gradients get smaller ones.",
      "This makes the learning rate less touchy. A value around 0.001 works surprisingly often for small networks. The price is memory: two extra numbers for each weight. With 7 billion weights that's a lot."] },
    { h: "Weight decay, done properly", p: [
      "Pulling all weights a little towards zero helps against overfitting. In Adam, this pull used to pass through the division as well, so it was weakest exactly where the gradients were largest.",
      "**AdamW** applies the pull separately. It's a tiny change, and it's now the standard for language models."] },
    { h: "What people get wrong", p: [
      "**“Adam is always best.”** For image networks, well-tuned SGD with momentum was often ahead in the end. Adam wins with transformers and with little time for tuning.",
      "**“It's adaptive, so there's nothing to set.”** The learning rate is still the most important setting.",
      "**“I only need to save the weights.”** If you want to continue later, save the optimiser's memory too. Without it, the loss often jumps when you resume."] },
    { h: "When this matters in your work", p: [
      "Take AdamW, with warm-up and a falling learning rate. That's a good start for nearly everything. Change the optimiser last, after data, learning rate and batch size.",
      "New methods appear every month. Ask whether the comparison gave AdamW the same care. Many “twice as fast” claims disappear once the old method is tuned as well."] }],
  uses: [
    { h: "Transformers", p: "Rare words have small, rare gradients. Adam's own step size per weight helps them to learn at all." },
    { h: "Picking up an interrupted run", p: "Saving speed and gradient size along with the weights lets training continue smoothly." }],
  cases: [C("Moonshot AI", "Almost all large language models are trained with AdamW. Moonshot AI from China took a newer method, Muon, which looks at whole weight matrices and not at each number alone. In the company's tests it needed only about half the computation of AdamW. For its model Kimi K2, it added a brake against attention scores that grow too large, and called the result MuonClip. It reports training on 15.5 trillion tokens without a single sudden jump in the loss.", "https://arxiv.org/abs/2507.20534", "Moonshot AI: Kimi K2")],
  research: [
    L("Adam", "https://arxiv.org/abs/1412.6980", "The original paper, one of the most cited in the field."),
    L("Decoupled Weight Decay Regularization (AdamW)", "https://arxiv.org/abs/1711.05101", "The small correction that became the standard."),
    L("An Overview of Gradient Descent Optimization Algorithms", "https://arxiv.org/abs/1609.04747", "Compares the classic methods in clear language."),
    L("Muon is Scalable for LLM Training", "https://arxiv.org/abs/2502.16982", "Reports about twice the efficiency of AdamW.")],
  links: [],
  cards: [
    Q("Why does plain gradient descent zigzag in a narrow valley?", "The gradient mostly points at the steep walls, not along the valley.", ["The gradient points at the steep walls", "The gradient is zero along the walls", "The learning rate changes each step", "The batches are too large for it"], ["steep|wall"]),
    Q("What does momentum do with pushes to the left and right?", "They cancel out, while pushes forward add up.", ["They cancel out", "They add up", "They're squared", "They're ignored from the start"], ["cancel"]),
    Q("With momentum 0.9, how strong does a steady push become?", "About ten times, since 1 / (1 − 0.9) = 10.", ["About ten times", "About twice", "0.9 times", "About ninety times"], ["ten|10"]),
    Q("What does Adam add to momentum?", "A separate step size for each weight, based on its usual gradients.", ["A separate step size per weight", "A second network that checks steps", "A fixed step size for all weights", "A test after every single step"], ["each weight|per weight|every weight|own"]),
    Q("What does the W in AdamW change?", "Weight decay is applied separately from the gradient step.", ["Weight decay is applied separately", "Warm-up is built in from the start", "Weights are stored with fewer bits", "The whole dataset is used each step"], ["decay"]),
    Q("You resume training from saved weights and the loss jumps. What was probably missing?", "The optimiser's memory: its momentum and gradient sizes.", ["The optimiser's saved memory", "The last batch of examples", "The random starting weights", "The validation data"], ["optimi|momentum|memory"])],
  scenarios: [
    { q: "A blog post promises: “Our new optimiser trains 2× faster than Adam!” Your team wants to switch. What do you check?",
      points: [P("Was Adam tuned equally well?", "tuned", "same effort", "same care"), P("Similar task and size to ours?", "our task", "similar", "our own"), P("Time and memory per step, not only steps", "per step", "memory", "time"), P("Small test of our own, several runs", "small test", "several", "three runs")],
      model: "First: was Adam tuned with the same care, with a warm-up and a good learning rate? That's where most such claims fall apart. Second: faster in what? Fewer steps are worth little if each takes longer or needs more memory. Third: was it tested on something similar to our task? Then I'd run a small test of our own: both optimisers with the same tuning budget, three runs each with different seeds, compared by time to our target quality. If the advantage is still there, we switch, starting with one project and not the most important one." },
    { q: "Training with SGD on a new network is hardly moving. The loss falls by a tiny bit each hour. A higher learning rate makes it explode. What's going on, and what do you change?",
      points: [P("A narrow valley: steep one way, flat the other", "steep", "narrow", "flat"), P("Turn on momentum or use AdamW", "momentum", "adamw"), P("Scale the inputs", "scale", "normalis", "normaliz"), P("Raise the rate again carefully afterwards", "range test", "learning rate again", "carefully")],
      model: "That sounds like a narrow valley. In one direction the ground is so steep that a higher rate explodes, and in the others it's so flat that the current rate hardly moves. First I'd check the inputs. If one column goes up to a million and another only to one, I've built that valley myself, and I need to scale them. Then I'd switch to AdamW, which gives each weight its own step size, or turn on momentum of 0.9. After that the old learning rate no longer fits, so I'd look for a new one with a short range test." }]
});
POST("overfitting", 0, {
  id: "fair-comparisons", title: "Cross-validation: a fair comparison", short: "Cross-validation", rel: ["data-leakage", "margin-of-error"],
  subs: ["The luck of the split", "How it works", "Is the difference real?", "Order in time", "Groups that belong together", "Choosing and judging"],
  summary: "One split into training and test data can be lucky or unlucky. Cross-validation lets every example be the test once, and shows how much the results vary.",
  intro: "You taste one strawberry from a box and it's sour. Is the box bad? Perhaps you were unlucky. If you try five from different corners, you know much more, and you also learn whether they're all alike.",
  sections: [
    { h: "The luck of the split", p: [
      "With 500 examples, you might test on 100. Whether 12 or 18 difficult ones end up in there is pure chance, and it can shift your result by several points.",
      "If you then choose a model by one or two points of difference, you may as well toss a coin."] },
    { h: "How it works", p: [
      "Divide the data into five equal parts, called **folds**. Train on four and test on the fifth. Then do it again with the next part as the test, until each part has had its turn.",
      "You get five results. Their **average** is steadier than one. Their **spread** shows how much luck is involved. It costs five training runs. Five or ten folds are usual."] },
    { h: "A worked example: is the difference real?", p: [
      "Model A gets 81, 84, 79, 86 and 80, on average **82.0**. Model B gets 82, 86, 80, 87 and 82, so **83.4**. The folds vary between 79 and 87, so is 1.4 points anything at all?",
      "Compare **fold by fold**, since both had the same test data. B is ahead by 1, 2, 1, 1 and 2. It wins every time, though some folds are simply harder than others. That's far more convincing than the two averages alone."],
      c: `import numpy as np

a = np.array([81, 84, 79, 86, 80])
b = np.array([82, 86, 80, 87, 82])
print(a.mean(), b.mean())                       # 82.0 83.4
print(a.std(ddof=1).round(1))                   # 2.9
diff = b - a
print(diff, diff.mean(), diff.std(ddof=1).round(2))
# [1 2 1 1 2] 1.4 0.55` },
    { h: "When you can't shuffle", p: [
      "**Time:** if you want to forecast, you mustn't train on December and test on June. Train up to a date and test on what follows, then move the date forward and repeat. This is called **backtesting**.",
      "**Groups:** if a patient has ten X-rays, all ten belong in the same fold. Otherwise the model recognises the patient, not the illness.",
      "**Rare classes:** make sure each fold has its share of the rare cases. That's called stratified."] },
    { h: "Choosing and judging are two jobs", p: [
      "If you compare 50 settings with cross-validation and take the best, its score is a little too good, because you also picked its luck.",
      "So keep a final test set out of it completely. With very little data, you can put one cross-validation inside another: the inner one chooses, the outer one judges."] },
    { h: "What people get wrong", p: [
      "**“Which of the five models do I use?”** None. They were for measuring. Now train once more on all the data, with the setting that won.",
      "**“Five results, so I have five independent proofs.”** Their training data overlaps heavily. The true uncertainty is larger than the spread suggests.",
      "**“Prepare the data first, then split.”** Averages, scaling and column selection belong **inside** each fold. Otherwise the test data has already helped."] },
    { h: "When this matters in your work", p: [
      "With fewer than about 10,000 examples, and whenever two models are close. With millions of examples or models that train for days, a single large validation set is enough.",
      "The idea also works for prompts: test each version on the same questions and compare question by question."] }],
  uses: [
    { h: "Small medical studies", p: "With 200 patients, no one can afford to lose 50 to a test set. Here each one is tested once." },
    { h: "Sales forecasts", p: "Pretend it's January, forecast February, and check. Then do the same for each month of the past two years." }],
  cases: [C("Uber", "Uber's finance teams plan with forecasts for hundreds of cities. To see how far these can be trusted, Uber built a service for backtesting. It moves a window through the past, trains on what was known then, and compares the forecast with what happened. The training part either grows with each window or keeps its length and slides along. More than 10 models, over 20 windows and more than 200 cities quickly add up, and Uber had to plan for about 10 million backtests.", "https://www.uber.com/blog/backtesting-at-scale/", "Uber: Backtesting at scale")],
  research: [
    L("Model Evaluation, Model Selection, and Algorithm Selection", "https://arxiv.org/abs/1811.12808", "A practical guide to which method fits when."),
    L("Cross-validation: What Does It Estimate?", "https://arxiv.org/abs/2104.00673", "Shows that the usual error bars are too narrow."),
    L("A Survey of Cross-Validation Procedures", "https://arxiv.org/abs/0907.4728", "The theory, with advice for choosing a procedure."),
    L("Do ImageNet Classifiers Generalize to ImageNet?", "https://arxiv.org/abs/1902.10811", "What happens when a well-used test set is collected again.")],
  links: [],
  cards: [
    Q("What does cross-validation tell you that a single split doesn't?", "How much the result varies from split to split.", ["How much results vary by split", "Which examples are labelled wrongly", "How large the model should be", "Why the model makes mistakes"], ["var|spread|luck"]),
    Q("You have five folds. How many times is each example used for testing?", "Exactly once.", ["Once", "Five times", "Four times", "Never"], ["once|one"]),
    Q("B beats A in every fold by 1 or 2 points, though folds range from 79 to 87. How should you compare?", "Fold by fold, because both were tested on the same data.", ["Fold by fold", "Best fold against best fold", "Only by the overall range", "Only by the worst fold"], ["fold"]),
    Q("How do you validate a forecast?", "Train on the past and test on what comes after, then move the date forward.", ["Train on the past, test on what follows", "Shuffle all the days before splitting", "Train on the future, test on the past", "Test on the same days as in training"], ["past|before|earlier"]),
    Q("Cross-validation is done and you have five models. Which one do you use?", "None. You train again on all the data with the best setting.", ["None: train again on all the data", "The one with the highest score", "The one from the last fold", "The average of the five scores"], ["none|again|all the data|all data"]),
    Q("Where does scaling of the columns belong?", "Inside each fold, using only its training part.", ["Inside each fold", "Before the split, on all the data", "After the final test", "Only in the test part"], ["inside|training part|within"])],
  scenarios: [
    { q: "You have 300 X-rays from 60 patients. A shuffled five-fold cross-validation gives 96%. Your doctor is thrilled. What bothers you?",
      points: [P("Pictures of one patient are in both training and test", "same patient", "both", "recognis"), P("Split by patient", "by patient", "per patient", "whole patients"), P("60 patients are few, so show the spread", "60", "spread", "uncertain"), P("Test in another hospital", "another hospital", "different hospital", "other hospital")],
      model: "Each patient has five pictures, and after shuffling some are in training and some in the test. The model can recognise the same patient by an old fracture or the shape of the ribs, and doesn't need to see the illness at all. I'd split by patient, so that all five pictures land in the same fold. I expect the score to fall, and that lower number is the honest one. There are only 60 patients, so I'd show the spread between folds as well. Before anyone uses it, we need pictures from another hospital with another machine." },
    { q: "You compare 40 prompt versions on the same 50 questions. The best gets 88%, the current one 84%. Do you switch?",
      points: [P("4 points of 50 are only 2 questions", "two questions", "2 questions"), P("The best of 40 is partly lucky", "luck", "lucky"), P("Compare question by question", "question by question", "which questions"), P("Test the finalists on new questions", "new questions", "fresh")],
      model: "Not yet. Four points out of 50 questions is just two questions. And if I try 40 versions, one of them will be ahead by luck alone. I'd take the best three and the current prompt, and test them on 200 fresh questions that nobody has looked at. Then I'd compare question by question: where does the new one win, and where does it lose? If it fixes 15 and breaks 3, I'll switch. If it fixes 10 and breaks 9, it's just different, and I'd keep the one we know." }]
});
POST("overfitting", 1, {
  id: "regularisation", title: "Regularisation: a price on complexity", short: "Regularisation", rel: ["fair-comparisons", "momentum-and-adam"],
  subs: ["The idea", "Ridge", "Lasso", "Choosing the strength", "In neural networks", "Side effects"],
  summary: "Add a small penalty for large weights, and the model only uses them if they're worth it. Two versions of this idea behave very differently.",
  intro: "If you pay for luggage by the kilo, you think about each item. The hairdryer stays at home, the passport comes along. Regularisation charges a model by the kilo for its weights.",
  sections: [
    { h: "The idea", p: [
      "Normally a model only wants a small error. With **regularisation**, it wants error + penalty to be small. The penalty grows with the size of the weights.",
      "Why the size? To follow every bump in the noise, a model needs large weights that fight each other, plus 80 here and minus 79 there. If large weights are expensive, that's no longer worth it, and a calmer curve remains."] },
    { h: "Two ways to charge", p: [
      "**Ridge (L2)** charges for the **square** of each weight. Large ones become expensive, small ones cost almost nothing. So everything shrinks, but nothing quite reaches zero.",
      "**Lasso (L1)** charges for the **absolute** size, always at the same rate per unit. If a weight brings less than it costs, it becomes **exactly zero**. The lasso cleans up and leaves you with a short list of inputs."] },
    { h: "A worked example", p: [
      "Two inputs, one strong and one weak. Without a penalty, their weights are 9.5 and 0.15. With ridge they become 7.6 and 0.12: both shrink by a fifth. With the lasso they become 9.3 and **0**.",
      "The strong weight pays its fee and stays. The weak one can't afford it and drops out."],
      c: `strong, weak, size = 19_000, 300, 2_000   # pull of the data, and amount of data

ridge = lambda pull, price: pull / (size + price)
lasso = lambda pull, price: max(pull - price, 0) / size

print(strong / size, weak / size)                              # 9.5 0.15
print(ridge(strong, 500), ridge(weak, 500))                    # 7.6 0.12
print(lasso(strong, 400), lasso(weak, 400))                    # 9.3 0.0` },
    { h: "Choosing the strength", p: [
      "The price is a setting, often called **lambda**. At zero, nothing changes. If it's too high, the model gives up and always predicts the average.",
      "You try values in steps of ten, such as 0.001, 0.01, 0.1 and 1, and take the best on validation data. And **scale** your columns first. Otherwise height in millimetres gets a tiny weight and pays nothing, while height in metres pays a lot."] },
    { h: "In neural networks", p: [
      "The same idea is called **weight decay** there: at each step, all weights shrink a tiny bit. Then there are methods without a formula that work in a similar way.",
      "**Dropout** switches off random neurons, so none can rely on a single partner. **Stopping early** leaves the weights no time to grow. **Label smoothing** says “90% cat” in place of “100% cat”, so the model doesn't need extreme scores."] },
    { h: "What people get wrong", p: [
      "**“The lasso finds the true causes.”** If two inputs say nearly the same, it keeps one more or less at random. With slightly different data, it may be the other.",
      "**“The weights are the effects.”** They've been shrunk on purpose, so they're too small.",
      "**“More regularisation is safer.”** Too much gives you underfitting: bad on training data and on new data."] },
    { h: "When this matters in your work", p: [
      "With many columns and few rows, always. Ridge is a good default if you think everything counts a little. Take the lasso if you want a short list, or if each input costs money to collect.",
      "If your model isn't overfitting, leave it out. First check whether there's a gap between training and validation at all."] }],
  uses: [
    { h: "Genetics", p: "20,000 genes and 100 patients. The lasso suggests a dozen genes that are worth a closer look." },
    { h: "Small, fast models", p: "Weights that are exactly zero needn't be stored or calculated." }],
  cases: [C("Google", "Which advert will be clicked? In 2013 Google described its system: logistic regression with billions of weights. In some models, half the features appeared only once in billions of training examples. Storing them all would waste memory. So Google used an L1 penalty with a training method made for it, called FTRL-Proximal, which leaves most weights at exactly zero. Other methods with a similar goal needed up to three times as many non-zero weights for the same quality.", "https://research.google/pubs/ad-click-prediction-a-view-from-the-trenches/", "Google: Ad click prediction, a view from the trenches")],
  research: [
    L("Decoupled Weight Decay Regularization (AdamW)", "https://arxiv.org/abs/1711.05101", "Why weight decay and L2 aren't the same thing in Adam."),
    L("Improving Neural Networks by Preventing Co-adaptation (Dropout)", "https://arxiv.org/abs/1207.0580", "The paper that introduced dropout."),
    L("When Does Label Smoothing Help?", "https://arxiv.org/abs/1906.02629", "Benefits and one surprising drawback."),
    L("Understanding Deep Learning Requires Rethinking Generalization", "https://arxiv.org/abs/1611.03530", "Shows that regularisation alone doesn't explain why large networks work.")],
  links: [],
  cards: [
    Q("What does regularisation add to what a model minimises?", "A penalty that grows with the size of the weights.", ["A penalty for large weights", "A penalty for wrong labels", "A bonus for more inputs", "A bonus for faster training"], ["penalty|price|cost"]),
    Q("Which method sets weights to exactly zero?", "The lasso, also called L1.", ["Lasso (L1)", "Ridge (L2)", "Both of them", "Neither of them"], ["lasso|l1"]),
    Q("What does ridge do to a weak and a strong weight?", "It shrinks both, but neither becomes zero.", ["Shrinks both, neither to zero", "Removes the weak, keeps the strong", "Keeps the weak, removes the strong", "Shrinks only the weak one"], ["both|shrink"]),
    Q("Why scale the columns first?", "Otherwise the unit decides how much penalty a weight pays.", ["The unit would decide the penalty", "The penalty would become negative", "The model would skip small columns", "The error couldn't be calculated"], ["unit|scale|size"]),
    Q("Two inputs are nearly identical. What does the lasso do?", "It keeps one more or less at random and drops the other.", ["Keeps one, more or less at random", "Keeps both with equal weights", "Drops both of them", "Merges them into a new input"], ["one|random"]),
    Q("What happens if the penalty is far too strong?", "Underfitting: the model hardly uses the inputs any more.", ["The model underfits", "The model overfits", "The weights explode", "Nothing changes at all"], ["underfit|average|too simple"])],
  scenarios: [
    { q: "You have 400 customers and 900 columns, and want to predict who'll cancel. An ordinary logistic regression gets 100% on training data and 61% on new data. What do you do?",
      points: [P("It's overfitting: more columns than rows", "overfit", "more columns"), P("Lasso or ridge with scaled columns", "lasso", "ridge"), P("Choose the strength by cross-validation", "cross-validation", "validation"), P("Compare with always guessing the most common", "always", "baseline", "nobody cancels")],
      model: "It's clear overfitting. With more columns than customers, the model can learn everyone by heart. I'd scale the columns and use logistic regression with a lasso, choosing the strength by cross-validation. Probably 20 or 30 columns remain, which also makes the result easier to discuss. I'd compare with ridge, since the lasso picks at random among similar columns. And I'd check what 61% is worth: if only a third cancel, the baseline “nobody cancels” already gets 67%. Then even the new model has to prove itself first." },
    { q: "A lasso kept “number of phone calls” and dropped “number of complaints”. Your manager concludes: “Complaints don't matter.” What do you answer?",
      points: [P("The two are strongly related, one stands for both", "related", "stands for", "together"), P("The choice can flip with other data", "flip", "other data", "different sample"), P("Try each on its own, or use ridge", "on its own", "ridge"), P("Dropped means no extra help in predicting", "nothing extra", "no extra", "predict")],
      model: "That's not what it means. People who complain usually call, so the two columns are closely related. The lasso needs only one of them and lets it stand for both. With a slightly different sample, the choice might flip. “Dropped” only says: once we know the calls, complaints add nothing extra to the prediction. To see what complaints do, I'd fit a model with them on their own, and one with ridge, which shares the weight between them. And whether fewer complaints would keep customers is a question for an experiment anyway." }]
});
POST("overfitting", 2, {
  id: "data-leakage", title: "Data leakage: too good to be true", short: "Data leakage", rel: ["fair-comparisons", "evals"],
  subs: ["What leaks", "Peeking before the split", "Hidden giveaways", "Leaks from the future", "Leaks in language models", "How to hunt for them"],
  summary: "If the answer slips into training by a side door, your model looks brilliant and fails on the first real day. Leaks are common, quiet, and can be hunted.",
  intro: "A student gets full marks in every mock exam. In the real one they fail. It turns out that the mock papers had the solutions printed faintly on the back. Nobody had cheated on purpose, and nobody had noticed.",
  sections: [
    { h: "What leaks", p: [
      "A **leak** is information in your training or test that you won't have when it counts. The model uses it, since it can't know that it's forbidden.",
      "The result is always the same: excellent in the test, useless in life. And because everybody likes good numbers, nobody looks for the mistake."] },
    { h: "A worked example: peeking before the split", p: [
      "Take 50 people with 5,000 columns of **pure random numbers**, and give half of them the label “ill”, also at random. There's nothing to learn. The right score is 50%.",
      "Now you do something that looks harmless: you first pick the 20 columns that fit the labels best, using all 50 people, and then do a proper cross-validation. On average over 20 tries, it shows about **95%**. If you pick the columns inside each fold instead, you get 46%, so roughly chance.",
      "The test people had already helped to choose the columns. That was enough."] },
    { h: "Hidden giveaways", p: [
      "**Results in disguise:** a column “antibiotic given” when you want to predict an infection. The doctor already knew.",
      "**Numbers that carry meaning:** a customer number, a file name, the time of day at which something was stored.",
      "**Doubles:** the same photo twice, once in training and once in the test.",
      "**Backgrounds:** all pictures of ill patients come from the ward's portable machine. The model learns to recognise the machine."] },
    { h: "Leaks from the future", p: [
      "With data over time, ask of every column: **when** did I know this? A “total for the month” isn't known on the 3rd. Company figures get corrected later, and your table only contains the corrected ones.",
      "The cure is simple but tedious: store when each value became known, and build each training row with only what was there at that moment."] },
    { h: "Leaks in language models", p: [
      "A model that has read half the internet may have read your test as well. Then it isn't solving the question, it's remembering it. This is called **contamination**.",
      "One check is to write new questions of the same kind. Researchers did this for the well-known maths test GSM8K. Some models scored up to 8 points lower on the new version. Others were just as good as before."] },
    { h: "How to hunt for them", p: [
      "**Be suspicious of joy.** If a hard problem gives 98%, look for the leak first.",
      "**Ask which column does the work.** If one alone explains nearly everything, find out exactly how it's made.",
      "**Test like in real life:** later dates, other customers, another hospital. A leak usually doesn't survive that."] },
    { h: "What people get wrong", p: [
      "**“We split the data, so we're safe.”** Most leaks happen before the split, or through things that are on both sides of it.",
      "**“That only happens to beginners.”** One review found leaks in 17 scientific fields, affecting 329 papers.",
      "**“The model will notice that it's not real.”** It notices nothing. It takes what works."] }],
  uses: [
    { h: "Before launch", p: "A list of all columns with the question “known when?” finds more errors than any algorithm." },
    { h: "Judging offers", p: "If a vendor promises 99%, ask how the test data was separated from the training data." }],
  cases: [C("Siemens", "In 2008 Siemens provided breast X-ray data for a big competition. The task was to find malignant spots. A team from IBM noticed something odd: the patient number alone gave away a lot. Of the 254 patients with numbers below 20,000, 36% had cancer. Of the 414 patients in the next group, it was only 1%. Probably the data came from different places and had been put together. IBM used the number as an input, won, and published the leak openly. For real patients it would have been worthless.", "https://dominoweb.draco.res.ibm.com/reports/rc24758.pdf", "IBM Research: Report on the KDD Cup 2008 win")],
  research: [
    L("Leakage and the Reproducibility Crisis in ML-based Science", "https://arxiv.org/abs/2207.07048", "A catalogue of leaks across 17 fields."),
    L("A Careful Examination of LLM Performance on Grade School Arithmetic", "https://arxiv.org/abs/2405.00332", "The newly written version of GSM8K."),
    L("Challenges in Deploying Machine Learning", "https://arxiv.org/abs/2011.09926", "Case studies of what goes wrong between test and real life."),
    L("Do ImageNet Classifiers Generalize to ImageNet?", "https://arxiv.org/abs/1902.10811", "How much scores fall on a freshly collected test set.")],
  links: [],
  cards: [
    Q("What is a data leak?", "Information used in training or testing that won't be there in real use.", ["Information you won't have in real use", "Data that was stolen from the server", "Rows that are missing some values", "Columns with the wrong unit"], ["real use|won't|later|not available"]),
    Q("Random data, best columns chosen with everyone, then cross-validation. Why does it show 95%?", "The test people had already helped to choose the columns.", ["Test people helped choose the columns", "Random data always contains patterns", "Twenty columns are far too few", "Cross-validation used too many folds"], ["test", "choos|chose|select|pick"]),
    Q("What question should you ask of every column in data over time?", "When did I know this value?", ["When was this value known?", "How large is this value?", "How often does it change?", "Who typed it in?"], ["when|known"]),
    Q("A patient number predicts cancer. What's the likely reason?", "The data was put together from different places with different numbers.", ["Data was merged from different places", "Numbers are given out by severity", "The model has too many weights", "Cancer patients come back more often"], ["different|merged|source|places"]),
    Q("How can you check whether a language model knows a test by heart?", "Write new questions of the same kind and compare the scores.", ["Compare with newly written questions", "Ask the model if it has seen the test", "Repeat the same test several times", "Lower the temperature to zero"], ["new"]),
    Q("Your first model reaches 98% on a hard problem. What do you do first?", "Look for a leak, starting with the most important column.", ["Look for a leak", "Put it into use straight away", "Train a larger model", "Collect more data"], ["leak"])],
  scenarios: [
    { q: "Your model predicts with 97% accuracy which customers will cancel. The most important column is “last contact with support: reason code 14”. What do you do?",
      points: [P("Find out what code 14 means", "code 14", "what it means"), P("It may be set when someone cancels", "cancel", "after"), P("Use only what's known before the forecast date", "known before", "before the", "at that time"), P("Measure again and expect less", "again", "lower", "drop")],
      model: "I'd ask support what code 14 means. My guess is “customer has cancelled”. Then the model isn't predicting a cancellation, it's reading about it. I'd choose a date for the forecast, for instance the 1st of the month, and build every column from only what was known before that day. The code then drops out by itself, along with others I haven't noticed yet. After that I'd measure again and expect a much lower score. If it's 75%, but four weeks in advance, that's worth far more than 97% on the day itself." },
    { q: "A vendor shows you a model that “detects fake invoices with 99.5% accuracy, tested on 20,000 invoices”. What do you ask?",
      points: [P("How were training and test separated: by supplier and date?", "supplier", "date", "separated"), P("What did the fakes look like, and who made them?", "fakes", "made", "where do"), P("How common are fakes? 99.5% may be the baseline", "how many", "never", "share of"), P("Test on our own past invoices", "our own", "our invoices")],
      model: "First: where do the fakes come from? If the vendor made them, all with the same program, the model may just recognise that program. Second: how were training and test separated? If invoices from the same supplier or the same series are on both sides, it only has to remember. Third: how many of the 20,000 were fake? If it was 100, then a model that never raises an alarm has 99.5% too. So I want precision and recall. Finally, I'd suggest a trial with our own invoices from last year, including the 30 fakes we know about, and only we know which ones they are." }]
});
