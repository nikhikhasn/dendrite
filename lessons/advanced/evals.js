/* Optional posts on each subtopic of the Evals lesson. */
POST("evals", 0, {
  id: "error-analysis", title: "Error analysis: reading outputs before measuring", short: "Error analysis", rel: ["debugging-rag"],
  subs: ["Open notes", "Grouping failures", "Counting", "First failure in a chain", "Criteria drift", "When to stop reading"],
  summary: "Read real outputs, note what is wrong in your own words, group the notes and count them. The biggest groups tell you what to fix and what to measure.",
  intro: "A team has a dashboard with eight scores: helpfulness, relevance, coherence and so on. All are green. Customers are still leaving. Nobody has read a conversation in weeks. Error analysis is the unglamorous cure, and most people who build AI products for a living will tell you it's the most useful hour of their week.",
  sections: [
    { h: "Step one: open notes", p: [
      "Take 50 to 100 real conversations. If you can, mix them: some at random, some with complaints, some that were very long. Read each one from top to bottom. When something is wrong, write one plain sentence about it: “offered a tour on a Sunday, but we're closed on Sundays”.",
      "Don't start with a list of categories. If you do, you'll find what's on your list and miss the rest. One person who knows the subject should do this, not a committee."] },
    { h: "Step two: group and count", p: [
      "Now sort the notes into piles that share a cause, and give each pile a name. A language model can suggest a first grouping, but check it yourself. Then count.",
      "The counts nearly always surprise. A few piles hold most of the trouble, and the problem everybody argues about turns out to be rare."],
      c: `from collections import Counter

notes = ["wrong date"] * 21 + ["no handover to a person"] * 12 + ["ignored second question"] * 9 \\
      + ["too long"] * 5 + ["wrong tone"] * 3
total, running = len(notes), 0
for name, n in Counter(notes).most_common():
    running += n
    print(f"{name:26} {n:3}  {n / total:4.0%}  running total {running / total:4.0%}")` },
    { h: "A worked example", p: [
      "Those are the notes from 100 conversations, 50 of which had a problem. Wrong dates make up 21 of the 50, so **42%**. Add missing handovers and you're at 66%. Add ignored questions and you're at 84%.",
      "The tone, which the marketing team brings up in every meeting, is 6%. You now know the order of work: dates first. And you know which check to write first: does the date in the booking match the date the customer asked for? That's a rule, so code can check it."] },
    { h: "In a chain, note the first failure", p: [
      "Agents and RAG systems take several steps, and one early mistake drags others behind it. The agent looks up the wrong customer, so the address is wrong, so the letter is wrong. That's one failure and not three.",
      "Write down only the **first** thing that went wrong. If you fix that, the later ones often disappear. If you count them all, the end of the chain looks much worse than it is."] },
    { h: "Your standards will move, and that's fine", p: [
      "After 30 conversations you'll notice something you let pass in the first ten. Researchers call this **criteria drift**. People need to see outputs to find out what they want from them, so nobody can write the full list of criteria in advance.",
      "So go back over the early ones once your groups are stable. And stop reading when about 20 conversations in a row bring no new kind of failure. You've seen what there is to see for now."] },
    { h: "What people get wrong", p: [
      "**“We'll have a model do the reading.”** A model can help to sort. But if it reads instead of you, you never learn what your product does, and it misses mistakes that need your knowledge.",
      "**“Let's start with standard metrics.”** A ready-made “helpfulness” score measures nobody's actual problem. It's comfortable because it gives a number.",
      "**“We did that at launch.”** Users change, models change and so do failures. Do a small round every week or two, and a large one after each big change."] },
    { h: "When this matters in your work", p: [
      "It's the first thing to do when someone says “the AI isn't good enough” and can't say what that means. After an afternoon you have a ranked list with numbers.",
      "In an interview, when asked how you would improve an AI product, start here. “I'd read a hundred outputs and count the failures” is a stronger answer than any tool or framework."] }],
  uses: [
    { h: "A roadmap from evidence", p: "The counts settle arguments about what to build next." },
    { h: "Choosing metrics", p: "Each large pile becomes one check in the eval set. Small piles can wait." }],
  cases: [C("NurtureBoss", "NurtureBoss makes an AI assistant for companies that rent out apartments. Its team built a simple page for reading conversations and writing notes. Three kinds of problem made up over 60% of all failures. One finding stood out: when a tenant asked for a date such as “two weeks from now”, the assistant got it wrong 66% of the time. After focused work on that single problem, date handling went from 33% right to 95%.", "https://hamel.dev/blog/posts/field-guide/", "Hamel Husain: A Field Guide to Rapidly Improving AI Products")],
  research: [
    L("Who Validates the Validators?", "https://arxiv.org/abs/2404.12272", "Named criteria drift: people need outputs to define their criteria, and need criteria to grade outputs."),
    L("Why Do Multi-Agent LLM Systems Fail?", "https://arxiv.org/abs/2503.13657", "Error analysis at scale. 150 runs read closely gave 14 failure types, later applied to more than 1,600."),
    L("RAGChecker", "https://arxiv.org/abs/2408.08067", "Breaks the failures of RAG systems down by the part that caused them."),
    L("Holistic Evaluation of Language Models (HELM)", "https://arxiv.org/abs/2211.09110", "The opposite approach: many general measures over many tasks. Useful for models, less so for your product.")],
  links: [L("Your AI Product Needs Evals", "https://hamel.dev/blog/posts/evals/", "How reading outputs turns into tests.")],
  cards: [
    Q("Why write free notes first and not use a fixed list of categories?", "A fixed list makes you find only what's on it, and you miss the failures you didn't expect.", ["A list hides the failures you didn't expect", "A list is slower to fill in than free text", "A list can't be read by a language model", "A list makes each failure count twice"], ["miss|expect|hide|new|surpris|only"]),
    Q("An agent makes three mistakes in a row, each caused by the one before. What do you record?", "Only the first failure, because fixing it often removes the rest.", ["The first failure only", "The last failure only", "All three failures", "The most expensive one"], ["first|earliest|root"]),
    Q("What is criteria drift?", "Your idea of a good answer changes as you read more outputs.", ["Your standards change as you read outputs", "The model gets worse as traffic grows", "Two reviewers slowly start to agree", "Test questions leak into training data"], ["standard|criteria|idea|change"]),
    Q("When can you stop reading in a round of error analysis?", "When a run of about 20 conversations shows no new kind of failure.", ["When about 20 in a row show no new kind of failure", "When half of all conversations have been read", "When every failure found so far has been repaired", "When two people have read the same conversation"], ["new|no more|repeat|same"]),
    Q("Out of 50 failures, 21 are dates, 12 handovers and 9 ignored questions. What share do these three cover?", "42 of 50, so 84%.", ["84%", "42%", "66%", "21%"], ["84|42 of 50"]),
    Q("What should a language model NOT do for you in error analysis?", "Read the outputs instead of you. It may help to sort your notes.", ["Read the outputs in your place", "Suggest a grouping of your notes", "Count the notes in each group", "Suggest names for the groups"], ["read|replace|instead"])],
  scenarios: [
    { q: "You join a team whose support assistant has a “quality score” of 4.3 out of 5 from an automatic judge. Even so, complaints have doubled. The manager asks you which metric to add. What do you suggest?",
      points: [P("Don't add a metric yet: read real conversations first", "read", "look at"), P("Include the ones that led to complaints", "complain", "complaint"), P("Note failures in plain words, group and count them", "group", "count", "categor"), P("Turn the largest groups into specific checks", "check", "test", "metric")],
      model: "I wouldn't add one yet. The score has already shown that it doesn't see the problem. I'd read about 100 conversations this week, half at random and half that ended in complaints, and write down in plain words what went wrong. Then I'd group and count the notes. The two or three largest groups become specific checks, in code where possible. After that we can decide whether the old score is worth keeping at all." },
    { q: "Your colleague had a language model read 1,000 transcripts and report the main failures. The top item is “responses could be more empathetic”. The engineers want to start on it. What do you say?",
      points: [P("The finding is vague and may reflect the model, not the users", "vague", "generic", "general"), P("Someone who knows the subject must read a sample", "read", "expert", "myself", "ourselves"), P("Compare your notes with the model's grouping", "compare", "against"), P("Fix by count and harm, not by what sounds nice", "count", "harm", "often", "cost")],
      model: "I'd wait. The finding is vague, and it's the kind of thing a model says about almost any conversation. It can't know that a quoted price was wrong. I'd ask someone from support to read 60 of the transcripts with me and write specific notes. Then we compare them with the model's list. If empathy really comes up often, fine. But I'd expect concrete errors at the top, and I'd order the work by how often each one happens and how much harm it does." }]
});
POST("evals", 1, {
  id: "judge-graders", title: "Choosing a grader: code, model or person", short: "Three graders", rel: ["rag-metrics"],
  subs: ["Code first", "Split a fuzzy question", "Binary or scale", "Outcome or path", "Cost per run", "Broken graders"],
  summary: "Let code check whatever can be written as a rule, let a model judge what can't, and let people check the model. Many fuzzy questions split into several exact ones.",
  intro: "“Was this answer good?” is a question for a person with time. You have 2,000 answers and a release this afternoon. The skill lies in turning that one large question into small ones, and giving each to the cheapest grader that can answer it reliably.",
  sections: [
    { h: "Three graders, three prices", p: [
      "**Code** is nearly free, gives the same result each time and can run on every change. But it's strict: if the right answer is “12 May” and the output says “May 12”, a simple comparison fails it.",
      "**A model as judge** understands meaning and copes with free text. It costs money, varies a little between runs, and has to be checked itself.",
      "**People** set the standard. They're slow and expensive, so use them where they count most: to define what good means, and to check the model judge."] },
    { h: "Split the fuzzy question", p: [
      "Take a summary of a doctor's appointment. “Is it good?” sounds like a job for a person. Look closer. Does it contain every medicine that was mentioned? Is each dose the same as in the notes? Is it under 200 words? Does it use words a patient understands?",
      "The first three can be checked by code, or nearly so. Only the last one needs judgement. This is typical: once split up, more than half of a fuzzy question is often exact."],
      c: `import re

def grade(summary, notes_doses, max_words=200):
    """Exact checks first. Only what is left goes to a judge."""
    found = set(re.findall(r"\\d+ ?mg", summary))
    return {
        "all doses present": notes_doses <= found,
        "no invented doses": found <= notes_doses,
        "short enough": len(summary.split()) <= max_words,
    }

s = "Take 20 mg in the morning. Stop the 5 mg tablet and come back in two weeks."
print(grade(s, {"20 mg", "50 mg"}))` },
    { h: "Pass or fail, or a scale?", p: [
      "It's tempting to ask a judge for a score from 1 to 10. But what is the difference between a 6 and a 7? Two people will disagree, and so will the same model on two days.",
      "A pass or fail question forces you to say where the line is. If you need more detail, ask more questions instead of using finer scores. Ten yes-or-no items give a score out of 10 where each point means something. Large health and legal benchmarks now work this way, with a list of criteria written by experts for each question."] },
    { h: "Grade the result before the path", p: [
      "For an agent, first ask whether the job is done. Is the booking in the database? Do the tests pass? These are checks on the state of the world, and code can do them.",
      "Only then look at the path. Don't require one exact sequence of steps, because a good agent may find another. Check the things that must never happen, such as a payment without a confirmation."] },
    { h: "A worked example: what a run costs", p: [
      "You have 500 test cases and run them 20 times a week. A person takes 2 minutes a case: that's 333 hours a week, so it won't happen. A judge that reads 2,000 tokens a case at $3 per million costs 0.6 cents a case, $3 a run and **$60 a week**.",
      "Code costs practically nothing. So: code on every change, the judge on every release candidate or each night, and a person on 50 cases a month. That last part takes under two hours."] },
    { h: "What people get wrong", p: [
      "**“A model judge is always the modern choice.”** If a rule can decide it, the rule is cheaper, faster and right every time.",
      "**“The model failed the test.”** Sometimes the test failed the model. In one published example, a model's score on a benchmark rose from 42% to 95%, mostly by repairing the grading. When a case fails, read the output before you believe the grader.",
      "**“One judge prompt for everything.”** A judge with six criteria at once mixes them up. Give each criterion its own call, or at least its own answer."] },
    { h: "When this matters in your work", p: [
      "When you design an eval, write the criteria in a table with one column: code, model or person? If the column says “model” everywhere, go back and split.",
      "In an interview, show the order: rules first, then a narrow judge, then people to check the judge. And mention that you'd read failures by hand to catch a broken grader."] }],
  uses: [
    { h: "Checks on every change", p: "Fast code checks run with each edit to a prompt, just like unit tests." },
    { h: "Generated documents", p: "Numbers, names and dates are compared by code with the source. A judge looks at clarity." }],
  cases: [C("Descript and Bolt", "Descript's agent edits videos. Its team grades three things: don't break anything, do what I asked, and do it well. It started with grading by hand and moved to model judges, with criteria from the product team and regular checks against people. Bolt, which builds web apps from a description, mixes graders: automatic code analysis, a browser agent that tries out the finished app, and model judges for whether instructions were followed.", "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents", "Anthropic: Demystifying evals for AI agents")],
  research: [
    L("G-Eval", "https://arxiv.org/abs/2303.16634", "An early, much copied recipe: the judge writes out its steps first, then scores."),
    L("Prometheus", "https://arxiv.org/abs/2310.08491", "An open model trained only to judge, using a rubric you supply."),
    L("Judging LLM-as-a-Judge", "https://arxiv.org/abs/2306.05685", "The paper that made model judges respectable, and listed their faults."),
    L("LLMs instead of Human Judges?", "https://arxiv.org/abs/2406.18403", "Tested over 20 tasks. How well models match people varies greatly from task to task."),
    L("SWE-bench", "https://arxiv.org/abs/2310.06770", "Grading by outcome: the fix counts if the project's tests pass.")],
  links: [L("Creating an LLM judge that drives business results", "https://hamel.dev/blog/posts/llm-judge/", "Makes the case for pass or fail with a written reason.")],
  cards: [
    Q("Which grader should you try first for any criterion?", "Code. If a rule can decide it, code is cheaper and exact.", ["Code, if a rule can decide it", "A model, since it handles any text", "A person, since they set the standard", "A vote between several models"], ["code|rule|program"]),
    Q("Why prefer pass or fail over a score from 1 to 10?", "It forces a clear line, so graders agree. The difference between a 6 and a 7 is undefined.", ["It forces a clear line that graders agree on", "It uses fewer tokens in the judge's answer", "It hides small differences from the team", "It lets you compute an average more easily"], ["line|clear|agree|defin|consistent"]),
    Q("How do you get more detail without a finer scale?", "Ask more yes-or-no questions, one per criterion.", ["Ask more yes-or-no questions", "Ask the same question more often", "Ask a larger model the same question", "Ask for decimals in the score"], ["more|several|split|criteri"]),
    Q("What should you grade first for an agent?", "The result: whether the job is really done in the end state.", ["Whether the end state is right", "Whether each step was the expected one", "Whether it used few enough tokens", "Whether its messages were polite"], ["end|result|outcome|state|done"]),
    Q("A judge reads 2,000 tokens for each of 500 cases at $3 per million. What does one run cost?", "1 million tokens, so $3.", ["$3", "$0.30", "$30", "$0.60"], ["3|three"]),
    Q("A case fails. What should you check before blaming the model?", "Read the output: the grader itself may be wrong.", ["Whether the grader itself is wrong", "Whether the temperature was zero", "Whether the prompt was long enough", "Whether other models fail it too"], ["grader|test|check|output|judge"])],
  scenarios: [
    { q: "A legal tech company generates rental contracts from a form. The boss wants “an AI judge that scores contract quality from 1 to 100”. Design something better.",
      points: [P("Compare names, dates and amounts with the form in code", "code", "rule", "compare"), P("Check that required clauses are present", "clause", "required", "mandatory"), P("Use a judge only for narrow pass or fail questions", "pass", "fail", "judge", "narrow"), P("A lawyer defines the criteria and checks a sample", "lawyer", "expert", "person")],
      model: "A score of 73 wouldn't tell anyone what to fix. I'd start with code: every name, date and amount in the contract must match the form, and all mandatory clauses must be there. These catch the costliest mistakes for free. A model judge then gets two or three narrow pass or fail questions, such as whether any two clauses contradict each other. A lawyer writes those criteria and reviews about 30 contracts a month, so that we notice when the judge is off." },
    { q: "Your agent's success rate falls from 78% to 61% overnight. Nobody changed the prompt or the model. What do you do first?",
      points: [P("Read failed runs before drawing conclusions", "read", "look at"), P("Suspect the grader or the test environment", "grader", "environment", "test itself"), P("Check for dates, services or data that changed", "date", "service", "data", "expired"), P("Repair and rerun before reporting a drop", "rerun", "run again", "repair", "fix")],
      model: "A drop like that without a change of ours makes me suspect the test itself. I'd read ten of the runs that used to pass and now fail. Maybe a test account expired, a date in the cases has passed, or an outside service was down. If the agent's work looks right and the grader rejects it, I'd repair the grader and run again. I'd only report a real drop once the failures I read are really the agent's." }]
});
POST("evals", 2, {
  id: "judge-biases", title: "The biases of a model judge", short: "Judge biases", rel: ["order-swapping"],
  subs: ["Length", "Own style", "Position", "Authority and tone", "Testing for a bias", "Counting only equals"],
  summary: "Model judges prefer longer answers, answers in their own style and answers in a certain position. You can't talk them out of it, but you can measure it and design around it.",
  intro: "Your new prompt wins 68% of comparisons against the old one. Before the cake arrives, one question: are the new answers longer? If they are, you may have measured nothing more than your judge's taste for long answers.",
  sections: [
    { h: "Longer looks better", p: [
      "The best-known fault is **verbosity bias**. Judges tend to prefer the longer answer, even when the extra text adds nothing. People have this tendency too, which is where the judges learned it.",
      "It matters because length is so easy to change by accident. Add “explain your reasoning” to a prompt and every answer grows. The score rises, and customers now have twice as much to read."] },
    { h: "Fond of its own family", p: [
      "Models also rate their own texts higher than others do. Researchers found that this goes together with recognition: the better a model can tell its own writing apart, the more it favours it. This is **self-preference**.",
      "So if you compare model A with model B, don't let A be the judge. Take a third model from another maker. If that isn't possible, use two judges from different makers and look at where they disagree."] },
    { h: "Smaller tricks that work", p: [
      "Judges are swayed by several other things. An answer that sounds certain does better than one that admits doubt. A made-up reference (“according to a 2023 study”) lends weight. Lists and bold text make an answer look organised. One study counted twelve such biases and found traces of them even in strong models.",
      "And then there's **position**: in a comparison, being shown first or second can decide the result. That one has a neat cure, and its own lesson."] },
    { h: "A worked example: take length out", p: [
      "You compare 200 pairs. The new prompt wins 136 of them, **68%**. But the new answers have 210 words on average and the old ones 120.",
      "Now look only at pairs of similar length, say within 10%. There are 60. The new prompt wins 31 of those, or 52%. That's a coin toss. In the other 140 pairs it wins 105, or 75%. Nearly the whole victory came from length."],
      c: `# (words in old answer, words in new answer, did the judge prefer the new one?)
pairs = [(120, 210, True)] * 105 + [(120, 210, False)] * 35 + [(150, 155, True)] * 31 + [(150, 155, False)] * 29

def win_rate(rows):
    return sum(won for *_, won in rows) / len(rows)

similar = [p for p in pairs if abs(p[1] - p[0]) / p[0] <= 0.10]
print(f"all pairs      {win_rate(pairs):.0%} of {len(pairs)}")
print(f"similar length {win_rate(similar):.0%} of {len(similar)}")` },
    { h: "Test your judge with a trap", p: [
      "You can measure each bias yourself. Take 50 answers and change **only** the thing you're testing. For length, add a paragraph that repeats what was already said. For authority, add an invented source. For tone, make it sound surer.",
      "An unbiased judge should rate the padded version the same or worse. If it prefers it in 35 of 50 cases, you know how large the problem is. That takes an hour, and you only repeat it when you change the judge."] },
    { h: "What people get wrong", p: [
      "**“I told the judge to ignore length.”** Do it, it helps a little. But don't rely on it. Test again with padded answers and see.",
      "**“A stronger model has no biases.”** They're smaller, not gone. And stronger models are better at recognising their own style.",
      "**“People are neutral.”** They aren't. On a public leaderboard where people vote, long answers with neat formatting also won more often, until this was corrected in the statistics."] },
    { h: "When this matters in your work", p: [
      "It matters most in side-by-side comparisons of prompts or models, where everyone wants a winner. Report the average length of both sides next to the win rate, always. It's one line, and it prevents the commonest mistake.",
      "Narrow questions help too. “Is every claim supported by the source?” leaves less room for taste than “Which answer is better?”"] }],
  uses: [
    { h: "Choosing between models", p: "Use a judge from a third maker and show the answer lengths beside the result." },
    { h: "Prompt changes", p: "Check pairs of similar length before you celebrate a higher score." }],
  cases: [C("Chatbot Arena (LMSYS)", "On this public ranking, people vote for the better of two anonymous answers. In 2024 its makers asked how much of a win was style. They added answer length, headings, bold text and lists to their statistics. Length turned out to be the strongest factor. With style removed, some small, chatty models fell a long way: Grok-2 mini went from 6th to 18th place, GPT-4o mini from 6th to 11th. Claude 3 Opus rose from 16th to 10th.", "https://lmsys.org/blog/2024-08-28-style-control/", "LMSYS: Does style matter?")],
  research: [
    L("LLM Evaluators Recognize and Favor Their Own Generations", "https://arxiv.org/abs/2404.13076", "Links a model's ability to spot its own text to how much it favours it."),
    L("Length-Controlled AlpacaEval", "https://arxiv.org/abs/2404.04475", "Uses simple statistics to take the effect of length out of a popular benchmark."),
    L("Justice or Prejudice?", "https://arxiv.org/abs/2410.02736", "Defines 12 biases and an automatic way to test a judge for each."),
    L("Humans or LLMs as the Judge?", "https://arxiv.org/abs/2402.10669", "Compares the weak spots of people and models as judges."),
    L("Judging LLM-as-a-Judge", "https://arxiv.org/abs/2306.05685", "Where position, verbosity and self-enhancement bias were first measured together.")],
  links: [],
  cards: [
    Q("A new prompt wins 68% of comparisons. What do you check first?", "Whether its answers are simply longer than the old ones.", ["Whether its answers are longer", "Whether its answers are polite", "Whether it cost more to write", "Whether the judge was asked twice"], ["long|length|word"]),
    Q("Why shouldn't model A judge a contest between A and B?", "Judges favour their own style, a bias called self-preference.", ["It tends to favour its own style", "It tends to favour the unknown one", "It can't read text by other models", "It would need twice the tokens"], ["own|self|prefer|favour|favor"]),
    Q("How do you test a judge for length bias?", "Pad answers with text that adds nothing and see if the judge prefers the padded version.", ["Pad answers with empty text and compare the scores", "Ask the judge whether it prefers long answers", "Give it only short answers for a week", "Compare its scores with a public benchmark"], ["pad|add|longer|repeat"]),
    Q("In 60 pairs of equal length the new prompt wins 31, but over all pairs 68%. What do you conclude?", "Most of the win came from length, because at equal length it's a coin toss.", ["The win came mostly from length", "The new prompt is clearly better", "The judge prefers short answers", "The 60 pairs must be mislabelled"], ["length|long"]),
    Q("Does telling the judge to ignore length solve the problem?", "It helps a little but doesn't solve it, so measure again.", ["It helps a little, so measure again", "Yes, if it stands at the end", "Yes, for models that can reason", "No, it always makes it worse"], ["little|partly|some|not|measure"]),
    Q("Are human voters free of these biases?", "No. People also prefer longer, neatly formatted answers.", ["No, they also prefer long, neat answers", "Yes, which is why they are the standard", "Yes, once there are enough voters", "No, but they prefer the shortest one"], ["no|also|too"])],
  scenarios: [
    { q: "A bank compares two models for customer letters. GPT-based model A and Claude-based model B are judged by another Claude model. B wins 61% to 39%. The bank asks if that's enough to decide. What do you answer?",
      points: [P("The judge is from the same family as B: self-preference", "same family", "own style", "self-preference", "favour"), P("Repeat with a judge from another maker, or two", "another", "third", "different maker"), P("Check lengths and swap the order", "length", "order"), P("Have people from the bank judge a sample", "people", "staff", "human")],
      model: "Not yet. The judge comes from the same family as model B, and judges tend to favour text in their own style. I'd repeat the comparison with a judge from another maker, and show every pair in both orders. I'd compare the average length of the letters as well. Then I'd ask three people from the bank's letter team to judge 50 pairs without knowing which is which. If B still wins with them, that's a reason to choose it." },
    { q: "Since last month, your team tunes its assistant to raise a judge's score. It went from 71 to 86. Customers now say that the answers are “long and full of themselves”. Explain what happened and what you change.",
      points: [P("The team optimised for the judge's biases", "bias", "taste", "judge likes"), P("Length and confident tone raise scores without adding quality", "length", "longer", "confident"), P("Add a check on length and use narrow questions", "word limit", "length check", "narrow", "specific"), P("Compare the judge with real people again", "people", "human", "customer")],
      model: "We trained the assistant to please the judge, and the judge has a taste for long, confident answers. So we got more of both. I'd first look at how length moved together with the score over the month. Then I'd replace the general score with a few specific pass or fail questions, plus a word limit checked by code. Finally I'd have people label 100 answers and see how well the judge agrees with them. The real test is whether customers get their problem solved." }]
});
POST("evals", 3, {
  id: "validating-a-judge", title: "Checking a judge against people", short: "Validating a judge", rel: ["judge-graders"],
  subs: ["Labelling a set", "Two hit rates", "Beyond agreement", "Hidden test cases", "Correcting the score", "When to check again"],
  summary: "Label a set by hand, and measure separately how many good and how many bad answers the judge recognises. With those two numbers you can even correct its score.",
  intro: "Your judge says that 78% of answers are fine. How do you know? A judge is a model too, and it makes mistakes like any other. Without a check you've swapped one thing you don't trust, the assistant, for another. The check takes about a day and isn't difficult.",
  sections: [
    { h: "Build a set of labels", p: [
      "Take 100 to 200 real outputs and have one or two people who know the subject mark each one pass or fail, with a reason. Make sure there are enough failures. If only 5% of your outputs are bad, 100 random ones give you 5 bad ones, which is too few to learn anything. Collect more on purpose, 30 at least.",
      "Let two people label the same 50. If they often disagree with each other, the question is unclear, and no judge can answer it. Sharpen the question first."] },
    { h: "Two numbers, not one", p: [
      "Now run the judge on the same outputs and compare. The simple rate of agreement misleads, because a judge that waves everything through looks good when most outputs are good. So ask two separate questions.",
      "Of the answers people **passed**, how many did the judge pass? Of the answers people **failed**, how many did it fail? The second is usually the weak one, and it's the one you need the judge for."],
      c: `# rows: what people said, what the judge said
data = [("pass", "pass")] * 66 + [("pass", "fail")] * 4 + [("fail", "fail")] * 18 + [("fail", "pass")] * 12

def rate(label):
    rows = [judge for human, judge in data if human == label]
    return rows.count(label) / len(rows)

good, bad = rate("pass"), rate("fail")
agree = sum(h == j for h, j in data) / len(data)
print(f"agreement {agree:.0%}, recognises good {good:.0%}, recognises bad {bad:.0%}")

seen = 0.785                     # pass rate the judge reports on new outputs
print(f"corrected pass rate {(seen + 0.60 - 1) / (0.95 + 0.60 - 1):.0%}")` },
    { h: "A worked example", p: [
      "People passed 70 of 100 answers and failed 30. The judge passed 66 of the 70, which is 94%. It caught only 18 of the 30 bad ones, which is **60%**. Agreement is 84%, and that sounds fine until you see that 4 in 10 bad answers get through.",
      "What now? Read the 12 it missed. Often they share a cause, such as a wrong price that the judge couldn't know was wrong. Then give the judge the price list, or add two of those cases to its prompt as examples, and measure again."] },
    { h: "Keep some cases hidden", p: [
      "If you improve the judge's prompt on the same 100 cases, it will soon be perfect on those and no better elsewhere. So split the set in three: a few cases as examples in the prompt, about 40% to work on, and the rest hidden until the end.",
      "Look at the hidden ones only when you think you're done. The number you get there is the one you report."] },
    { h: "Correct the score for known mistakes", p: [
      "If you know how often the judge errs, you can work backwards. Say it recognises 95% of good answers and 60% of bad ones, and reports a pass rate of 78.5%. Some of those passes are bad answers that slipped through. The true rate is (0.785 + 0.60 − 1) ÷ (0.95 + 0.60 − 1) = 0.385 ÷ 0.55 = **70%**.",
      "That's 8.5 points lower than the dashboard says. The formula is about 50 years old and comes from medicine, where tests for illness have the same problem. It only works well if the two rates are measured on enough cases."] },
    { h: "What people get wrong", p: [
      "**“90% agreement, so it's reliable.”** If 90% of answers are good, a judge that always says “pass” gets that too.",
      "**“We'll use the judge to label the test set.”** Then you're checking the judge against itself.",
      "**“We validated it in spring.”** The judge model gets updated, your product changes, and new kinds of answers appear. Repeat a small check each month and a full one whenever you change the judge."] },
    { h: "When this matters in your work", p: [
      "Whenever someone makes a decision based on a judge's score, ask for its two hit rates. If nobody knows them, that's your first task.",
      "In an interview, explain why agreement alone isn't enough and give the example of the lazy judge. It shows you understand the numbers behind the tool."] }],
  uses: [
    { h: "Release decisions", p: "A judge may only block a release once its two hit rates are known and good enough." },
    { h: "Watching live traffic", p: "The judge scores thousands of answers a day. People recheck a small random sample." }],
  cases: [C("Dropbox", "Dropbox Dash uses a model to judge how relevant a document is to a search. To check it, people rate the same pairs from 1 to 5, and the team measures the gap on a scale where 0 is perfect agreement. They then improved the judge's prompt automatically against those human ratings. For a cheaper model the gap fell from 8.83 to 4.86, or 45%. Because it costs less, they can now label 10 to 100 times more data for the same money.", "https://dropbox.tech/machine-learning/optimizing-dropbox-dash-relevance-judge-with-dspy", "Dropbox: How we optimized Dash's relevance judge")],
  bench: { p: "There are tests for judges as well.", rows: [M("JudgeBench", "Whether a judge picks the objectively right answer from two on hard questions", "Useful for choosing a judge model. Doesn't replace your own labels", "https://arxiv.org/abs/2410.12784")] },
  research: [
    L("How to Correctly Report LLM-as-a-Judge Evaluations", "https://arxiv.org/abs/2511.21140", "Shows how to correct a judge's score for its error rates and add honest error bars."),
    L("JudgeBench", "https://arxiv.org/abs/2410.12784", "On hard questions, many strong judges did only slightly better than chance."),
    L("Replacing Judges with Juries", "https://arxiv.org/abs/2404.18796", "A panel of small models from different makers beat one large judge and cost much less."),
    L("Who Validates the Validators?", "https://arxiv.org/abs/2404.12272", "On the loop between grading outputs and finding out what you want.")],
  links: [L("Creating an LLM judge that drives business results", "https://hamel.dev/blog/posts/llm-judge/", "A step-by-step account with a single expert as the reference.")],
  cards: [
    Q("Which two rates describe a judge?", "How many good answers it passes, and how many bad answers it fails.", ["Share of good ones passed and of bad ones failed", "Agreement with people and with other judges", "Average score and its spread over ten runs", "Cost per verdict and time per verdict"], ["good|pass", "bad|fail"]),
    Q("People failed 30 answers. The judge failed 18 of those. What's its rate for bad answers?", "18 of 30, so 60%.", ["60%", "18%", "40%", "84%"], ["60|18 of 30"]),
    Q("Why collect extra failures for the label set?", "A random sample holds too few failures to measure how well the judge catches them.", ["A random sample has too few failures to measure on", "A judge can only learn from failures", "Failures are cheaper to label than passes", "Failures make the agreement rate look higher"], ["few|enough|rare|measure"]),
    Q("Two experts label the same cases and often disagree. What do you do?", "Sharpen the question first, because no judge can answer an unclear one.", ["Sharpen the question before anything else", "Use the average of the two as the label", "Let the model judge break the tie", "Drop the cases where they disagree"], ["question|sharp|criteri|unclear|defin"]),
    Q("Why keep some labelled cases hidden while you improve the judge's prompt?", "Otherwise you tune the prompt to those cases and overrate the judge.", ["Or you tune it to those cases and overrate it", "Or the experts start to change their labels", "Or the model provider can train on them", "Or the prompt grows beyond the context"], ["tune|overfit|overrate|fit|new"]),
    Q("A judge catches few bad answers. Is the pass rate it reports too high or too low?", "Too high, because bad answers that slip through count as passes.", ["Too high", "Too low", "Exactly right", "Impossible to say"], ["high|over"])],
  scenarios: [
    { q: "A telecom company's dashboard shows 93% “correct answers”, scored by a model judge. A board member asks you how far this can be trusted. Nobody ever checked the judge. What do you do in the next two weeks?",
      points: [P("Have experts label a set that includes enough failures", "label", "expert", "support staff"), P("Measure hit rates separately for good and bad answers", "bad", "separately", "two rates", "caught"), P("Correct the reported rate, or give a range", "correct", "range", "true rate"), P("Improve the judge on part of the set and test on the rest", "hidden", "rest", "held")],
      model: "Honest answer today: we don't know. I'd have two experienced support agents label 200 answers, with at least 40 failures that I'd collect from complaints. Then I'd measure separately how many good answers and how many bad ones the judge recognises. With those two rates I can correct the 93% and give the board a range. If it misses many bad answers, I'd improve its prompt on half of the set and test it on the hidden half." },
    { q: "Your judge agrees with experts in 91% of cases. A colleague wants to let it block releases on its own. In your data, 92% of answers are good. What's your view?",
      points: [P("Always saying pass would already score 92%", "always", "lazy", "92"), P("Ask how many of the bad ones it catches", "catch", "bad ones", "bad answers"), P("Collect more failures to measure that", "more failures", "collect", "more bad"), P("Until then, let people decide in unclear cases", "person", "people", "human")],
      model: "91% is less than it seems. A judge that always says “pass” would reach 92% on this data. What counts is how many of the bad answers it catches, and with 8 bad ones in 100 we can hardly measure that. I'd collect more failures, at least 40, and look at both rates. Until we know them, the judge can raise a flag, but a person decides whether to stop the release." }]
});
POST("evals", 4, {
  id: "margin-of-error", title: "Margin of error: is it better or just luck?", short: "Margin of error", rel: ["order-swapping"],
  subs: ["Where noise comes from", "Rule of thumb", "Same cases, both versions", "How many cases", "Repeated runs", "Many comparisons"],
  summary: "A score on a sample is an estimate. With 100 cases the uncertainty is about ±8 to 10 points. Comparing versions on the same cases shrinks it a lot, for free.",
  intro: "Toss a coin ten times and you may well get seven heads. Nobody would call the coin special. But when a prompt scores 7 out of 10 and the old one 5 out of 10, people put it live. A bit of school statistics saves you from this, and you can do it in your head.",
  sections: [
    { h: "Your test set is a sample", p: [
      "You want to know how well the assistant does on **all** the questions users might ask. You tested it on some. Another 100 questions would have given a slightly different score, even with nothing else changed. This spread is the margin of error.",
      "There's a second source: the model itself. Run the same case twice and it may pass once and fail once. And the setup adds noise of its own, for instance when a slow server makes an agent run out of time."] },
    { h: "A rule of thumb", p: [
      "For a pass rate, the 95% margin is about **1 ÷ √n** at worst. With 100 cases that's ±10 points, with 400 ±5, with 1,000 ±3. For rates near 80% it's a little smaller.",
      "Note the square root. To halve the margin, you need **four times** as many cases. That's why nobody proves a one-point improvement with a test set written by hand."] },
    { h: "Compare on the same cases", p: [
      "Here's the free gift. If both versions answer the same questions, then the hard questions are hard for both, and that part of the noise cancels out. You only have to look at the cases where the two **differ**.",
      "Out of 200 cases, the new version repairs 14 that used to fail and breaks 6 that used to pass. The other 180 tell you nothing about the difference. So the question becomes: could 14 against 6 be luck?"],
      c: `from math import comb, sqrt

def margin(p, n):
    return 1.96 * sqrt(p * (1 - p) / n)

def luck(better, worse):
    """Chance of a split at least this uneven if the versions were equal."""
    n, k = better + worse, min(better, worse)
    return min(1, 2 * sum(comb(n, i) for i in range(k + 1)) / 2**n)

for n in (50, 200, 1000):
    print(f"{n:5} cases at 80%: +/- {margin(0.8, n):.1%}")
print(f"14 against 6:  {luck(14, 6):.0%}")
print(f"28 against 12: {luck(28, 12):.0%}")` },
    { h: "A worked example", p: [
      "The chance of a split like 14 to 6 between two equal versions is about **12%**. Interesting, but not proof. With twice the data and the same proportions, 28 to 12, it falls to about 2%. Now you can be fairly sure.",
      "Had you compared two separate sets of 200, the margin on the difference would have been about ±7.5 points. On the same cases it's about ±4.3. That's worth as much as tripling the test set."] },
    { h: "More runs or more cases?", p: [
      "If your system varies a lot between runs, run each case three to five times and use the average. That removes the model's own noise. It doesn't replace more cases: a hundred runs of ten questions still tell you only about ten questions.",
      "Cases that belong together count for less, too. Ten questions about the same document tend to pass or fail together. Treat them as a group and not as ten independent proofs."] },
    { h: "What people get wrong", p: [
      "**“We tried 20 prompts, and one is significantly better.”** With the usual 5% limit, one in 20 will look better by luck. Test the winner again on fresh cases.",
      "**“Not significant means no difference.”** It means you couldn't tell with this many cases. The effect may be real and small.",
      "**“Two points ahead on the leaderboard.”** Small gaps can come from the setup. On one agent benchmark, the hardware limits alone moved scores by 6 points."] },
    { h: "When this matters in your work", p: [
      "Before a test, decide which difference would change your decision. If only 5 points or more matter, 200 to 400 shared cases will do. If you'd switch for one point, you need live traffic and not a test set.",
      "And always write the number of cases beside a percentage. “84% (n = 50)” prevents many a bad meeting."] }],
  uses: [
    { h: "Comparing prompts", p: "Count the cases that changed in each direction. It's the quickest honest test there is." },
    { h: "Reading leaderboards", p: "Models within a few points of each other should be treated as equal until proven otherwise." }],
  cases: [C("Anthropic", "Anthropic ran the same model on Terminal-Bench 2.0 with different limits on memory and processor time. Between the tightest and the loosest setup the score differed by 6 percentage points, more than the gap between many models on the ranking. In the tight setup 5.8% of runs broke for technical reasons, against 0.5% without limits. Its advice is to be sceptical of leaderboard gaps below 3 points unless the setups are documented and match.", "https://www.anthropic.com/engineering/infrastructure-noise", "Anthropic: Quantifying infrastructure noise in agentic coding evals")],
  research: [
    L("Adding Error Bars to Evals", "https://arxiv.org/abs/2411.00640", "The standard formulas for model tests: margins, paired comparisons, groups and sample size."),
    L("Don't Use the CLT in LLM Evals With Fewer Than a Few Hundred Datapoints", "https://arxiv.org/abs/2503.01747", "Explains why the simple formula fails on small sets, and what to use instead."),
    L("tinyBenchmarks", "https://arxiv.org/abs/2402.14992", "Chooses about 100 well-picked questions that predict the score on thousands."),
    L("Measuring all the noises of LLM Evals", "https://arxiv.org/abs/2512.21326", "Separates the noise of the questions from the noise of the model.")],
  links: [L("A statistical approach to model evaluations", "https://anthropic.com/research/statistical-approach-to-model-evals", "A short, readable version of the error bars paper.")],
  cards: [
    Q("Rule of thumb: what's the worst-case margin of error with 400 cases?", "1 divided by the square root of 400, so about ±5 points.", ["±5 points", "±2 points", "±10 points", "±20 points"], ["5|five"]),
    Q("You want to halve the margin of error. How many more cases do you need?", "Four times as many, because the margin shrinks with the square root.", ["Four times as many", "Twice as many", "Ten times as many", "Half as many again"], ["four|4"]),
    Q("Why test two versions on the same cases?", "Hard cases are hard for both, so that noise cancels and small differences show.", ["The difficulty of the cases cancels out", "The judge has to read fewer answers", "The model remembers the first attempt", "The pass rate becomes higher for both"], ["cancel|hard|difficult|noise"]),
    Q("Which cases tell you something when you compare two versions on the same set?", "Only the ones where the results differ.", ["The ones where the results differ", "The ones that both versions pass", "The ones that both versions fail", "The ones with the longest answers"], ["differ|chang|flip"]),
    Q("You run 10 questions 100 times each. What do you still not know?", "How the system does on other questions. Runs don't replace cases.", ["How it does on other questions", "How much it varies between runs", "How it does on these ten questions", "How much a single run costs"], ["other|different|new|general"]),
    Q("You try 20 prompts and one is “significantly better”. What now?", "Test it again on fresh cases, because one in 20 looks better by luck.", ["Test the winner again on fresh cases", "Ship it, since it passed the test", "Average it with the second best", "Raise the limit and accept five"], ["again|fresh|new|retest|luck"])],
  scenarios: [
    { q: "A colleague tests a cheaper model on 60 cases. It scores 85%, the current one 88%. “The cheap one is practically as good”, they say. The switch saves $4,000 a month. What do you answer?",
      points: [P("With 60 cases the margin is around ±9 points", "margin", "±", "points"), P("Not proven worse isn't the same as equally good", "not proof", "equally good", "doesn't show", "could be"), P("Use the same cases and look at those that changed", "same cases", "changed", "differ"), P("Decide which loss you'd accept, then test enough cases", "accept", "decide", "400", "300")],
      model: "It could be, but 60 cases can't show it. The margin is about ±9 points, so the cheap model could be anywhere from equally good to 10 points worse. I'd agree first on the loss we'd accept for $4,000, say 3 points. Then I'd run both on the same 400 cases and read each one that changed. If the cheap model breaks harmless things, we switch. If it breaks refunds, the saving isn't worth it." },
    { q: "On Monday, your agent passes 72% of the test cases. On Tuesday, with no change at all, 66%. The team is alarmed. There are 80 cases, each run once. How do you calm them, and what do you improve?",
      points: [P("Six points is within normal variation for 80 cases", "within", "normal", "margin"), P("Agents vary between runs, so run each case several times", "several times", "five times", "three times", "repeat"), P("Check for technical failures such as timeouts", "timeout", "time limit", "technical", "server"), P("Report a range and set a limit for alarms", "range", "alarm", "limit")],
      model: "Six points is about five cases out of 80, and the margin for 80 cases is around ±10. This is within normal variation. An agent also behaves a little differently on every run. I'd run each case three times and report the average with a range. I'd check whether some of Tuesday's failures were timeouts or a slow server. And I'd agree on a limit for an alarm, for example a drop of more than 8 points two days in a row." }]
});
POST("evals", 5, {
  id: "order-swapping", title: "Order swapping: asking twice, the other way round", short: "Order swapping", rel: ["judge-biases", "margin-of-error"],
  subs: ["Position bias", "Two runs per pair", "Reading the flips", "Ties", "Multiple choice", "Cost and shortcuts"],
  summary: "A judge that compares two answers may favour the one in a certain place. Show each pair in both orders and only count a win if it holds both times.",
  intro: "In a wine tasting, the first glass has an advantage. Good tastings change the order from guest to guest. Model judges have the same weakness, sometimes for the first answer and sometimes for the second. The cure is just as old: swap, and ask again.",
  sections: [
    { h: "The place decides", p: [
      "You show a judge two answers and ask which is better. If the judge were fair, it wouldn't matter which one comes first. In practice it does, above all when the two are close in quality.",
      "One early study made the point drastically. By choosing the order, its authors got a weaker model to beat ChatGPT on 66 of 80 questions, with ChatGPT itself as the judge. Later work found that the direction and strength of the bias depend on the judge and on the task. So you can't correct it with a fixed number."] },
    { h: "Swap and ask again", p: [
      "Run each pair twice: once as (A, B), once as (B, A). Then there are three kinds of result. A wins both times: a real win for A. B wins both times: a real win for B. The verdict changes with the order: a **flip**, which counts as a tie.",
      "You'll need to keep track of which answer was where. It's a classic bug to swap the texts and forget to swap the verdict back."],
      c: `def compare(judge, a, b):
    first = judge(a, b)                    # returns 1 or 2, the better position
    second = judge(b, a)
    one = "A" if first == 1 else "B"
    two = "B" if second == 1 else "A"      # positions are swapped here
    return one if one == two else "tie"

lazy = lambda x, y: 1                      # always prefers whatever comes first
longer = lambda x, y: 1 if len(x) >= len(y) else 2
print(compare(lazy, "Yes, within 60 days.", "No."))
print(compare(longer, "Yes, within 60 days.", "No."))` },
    { h: "A worked example", p: [
      "You compare 100 pairs. With A in first place, A wins 62. “A is clearly better”, says the report. With B in first place, A wins only 44.",
      "Look pair by pair. A wins both times in 40 pairs, B both times in 34. In 22 pairs whichever comes first wins, and in 4 whichever comes second. So 26 pairs are flips. Among the 74 clear cases, A has 40, which is **54%**. That's a small lead that may well be luck, and nothing like the 62% from the first run."] },
    { h: "What the flips tell you", p: [
      "The share of flips is a measure in its own right. Under about 10%, the judge has a firm opinion. At 26%, a quarter of the verdicts depend on the order, so either the answers are nearly equal or the question is too vague.",
      "Try to make the question narrower before you add more pairs. Or give the judge a third option, “no real difference”. Many flips turn into honest ties."] },
    { h: "It isn't only judges", p: [
      "Models that answer multiple-choice questions have the same trouble. When the order of the options is changed, scores can shift by a wide margin. The authors of one study suspect that it happens when a model wavers between two options, and the place tips the balance.",
      "So mix the options if you build a quiz-style test. The flashcards on this site do that as well, by the way. You might otherwise remember “the second one” instead of the answer."] },
    { h: "What people get wrong", p: [
      "**“We mix the order at random, so it's fine.”** That's better than nothing. The bias averages out over many pairs, but it stays in as noise. Asking both ways removes it for each pair, and shows you the flips.",
      "**“We told the judge that order doesn't matter.”** It will agree politely and go on as before.",
      "**“Twice the calls is too expensive.”** A judge call costs a cent or less. If money is tight, use half the pairs and both orders."] },
    { h: "When this matters in your work", p: [
      "Whenever a model compares two or more things: answers, applicants, products, search results. In ranking applicants it's a question of fairness and not only of accuracy.",
      "If you can, avoid comparisons altogether. Judging each answer alone, with a narrow pass or fail question, has no first and second place. Keep pairs for cases where “better” really is the question."] }],
  uses: [
    { h: "Comparing two models", p: "Every pair goes to the judge in both orders. Only agreeing verdicts count." },
    { h: "Ranking a list", p: "When a model sorts search results or proposals, run it with several orders and combine the results." }],
  cases: [C("DoorDash", "DoorDash uses the same idea with real customers. To compare two ways of sorting shops and dishes, it doesn't show each to different people. It mixes both into one list, picking in turns as in a school sports draft, so that neither gets the better places. Then it counts whose picks people order. Because each customer sees both, this needs far less traffic: in five tests it was 34 to 109 times as sensitive as a normal A/B test, even in its simple form.", "https://careersatdoordash.com/blog/doordash-experimentation-with-interleaving-designs/", "DoorDash: Experimentation with interleaving designs")],
  research: [
    L("Large Language Models are not Fair Evaluators", "https://arxiv.org/abs/2305.17926", "Showed how far the order can push a verdict, and proposed judging in both orders."),
    L("Judging the Judges: Position Bias in LLM-as-a-Judge", "https://arxiv.org/abs/2406.07791", "Measures the bias over many judges and tasks. It isn't random, and it grows when answers are close."),
    L("Sensitivity to the Order of Options in Multiple-Choice Questions", "https://arxiv.org/abs/2308.11483", "Reordering options opened gaps of 13% to 75% across benchmarks."),
    L("Chatbot Arena", "https://arxiv.org/abs/2403.04132", "How thousands of pairwise votes are turned into one ranking.")],
  links: [],
  cards: [
    Q("The judge prefers A when A is first, and B when B is first. How do you count the pair?", "As a tie, because the verdict depends on the order.", ["As a tie", "As a win for A", "As a win for B", "As half a win for each judge"], ["tie|neither|draw|no winner"]),
    Q("Why isn't it enough to put answers in random order once?", "The bias averages out but stays as noise, and you can't see which verdicts flip.", ["The bias stays in as noise, and flips stay hidden", "The judge can guess the order from the style", "The first answer still wins in most cases", "The random order has to be stored for each pair"], ["noise|hidden|flip|see"]),
    Q("26% of your pairs flip when swapped. What do you try first?", "A narrower question, or a “no real difference” option.", ["Narrow the question or allow a tie", "Add more pairs until it falls", "Keep only the first of the two runs", "Raise the temperature of the judge"], ["narrow|question|tie|specific|clear"]),
    Q("Out of 100 pairs, A wins both orders in 40, B in 34. What's A's share of the clear cases?", "40 of 74, so about 54%.", ["About 54%", "About 62%", "About 40%", "About 74%"], ["54|40 of 74"]),
    Q("How can you avoid position bias without swapping?", "Judge each answer alone with a pass or fail question.", ["Judge each answer on its own", "Always put the new answer second", "Tell the judge to ignore the order", "Use the same model for both answers"], ["alone|own|separate|single|individual"]),
    Q("When is position bias strongest?", "When the two answers are close in quality.", ["When both answers are about equally good", "When one answer is clearly wrong", "When both answers are very short", "When the judge has seen many examples"], ["close|equal|similar"])],
  scenarios: [
    { q: "A company has a model compare applicants two at a time to make a shortlist. An intern notices that swapping two CVs sometimes changes the winner. HR says: “It'll even out”. What do you say?",
      points: [P("For the person affected it doesn't even out", "person", "applicant", "affected", "someone"), P("Compare in both orders and treat flips as undecided", "both orders", "swap", "undecided"), P("Better: judge each CV alone against set criteria", "alone", "criteria", "each cv", "on its own"), P("Leave the decision to a person and check for unfairness", "people decide", "human", "a person", "legal")],
      model: "It may even out in the statistics, but not for the applicant who was turned down because of a place in a list. I'd stop the duels. Each CV should be checked alone against the same written criteria. If we do compare pairs, then in both orders, and a flip counts as undecided and goes to a person. The final choice stays with people anyway. I'd also have the process checked for other unfair patterns and ask about the legal rules for automated selection." },
    { q: "You compare prompts A and B on 150 pairs, always with A first, the current version. B wins 47%. A colleague concludes that B is slightly worse. What do you do?",
      points: [P("A was always first, so the result can't be trusted", "always first", "first place", "position"), P("Repeat with the order swapped", "swap", "other order", "both orders"), P("Count only pairs with the same verdict twice", "both times", "agree", "flip"), P("Check whether the remaining gap is more than luck", "luck", "margin", "chance")],
      model: "We can't tell yet. A was always first, and if this judge likes the first place, B may even be the better one. I'd run the same 150 pairs with the order swapped and count only the verdicts that agree both times. Then I'd compare the two groups and ask if the gap could be luck. If more than a fifth of the pairs flip, I'd also make the question to the judge narrower." }]
});
