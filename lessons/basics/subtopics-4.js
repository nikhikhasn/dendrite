/* Optional posts under K-means, Dimensionality reduction and Association rules. Also names the subtopics of every fundamentals lesson. */
POST("k-means", 0, {
  id: "choosing-k", title: "How many clusters? Choosing k", short: "Choosing k", rel: ["good-starts", "density-clusters"],
  subs: ["No right answer", "The elbow", "The silhouette", "Stability", "Ask what it's for", "Groups that aren't there"],
  summary: "K-means wants to know the number of groups beforehand, and that's just what you don't know. Numbers can help you, but the purpose decides.",
  intro: "How many colours does a rainbow have? Seven, you learn at school. In fact it changes smoothly, and other cultures count five or six. The number says something about what we need it for, not about the light.",
  sections: [
    { h: "Why there's no right answer", p: [
      "With labels, you could measure how many are correct. Here there are none. And the spread inside the clusters **always** falls when k grows, down to zero, when every point is its own cluster.",
      "So “the smallest error” is no use. You need another yardstick."] },
    { h: "The elbow", p: [
      "The best-known method: draw the spread for k = 1, 2, 3 and so on, and look for the bend from which more clusters hardly help.",
      "The problem is that there's often **no clear bend**, and two people see two different ones. It even depends on how the axes are scaled. Take it as a first glance and not as proof."] },
    { h: "The silhouette", p: [
      "Here, each point is asked: how far are you on average from your own group (a), and how far from the nearest other one (b)? The value is (b − a) / the larger of the two. Close to 1 means “I fit in well”, 0 means “on the border”, and below 0 “in the wrong group”.",
      "The average over all points can be compared for different k. Unlike the spread, it gets worse again if you split too finely."] },
    { h: "A worked example", p: [
      "Take the points 1, 2, 3 and 10, 11, 12. With two clusters, the silhouette is **0.85**. If you split one of them into two, it falls to 0.50, and with four clusters to 0.17.",
      "So two is right, and you can see that by eye. With 40 columns you can't, and then the number is worth a lot."],
      c: `def silhouette(groups):
    values = []
    for i, own in enumerate(groups):
        for p in own:
            if len(own) == 1:
                values.append(0); continue
            a = sum(abs(p - q) for q in own) / (len(own) - 1)
            b = min(sum(abs(p - q) for q in g) / len(g)
                    for j, g in enumerate(groups) if j != i)
            values.append((b - a) / max(a, b))
    return round(sum(values) / len(values), 2)

print(silhouette([[1, 2, 3], [10, 11, 12]]))       # 0.85
print(silhouette([[1, 2, 3], [10, 11], [12]]))     # 0.5
print(silhouette([[1, 2], [3], [10, 11], [12]]))   # 0.17` },
    { h: "Stability", p: [
      "Another test: cluster two random halves of your data separately. Do the same groups appear? If so, they're probably really there. If they look different each time, you're seeing chance.",
      "This is also the best answer to the question “Will this still hold next month?”"] },
    { h: "Ask what it's for", p: [
      "If five people each write one campaign, you need about five groups. If a program chooses the offer, it can be 500.",
      "So calculate which numbers are reasonable, and let the **use** decide among those. Give each group a name. If you can't think of one, it probably isn't a group."] },
    { h: "What people get wrong", p: [
      "**“The computer found four types of customer.”** It found four because you said 4. It would have found nine as well.",
      "**“There must be groups.”** Often there's only a smooth transition, as with height. Then percentiles or a score are more honest.",
      "**“We'll keep k for ever.”** Customers change. Check the silhouette and the sizes of the groups from time to time."] },
    { h: "When this matters in your work", p: [
      "Whenever someone wants “segments”. First clarify who will do what differently for each group.",
      "Then try k from 2 to 10, look at the silhouette and stability, and show two versions with ten real examples per group. This discussion is worth more than any curve."] }],
  uses: [
    { h: "Clothing sizes", p: "More sizes fit better but cost more storage. The business decides on k." },
    { h: "Reducing colours", p: "A picture with 16 colours is small, one with 256 looks good. Try it and look." }],
  cases: [C("Stitch Fix", "The clothing service Stitch Fix wrote about how to choose the number of segments. If people make decisions with them, there should be few, because nobody can keep 80 in mind. If a machine personalises, there can be many, as long as you don't split so finely that you only learn chance. There are also methods that find the number by themselves. And the authors warn against forcing groups onto data that simply changes smoothly.", "https://multithreaded.stitchfix.com/blog/2018/04/05/lumpers-and-splitters", "Stitch Fix: Lumpers and splitters")],
  research: [
    L("Stop Using the Elbow Criterion for K-means", "https://arxiv.org/abs/2212.12189", "Why the bend misleads, and what's better."),
    L("Clustering Stability: An Overview", "https://arxiv.org/abs/1007.1075", "What it means if groups come back, and what it doesn't."),
    L("BERTopic", "https://arxiv.org/abs/2203.05794", "Finds topics in texts without a fixed number."),
    L("Deep Clustering for Unsupervised Learning", "https://arxiv.org/abs/1807.05520", "Here far more clusters than real classes worked best.")],
  links: [],
  cards: [
    Q("Why can't you just take the k with the smallest spread?", "The spread always falls with more clusters, down to zero.", ["It always falls as k grows", "It's the same for every k", "It can only be measured with labels", "It always rises as k grows"], ["fall|smaller|zero"]),
    Q("What does a silhouette value near 0 tell you about a point?", "It lies on the border between two groups.", ["It lies between two groups", "It's in the centre of its group", "It's certainly in the wrong group", "It's far away from everything"], ["between|border"]),
    Q("What's wrong with the elbow method?", "There's often no clear bend, so people see different ones.", ["Often there's no clear bend", "It needs labelled data", "It only works up to k = 3", "It always gives k = 2"], ["clear|bend"]),
    Q("How do you test whether clusters are stable?", "Cluster two random halves and see if the same groups appear.", ["Cluster two halves and compare", "Run it with more clusters", "Ask customers which group they're in", "Remove all the outliers"], ["halves|half|twice|compare"]),
    Q("Five people will each write a campaign. What does this mean for k?", "About five groups, because the use decides.", ["About five, because of the use", "Exactly what the elbow shows", "At least 50, to be precise", "It has nothing to do with k"], ["five|5|use"]),
    Q("The data changes smoothly without gaps. What does k-means do?", "It still cuts it into k groups, even though there are none.", ["It cuts it into k groups anyway", "It reports that there are no groups", "It puts everything in one group", "It never comes to an end"], ["anyway|still"])],
  scenarios: [
    { q: "Marketing wants “the five types of customer”. Your data shows a silhouette of 0.12 for every k from 2 to 10. What do you tell them?",
      points: [P("The value is low: no clear groups", "no clear", "low", "blurred"), P("Five groups can still be useful, as a division", "still", "divide", "useful"), P("Say openly that the borders are arbitrary", "borders", "arbitrary", "drawn"), P("Alternative: scores per customer", "score", "scale", "instead")],
      model: "I'd tell them honestly that there are no clear types. The value is low everywhere, so customers blend into each other. We can still divide them into five groups, as we do with age groups, and that can be useful for five campaigns. But the borders are drawn by us, and someone near a border could just as well be in the other group. I'd ask what each group should get. Perhaps a scale would be better: how price-conscious, how loyal, how active? Then each customer gets three scores instead of one drawer. If they want the five, I'd make sure they stay the same when we calculate them again next month." },
    { q: "You group 30,000 support tickets. With k = 8 the topics are clear but broad, with k = 60 precise but hard to keep track of. What do you do?",
      points: [P("Ask who uses it for what", "who", "manage", "what for"), P("Use both: broad and fine levels", "two levels", "both", "inside"), P("Read examples per group", "examples", "read", "ten tickets"), P("Leave out what fits nowhere", "nowhere", "other", "leftover")],
      model: "I'd use both. First I'd ask who works with it. Managers want to know which area is growing, and eight are enough for that. The people who fix errors need “app crashes when uploading photos”, so the fine groups. That's why I'd build two levels: split into 8, and then again inside each of them into 5 to 10. I'd read ten tickets from each small group and give it a name. If I can't, I'd merge it with its neighbour. Tickets that fit nowhere go into “other”, and I'd watch how large that gets, because new problems show up there first." }]
});
POST("k-means", 1, {
  id: "good-starts", title: "Good starting points: k-means++ and restarts", short: "Good starts", rel: ["choosing-k", "gradient-descent"],
  subs: ["Bad luck at the start", "How likely is it?", "K-means++", "Several attempts", "Very large data", "Comparing runs"],
  summary: "K-means only ever improves what it starts with. With bad starting points, it ends in a bad place, and doesn't tell you.",
  intro: "Three ice cream vans look for spots on a long beach. If all three start at the north end, they push each other around there, and the south stays without ice cream. Had they spread out first, everyone would have been happy.",
  sections: [
    { h: "Bad luck at the start", p: [
      "K-means moves its centres step by step to a better place. It never makes a big jump. If two centres start in the same group, they'll often share it for ever, while a third has to cover two groups on its own.",
      "The algorithm then says “finished” just as calmly as with a good result. That's called a **local optimum**."] },
    { h: "How likely is it?", p: [
      "Suppose there are three equally large groups, and you pick three random points as a start. The chance of hitting each group once is only **22%**. With ten groups, it's 0.04%.",
      "So with many clusters, bad luck is the normal case. K-means can repair some of that as it runs, but not everything."] },
    { h: "K-means++", p: [
      "The idea is simple: spread out. The first centre is random. For each further one, points that are **far** from all the centres so far have a better chance. The chance grows with the square of the distance.",
      "Why not just take the farthest point? Because that's often an outlier. With chance involved, a large group far away beats a single stray point.",
      "It takes a little extra time at the start, and usually saves more than that later. It's the default in scikit-learn."] },
    { h: "A worked example", p: [
      "The first centre is at 1. The others are at 2, 10 and 11. The squared distances are 1, 81 and 100, together 182. So the point at 2 is chosen with only 0.5%, and one of the two far away with **99.5%**. The second centre lands in the other group almost for certain."],
      c: `from math import factorial

for k in (3, 10):
    print(k, f"{factorial(k) / k ** k:.3%}")   # chance to hit every group once
# 3 22.222%
# 10 0.036%

first, rest = 1, [2, 10, 11]
weights = [(p - first) ** 2 for p in rest]
print([round(w / sum(weights), 3) for w in weights])   # [0.005, 0.445, 0.549]` },
    { h: "Several attempts", p: [
      "The second safety net: run everything ten times with different starts and keep the result with the **smallest spread**. In contrast to choosing k, comparing the spread is allowed here, because k is the same.",
      "If nearly all runs end up with the same value, that's a good sign. If they differ a lot, k probably doesn't fit, or there are no clear groups."] },
    { h: "Very large data", p: [
      "K-means++ has to go through all the data once for each centre. With 1,000 centres and a billion points, that's a problem. **K-means||** (spoken “parallel”) picks many candidates at once in a few rounds and thins them out afterwards.",
      "Or you find the starting points on a sample of 1%. That's often quite enough."] },
    { h: "What people get wrong", p: [
      "**“It finished, so it's the best solution.”** It's only the best one near the start.",
      "**“Group 2 is still group 2.”** The numbers are arbitrary. After a new run, the same group may be called 5. Compare the contents.",
      "**“Same data, same result.”** Only if you fix the random seed. Write it down."] },
    { h: "When this matters in your work", p: [
      "Check your library's settings: is k-means++ switched on, and how many attempts does it make? Some versions make just one.",
      "If other systems depend on the groups, begin the next run from the **old centres**. Then the groups stay recognisable."] }],
  uses: [
    { h: "Monthly segments", p: "Starting from last month's centres keeps customers from changing groups for no reason." },
    { h: "Vector databases", p: "Many sort millions of vectors into clusters. Better starts give more even clusters and faster searches." }],
  cases: [C("Yahoo", "Researchers from Stanford and Yahoo wanted to use k-means++ on data that no longer fits on one machine. With 1,000 clusters, it would have to go through everything 1,000 times. Their version, k-means||, manages with about five rounds. On a dataset of 4.8 million network connections, k-means with random starting points took 489 minutes, and with the new start about 87. On another one, the final error with random starts was more than a thousand times as large.", "https://arxiv.org/abs/1203.6402", "Scalable K-Means++")],
  research: [
    L("Scalable K-Means++", "https://arxiv.org/abs/1203.6402", "The parallel version from the example."),
    L("Improved Guarantees for k-means++ and k-means++ Parallel", "https://arxiv.org/abs/2010.14487", "Proves how good these starts are at least."),
    L("Billion-scale Similarity Search with GPUs", "https://arxiv.org/abs/1702.08734", "Uses k-means to sort a billion vectors."),
    L("Clustering Stability: An Overview", "https://arxiv.org/abs/1007.1075", "What different runs tell you about your data.")],
  links: [],
  cards: [
    Q("Why can k-means end in a bad result?", "It only improves step by step from its start and never jumps.", ["It only improves from where it starts", "It stops after exactly ten steps", "It moves the points and not the centres", "It deletes the small groups"], ["start"]),
    Q("How does k-means++ choose the second centre?", "At random, but points far from the first have a better chance.", ["At random, favouring far points", "Always the farthest point", "At random, favouring near points", "Always the middle of the data"], ["far"]),
    Q("Why not simply take the farthest point?", "It's often an outlier.", ["It's often an outlier", "It's too slow to find", "It's always the same group", "It has no neighbours to compare"], ["outlier|stray"]),
    Q("You run k-means ten times with the same k. Which result do you keep?", "The one with the smallest spread.", ["The one with the smallest spread", "The one that finished first", "The average of all ten", "The last one"], ["smallest|lowest"]),
    Q("Three equal groups, three random starting points. How likely is one in each?", "About 22%.", ["About 22%", "About 33%", "About 67%", "About 100%"], ["22"]),
    Q("How do you keep groups recognisable from month to month?", "Start the new run from the old centres.", ["Start from the old centres", "Use more clusters each month", "Sort the points by date", "Start at random each time"], ["old|last|previous"])],
  scenarios: [
    { q: "Every Monday your segments are recalculated. The sales team complains: “Customer Miller was a ‘bargain hunter’ last week, now he's a ‘premium customer’, and he hasn't bought anything.” What do you do?",
      points: [P("Random start and arbitrary numbers", "random", "number", "arbitrary"), P("Start from last week's centres", "old centres", "last week's"), P("Or keep centres fixed and only assign", "fixed", "assign", "every quarter"), P("Check how many customers change", "how many", "share", "change")],
      model: "I suspect two things. The numbers of the groups are arbitrary: what was group 2 last week may be group 4 now, and the names were attached to the numbers. Also, each run starts at random and draws the borders differently. The simple solution: keep the centres fixed for a quarter and each Monday only assign customers to the nearest one. Then Miller only changes if he behaves differently. When we do recalculate, we start from the old centres, and I compare the content of each group before it gets its name. I'd also measure how many customers change group each week. If it's more than a few percent, something is wrong." },
    { q: "You run k-means with k = 20 five times. The spread is 410, 655, 415, 590 and 720. What does that tell you, and what do you do?",
      points: [P("The start decides too much", "start", "luck"), P("K-means++ on, more attempts", "k-means++", "20 attempts", "more attempts"), P("Take the best, 410", "410", "smallest"), P("Perhaps k doesn't fit, or there are outliers", "outlier", "different k", "smaller k")],
      model: "The results are far apart, so the start decides here, and with one single attempt it's luck whether I get 410 or 720. First I'd check whether k-means++ is switched on. It looks like random starting points. Then I'd do 20 more attempts and keep the smallest. If most of them then end up close to 410, I'm satisfied. If they still scatter widely, there may be outliers that grab a centre for themselves, or 20 doesn't fit the data. I'd look at the sizes of the clusters: groups with one or two points are a sign of outliers. Then I'd test a smaller k and see if the results become steadier." }]
});
POST("k-means", 2, {
  id: "density-clusters", title: "Clusters of any shape: DBSCAN and HDBSCAN", short: "Density clusters", rel: ["choosing-k", "reading-maps"],
  subs: ["Where k-means fails", "The idea of density", "By hand", "HDBSCAN", "The leftover points", "Which one when?"],
  summary: "K-means loves round blobs. If groups are long, crooked or surrounded by noise, it's better to look for places where points lie close together.",
  intro: "From a plane at night, you see towns as islands of light. You don't need to know how many there are, nor are they round. A town is simply where the lights are close together. In between there's darkness, with a few lonely farms.",
  sections: [
    { h: "Where k-means fails", p: [
      "K-means gives each point to the nearest centre. So its groups are always compact, roughly round areas with straight borders. A river, a ring or two crescents get cut in pieces.",
      "On top of that, **every** point must belong somewhere, even the lonely farm. And you have to give k in advance."] },
    { h: "The idea of density", p: [
      "**DBSCAN** needs two settings: a radius, and how many points at least must lie inside it. A point with enough neighbours is a **core point**. Core points within reach of each other belong to the same group, and so on, like dominoes.",
      "Points on the edge are included. Anything that no core point can reach is **noise** and doesn't belong anywhere. The number of groups comes out by itself."] },
    { h: "A worked example", p: [
      "The points are 1, 2, 3, 4, 10, 11, 12 and 25. The radius is 1.5 and the minimum is 3 points, counting itself. The point 2 has the neighbours 1 and 3, so it's a core point. That makes a group of 1 to 4. The same happens around 11. The 25 has nobody and is noise.",
      "The result is two groups and one outlier, and nobody said “two”."],
      c: `def dbscan(points, radius, least):
    near = lambda p: [q for q in points if abs(p - q) <= radius]
    groups, seen = [], set()
    for p in points:
        if p in seen or len(near(p)) < least: continue
        group, todo = set(), [p]
        while todo:
            q = todo.pop()
            if q in group: continue
            group.add(q)
            if len(near(q)) >= least: todo += near(q)
        groups.append(sorted(group)); seen |= group
    return groups, [p for p in points if p not in seen]

print(dbscan([1, 2, 3, 4, 10, 11, 12, 25], 1.5, 3))
# ([[1, 2, 3, 4], [10, 11, 12]], [25])` },
    { h: "HDBSCAN", p: [
      "DBSCAN has one weakness: **one** radius for everything. In the city, 50 metres between houses is a lot, in the countryside it's nothing.",
      "**HDBSCAN** tries all radii at once and keeps the groups that last the longest. Then you only set the smallest size that counts as a group. Today, it's usually the better choice."] },
    { h: "The leftover points", p: [
      "Often 20 to 50% of the points end up as noise. That's a surprise at first, but it's honest: they really don't belong clearly to any group.",
      "If you need an answer for each point, assign the rest to the nearest group afterwards, and mark them as uncertain. For finding **anomalies**, the leftovers are precisely what you want."] },
    { h: "What people get wrong", p: [
      "**“It finds everything by itself.”** The settings matter a lot. A radius that's too large puts everything in one group.",
      "**“That works with 768 columns.”** In many dimensions, everything is equally far away and there's no density. First reduce to 5 to 50 dimensions, for instance with UMAP.",
      "**“K-means is outdated.”** It's fast, simple, and right for many tasks where you just want to divide something evenly."] },
    { h: "When this matters in your work", p: [
      "**K-means** if you know the number, everything has to be assigned, or you've got an enormous amount of data. **HDBSCAN** if you don't know the number, there's noise, or the shapes are odd.",
      "For topics in texts, there's a proven recipe: embeddings, then UMAP, then HDBSCAN, and finally a language model that names the groups."] }],
  uses: [
    { h: "Places on a map", p: "Where do accidents pile up? Along a bend, not in a circle. Density finds that shape." },
    { h: "Unusual servers", p: "Healthy machines behave alike and form a dense group. What's left over gets a look." }],
  cases: [C("Spotify", "Spotify wanted to find topics in large collections of texts. First they become embeddings, UMAP reduces the dimensions, and HDBSCAN looks for dense groups. A comparison with k-means turned out badly, because it cut groups that belonged together. After the first round, the method goes through each group again and finds smaller ones within, like zooming in on a map. Finally, a second model helps to explain what makes each group special.", "https://engineering.atspotify.com/2023/12/recursive-embedding-and-clustering/", "Spotify: Recursive embedding and clustering")],
  research: [
    L("Accelerated Hierarchical Density Clustering", "https://arxiv.org/abs/1705.07321", "Explains HDBSCAN and makes it fast."),
    L("A Tutorial on Spectral Clustering", "https://arxiv.org/abs/0711.0189", "Another way of finding crooked shapes."),
    L("BERTopic", "https://arxiv.org/abs/2203.05794", "The recipe for topics in texts."),
    L("UMAP", "https://arxiv.org/abs/1802.03426", "Reduces dimensions before clustering.")],
  links: [],
  cards: [
    Q("What does DBSCAN look for?", "Places where points lie close together, whatever the shape.", ["Areas where points are dense", "Points with equal distances", "The k best centres", "Straight lines through the data"], ["dense|close together|density"]),
    Q("What is a core point?", "One with enough neighbours within the radius.", ["One with enough close neighbours", "The centre of a cluster", "The first point in the data", "A point without any neighbours"], ["neighbour"]),
    Q("What happens to a lonely point?", "It's marked as noise and belongs to no group.", ["It's marked as noise", "It joins the nearest group", "It becomes its own cluster", "It's moved to the centre"], ["noise|no group|outlier"]),
    Q("What does HDBSCAN do better than DBSCAN?", "It copes with groups of different density, without a fixed radius.", ["It handles different densities", "It needs the number of clusters", "It assigns every single point", "It only finds round groups"], ["different|radius|densit"]),
    Q("Why reduce the dimensions before density clustering?", "In many dimensions, everything is about equally far away.", ["Otherwise all distances look alike", "Otherwise there are too few points", "Otherwise the points lose their labels", "Otherwise only two groups are allowed"], ["alike|equal|same"]),
    Q("When is k-means the better choice?", "When you know the number and every point has to be assigned.", ["When every point must be assigned", "When there's a lot of noise", "When the groups are long and crooked", "When the number is unknown"], ["every|assigned|number|fast"])],
  scenarios: [
    { q: "A city wants to know where bicycle accidents pile up. There are 6,000 points on the map. A colleague has used k-means with k = 10. What do you suggest?",
      points: [P("K-means divides the city and doesn't find hot spots", "divide", "every accident", "evenly"), P("Density: a radius with a real meaning", "metres", "radius"), P("Compare with how many cyclists there are", "traffic", "how many cyclists", "per cyclist"), P("Look at the places themselves", "on site", "look at", "visit")],
      model: "K-means only divides the city into ten districts. Every accident has to belong to one, even one far out in the fields, and the centre may be in the middle of a lake. I'd use density. The settings mean something here: at least 8 accidents within 40 metres, for example. Then we find crossings and also long stretches of road, and what's scattered is left out. One more thing is important: many accidents often just mean many cyclists. So I'd compare it with the traffic counted there. For the ten worst places, I'd read the reports and look at them on site, because the data doesn't show that a hedge blocks the view." },
    { q: "You group 80,000 customer comments with HDBSCAN. Result: 55% noise and one giant group with 30%. What do you try?",
      points: [P("Reduce dimensions first", "reduce", "umap", "dimension"), P("Change the minimum size", "smallest size", "minimum"), P("Cluster the giant group again", "again", "within"), P("Read what's in the noise", "read", "sample", "noise")],
      model: "First I'd check whether the dimensions were reduced. With 768 numbers per comment, there's hardly any density, and half ends up as noise. I'd bring it down to about 10 with UMAP. Then I'd try a few values for the smallest size, such as 30, 100 and 300, and see how the picture changes. The giant group I'd cluster again on its own, since there are often several topics within it, for instance “delivery” with “late”, “damaged” and “wrong address”. And I'd read 50 comments from the noise. Many will say “ok” or “thanks”, and it's right that they're left over. If there are clear topics among them, the settings are too strict." }]
});
POST("dimensionality-reduction", 0, {
  id: "pca-step-by-step", title: "PCA step by step", short: "PCA by hand", rel: ["dimension-curse", "autoencoders"],
  subs: ["The best line", "Step 1: centre", "Steps 2 and 3", "Back again", "Scaling", "How many to keep"],
  summary: "PCA finds the direction in which your data differs most, and describes every point by its place along it. With five students, you can follow every step.",
  intro: "You photograph a bicycle. From the front it's a thin line, from the side you recognise everything. Both are flat pictures of the same thing. PCA looks for the angle from which you see the most.",
  sections: [
    { h: "The idea: the best line", p: [
      "Five students have marks in maths and physics: (2, 3), (4, 4), (6, 7), (8, 8), (10, 8). Whoever is good at one is mostly good at the other. So the points lie almost on a slanted line.",
      "If we only note **where on the line** someone is, one number does the job of two. We lose only the small distance from the line."] },
    { h: "Step 1: centre", p: [
      "Subtract the average from each column. Maths has 6 and physics also 6. So (2, 3) becomes (−4, −3), and (10, 8) becomes (4, 2). Now the middle of the cloud is at zero.",
      "If you leave this out, PCA finds the direction from zero to the cloud, and that's not what you want."] },
    { h: "Steps 2 and 3: direction and position", p: [
      "Now we look for the direction in which the points are spread the widest. The computer finds it with the **singular value decomposition**. Here it's **(0.808, 0.589)**, so a bit more maths than physics.",
      "For each student, we multiply and add: −4 × 0.808 − 3 × 0.589 = **−5.00**. That's the score. The five are −5.00, −2.79, 0.59, 2.79 and 4.41. This one number holds **97.4%** of the spread."],
      c: `import numpy as np

marks = np.array([[2, 3], [4, 4], [6, 7], [8, 8], [10, 8]], float)
mean = marks.mean(axis=0)
_, s, directions = np.linalg.svd(marks - mean)
d = directions[0] * np.sign(directions[0, 0])     # let it point upwards
scores = (marks - mean) @ d
print(d.round(3), f"{s[0]**2 / (s**2).sum():.1%}")   # [0.808 0.589] 97.4%
print(scores.round(2))                               # [-5.   -2.79  0.59  2.79  4.41]
print((mean + scores[2] * d).round(2))               # [6.48 6.35]` },
    { h: "Back again", p: [
      "From the score you can go back: average + score × direction. For the third student, that gives (6.48, 6.35) and not (6, 7). That's the price: the fact that they're better at physics is gone.",
      "This is a good way to test: how much do restored rows differ from the original ones? If it's a lot for some, these are unusual. Many people use that for **anomaly detection**."] },
    { h: "Scaling: easily forgotten", p: [
      "PCA looks for spread. If one column is in grams and another in metres, the grams win, just because the numbers are larger.",
      "So usually divide each column by its spread. Exception: if all the columns have the same unit, as with pixels or embeddings, the differences are real and may stay."] },
    { h: "What people get wrong", p: [
      "**“Most spread means most important.”** Not for your question. The difference between ill and healthy may lie in a tiny direction that PCA throws away.",
      "**“Direction 1 means intelligence.”** It's a sum of columns. The name comes from you.",
      "**“Calculate it once on everything.”** Learn the mean and direction from the training data only, or the test leaks in."] },
    { h: "When this matters in your work", p: [
      "How many directions do you keep? A common rule is enough for 90 or 95% of the spread. Better: try 10, 50 and 200, and see from when your actual task gets worse.",
      "Even if you use something else later, PCA takes seconds and shows whether there's structure in the data at all."] }],
  uses: [
    { h: "Smaller vectors", p: "300 numbers in place of 1,536 save four fifths of the memory. Test what this does to the search." },
    { h: "Questionnaires", p: "Forty questions often come down to four or five things people really differ in." }],
  cases: [C("Stitch Fix", "Stitch Fix wanted to understand its customers' style. From the ratings of clothes, it learned embeddings for people and garments. The single numbers in these mean nothing. With PCA, the team turned the space so that the first direction covered the largest difference. When they looked at the clothes at each end, they saw boho style on one side and preppy on the other. Nobody had told the system these words. And because the embeddings are relearned regularly, they're turned each time so that the axes keep their meaning.", "https://multithreaded.stitchfix.com/blog/2018/06/28/latent-style/", "Stitch Fix: Understanding latent style")],
  research: [
    L("A Tutorial on Principal Component Analysis", "https://arxiv.org/abs/1404.1100", "Explains the maths slowly and clearly."),
    L("Finding Structure with Randomness", "https://arxiv.org/abs/0909.4061", "How to calculate PCA quickly for giant tables."),
    L("Robust Principal Component Analysis?", "https://arxiv.org/abs/0912.3599", "A version that isn't thrown off by gross errors."),
    L("Matryoshka Representation Learning", "https://arxiv.org/abs/2205.13147", "Embeddings that can be shortened from the start.")],
  links: [],
  cards: [
    Q("What does the first direction of PCA show?", "The direction in which the data is spread the widest.", ["Where the data varies the most", "Which column has the largest values", "Where the most points overlap", "Which column predicts the label"], ["varies|spread|variance"]),
    Q("Why do you centre the data first?", "Otherwise PCA finds the direction from zero to the cloud.", ["So the direction starts from the middle", "So all columns have the same unit", "So there are fewer columns", "So outliers disappear"], ["middle|zero|average|mean"]),
    Q("Centred point (−4, −3), direction (0.808, 0.589). What's the score?", "−4 × 0.808 − 3 × 0.589 = about −5.", ["About −5", "About −7", "About 1.4", "About −1.5"], ["−5|-5"]),
    Q("How do you get from the score back to the original?", "Average + score × direction, with a small error.", ["Average + score × direction", "Score ÷ number of columns", "Score × average", "Direction − average"], ["average|mean"]),
    Q("Weight in grams, height in metres. What happens without scaling?", "The grams dominate because their numbers are larger.", ["The grams dominate", "The metres dominate", "Both count the same", "PCA stops with an error"], ["gram|weight"]),
    Q("Why can PCA throw away the very thing you need?", "It keeps large spread, and your signal may be in a small one.", ["Your signal may have little spread", "It always deletes the last column", "It keeps only the average", "It changes the labels"], ["little|small"])],
  scenarios: [
    { q: "You use PCA to bring 200 machine readings down to 10 numbers (95% of the spread). Your fault detection falls from 91% to 74%. Why, and what do you do?",
      points: [P("The faults are in the 5% that's gone", "5%", "remaining", "thrown away"), P("Spread isn't the same as importance", "importan", "spread", "usual"), P("Keep more, or choose with labels", "more directions", "labels", "trees"), P("Use the restoration error as a signal", "error", "restor", "distance")],
      model: "95% of the spread sounds like nearly everything, but that's mostly the usual ups and downs: day and night, more load, less load. A bearing that's starting to fail perhaps only causes a tiny vibration, and that's in the 5% that was thrown away. Spread isn't importance. I'd try three things. More directions, 30 or 60, and see when it gets back to 91%. Then a model that chooses by itself with the help of the labels, such as boosted trees on all 200 readings. And the most interesting: I use the restoration error. If PCA describes the normal state well, a faulty machine can't be restored well, and this distance itself is a good warning sign." },
    { q: "A colleague presents a PCA of a customer survey: “Component 1 is loyalty.” What questions do you ask?",
      points: [P("Which columns go into it, and how strongly?", "which questions", "columns", "weights"), P("How much of the spread does it cover?", "how much", "percent", "%"), P("Were the columns scaled?", "scale", "scaling"), P("Does it match real behaviour?", "really", "stay", "renew")],
      model: "First: which questions go into it, and with what weights? If it's “I recommend you” and “I'll stay”, the name fits. If nearly all of the questions have the same weight, it's more likely that some people just tick high everywhere. Second: how much of the spread does it cover? With 60%, it's a strong common factor, with 12% hardly. Third: was there any scaling, or does a question with a scale to 100 dominate those with a scale to 5? And finally the most important test: do customers with a high value really stay longer? If they renew more often than others, I'd believe in the name. Until then it's a guess." }]
});
POST("dimensionality-reduction", 1, {
  id: "reading-maps", title: "Reading t-SNE and UMAP maps without fooling yourself", short: "Reading maps", rel: ["density-clusters", "pca-step-by-step"],
  subs: ["What these maps do", "What you may read", "What you may not", "The settings", "Checking a finding", "Showing it to others"],
  summary: "These colourful pictures full of islands look convincing. Some of what you see in them is real, and some only comes from the method. You can learn to tell them apart.",
  intro: "On most world maps, Greenland looks as big as Africa. In fact Africa is 14 times larger. The map isn't useless for that reason. You only need to know what it distorts.",
  sections: [
    { h: "What these maps do", p: [
      "**t-SNE** and **UMAP** put points with hundreds of dimensions on a flat surface. They have one main goal: those who are neighbours in the original should be neighbours on the map.",
      "For this, they give up a lot. You can't press hundreds of dimensions flat without tearing and stretching somewhere."] },
    { h: "What you may read", p: [
      "**Close neighbours** are usually really similar. If a point sits in the middle of others of a different colour, it's worth a look. That's how you find wrong labels and duplicates.",
      "**Clearly separate islands** that come back with every setting are usually real groups."] },
    { h: "What you may not", p: [
      "**The size of an island** says nothing. t-SNE makes dense groups larger and loose ones smaller, until all look alike.",
      "**The distance between islands** says little. That A is closer to B than to C may be chance.",
      "**The axes** have no meaning at all. There's no “left” or “up”. You could turn the whole picture round."] },
    { h: "A worked example: too much to ask of a flat page", p: [
      "Can you draw four points so that each is the same distance from all the others? With three it works, as a triangle. With four you'd need a pyramid, so three dimensions. On paper, some distances have to be wrong.",
      "In 100 dimensions, 101 points can all be the same distance apart. A map must place some close and others far away, even though there's no difference. That's how patterns arise that don't exist."],
      c: `import numpy as np

points = np.eye(4)                     # four points, all equally far apart
far = lambda x: sorted({round(float(np.linalg.norm(a - b)), 2)
                        for i, a in enumerate(x) for b in x[:i]})
print(far(points))                     # [1.41]
square = np.array([[0, 0], [0, 1], [1, 0], [1, 1]]) * 1.41
print(far(square))                     # [1.41, 1.99]  flat: some must differ` },
    { h: "The settings", p: [
      "t-SNE has **perplexity**, UMAP has the **number of neighbours**. Both say how far a point looks around. Small values give many little islands, even in pure noise. Large ones show the rough picture.",
      "So always make at least three maps: small, medium and large. What only shows up in one of them, you shouldn't believe."] },
    { h: "Checking a finding", p: [
      "Go back to the **original data**. Are the points of an island closer to each other there, too? Take ten from each and look at them.",
      "You can also shuffle each column at random and make the map again. If the islands are still there, it was the method and not your data."] },
    { h: "What people get wrong", p: [
      "**“The map proves five types of customer.”** It gives you an idea. The proof must come from the original data.",
      "**“UMAP keeps the big picture, t-SNE doesn't.”** Much of the difference comes from the starting positions. If both begin with PCA, they're quite similar.",
      "**“We'll cluster on the 2D map.”** Better on 5 to 50 dimensions, and use the flat map only for looking."] },
    { h: "When this matters in your work", p: [
      "For a first look at embeddings and for finding errors, these maps are superb. Colour them by all sorts of things: source, date, length. If the islands are really just different **sources**, you've found a problem in your data.",
      "When you show a map to others, write below it: “Distances between groups and their sizes mean nothing.”"] }],
  uses: [
    { h: "Finding wrong labels", p: "A “cat” in the middle of the dog island is often a dog with the wrong label." },
    { h: "Comparing two models", p: "Colour the maps by topic. In the better model, the colours are mixed less." }],
  cases: [C("Google", "With the Embedding Projector, Google published a tool for looking at embeddings in the browser and turning them round. It offers PCA, t-SNE and axes of your own. That last one is particularly helpful, because then a direction does mean something: the Gmail team placed 35,000 short phrases on an axis between “yes” and “yeah” and could see how formal or relaxed they sounded. Google thus combines a map for exploring with an axis for checking.", "https://research.google/blog/open-sourcing-the-embedding-projector-a-tool-for-visualizing-high-dimensional-data/", "Google Research: Embedding Projector")],
  research: [
    L("Understanding How Dimension Reduction Tools Work", "https://arxiv.org/abs/2012.04456", "Compares t-SNE, UMAP and others, and explains their distortions."),
    L("UMAP", "https://arxiv.org/abs/1802.03426", "The original paper."),
    L("Attraction-Repulsion Spectrum in Neighbor Embeddings", "https://arxiv.org/abs/2007.08902", "Shows that t-SNE and UMAP are closely related."),
    L("Embedding Projector", "https://arxiv.org/abs/1611.05469", "Describes Google's tool.")],
  links: [],
  cards: [
    Q("What do t-SNE and UMAP try to keep?", "The close neighbours of every point.", ["The close neighbours", "The size of the groups", "The meaning of the axes", "All distances exactly"], ["neighbour"]),
    Q("On a t-SNE map, island A is twice as big as B. What does that tell you?", "Nothing, because the method evens out sizes.", ["Nothing reliable", "A has twice as many points", "A is twice as important", "A is spread twice as wide"], ["nothing"]),
    Q("What does the horizontal axis mean?", "Nothing. You could turn the picture round.", ["Nothing at all", "The most important column", "The time", "The first PCA direction"], ["nothing|no meaning"]),
    Q("How do you test whether islands come only from the method?", "Shuffle the columns and see if they still appear.", ["Shuffle the columns and redo it", "Use brighter colours for the points", "Print the map in a larger size", "Ask someone else to look at it"], ["shuffl"]),
    Q("What happens with a very small number of neighbours?", "Many little islands appear, even in noise.", ["Many little islands, even in noise", "One large island for everything", "The map becomes three-dimensional", "The axes get a meaning"], ["little|small|noise"]),
    Q("All islands turn out to be different data sources. What have you found?", "A problem in the data: the sources differ in themselves.", ["The sources differ systematically", "The model works especially well", "The map was turned by mistake", "The number of neighbours was right"], ["source"])],
  scenarios: [
    { q: "In a presentation, someone shows a UMAP map: “As you can see, segment A is close to B and far from C, so A will probably switch to B.” How do you react?",
      points: [P("Distances between islands mean little", "distance", "says little"), P("Another setting could look different", "another setting", "again", "different start"), P("Measure in the original data", "original"), P("Look at real switching behaviour", "switch", "history", "really")],
      model: "I'd ask politely if they've also measured this in the original data. On such a map, the distance between islands says little, and with a different start A might lie next to C. I'd suggest two checks we can do today. First, the average distances between the segments in all columns, without the map. Second, and more important: how many customers in A really switched to B or C in the past year? That's in the history, and it answers the question directly. The map is still good for showing that there are three separate groups. For the prediction I'd use a small table with the real numbers of customers who switched." },
    { q: "You make a map of 20,000 documents and see 15 beautiful islands. Before you name them, what do you check?",
      points: [P("Colour by source, language, length, date", "source", "language", "length"), P("Several settings and starts", "settings", "three", "several"), P("Read examples from each island", "read", "examples", "ten documents"), P("Cluster in more dimensions, not on the map", "cluster", "more dimensions", "original")],
      model: "First I'd colour the map by things that have nothing to do with the topic: source, language, length and year. It's quite possible that an island is only “all PDFs from the old system”. Then I'd make the map again with three settings and another start. Islands that always come back I'd trust, and the others not. For the groups themselves, I'd cluster in more dimensions, perhaps 10, and only show the result as colours on the map. If an island and a cluster match, that's a good sign. Then I'd read ten documents from each. Only when I can say in one sentence what they have in common does the island get a name." }]
});
POST("dimensionality-reduction", 2, {
  id: "autoencoders", title: "Autoencoders: compressing with a neural network", short: "Autoencoders", rel: ["pca-step-by-step", "self-supervised-learning"],
  subs: ["Through the bottleneck", "PCA with bends", "What to do with it", "Making new things", "Latent diffusion", "Too good is bad"],
  summary: "A network has to squeeze its input through a narrow point and then restore it. What gets through is a compact description of what matters.",
  intro: "Describe your living room to a friend on the phone in ten words, so that they can draw it. You'll leave out the dust and mention the red sofa. A good description contains exactly what's needed to rebuild it.",
  sections: [
    { h: "Through the bottleneck", p: [
      "An **autoencoder** has two halves. The **encoder** turns the input into a few numbers, called the **latent code**. The **decoder** makes the original out of them again. The loss is the difference between the two.",
      "The answer is the input itself, so you don't need any labels. And since the middle is narrow, copying is impossible: the network has to find patterns."] },
    { h: "PCA with bends", p: [
      "If you build an autoencoder without activation functions, it finds about the same as **PCA**: the best straight directions.",
      "With activations, it can also follow curves. Think of points on a spiral. PCA only sees a flat disc. An autoencoder can learn that **one** number is enough: how far along the spiral you are."] },
    { h: "A worked example: one number in place of two", p: [
      "All the points lie on a parabola, such as (3, 9) and (−2, 4). The encoder keeps only the first number, and the decoder calculates the second by squaring. That's perfect restoration from one number.",
      "A straight line can't do that. Here we write both functions by hand. An autoencoder would have to **learn** them from examples."],
      c: `import numpy as np

x = np.linspace(-3, 3, 61)
data = np.column_stack([x, x ** 2])

encode = lambda p: p[:, 0]                       # 2 numbers -> 1
decode = lambda z: np.column_stack([z, z ** 2])  # 1 number  -> 2
print(np.abs(decode(encode(data)) - data).max())   # 0.0

m = data - data.mean(axis=0)
s = np.linalg.svd(m)[1]
print(f"{s[0]**2 / (s**2).sum():.0%}")           # 71%  best straight line` },
    { h: "What to do with it", p: [
      "**Anomalies:** train only on normal examples. If something strange comes along, the restoration fails, and the error is your alarm.",
      "**Removing noise:** give it a noisy picture and demand the clean one.",
      "**Searching:** the code in the middle is an embedding you can compare."] },
    { h: "Making new things", p: [
      "What happens if you make up a code and send it through the decoder? With a normal autoencoder, mostly rubbish, because there are holes between the known codes.",
      "The **variational autoencoder**, VAE, closes them. It encodes each input as a small cloud and not a point, and all the clouds are kept close together. Then nearly every place in the middle gives something sensible, and you can glide from one face to another."] },
    { h: "Latent diffusion", p: [
      "Image generators such as Stable Diffusion don't work on pixels but on such a code. The picture becomes a much smaller block of numbers, the slow generating happens there, and in the end the decoder turns it into pixels.",
      "For 512 × 512 pixels, that's 786,432 numbers against 16,384, so **48 times fewer**. That's a big reason why it runs on a home computer."] },
    { h: "What people get wrong", p: [
      "**“The better it restores, the better.”** If the bottleneck is too wide, it learns to copy and understands nothing. Then anomalies are restored as well, and your alarm stays quiet.",
      "**“It's a great file compressor.”** It only works for the kind of data it was trained on. JPEG works for any photo.",
      "**“The codes are easy to interpret.”** Mostly each number is a mixture of many things."] },
    { h: "When this matters in your work", p: [
      "Begin with PCA. If its restoration is nearly as good, you don't need a network.",
      "An autoencoder is worth it with pictures, sound and long sensor curves, when you have many examples without labels. Try several widths for the bottleneck, and judge by your **task**, not only by the restoration error."] }],
  uses: [
    { h: "Quality control", p: "Trained on 10,000 perfect parts. Where the restoration differs, there's a scratch." },
    { h: "Smaller transfers", p: "A sensor sends 16 numbers and not 1,000. The decoder is in the data centre." }],
  cases: [C("Stability AI", "In 2022 Stability AI released Stable Diffusion, a model that draws pictures from text. It's based on latent diffusion: an autoencoder shrinks the picture by a factor of 8 on each side, and all the work of generating happens in this small space. According to the company, less than 10 GB of graphics memory was enough for pictures of 512 × 512 pixels within a few seconds. So image generation no longer needed a data centre, and a good gaming computer would do.", "https://stability.ai/blog/stable-diffusion-announcement", "Stability AI: Stable Diffusion launch announcement")],
  research: [
    L("Auto-Encoding Variational Bayes", "https://arxiv.org/abs/1312.6114", "Introduces the VAE."),
    L("High-Resolution Image Synthesis with Latent Diffusion Models", "https://arxiv.org/abs/2112.10752", "The basis of Stable Diffusion."),
    L("Neural Discrete Representation Learning (VQ-VAE)", "https://arxiv.org/abs/1711.00937", "Encodes with a fixed list of building blocks, almost like words."),
    L("Masked Autoencoders Are Scalable Vision Learners", "https://arxiv.org/abs/2111.06377", "Hides most of the picture, so copying is impossible.")],
  links: [],
  cards: [
    Q("Why does an autoencoder need no labels?", "The input itself is the answer it has to restore.", ["The input itself is the answer", "The labels are guessed first", "The decoder creates the labels", "It only copies the labels"], ["input|itself|original"]),
    Q("What is the narrow middle for?", "It makes copying impossible, so the network must find patterns.", ["It forces the network to find patterns", "It makes the training data larger", "It stores the labels of the data", "It keeps every detail safe"], ["pattern|copy|matter"]),
    Q("What does an autoencoder without activation functions find?", "About the same as PCA.", ["About the same as PCA", "About the same as k-means", "Curved shapes only", "Nothing at all"], ["pca"]),
    Q("How does it detect anomalies?", "It restores strange inputs badly, so the error is large.", ["The restoration error is large", "The restoration error is zero", "The code in the middle is empty", "The decoder refuses to work"], ["error"]),
    Q("What does a VAE do differently?", "It encodes clouds and not points, so there are no holes in between.", ["It encodes clouds, without gaps", "It uses no decoder", "It works with labels only", "It makes the middle wider"], ["cloud|gap|hole|distribution"]),
    Q("Why does Stable Diffusion generate in the latent space?", "There are 48 times fewer numbers to process.", ["Far fewer numbers to process", "The colours are more accurate", "The text can be read faster", "It needs no decoder there"], ["fewer|smaller|less"])],
  scenarios: [
    { q: "Your autoencoder checks circuit boards. It restores everything perfectly, even boards with missing parts. No fault is ever reported. What's wrong?",
      points: [P("Bottleneck too wide: it copies", "too wide", "copy", "copies"), P("Make it narrower or hide parts of the picture", "narrower", "hide"), P("Check that there were no faulty ones in training", "in the training", "training data"), P("Test with known faults and set a limit", "known faults", "limit", "50 faulty")],
      model: "It has probably learned to copy. If the middle is too wide, it can pass any picture through without having understood what a proper board looks like. I'd make it narrower step by step. Or I'd hide parts of the picture and have it fill them in: then it draws the missing part, because it belongs there, and the difference shows up. I'd also check whether there were faulty boards in the training data, since then a gap counts as normal. To decide, I need a test: 50 boards with known faults and 500 good ones. I'd choose the width and the limit so that the faults are found without half of the good ones being reported." },
    { q: "A colleague wants to use an autoencoder on a customer table with 25 columns and 2,000 rows, “because PCA is old-fashioned”. What do you advise?",
      points: [P("Too little data for a network", "2,000", "too little", "little data"), P("PCA first, as a comparison", "pca"), P("Easier to explain, same result each time", "explain", "same result"), P("Only switch if the task improves", "only if", "improve", "task")],
      model: "I'd advise starting with PCA. 2,000 rows are very little data for a network, and it could easily learn them by heart. PCA is done in a second, gives the same result every time, and I can explain which columns go into each direction. Then we'd have a number: how well can the table be restored from 5 values? After that my colleague is welcome to try the autoencoder, with the same 5 values and tested on rows it hasn't seen. Only if it's clearly better, and our actual task also improves, is it worth the effort. With pictures or sound, I'd say the opposite. There the network has real advantages." }]
});
POST("association-rules", 0, {
  id: "finding-frequent-sets", title: "Finding frequent sets among billions of baskets", short: "Frequent sets", rel: ["lift-traps", "neighbour-recommendations"],
  subs: ["Too many combinations", "The Apriori trick", "By hand", "FP-Growth", "Just count pairs", "Which time window?"],
  summary: "With 1,000 products there are half a million pairs and 166 million groups of three. One simple observation saves you from counting almost all of them.",
  intro: "You're looking for three friends who are all free on Saturday. If Anna can't come, you needn't ask about a single group with Anna in it. One “no” saves dozens of phone calls.",
  sections: [
    { h: "Too many combinations", p: [
      "A shop with 1,000 products has 499,500 possible pairs. With groups of three, it's over 166 million, and with groups of four, 41 billion. Nobody can count them all.",
      "But nearly all of them hardly ever occur. The trick is to not even look at those."] },
    { h: "The Apriori trick", p: [
      "**If a product is rare, every group with it is at least as rare.** Bread and saffron can't be in more baskets than saffron alone.",
      "So **Apriori** goes level by level. First count single products and throw out the rare ones. Then form pairs only from what's left, count them, and throw out again. Then groups of three from the frequent pairs, and so on.",
      "If 60 of the 1,000 products are frequent, 1,770 pairs remain to be counted and not 499,500."] },
    { h: "By hand", p: [
      "Five baskets: bread and milk; bread, nappies and beer; milk, nappies and beer; bread, milk and nappies; bread, milk and beer. Something must appear at least three times.",
      "Alone, bread has 4, milk 4, nappies 3 and beer 3. All stay. Of the six pairs, only **bread and milk** has 3. So there can't be a frequent group of three at all, and we're finished without checking even one."],
      c: `from itertools import combinations
from math import comb

baskets = [{"bread", "milk"}, {"bread", "nappies", "beer"},
           {"milk", "nappies", "beer"}, {"bread", "milk", "nappies"},
           {"bread", "milk", "beer"}]
count = lambda items: sum(set(items) <= b for b in baskets)

single = [i for i in sorted(set().union(*baskets)) if count([i]) >= 3]
pairs = [p for p in combinations(single, 2) if count(p) >= 3]
print(single)            # ['beer', 'bread', 'milk', 'nappies']
print(pairs)             # [('bread', 'milk')]
print(comb(1000, 2), comb(60, 2))   # 499500 1770` },
    { h: "FP-Growth", p: [
      "Apriori has to go through all baskets again for each level. **FP-Growth** reads them only twice. It packs them into a tree in which baskets with the same beginning share a branch, and finds the frequent groups there.",
      "With much data that's a lot faster. Both find **exactly** the same groups, so it's only a question of speed."] },
    { h: "Just count pairs", p: [
      "In practice, pairs are often enough. Hardly any shop acts on rules with five products.",
      "Then you can do without any clever algorithm: for each basket, write down all pairs, and add up equal ones. That's easy to spread over hundreds of machines, and a simple SQL query is enough for a small shop."] },
    { h: "Limits and time window", p: [
      "The **minimum support** is the most important setting. If it's too high, you only see bread and milk. If it's too low, you drown in chance finds. It's often better to set a different limit for each department, since nobody buys sofas as often as milk.",
      "The **time window** counts, too. A longer one gives more data but mixes summer and Christmas."] },
    { h: "What people get wrong", p: [
      "**“Frequent means interesting.”** Frequent often just means that both are popular. That's what lift is for.",
      "**“We'll find everything rare that way.”** No, the rare things are thrown out first. For those, use item neighbours or embeddings.",
      "**“What's a basket?”** An order, a visit, a customer over a year? The answer decides what the rules mean."] },
    { h: "When this matters in your work", p: [
      "It works wherever things occur **together**: symptoms, error messages, words, clicked pages.",
      "Start small: one department, three months, pairs only, and the 50 strongest rules in a table. Go through it with someone who knows the business."] }],
  uses: [
    { h: "Error messages", p: "Which three warnings come up together before a crash? A “basket” is one hour here." },
    { h: "Courses", p: "Which courses are often taken together? The timetable shouldn't put them at the same time." }],
  cases: [C("Walmart", "Walmart wanted to know which products are bought together, with billions of transactions. The team compared FP-Growth with a simple count of all pairs, and chose the pairs, since those were enough for the purpose and could be spread well over many machines. A run takes about six hours and gives hundreds of thousands of rules per department. They also looked at the time window: with three months, there were more usable rules than with one.", "https://medium.com/walmartglobaltech/scaling-product-recommendations-using-basket-analysis-part-1-8434d4f8756f", "Walmart Global Tech: Scaling product recommendations using basket analysis")],
  research: [
    L("Probabilistic Data Mining with arules", "https://arxiv.org/abs/1911.01225", "Looks at rules with the tools of statistics."),
    L("Item2Vec", "https://arxiv.org/abs/1603.04259", "Learns from baskets, and also copes with rarer products."),
    L("Statistically Sound Pattern Discovery", "https://arxiv.org/abs/1709.03904", "How to separate real patterns from chance."),
    L("Are We Really Making Much Progress?", "https://arxiv.org/abs/1907.06902", "Why simple counting is still a serious opponent.")],
  links: [],
  cards: [
    Q("What does the Apriori trick say?", "If a product is rare, every group with it is at least as rare.", ["Groups with a rare item are rare too", "Rare items always occur in pairs", "Frequent items never occur together", "Large groups are the most frequent"], ["rare"]),
    Q("60 of 1,000 products are frequent. How many pairs do you still have to count?", "60 × 59 / 2 = 1,770.", ["1,770", "499,500", "3,600", "60"], ["1,770|1770"]),
    Q("How do Apriori and FP-Growth differ?", "FP-Growth is faster because it reads the data twice only, but both find the same.", ["Only in speed, not in the result", "FP-Growth finds other groups", "Apriori needs labels", "FP-Growth only finds pairs"], ["speed|fast"]),
    Q("Your minimum support is too low. What happens?", "You get a flood of rules, many of them chance.", ["You drown in chance finds", "You only see bread and milk", "You see no rules at all", "The rules contain only single items"], ["chance|flood|too many"]),
    Q("Why are pairs often enough in practice?", "Hardly anyone acts on rules with many products.", ["Few people act on longer rules", "Longer rules are always wrong", "Customers never buy three things", "Groups of three can't be counted"], ["act|use"]),
    Q("Why isn't Apriori suited to rare products?", "They're thrown out in the first step.", ["They're thrown out first", "They're counted twice", "They always have low lift", "They break the tree"], ["thrown out|removed|drop"])],
  scenarios: [
    { q: "A chain with 40,000 products wants rules for all of them. Your first run with a minimum of 1% of all baskets finds only 25 pairs, all with bread, milk or bananas. What do you do?",
      points: [P("A limit that's too high for most products", "too high", "1%"), P("Different limits per department", "per department", "department"), P("Sort by lift and require a minimum count", "lift", "at least"), P("Embeddings or categories for rare items", "embedding", "category", "categories")],
      model: "With 40,000 products, 1% of all baskets is much too high. Only the everyday things get there. I'd replace the percentage with a count: a pair must appear at least 100 times. And I'd work department by department, so that garden tools aren't measured against milk. Since that gives a lot more rules, I'd sort by lift and not by frequency, or bread will be at the top again. For the really rare products, no counting will help. There I'd first go up a level, “paint” with “brushes” and not one exact tin with one exact brush, or use embeddings learned from the baskets." },
    { q: "You want to find out which error messages occur together before a server crash. How do you turn this into “baskets”, and what do you watch out for?",
      points: [P("Basket: all messages in a window before the crash", "minutes", "hour", "window"), P("Also baskets from quiet times, for comparison", "quiet", "without a crash", "normal"), P("Group similar messages", "same kind", "group", "similar"), P("The order and the cause remain open", "order", "cause")],
      model: "A basket is all the messages of a server in the 30 minutes before a crash. For comparison, I need just as many baskets from quiet times without a crash, or I'll only find messages that are always there. First I'd clean up: “timeout after 3.2 s” and “timeout after 4.1 s” are the same kind of message, so I group them. Each message counts once per basket, even if it comes 500 times. Then I'd look for pairs that are common before crashes and rare otherwise. The rules don't tell me about the order, and they don't show the cause. So I'd take the five strongest and look at the logs with an engineer: which came first?" }]
});
POST("association-rules", 1, {
  id: "lift-traps", title: "Lift, chance and the legend of beer and nappies", short: "Lift and chance", rel: ["finding-frequent-sets", "confounders"],
  subs: ["Tiny numbers", "Searching a lot finds a lot", "Hidden reasons", "Both ways round", "The legend", "A short checklist"],
  summary: "Thousands of rules, and the most exciting ones are usually wrong. A few simple checks separate the real finds from the lucky ones.",
  intro: "If a million people each toss a coin 20 times, about one of them gets 20 heads in a row. The newspapers would write about their special talent. The more you search, the more miracles you find.",
  sections: [
    { h: "Tiny numbers, giant lift", p: [
      "**Lift** tells you how much more often two things occur together than by chance. But it loves the rare. If two products have each been bought **once** among 1,000 baskets, and by accident in the same one, the lift is **1,000**.",
      "That's one person with an unusual shopping list. So always look at the **count** as well, and demand at least 30 or 50 shared baskets."] },
    { h: "Searching a lot finds a lot", p: [
      "You test a million pairs, and each has a chance of only 1 in 1,000 to look striking by accident. Then you get **1,000** false finds, all with an impressive “p < 0.001”.",
      "There are two remedies. Be stricter the more you test. Or, simpler: find the rules in one half of the data, and check them **in the other half**. Chance rarely strikes twice."],
      c: `def lift(n, a, b, both):
    return (both / n) / ((a / n) * (b / n))

print(round(lift(1000, 1, 1, 1)))          # 1000   one single basket
print(round(lift(1000, 200, 150, 45), 2))  # 1.5    45 baskets
print(round(1_000_000 * 0.001))            # 1000   false finds` },
    { h: "Hidden reasons", p: [
      "Ice cream and sun cream have a high lift. The reason is the **weather**. If you put sun cream next to the ice cream in winter, nothing happens.",
      "Season, special offers, the size of the basket and the branch are the usual suspects. Someone who buys 60 things has almost anything together with anything. Calculate the lift separately for summer and winter, or for small and large baskets. If it disappears, that was the reason."] },
    { h: "Both ways round", p: [
      "Lift has **no direction**: it's the same for “TV and cable” and “cable and TV”. **Confidence** does have one. 40% of people who buy a TV may take a cable, but only 2% of those who buy a cable also want a TV.",
      "So recommend the cable with the TV, and not the other way round. Lift finds the pair, and confidence shows the direction."] },
    { h: "The legend of beer and nappies", p: [
      "Everyone in the field knows it: a supermarket finds that men who buy nappies on Friday evening also take beer, puts both side by side, and sales explode.",
      "There's a true core, and it's in the example below. But nobody seems to have moved any shelves, and there's no evidence of a rise in sales. The story shows less about shopping and more about how much we **like** surprising patterns."] },
    { h: "What people get wrong", p: [
      "**“Lift below 1 is boring.”** On the contrary, it may show products that replace each other, like two brands of coffee.",
      "**“The rule holds for everyone.”** Perhaps it only comes from one branch with a special offer.",
      "**“Lift 3 means three times the sales.”** Lift describes what happened. It doesn't tell you what a change would do."] },
    { h: "When this matters in your work", p: [
      "Before you show anyone a rule, go through the list: At least 50 shared baskets? Also true in the other half of the data? Also in summer **and** winter? Is it something people don't already know? Could someone act on it?",
      "Of 10,000 rules, perhaps 20 are left. Those are worth talking about."] }],
  uses: [
    { h: "Side effects", p: "Medicine and symptom together more often than expected? A hint, but illness may explain both." },
    { h: "Fraud rings", p: "Accounts that keep appearing together are suspicious. Families do too, though." }],
  cases: [C("Osco Drug", "In 1992, a team led by Thomas Blischok at Teradata looked at about 1.2 million baskets from 25 or so shops of the American chain Osco Drug. They noticed that between 5 and 7 in the evening, beer and nappies were often bought together. That's the true part. The chain seems never to have acted on it. All the rest, the young fathers, Friday, the moved shelves and the rising sales, was added over the years as the story was told again and again.", "https://www.theregister.com/2006/08/15/beer_diapers/", "The Register: The beer and nappies legend")],
  research: [
    L("Statistically Sound Pattern Discovery", "https://arxiv.org/abs/1709.03904", "How to test many patterns without fooling yourself."),
    L("Probabilistic Data Mining with arules", "https://arxiv.org/abs/1911.01225", "Compares real baskets with purely random ones."),
    L("To Explain or to Predict?", "https://arxiv.org/abs/1101.0891", "Why a good pattern isn't an explanation."),
    L("Efficient Discovery of Association Rules and Frequent Itemsets Through Sampling", "https://arxiv.org/abs/1111.6937", "How large a sample must be so that its rules can be trusted.")],
  links: [],
  cards: [
    Q("Two products were each bought once, in the same one of 1,000 baskets. What's the lift, and what's it worth?", "1,000, but worthless, because it's one single basket.", ["1,000, but it's just one basket", "1, so there's no connection", "1,000, so a very strong rule", "0.001, so they avoid each other"], ["1,000|1000", "one|single"]),
    Q("You test a million pairs with a 1 in 1,000 chance of a false find. How many do you expect?", "1,000.", ["1,000", "1", "10", "100,000"], ["1,000|1000"]),
    Q("How do you check rules simply and reliably?", "Find them in one half of the data and test them in the other half.", ["Test them on the other half", "Test them on the same data again", "Sort them by lift", "Keep only the surprising ones"], ["other half|new data|second half"]),
    Q("Ice cream and sun cream have a high lift. What's behind it?", "The hot weather drives both.", ["Hot weather drives both", "Ice cream causes sunburn", "Sun cream makes you hungry", "The two replace each other"], ["weather|heat|summer|hot"]),
    Q("Which measure shows whether to recommend the cable with the TV or the reverse?", "Confidence, since lift is the same both ways.", ["Confidence", "Lift", "Support", "All three equally"], ["confidence"]),
    Q("What may a lift clearly below 1 tell you?", "The two products replace each other.", ["The two replace each other", "The two were never bought", "The two need each other", "The numbers are wrong"], ["replace|instead|either"])],
  scenarios: [
    { q: "An intern is excited: “Lift 240 for goat's cheese and tent pegs!” What do you ask, and how do you explain it?",
      points: [P("How many shared baskets?", "how many"), P("Rare things get a high lift by chance", "rare", "chance", "accident"), P("Test on other data", "other months", "other data", "second half"), P("Praise and a rule for next time", "good", "next time", "at least")],
      model: "I'd be glad about the enthusiasm and ask: how many baskets is that? Probably three or four. Both products are rare, so chance would lead us to expect practically none together, and then even three give a huge lift. Among hundreds of thousands of pairs, there will always be a few such accidents. We can check quickly: does the pair appear in other months as well? If it does, there may be a campsite next door, and that would be a nice discovery. If not, it was one group of campers with good taste. For next time, I'd suggest a filter of at least 50 shared baskets and then sorting by lift. That will also give good surprises, and real ones." },
    { q: "A rule says: “Baby food and coffee, lift 1.8.” The manager wants to put coffee into the baby aisle. What do you check first?",
      points: [P("Large baskets explain both", "large shop", "size of the basket", "full trolley"), P("Offers, branch, season", "offer", "branch", "season"), P("Many shared baskets and stable?", "how many", "each month", "stable"), P("Test it in some branches", "ten branches", "test", "some branches")],
      model: "I'd first check the size of the baskets. Families do one large shop a week, and a full trolley contains both baby food and coffee, along with nearly everything else. If I only compare baskets of a similar size and the lift falls to 1.1, that was the reason. Then I'd look at whether there was an offer, and whether the rule holds in each month and each branch. If it survives, it still doesn't mean that moving the coffee helps, because these people buy it already. So I'd do a test: coffee in the baby aisle in ten branches, not in ten similar ones, for four weeks. What counts is whether **more** coffee is sold altogether." }]
});
POST("association-rules", 2, {
  id: "rules-to-tests", title: "From a rule to a proof: testing recommendations", short: "Rules to tests", rel: ["lift-traps", "confounders"],
  subs: ["What a rule can't say", "The experiment", "Is it chance?", "Total, not clicks", "Judging from old data", "The highest-paid opinion"],
  summary: "A rule says that people bought two things together. It doesn't say that your recommendation will change anything. Only a test shows that.",
  intro: "A cockerel crows, and the sun rises. The rule is perfect: 100% confidence, every single day. If you want to know whether the cockerel is needed, you have to keep it quiet for one morning.",
  sections: [
    { h: "What a rule can't say", p: [
      "“80% of people who buy a printer also buy paper.” If you now recommend paper with every printer, you'll sell a lot of it and feel great. But perhaps those people would have bought it **anyway**.",
      "The value of a recommendation isn't how many people click. It's how many **more** buy than without it."] },
    { h: "The experiment", p: [
      "You need two groups that differ in one thing only. Chance decides who sees the recommendation and who doesn't. This is an **A/B test**. Because it's random, season, taste and income are the same in both, and any difference comes from the recommendation.",
      "Before you start, write down: what do you measure, how long does it run, and what will you decide at what result?"] },
    { h: "A worked example: is it chance?", p: [
      "Without a recommendation, 500 of 10,000 people buy (5.0%), and with it 560 of 10,000 (5.6%). That's 12% more. Great?",
      "We calculate how far apart the two are compared with the usual fluctuation. The result is **1.89**, and 1.96 is the common limit. So it isn't quite certain: with no effect at all, you'd see a difference this large in about 6% of cases. The honest answer is “promising, let's go on testing”, ideally with a new, larger group."],
      c: `from math import sqrt, erf

def compare(a, n_a, b, n_b):
    pa, pb, p = a / n_a, b / n_b, (a + b) / (n_a + n_b)
    z = (pb - pa) / sqrt(p * (1 - p) * (1 / n_a + 1 / n_b))
    return round(z, 2), round(1 - erf(abs(z) / sqrt(2)), 3)

print(compare(500, 10_000, 560, 10_000))     # (1.89, 0.058)
print(compare(1500, 30_000, 1680, 30_000))   # (3.28, 0.001)` },
    { h: "Measure the total, not the clicks", p: [
      "A new box takes attention away from the others. Perhaps 1,000 people click on it, and 900 of them would otherwise have bought through the search.",
      "So measure the turnover **per visitor** in the whole shop. And look at things that must not get worse: returns, loading time, and people who give up."] },
    { h: "Judging from old data", p: [
      "Can you test without an experiment? Partly. If you know how likely the old system was to show each thing, you can give more weight to what was rarely shown, and estimate how a new system would have done. It's called **counterfactual evaluation**.",
      "It only works if the old system tried out enough. About things that were never shown, the data says nothing."] },
    { h: "What people get wrong", p: [
      "**“After three days it's significant, so stop.”** If you look every day and stop at the first good moment, you'll fool yourself. Set the length beforehand.",
      "**“No effect, so a failure.”** You've just saved yourself from building something useless.",
      "**“Before and after is enough.”** Last week it rained. You need both groups at the same time."] },
    { h: "When this matters in your work", p: [
      "Whenever you want to say “this brings in more”. Choose the three best rules, build the simplest version of each, and test it.",
      "With few visitors, you'll only see large effects. Then test bold changes and not the colour of a button. Roughly: halve the effect, and you need **four times** as many people."] }],
  uses: [
    { h: "Shelves in shops", p: "Ten branches with the new arrangement, ten similar ones without. Four weeks, then compare." },
    { h: "Emails", p: "One random tenth gets no recommendation at all. This shows what it's really worth." }],
  cases: [C("Amazon", "Greg Linden had an idea at Amazon: recommendations in the shopping cart, just before paying. A senior manager was against it, for fear it would distract people from paying, and forbade further work on it. Linden ran an experiment all the same. The feature won so clearly that leaving it out would have cost a lot of money, and it was introduced. The story is now told to show that a cheap test should beat the opinion of the highest-paid person in the room.", "https://ai.stanford.edu/%7Eronnyk/2012-09ACMRecSysNR.pdf", "Ron Kohavi: Online controlled experiments (talk at RecSys 2012)")],
  research: [
    L("Counterfactual Reasoning and Learning Systems", "https://arxiv.org/abs/1209.2355", "Estimating what would have happened, using adverts as an example."),
    L("Offline A/B Testing for Recommender Systems", "https://arxiv.org/abs/1801.07030", "Shows how to judge ideas with old data before a real test."),
    L("Recommendations as Treatments", "https://arxiv.org/abs/1602.05352", "Treats a recommendation like a medicine whose effect you test."),
    L("Top-K Off-Policy Correction for a REINFORCE Recommender", "https://arxiv.org/abs/1812.02353", "How YouTube corrects for what the old system chose to show.")],
  links: [],
  cards: [
    Q("80% of printer buyers also buy paper. Why might recommending it bring nothing?", "They'd have bought the paper anyway.", ["They'd have bought it anyway", "80% is too little for a rule", "Paper is too cheap to recommend", "Printers are sold too rarely"], ["anyway"]),
    Q("Why does chance decide who's in which group?", "So the groups differ only in the recommendation.", ["So the groups are otherwise alike", "So both groups are the same size", "So nobody notices the test", "So the test ends faster"], ["alike|same|only"]),
    Q("5.0% against 5.6%, with a test value of 1.89 and a limit of 1.96. What do you say?", "Promising but not certain, so test further.", ["Promising, but not yet certain", "Clearly proven, so launch it", "Clearly without any effect", "The recommendation does harm"], ["not|promising"]),
    Q("Why measure turnover per visitor and not clicks on the box?", "The box may only take purchases away from other places.", ["The box may just shift purchases", "Clicks can't be counted", "Turnover changes faster", "Clicks are always wrong"], ["shift|take|move|elsewhere"]),
    Q("What's wrong with stopping as soon as it's significant?", "If you look often enough, chance will get you there at some point.", ["Looking often finds lucky moments", "The test then becomes too expensive", "The groups become unequal in size", "Significant results are always wrong"], ["luck|chance"]),
    Q("The effect you want to see is half as large. How many more people do you need?", "About four times as many.", ["About four times as many", "About twice as many", "About half as many", "Just the same number"], ["four|4"])],
  scenarios: [
    { q: "Your box “goes well with this” gets lots of clicks, and those who click spend 40% more. The boss wants to celebrate. What do you say?",
      points: [P("Those who click wanted to buy anyway", "anyway", "keen", "already"), P("Compare random groups with and without", "random", "with and without", "half"), P("Measure turnover per visitor", "per visitor"), P("Good sign, but not proof", "good sign", "not a proof", "not proof")],
      model: "It's a good sign that people use it, but it's not proof. Those who click are keen shoppers already, and they'd perhaps have spent 40% more anyway. We're comparing two different kinds of people. To find out, we hide the box from a random tenth of visitors for four weeks and compare the turnover per visitor of the two groups, including those who don't click. If the group with the box spends 2% more, that's a wonderful result, and we know what it's worth in a year. If there's no difference, the box only shifts purchases that would have happened anyway. I'd suggest we save the celebration for four weeks from now." },
    { q: "You run a small shop with 300 orders a week. Someone recommends an A/B test for a new recommendation that might bring 3% more. Is that sensible?",
      points: [P("Far too few orders for 3%", "too few", "far too", "years"), P("Test something bigger", "bigger", "bold", "large"), P("Ask customers, watch them", "ask", "watch", "talk"), P("Low risk: just do it and keep an eye on it", "just do it", "risk", "simply")],
      model: "Not in this form. With 300 orders a week, 3% more is nine orders, and that disappears in the normal ups and downs. It would take years until we knew. If the recommendation is cheap and can hardly do any harm, I'd simply introduce it and keep an eye on it. For learning, I'd rather do something else: watch five customers while they shop, and ask the last 20 what they were missing. If I do test, then something bold, such as a complete set at a special price, that could bring 30% more. And even then I'd fix the length beforehand, say eight weeks, and not look at it every day." }]
});

/* The names shown in the dropdown under each fundamentals lesson, in the order of the posts. */
(() => {
  const SUBS = {
    "linear-regression": ["Outliers", "Confounders", "Prediction intervals"],
    "gradient-descent": ["Learning rate schedules", "Batch size", "Momentum and Adam"],
    "overfitting": ["Fair comparisons", "Regularisation", "Data leakage"],
    "logistic-regression": ["Calibration", "Choosing a threshold", "Rare classes"],
    "k-nearest-neighbours": ["Distance measures", "Curse of dimensionality", "Customers also bought"],
    "semi-supervised-learning": ["Pseudo-labels", "Active learning", "Self-supervised learning"],
    "convolutional-networks": ["Receptive field", "Data augmentation", "Transfer learning"],
    "recurrent-networks": ["Vanishing gradients", "LSTM gates", "Encoder and decoder"],
    "k-means": ["Choosing k", "Good starts", "Density clusters"],
    "dimensionality-reduction": ["PCA by hand", "Reading maps", "Autoencoders"],
    "association-rules": ["Frequent sets", "Lift and chance", "From rules to tests"]
  };
  for (const l of window.LESSONS) if (SUBS[l.id]) l.subs = SUBS[l.id];
})();
