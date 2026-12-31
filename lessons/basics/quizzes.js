/* Quiz questions for the Fundamentals posts, shown at the end of each post.
   Each line: question, right answer, three wrong answers, a short explanation.
   Add new questions at the end and never reorder them: progress is saved by position. */
(() => {
  const QUIZ = {
    "fundamentals": [
      ["Which of the four subjects keeps a system on course by measuring and correcting?","Control theory","Statistics","Operations research","Artificial intelligence","A thermostat and an autopilot both work this way: measure, compare, correct."],
      ["A chess program follows only rules its author wrote by hand. What is it?","AI, but not machine learning","Machine learning, but not AI","Deep learning, since chess is hard","None of these, since it doesn't learn","AI is the widest term. Machine learning is the part where nobody writes the rules."],
      ["You have a pile of customer data and ask “what's in there?”. Which kind of learning fits?","Unsupervised learning","Supervised learning","Reinforcement learning","Semi-supervised learning","There are no answers to learn from, only data to describe."],
      ["When does reinforcement learning fit best?","When rewards for a series of actions come later","When every example comes with its answer","When a few examples have labels and most don't","When you want groups in unlabelled data","The system tries things, gets a reward or not, and learns which actions pay off."],
      ["Where does most of the time in a machine learning project usually go?","The question and the data","Choosing the network's size","Training the final model","Writing the report","A simple model with good data nearly always beats a clever one with poor data."],
      ["You have a table with 2,000 rows. What is a sensible first model?","A line or a few decision trees","A deep network with many layers","A language model trained from scratch","Reinforcement learning with rewards","On small tables, simple methods are often better, and they give you a baseline."]
    ],
    "linear-regression": [
      ["What is the intercept of a regression line?","Its value when the input is zero","Its value at the average input","The change per unit of input","The average size of the residuals","The intercept is where the line starts, and the slope says how fast it rises."],
      ["What is a residual?","The gap between a point and the line","The gap between two neighbouring points","The part of the data left out of training","The slope left after scaling","Squaring the residuals and averaging them gives the mean squared error."],
      ["What is a drawback of squaring the errors?","One extreme value can pull the whole line","Errors above and below cancel out","Small errors count more than large ones","The best line can't be calculated","A big mistake counts much more than several small ones, so one crazy value has great power."],
      ["In rent = 9 × size + 80 × balcony + 400, what does the 80 mean?","A balcony adds $80 if size stays the same","Flats with a balcony cost $80 on average","80% of flats have a balcony","A balcony causes 80% of the rent","Each weight is the effect of its input while the others are held still."],
      ["Why is it still linear regression if you use the square of a house's age as an input?","The weights still enter linearly","Squares are straight lines up close","The residuals become linear","Age has no effect once squared","You may bend the inputs as you like. “Linear” is about the weights."],
      ["Your line was fitted on flats of 30 to 90 m². What about a 500 m² flat?","The prediction is little more than a guess","The prediction is as good as for 60 m²","The slope doubles outside the range","The model returns the average rent","Outside the range of your data, nobody knows if the line still holds."]
    ],
    "gradient-descent": [
      ["Why don't we calculate a neural network's best weights directly?","No formula for them exists","The formula works only on small batches","It would give too low a loss","Its gradient is always zero","For a straight line there is a formula. For millions of weights you go step by step."],
      ["Loss is (w − 3)² and the steps shrink as w nears 3, at a fixed learning rate. Why?","The gradient gets smaller near the bottom","The learning rate goes down by itself near 3","The batches get smaller","The loss becomes negative","The ground flattens near the bottom, so the same rate gives a smaller step."],
      ["What is an epoch?","One pass through all the training data","One update of the weights","One group of examples","One test on data the model has never seen","An epoch is made of many batches, with one step for each."],
      ["What is a warm-up?","Starting with small steps before going fast","Training first on the easiest examples","Running the test set before training","Starting from a model someone else trained","You start gently for a few hundred steps, then speed up, then slow down at the end."],
      ["What does momentum add to plain SGD?","It keeps moving in a direction that has worked","It gives larger batches over time","It removes the need for a learning rate","It checks every single example before taking a step","Like a rolling ball, the model carries some of its earlier movement along."],
      ["Your loss barely moves from the start. What do you try first?","A higher learning rate","A lower learning rate","Fewer training examples","A larger test set","If it jumps, lower the rate. If it barely moves, raise it."]
    ],
    "overfitting": [
      ["Training and validation error are both high and close together. What do you have?","Underfitting","Overfitting","A data leak","Double descent","The model is too simple and misses even the pattern."],
      ["Training error keeps falling while validation error rises. What has begun?","The model is memorising noise","The model is underfitting","The learning rate is too small","The validation set is too large","At first both fall. When they part ways, the memorising has begun."],
      ["What does dropout do?","Switches off random parts during training","Removes the hardest examples from the data","Deletes weights after training","Stops training at the best moment","The network can't rely on single paths, so it learns sturdier patterns."],
      ["What does regularisation do?","It puts a price on complexity","It adds more training data","It scales inputs to the same range","It splits data by date","For example, it punishes large weights, so the model needs a good reason to use them."],
      ["Several X-rays of each patient are in your data. How do you split it?","By patient, so nobody is in both sets","At random, so that each picture has the same chance","By file size, half and half","By label, healthy against ill","Otherwise the same patient is in training and test, which is a leak."],
      ["You adjust a prompt until your 20 examples all work. What should you do next?","Check it on examples you haven't used","Ship it, since all 20 pass","Add the 20 examples to the prompt","Run the same 20 again","You've fitted the prompt to those 20. Only fresh examples show if it really works."]
    ],
    "logistic-regression": [
      ["What does a score of 0 become after the sigmoid?","50%","0%","100%","It depends on the weights","Large scores come out near 1, very negative ones near 0, and 0 sits in the middle."],
      ["Study hours raise the pass probability. Where does one extra hour help most?","In the middle of the S curve","At the very bottom","At the very top","Equally at every point of the curve","At the ends, the curve is nearly flat, so an extra hour hardly changes anything."],
      ["A filter marks 100 emails as spam and 80 really are. What is 80%?","Its precision","Its recall","Its accuracy","Its threshold","Precision asks how many of the marked ones were right."],
      ["You make the threshold for “spam” stricter. What usually happens?","Precision rises and recall falls","Recall rises and precision falls","Both rise","Both fall","It marks fewer emails and is right more often, but it misses more real spam."],
      ["What does softmax do?","Turns one score per class into shares of 100%","Picks the class that has the most training examples","Lowers the loss when the model is unsure","Smooths the weights during training","It's the sigmoid for several classes."],
      ["A calibrated model says 70% for many cases. What should you see?","About 70 of 100 such cases are true","Each of those cases is true","The model is right 70% of the time overall","70% of the data is in one class","Calibration means that the stated probabilities match what really happens."]
    ],
    "k-nearest-neighbours": [
      ["How does KNN predict a number, such as a price?","It averages the k closest examples","It takes a vote among all examples","It draws a line through the data","It returns the largest neighbour","For a category the neighbours vote, and for a number you take their average."],
      ["What happens if k is very large?","The most common class always wins","Each odd point gets its own territory","Ties become impossible","Distances no longer need scaling","Everyone votes, so the method underfits."],
      ["When does KNN do most of its work?","When a question comes in","During training","When the data is labelled","When k is chosen","Nothing is learned beforehand, which is why it's called a lazy learner."],
      ["How do you make KNN forget one customer?","Delete that example","Retrain on the rest","Lower k by one","Scale the inputs again","The data is the model, so there is nothing else to change."],
      ["Why pick an odd k when there are two classes?","To avoid ties in the vote","To make the search faster","To avoid scaling","To reduce the dimensions","With 5 or 11 voters and two classes, one side always wins."],
      ["KNN with k = 1 is perfect on its training data. What does that tell you?","Nothing, as each point is its own neighbour","It will be just as perfect on new data","The inputs were scaled well","The classes don't overlap","You still need a test set, even though nothing is trained."]
    ],
    "semi-supervised-learning": [
      ["What does unlabelled data show a model?","The shape of the data","The names of the classes","The cost of each mistake","The best learning rate","Seeing the clouds of points lets you draw the border through the gap."],
      ["You accept only pseudo-labels the model is over 95% sure of. What do you get?","Fewer new examples, but cleaner ones","More new examples, but noisier ones","A perfect set of labels","The same examples as before","A strict threshold limits how far the model spreads its own mistakes."],
      ["What does FixMatch ask of the model?","The same answer for a lightly and a heavily changed picture","A label from a person for every unclear picture","A new picture made from each labelled one","A good guess at the part of the picture that was covered up","It labels the lightly changed version, and if it's sure, the heavily changed one must match."],
      ["What is self-supervised learning?","The data provides its own question and answer","The model picks cases for people to label","A few labels are spread over the rest","Two models check each other's labels","Guessing the next word needs no labels from people."],
      ["Your unlabelled X-rays come from a different hospital. What is the risk?","Results can get worse","Training needs no labels","The threshold must be 100%","Pseudo-labels can't be made","Unlabelled data helps only if it comes from the same source as your problem."],
      ["Where should your real labels always be used?","In the test set","Only for pseudo-labels","Only for the first round","In the unlabelled pool","Pseudo-labels are never for testing, or you measure the model against itself."]
    ],
    "neural-networks": [
      ["What makes a layer “hidden”?","It lies between input and output","Its weights can't be inspected","It is switched off after training","It has no activation function","Each hidden layer works with what the one before it has found."],
      ["If a neuron's function is a sigmoid, which known method is it?","Logistic regression","Linear regression","K-nearest neighbours","K-means","A weighted sum plus a bias, bent into a value from 0 to 1, is exactly that."],
      ["A weight has a gradient of −24, another one of −4. What does gradient descent do?","Raises both, the first one more","Lowers both, the first one more","Raises the first and lowers the second","Changes only the second","A negative gradient means that turning the weight up lowers the loss."],
      ["What does “deep” mean in deep learning?","The network has many layers","The network understands its input","The training data goes far back","Each layer has many neurons","It says nothing about understanding, only about the number of layers."],
      ["Which shape of network lets each word look directly at all the others?","A transformer","A recurrent network","A convolutional network","A single neuron","That direct look is why transformers replaced recurrent networks for language."],
      ["In theory a large network can represent almost any function. What does that not promise?","That training will find it","That it has enough weights","That it uses activation functions","That its layers are connected","Being able to represent something and being able to learn it are two different things."]
    ],
    "convolutional-networks": [
      ["You shuffle all pixels the same way in every photo. Why wouldn't an ordinary network care?","It doesn't know which pixels are neighbours","It sees only the average colour","It shares its weights across the picture","It looks only at the largest pixels","It connects everything with everything, so position means nothing to it."],
      ["A filter with −1 on the left and +1 on the right lies on an evenly bright area. What comes out?","0","9","27","−9","Minus and plus cancel out. Only a change in brightness gives a strong result."],
      ["Two 3 × 3 filters follow each other. How many pixels across does the second one see?","5","3","6","9","One sees 3, two in a row see 5, and three see 7. This is the receptive field."],
      ["Who decides what the filters of a trained CNN look for?","Gradient descent, during training","The engineer, before training","The person labelling the pictures","Chance, when training starts","People used to design filters by hand. A CNN learns them by itself."],
      ["Before ResNet, what happened to networks beyond about 20 layers?","They got worse","They got better but slower","They needed no labels","They stopped using filters","The signal got lost on the way back, until shortcuts around the blocks solved it."],
      ["You have a few hundred pictures per class. What is a good start?","A pretrained network with a new end","A new CNN trained from zero","A large MLP on the raw pixels","Hand-made filters only","The early layers already know edges and shapes, so only the end needs retraining."]
    ],
    "recurrent-networks": [
      ["Why can an RNN read a sentence of any length?","It uses the same weights at each step","It has a layer for every word","It cuts long sentences to a fixed size","It reads all words at the same time","In diagrams it's only drawn unrolled. It is one network, used again and again."],
      ["New memory = 0.5 × old memory + input. A 1 comes in, then zeros. What is left after three more steps?","0.125","0.5","1.5","0","The memory goes 1, 0.5, 0.25, 0.125. That's how a simple RNN forgets."],
      ["The gradient is multiplied by 1.1 at each of 50 steps back. What happens?","It explodes to over 100 times its size","It shrinks until almost nothing is left","It stays about the same","It becomes negative","With 1.1 it grows to 117 times its size. With 0.9 only 0.5% would be left."],
      ["The forget gate of an LSTM stays close to 1. What happens to the stored information?","It survives for many steps","It is erased at once","It is read out at each step","It is replaced by the new input","A gate near 1 is open, so what is on the second track passes almost unchanged."],
      ["In early translation systems, what did the encoder do?","Squeezed the sentence into one vector","Wrote the translation word by word","Picked which word to look back at","Checked the grammar of the result","The decoder then wrote the new sentence from that single vector."],
      ["You want to forecast next week's sales. What should you try first?","“Same as last week”","An LSTM","A transformer","An encoder and decoder","Simple methods come first for time series. An LSTM has to earn its place."]
    ],
    "unsupervised-learning": [
      ["A shop asks which products are bought together. Which task is that?","Association","Clustering","Dimensionality reduction","Anomaly detection","The result is a list of rules, such as butter with bread."],
      ["You turn 500 columns into 20 and lose as little as possible. What is that?","Dimensionality reduction","Clustering","Association","Supervised classification","PCA is the usual starting point for it."],
      ["One method groups buttons by colour, another by size. Which one is right?","Both, as it depends on what you call similar","The one with fewer groups","The one by size, as size is a number","Neither, as there are no labels to check them","Without answers, the result depends on the features and the idea of similarity."],
      ["How can you check if the groups are stable?","Repeat with half the data and compare","Add more groups until nothing changes","Measure the accuracy on the labels","Look at the largest group only","If a new start or half the data gives other groups, don't build on them."],
      ["Someone says: “No labels means no bias.” What is wrong with that?","Choosing the columns is already an opinion","Unlabelled data always has errors","Bias only exists in small data sets","Clusters always contain a few hidden labels","What you give the method decides what it can find."],
      ["You can now name exactly what you're looking for. What next?","Label some examples and use supervised learning","Ask for more clusters","Drop the columns that don't fit","Run the clustering again on much more data","For a question you can name, supervised learning nearly always does better."]
    ],
    "k-means": [
      ["Where does the “means” in k-means come from?","Each centre moves to its points' average","Each point is replaced by the mean column","It averages the results of k runs","It finds the mean number of groups","Assign to the nearest centre, then move each centre to the average. Repeat."],
      ["Why does k-means always come to an end?","No step makes the total distance larger","It stops after ten rounds by rule","Each round removes one group","The centres move at a fixed speed each round","Every step lowers the total distance or leaves it unchanged."],
      ["What does k-means++ improve?","It spreads the starting points out","It picks the number of groups for you","It removes outliers first","It allows curved groups","Good starts make it less likely that two centres share one cloud."],
      ["What is the “elbow”?","The bend after which more groups hardly help","The point that is farthest from every centre","The round in which nothing changes","The border between two groups","You draw the total distance for each k and look for the bend. Often there isn't a clear one."],
      ["Your groups are long and curved. Why does k-means struggle?","Only the distance to the centre counts","It needs at least ten groups","It can't handle two columns","Curved groups don't have an average","It cuts such shapes apart. Methods that follow density do better."],
      ["A photo with 16 million colours becomes one with 64. How can k-means do that?","It replaces each colour with its centre","It deletes the rarest pixels","It blurs neighbouring pixels","It keeps every 64th colour it finds","Each pixel then only needs the number of its colour."]
    ],
    "dimensionality-reduction": [
      ["How does PCA's second component lie to the first?","At a right angle","In the same direction","At any angle that fits a curve","Halfway between two columns","It takes as much as possible of the spread that is left over."],
      ["Why can fewer columns make a model more stable?","Many columns say nearly the same thing","Models can only read two columns","Fewer columns always mean more rows","The labels become more accurate","Height in centimetres and in inches is one fact, not two."],
      ["What do t-SNE and UMAP try to keep?","Close points stay close","Island sizes stay exact","Large distances stay exact","Columns keep their meaning","That's why neighbours are worth reading, and distances between islands are not."],
      ["How does an autoencoder shorten data?","By pushing it through a narrow waist","By dropping the least used columns","By sorting rows into groups","By rounding numbers to integers","What fits through the waist and can be restored at the other end is the short version."],
      ["On which data do you fit PCA before testing a model?","The training data only","All data, to be fair","The test data only","New data from next month","Otherwise a little of the test leaks into training."],
      ["You want to keep a few of the original columns, unchanged. What is that called?","Feature selection","PCA","Clustering columns","An embedding","PCA mixes all columns into new ones, so it can't do this."]
    ],
    "association-rules": [
      ["Saffron is in very few baskets. Why might you ignore its rules?","Their support is too low","Their lift must be 1","Their confidence must be zero","They can't be counted","Support says how often things occur together at all, and filters out coincidences."],
      ["Butter is on 200 receipts, and 160 of those have bread. What is the confidence of butter → bread?","80%","40%","16%","2","160 of 200. The other way round it would be a different number."],
      ["What does a lift below 1 mean?","The two avoid each other","The two are both rare","The rule was tested too little","One causes the other","They meet less often than chance alone would bring them together."],
      ["How is lift different from confidence?","It takes into account how common B is","It counts only the rare products","It changes when you swap A and B round","It ignores baskets without A","Everyone buys milk anyway. Lift sees that, confidence doesn't."],
      ["You get 50,000 rules. What is a sensible next step?","Sort by lift and ask for a minimum of cases","Keep all rules with 80% confidence","Lower the support to find better ones","Lower the support until better ones turn up","Most rules are trivial or repeat each other, so filter before anyone reads them."],
      ["Sun cream → ice cream has a high lift. What does the rule tell you?","That they go together, not why","That sun cream sells ice cream","That ice cream is bought first","That one should be cheaper","Both sell because of the sun. A rule never says what causes what."]
    ],
    "regression-outliers": [
      ["A point is 100 away from the line and another 10 away. How do their squared errors compare?","100 times larger","10 times larger","Twice as large","90 larger","100² is 10,000 and 10² is 100, so the far point dominates."],
      ["One flat costs 120 instead of 1,200 in your table. What should you do?","Correct it, as it's a typing error","Keep it, as all data is real","Delete every cheap flat","Raise the other prices to match","First find out what the point is. A clear typing error can be fixed."],
      ["Your best customer spends a hundred times more than the rest. Why not delete them?","They're real and matter to the forecast","Their value changes the average only a little","Deleting rows is never allowed","The line needs an odd number of points","Your forecast would be neat and your budget wrong."],
      ["What does winsorizing do?","Sets extreme values to a chosen limit","Removes every value above the average","Takes the logarithm of each value","Replaces outliers with zero","For example, everything above the 99th percentile is set to that percentile."],
      ["Your prices have a long, wild tail. Which change of scale often helps?","The logarithm","The square","Rounding to whole numbers","Subtracting the smallest","It pulls in very large values and leaves the order as it was."],
      ["The line changes a lot when you leave out two extreme points. What should you do?","Show both lines","Report only the neater line","Leave out two more points","Use the average of both slopes","That difference is your finding, so don't hide it."]
    ],
    "confounders": [
      ["Towns with more fire engines have more fires. What explains it best?","The size of the town","Engines cause fires","Fires are counted wrongly","Pure chance","Large towns have more of both, so the size is the confounder."],
      ["What does “controlling for” something mean in a regression?","Adding it as an input","Keeping it secret from the model","Removing its rows","Setting it to zero","The weight you care about is then judged with that thing held still."],
      ["Which things should you control for?","Those that come before your input","Those that result from your input","All columns you have","Only those with large numbers","If you control for a result of your input, you remove the very path it works through."],
      ["You have ten times more data but still ignore the season. What happens to the wrong number?","It becomes more precise, but stays wrong","It slowly moves towards the true value","It becomes zero","It changes at random","More data can't fix a missing explanation."],
      ["A study says “we controlled for everything”. How should you read that?","For everything they had measured","For everything that exists","The link is proven to be causal","The study was an experiment","Motivation, health and trust are rarely in a table."],
      ["Users who use a feature stay longer. What is the best way to know if it's the cause?","Give it to a random half and compare","Ask the users who like it","Collect more of the same data","Push everyone to use it and wait","Chance spreads all other differences evenly over both groups."]
    ],
    "prediction-intervals": [
      ["The interval for the average rent is narrow, but wide for one flat. Why?","Single flats vary, whatever the line says","The average was measured wrongly","One flat has less data than the average","Wide intervals mean a bad model","Two identical flats can have different rents, and no line removes that."],
      ["Your 90% ranges contain the truth only 60% of the time. What does that say?","The model is too sure of itself","The model is too careful","The ranges are too wide","The level should be set to 60%","The range is a promise you can check, and this one was broken."],
      ["What does conformal prediction use to set the width?","The errors on data kept aside","The errors on the training data","The number of inputs","The largest error ever seen","Sort those errors, and take the one that covers the share you promised."],
      ["What does quantile regression do?","Trains models for the edges of the range","Averages several prediction ranges","Removes the noise that is in the world","Gives each flat the same width","One model for the 5% line and one for the 95% line give a range that can vary."],
      ["A range from $200 to $5,000 is right 99% of the time. What is the trouble?","It's too wide to be useful","It's too narrow to be right","It breaks its promise","It needs more training data","Choose the level by what a miss costs, not by what sounds safest."],
      ["A shop must not run out of stock. Which part of the range does it need?","The upper edge","The middle","The lower edge","The width","It should plan for high demand, so the middle isn't the useful number."]
    ],
    "learning-rate-schedules": [
      ["What does a learning rate schedule cost in extra computation?","Nothing","One extra pass through the data","Two numbers per weight","Twice the steps","It only fixes in advance how the rate changes, so it's one of the cheapest improvements."],
      ["Which way down is the most common choice for language models?","Cosine","Dividing by 10 at fixed points","No change at all","Rising until the end","It falls slowly at first, faster in the middle and gently at the end."],
      ["Why does Adam need a warm-up too?","Its gradient estimates are poor at first","It has no learning rate at first","It always starts with its largest batch","It can't take small steps","It estimates how large gradients usually are, and after three steps that's worth little."],
      ["A range test explodes at a rate of 0.03. Which peak would you pick?","About 0.01","About 0.03","About 0.1","About 0.00001","Take a value clearly below the explosion, for example a third of it."],
      ["The loss drops at once when the rate is cut. Why not cut it sooner?","The model would settle in a worse place","The loss would explode a few steps later","The batch would no longer fit","The warm-up would start again","The sudden drop is the model settling. Too early, it settles where it happens to be."],
      ["Your run fails within the first few hundred steps. What do you change first?","Make the warm-up longer","Make the whole run longer","Switch to a step schedule","Raise the peak","Early gradients are wild, so a gentler start is the first thing to try."]
    ],
    "batch-size": [
      ["What does a larger batch give you at each step?","A steadier direction","A larger learning rate","A smaller model","More steps per hour","Averaging more gradients removes noise, but each step takes more work."],
      ["While the noise is large, you double the batch. What happens to the steps you need?","They nearly halve","They stay the same","They double","They fall to a quarter","This is the good range, where two GPUs finish in half the time."],
      ["You double the batch with plain SGD. What does the common rule say about the rate?","Double it","Halve it","Leave it alone","Divide it by ten","A calmer direction lets you take larger steps. With Adam, people often use the square root."],
      ["A batch of 64 doesn't fit, so you add up four of 16. What do you save?","Memory","Computation","Training examples","Steps","It takes just as much computing but only a quarter of the memory."],
      ["Why is it unfair to compare two batch sizes by loss per step?","A larger batch sees more examples per step","A smaller batch uses a different loss","Steps can't be counted with small batches","The loss is measured on test data","A step with 4,096 examples has to be better than one with 64."],
      ["For which kind of task is the critical batch size larger?","Harder tasks","Easier tasks","Tasks with little memory","Tasks with few classes","It also grows during training, as the pattern gets finer."]
    ],
    "momentum-and-adam": [
      ["In a narrow valley, what limits the learning rate of plain gradient descent?","The steep direction","The flat direction","The number of weights","The batch size","A larger rate would make the model bounce out, so it creeps in the flat direction."],
      ["Momentum 0.7 took 29 steps, 0.9 took 47. Why was 0.9 slower?","It rolled past the bottom","It forgot its direction too fast","It took smaller steps","It used less memory","With more momentum the ball is heavier and has to come back."],
      ["What is the price of Adam?","Two extra numbers for each weight","Twice as many training examples","A second model for checking","A learning rate for each batch","With 7 billion weights, that is a lot of memory."],
      ["A weight usually has tiny gradients. What does Adam do with it?","Gives it larger steps","Gives it smaller steps","Sets it to zero","Leaves it out of training","Adam divides by the usual size of the gradient, so small ones are scaled up."],
      ["Which optimiser is a good default for a transformer?","AdamW, with a warm-up and falling rate","Plain SGD with one fixed learning rate","SGD without momentum","Whichever is newest","Change the optimiser last, after data, learning rate and batch size."],
      ["A paper says its new optimiser is twice as fast as AdamW. What should you ask?","Was AdamW tuned with the same care?","Was AdamW run on more examples?","Does it use weight decay?","Is the model large enough?","Many such claims disappear once the old method is tuned as well."]
    ],
    "fair-comparisons": [
      ["What is a fold?","One of the equal parts of the data","One of the models to compare","One pass through the data","One of the settings of the model","You train on all folds but one, and test on the one left out."],
      ["Five folds give results that vary a lot. What does the spread show?","How much luck is involved","Which model is best","That the data is wrong","How long training took","A single split would have shown you just one of these results."],
      ["Each patient has ten X-rays. How do you make the folds?","All ten in the same fold","Two in each fold","At random, picture by picture","One in each of ten folds","Otherwise the model recognises the patient and not the illness."],
      ["Only 2% of your cases are ill. What does a stratified split do?","Gives each fold its share of ill cases","Puts all of the ill cases into training","Removes most healthy cases","Sorts the folds by date","Without it, a fold might contain no ill cases at all."],
      ["You compare 50 settings and report the best score. What is wrong with it?","It's a little too good","It's a little too low","It's the average of all 50","It changes with each fold","You also picked that setting's luck, so a final test set is still needed."],
      ["When is a single large validation set enough?","With millions of examples","With 500 examples","When two models are very close","When some classes are rare","With that much data, one split is no longer a matter of luck."]
    ],
    "regularisation": [
      ["Why does a model that follows noise tend to have large weights?","They fight each other to fit each bump","Noise is always larger than the pattern","Large weights train faster","The inputs weren't cleaned","It takes plus 80 here and minus 79 there to follow every bump."],
      ["How does the lasso charge for weights?","By their absolute size","By their square","By their number of digits","By the size of their input","The rate per unit is always the same, so weak weights can't afford to stay."],
      ["What does lambda control?","The strength of the penalty","The number of inputs","The size of the steps","The share of the test data","At zero nothing changes. If it's far too high, the model only predicts the average."],
      ["What is ridge's cousin in neural networks called?","Weight decay","Label smoothing","Batch normalisation","Warm-up","At each step, all weights shrink a tiny bit."],
      ["Each input costs money to collect. Which method would you try?","Lasso, for its short list of inputs","Ridge, since it keeps all inputs","No penalty, to be fair to all","Dropout, since it's random","The lasso sets weights to exactly zero, so you can stop collecting those inputs."],
      ["Training and validation error are both high. Should you add regularisation?","No, the model is already too simple","Yes, as both errors are far too high","Yes, but only with the lasso","No, first scale the test set","A penalty helps against a gap between the two. Here there is none."]
    ],
    "data-leakage": [
      ["A model does brilliantly in the test and fails in real use. What do you suspect?","A leak","Underfitting","Too few columns","A low learning rate","Excellent in the test and useless in life is the typical result."],
      ["You predict infections and one column is “antibiotic given”. What is the trouble?","It follows from the result you predict","It's a yes or no value","It's far too rare in healthy people","It's written by hand","The doctor already knew. It's the result in disguise."],
      ["All pictures of ill patients come from one machine. What may the model learn?","To recognise the machine","To recognise the illness faster","To ignore the background","To label new patients","A giveaway in the background is easier to learn than the illness."],
      ["It's the 3rd, and a column holds the “total for the month”. What is wrong?","It isn't known yet on that day","It's too large a number","It repeats what other columns say","It changes every month","Build each row only from what was known at that moment."],
      ["Where should you choose the best columns?","Inside each fold","Before the split, on all data","On the test set only","After the final test","If the test people help to choose, even random data can look predictable."],
      ["What does “contamination” mean for a language model's test?","It has seen the questions in training","Its answers contain errors","Two different tests were mixed up","Its test is too short","Then it isn't solving the question, it's remembering it."]
    ],
    "calibration": [
      ["A calibrated forecast says 30% and it rains. Was it wrong?","One day can't tell you","Yes, as 30% means no rain","Yes, it should have said 100%","No, 30% always means rain","Calibration is about groups of cases, never about one."],
      ["When does calibration hardly matter?","When you only need the order of cases","When you multiply the number by a cost","When you show it to people","When it decides who gets checked","For the ten most urgent cases, the ranking is enough."],
      ["In 100 cases the model said 80%, and 71 were right. What is the gap?","9 points","71 points","20 points","29 points","The gap between said and happened, weighted by cases, gives the calibration error."],
      ["The temperature is above 1. What happens to the probabilities?","They get more modest","They get more extreme","They change their order","They all become 50%","Dividing the scores pulls every probability away from the extremes."],
      ["Why doesn't temperature scaling change the accuracy?","The order of the scores stays the same","It's fitted on the test data","It only changes the wrong answers","It retrains the last layer","The top answer stays the top answer. Only its probability changes."],
      ["Fraud becomes twice as common. What happens to a calibrated model?","Its numbers no longer fit","It stays calibrated","Its order turns around","It finds no fraud at all","The numbers were right for the old world, so check them regularly."]
    ],
    "decision-threshold": [
      ["What is a miss?","Not acting when you should have","Acting when there was no need","Acting too late to matter","Choosing the wrong model","A false alarm is the opposite: acting without need."],
      ["A false alarm and a miss cost the same. Where is the threshold?","50%","10%","90%","It can't be set","Cost of a false alarm divided by the sum of both costs gives one half."],
      ["You'd accept ten false alarms to find one more real case. What is the threshold?","About 9%","About 50%","About 90%","About 1%","One in eleven. This works when nobody can name a price."],
      ["Why does a shop with an 80% margin need a higher threshold than one with 8%?","Blocking a good sale costs it more","It has more fraud","Its model is much more accurate","It sells more items","With a large margin, a false alarm throws away much more profit."],
      ["What is wrong with choosing the threshold by the best F1 score?","F1 doesn't know your costs","F1 works only on balanced data","F1 needs three classes","F1 ignores recall","It treats both mistakes in a fixed way that has nothing to do with your prices."],
      ["You only know the costs roughly. How do you check if that's enough?","Try half and double and compare","Take the average of all guesses","Use 0.5 to be safe","Retrain the model with each cost","If the decision hardly changes, rough is good enough."]
    ],
    "rare-classes": [
      ["Which two numbers should you look at for a rare class?","Precision and recall","Accuracy and loss","Size and speed","Mean and median","Accuracy is high even for a model that never finds anything."],
      ["Of 10,980 alarms, 990 are real fraud. What is 9%?","The precision","The recall","The false alarm rate","The share of fraud","Precision asks how many of the alarms are right."],
      ["What is a good reason to undersample a billion normal cases?","Training gets much cheaper","The probabilities get more accurate","The test gets more realistic","The rare class gets larger","You'll hardly miss them. But the probabilities need repairing afterwards."],
      ["What else has the same effect as balancing the classes, for a strong model?","Moving the threshold","Training for longer","Adding more columns","Using a smaller test set","Both make the model say “fraud” more often."],
      ["What is usually the best cure for a rare class?","Collecting more real rare cases","Mixing two rare cases into a third","Showing the same cases again","Balancing the test set","Fifty more real cases often help more than any trick."],
      ["You have almost no fraud cases at all. What can you do?","Learn what's normal and report the rest","Train on those few cases only","Say “never fraud” and wait","Label some normal cases as fraud instead","Turn the problem round. That is anomaly detection."]
    ],
    "distance-measures": [
      ["Two articles on football, one short and one long. Which measure calls them alike?","Cosine similarity","Euclidean distance","Edit distance","Hamming distance","They point the same way, and cosine looks only at the angle."],
      ["What does the dot product reward?","The same direction and length","The same direction only","A short distance and nothing else","The same number of zeros","In recommendations, length often stands for popularity."],
      ["What does Hamming distance count?","Positions that differ in zeros and ones","Letters that must be changed or added","Items that two sets share","Steps along a grid","Computers do this extremely quickly, so vectors are compressed for it."],
      ["Which measure should you use with an embedding model?","The one it was trained with","Always cosine","The one with the highest scores","The one that is fastest","It's in the description, and another one can make the results noticeably worse."],
      ["How do you teach a network your own idea of “similar”?","Show it pairs that do and don't belong together","Give it a longer formula for the distance","Scale all of its inputs to length 1","Ask it to count shared letters","It learns to put the right ones close to each other. Face recognition works this way."],
      ["Your database and your model use different measures. What will you see?","Worse results, but no error message","An error message at the first search","The same results, only slower","No results at all","It's a classic mistake because nothing warns you."]
    ],
    "dimension-curse": [
      ["10 points can fill a line of 10 cells. How many cells does a cube have?","1,000","30","100","10,000","Each new dimension multiplies the cells by ten, and your data can't keep up."],
      ["To catch 1% of the points in 100 dimensions, how much of each side do you need?","95%","1%","10%","50%","Your neighbourhood is then practically everything."],
      ["Why does real data often escape the curse?","It uses only a few directions","It has fewer columns than it seems","It's always scaled","It's collected at random","Faces fill only a thin sheet in the huge space of all pictures."],
      ["What can an embedding do against the curse?","Compress to what matters","Add missing columns","Spread points evenly","Remove the need for data","It has learned what is important, so distances mean something again."],
      ["Why do linear models need far less data?","They don't rely on neighbours","They have no parameters","They ignore most rows","They work only in two dimensions","They assume a straight line instead, and pay for it if the world isn't straight."],
      ["How do you check if your neighbours mean anything?","Compare the nearest with a typical distance","Count the columns","Check that all of the distances are positive","Look for the farthest point","If the nearest is at 90% of a typical distance, don't trust it."]
    ],
    "neighbour-recommendations": [
      ["What is collaborative filtering?","Customers help each other through their history","Sellers agree on which products to show","Two models vote on each product","Customers rate each other's reviews by hand","It recommends what people with a similar history bought."],
      ["Why can neighbours of products be worked out overnight?","They change slowly","Shops are closed at night","There are fewer than ten of them","They need no purchases","During the visit you only look up the lists and merge them."],
      ["The method divides shared buyers by the square root of both totals. What for?","To correct for how popular each product is","To make the numbers easier to store","To give new products a better chance","To count each customer only once","Otherwise a bestseller would look like a match for everything."],
      ["A new product has no buyers yet. What can you use to recommend it?","Its category, text and picture","The bestseller's neighbours","Its future sales","The average of all ratings","The content helps at first, until there is some history."],
      ["Someone has just bought a washing machine. Why is “similar” a poor suggestion?","They don't need a second one","Washing machines have no neighbours","The history is too long","Similar items cost more","Similar isn't the same as useful."],
      ["How can you check a recommender before showing it to people?","Hide each last purchase and see if it's in the top ten","Count how many products it knows","Ask it to recommend bestsellers only","Compare its size with that of a large neural network","After that, a test with real people shows if it causes purchases."]
    ],
    "pseudo-labels": [
      ["Why can a model learn something new from its own guesses?","The new examples look different","The guesses are always right","The labels come from people","It forgets the first examples","Sure about a cat in good light, it learns how cats look in the shade."],
      ["Above 95% confidence, 80 of 4,000 pseudo-labels are wrong. Above 80%, 490 of 7,000. What is the trade?","Fewer but cleaner examples","Fewer and dirtier examples","More and cleaner examples","The same number, but cleaner","The best limit lies in between, and only real validation data shows where."],
      ["How do you make it harder for the model to just repeat itself?","Show it cropped or tilted versions","Lower the limit to zero","Remove the real labels","Use the same labels in all rounds","Changed versions, fresh labels each round and some real labels per batch all help."],
      ["You take the surest predictions and get 3,900 cats and 100 lynxes. What should you do?","Take the top ones of each class","Remove the lynxes","Lower the learning rate","Label all of the cats by hand","A model is usually surest about the most common class."],
      ["The student is smaller than the teacher. What have you gained?","The knowledge in a faster model","A teacher that is more accurate","More real labels","A larger set of classes","This is closely related to distillation."],
      ["When are pseudo-labels a bad idea?","When the first model is poor","When you have lots of unlabelled data","When the data comes from one source","When you have some real labels","A poor first model only teaches itself nonsense."]
    ],
    "active-learning": [
      ["What is wrong with labelling a random sample?","Most of it teaches the model little","It's never a fair picture of reality","It contains only borderline cases","It can't be used for testing","The model would have got most of those cases right anyway."],
      ["1,000 sorted emails have one border between “short” and “long”. How few questions can find it?","About 10","About 100","About 500","All 1,000","Always ask about the middle of what's open. 2 to the power of 10 is 1,024."],
      ["Which case is the better question to a person?","Cat 45%, lynx 43%","Cat 45%, the rest spread over many","Cat 98%, lynx 1%","Cat 3%, lynx 97%","A small gap between first and second place shows where the model wavers."],
      ["What should you set aside at the very start?","A random test set","The most uncertain cases","All rare cases","The easiest cases","The chosen data is full of borderline cases, so it can't be used to test."],
      ["When does active learning pay off?","When only an expert can give a label","When labels cost almost nothing","When there is little unlabelled data","When the model is already perfect","With cheap labels, the effort isn't worth it."],
      ["When should you stop?","When a new round hardly helps","When every case is labelled","After exactly ten rounds","When the model is sure of all cases","Always run random selection alongside, so you can see what the effort brings."]
    ],
    "self-supervised-learning": [
      ["How does BERT learn?","It guesses hidden words from both sides","It guesses only the next word in a text","It sorts texts by topic","It copies labels from people","It hides 15% of the words and uses the context around them."],
      ["What does contrastive learning aim for?","Two versions of a photo get similar vectors","Every photo gets a different label","All photos end up with the same vector","Dark photos get brighter","Vectors of other photos should end up different."],
      ["You want to tell ripe from unripe tomatoes. Which change should you avoid in training?","Changing the colours","Cropping the picture","Flipping the picture","Moving the tomato","The model would learn to ignore the one thing that matters."],
      ["Why does this kind of learning scale to trillions of words?","Nobody has to write the answers","The models are small","It needs no gradient descent","Each word is used only once","Technically it's ordinary training. Only the labels are free."],
      ["How does it differ from unsupervised learning?","Each exercise has a clear right answer","It needs people to write the labels","It works only with text","It has no loss","That's why the methods of supervised learning work here."],
      ["When is doing it yourself worth it?","With lots of unusual data, like machine sounds","With 50,000 ordinary texts","With 100 labelled photos","With data that a ready-made model already covers","Usually a pretrained model plus your few labels is the better way."]
    ],
    "receptive-field": [
      ["An object is larger than a neuron's receptive field. What follows?","The neuron can't recognise it as a whole","The neuron needs longer training to see it","It sees the object twice","It needs more colours","What lies outside the field can't influence the neuron, however long you train."],
      ["How much does each further 3 × 3 layer add to the field?","2 pixels","3 pixels","9 pixels","It doubles it","3, 5, 7, 9. That's slow, so networks use tricks to grow faster."],
      ["Why does halving the picture make the field grow faster?","One step then covers two original pixels","The filters get twice as large","Half of the layers can be left out","The picture gets sharper each time","After five halvings, the field grows 32 times as fast."],
      ["You must mark every pixel of the cat. What does a network like U-Net do?","Passes the fine early maps on to the end","Uses only one layer","Shrinks the picture until only the cat is left","Looks at the corners first","Shrinking loses detail, so the early maps are brought back."],
      ["You look for fine cracks in metal. Which field is better?","A small one","One as large as the picture","One larger than the picture","Its size makes no difference","A large field tempts the model to learn the background."],
      ["Why do pixels at the edge of a field count for less?","They reach the neuron by fewer paths","They are darker","They get a smaller label","They are processed later than others","Pixels in the middle come through by many paths, so the influence looks like a hill."]
    ],
    "data-augmentation": [
      ["Which picture may you mirror?","A cat","The letter b","A chest X-ray","A road sign with text","A mirrored cat is still a cat. A mirrored b is a d."],
      ["Cropping gives 2,178 versions of one photo. What is it worth?","A bit more data","2,178 new photos","Nothing at all","More than a new photo","All of them show the same cat, so real photos still matter more."],
      ["What does CutMix do?","Pastes a piece of one picture into another","Cuts the training set in half","Lays two pictures on top of each other","Cuts away the background","Mixup is the one that lays two pictures on top of each other."],
      ["What did RandAugment show?","Two settings are enough","Augmentation needs a long search","Only flipping helps","Strong changes always hurt","How many changes per picture, and how strong. The rest is random."],
      ["Which pictures should you normally leave unchanged?","The test pictures","The training pictures","The rare pictures","The largest pictures","The test should look like real life."],
      ["Why is augmentation harder with text?","One changed word can turn the meaning round","Texts are much shorter than pictures are","Texts have no labels","Words can't be stored","The label must stay the same, and that is hard to promise for text."]
    ],
    "transfer-learning": [
      ["Which part of a pretrained network do you replace?","The last layer","The first layer","The middle layers","All layers","Only the end is about the original task."],
      ["What is a tried and tested order for fine-tuning?","First the new end, then the rest","First the rest, then the new end","First the edges, then the colours","All layers at full speed","The random new end would otherwise wreck what was there."],
      ["Which learning rate do the old layers get?","10 to 100 times smaller than the new one","The same as the new one","10 to 100 times larger","10 to 100 times larger than the new one","They already know a lot, so they should move only in tiny steps."],
      ["You train only the new end of ResNet-50. Roughly what share of its weights is that?","Far below 1%","About 10%","About half","Nearly all","10,245 of 25.6 million, which is 0.04%. A laptop can do it in minutes."],
      ["When might transfer bring little in the end?","When your pictures look very different","When you have few examples","When your classes have new names","When you use a laptop","Microscope images have little to do with holiday photos."],
      ["What is a good first day with a new picture task?","Pretrained vectors plus logistic regression","Training your own network from scratch","Collecting a million pictures","Designing your own filters","It often gets you most of the way and shows if the task can be solved."]
    ],
    "vanishing-gradients": [
      ["When do gradients explode?","When the repeated factor is above 1","When the repeated factor is below 1","When the loss is zero","When the batch is too large","Many multiplications in a row are merciless in both directions."],
      ["The loss suddenly shows “NaN”. What likely happened?","The gradient exploded","The gradient vanished","The model is finished","The data was too clean","One huge step ruined all the weights."],
      ["What does clipping leave unchanged?","The direction of the gradient","The length of the gradient","The learning rate's effect","The size of the loss","It only limits the length, so the step still points the same way."],
      ["Why did ReLU help against vanishing?","Its slope is 1 for positive values","Its slope is at most 0.25","It has no slope at all","It limits every value to at most 1","Multiplying by 1 changes nothing, while four sigmoids shrink a gradient 256 times."],
      ["What does the LSTM have in common with residual connections?","A direct path that adds","Three gates","A fixed length of input","A limit on the gradient","One path runs through time, the other through depth."],
      ["The first layers get a thousandth of the gradient of the last ones. What is it?","Vanishing gradients","Exploding gradients","Normal clipping","Overfitting","Record the length of the gradient for each layer, and you'll see it."]
    ],
    "lstm-gates": [
      ["What does the output gate decide?","How much of the belt is shown now","How much of the old content stays","How much new content is written","How many words are read","The belt itself keeps its value, whatever is shown."],
      ["What values can a gate take?","Anything from 0 to 1","Only 0 or 1","Anything from −1 to 1","Any positive number","Gates are dimmers, not switches."],
      ["Who decides what an LSTM remembers?","Training does","The engineer sets it","The output gate's size","The order of the words","What each place in memory opens for is learned."],
      ["You double the number of cells. What improves?","How much it can hold at once","How long it can remember","How fast it forgets","How many gates it has","How long it remembers depends on the gates, not on the number of cells."],
      ["When would you choose a GRU over an LSTM?","When you need to save memory","When you need three gates","When accuracy must be higher","When sentences are very long","It has about a quarter fewer weights, and neither one always wins."],
      ["Where is an LSTM still a good choice?","In a small sensor that answers all the time","In a large chat model that writes long texts","In a photo classifier","In a table with 50 columns","One with 64 cells runs on a chip that costs a dollar."]
    ],
    "encoder-decoder": [
      ["Why can't a network with one output per input word translate?","Order and length often differ","It can't store enough words","It has no loss","Languages share no letters","“I miss you” becomes “Tu me manques”, so understanding and writing must be separate."],
      ["What does the decoder get as its next input when it is used for real?","The word it has just written","The correct previous word","The next word of the input","The whole translation","Only in training is it given the correct word."],
      ["What is the downside of teacher forcing?","It never practises recovering from a slip","It makes the training much slower","It needs no pairs of sentences","It makes sentences too short","In real use it has only its own words, so one mistake can lead to the next."],
      ["What does beam search do?","Keeps several beginnings open","Takes the best word each time","Picks words at random","Reads the input backwards","It decides later, costs more, and finds better sentences."],
      ["How did attention remove the bottleneck?","The decoder can look up every input word's vector","The single vector was made much longer","The encoder was removed","Long sentences were cut into halves before reading","From there it was only a small step to the transformer."],
      ["Which design do most chat models use?","Only a decoder","An encoder and a decoder","Only an encoder","Two encoders","They read the question and write the answer as one long text."]
    ],
    "choosing-k": [
      ["What does the silhouette compare for each point?","Its own group and the nearest other one","Its value and the overall average","Its position before and after clustering","Its distance to the first and last point","Close to 1 means it fits in well, below 0 means it's in the wrong group."],
      ["You split two clear groups into four. What does the average silhouette do?","It falls","It rises","It stays the same","It becomes exactly 1","Unlike the spread, it gets worse again if you split too finely."],
      ["What is the spread when every point is its own cluster?","Zero","One","As large as possible","It can't be calculated","That's why the smallest error is no use for choosing k."],
      ["A colleague says: “The computer found four types of customer.” What is your answer?","It found four because we said four","Then there must be exactly four","It would have refused any other number","Four is always the safest choice","It would have found nine as well."],
      ["People's heights shade smoothly into each other. What is more honest than groups?","Percentiles or a score","A larger k","A smaller k","An elbow with a clearer bend","There aren't always groups. Often there's only a smooth transition."],
      ["You can't think of a name for one of your groups. What does that suggest?","It probably isn't a real group","It's the most important group","It needs more columns","It should be split in ten","A name shows whether someone could do something with the group."]
    ],
    "good-starts": [
      ["What is a local optimum?","The best result near the start","The best result of all","The start with the lowest k","The centre of the largest group","K-means says “finished” just as calmly as with a good result."],
      ["Two centres start in the same group. What often happens?","They share it and another centre covers two groups","One of them is deleted at once","One of them jumps over to an empty group","The algorithm never finishes","K-means moves step by step and never makes a big jump."],
      ["Ten runs with the same k end with very different spreads. What does it suggest?","k may not fit","All ten runs are fine","The seed was fixed","The data is too large","Or there are no clear groups. Nearly equal values would be a good sign."],
      ["In k-means++, the chance of being chosen grows with what?","The square of the distance","The number of neighbours","The order of the points","The size of k","A point three times as far away is nine times as likely."],
      ["You have a billion points. How can you find starting points cheaply?","Use a sample of 1%","Use the first few points","Use only the outliers","Use a k of one","That's often quite enough. K-means|| is another way."],
      ["You run k-means again and “group 2” looks different. Why?","The numbers are arbitrary","The data was damaged","k has changed by itself","The groups have moved","The same group may now be called 5, so compare the contents."]
    ],
    "density-clusters": [
      ["Which shape does k-means cut in pieces?","A ring","A round blob","Two far blobs","A small tight group","It gives each point to the nearest centre, so its groups are always compact."],
      ["Which two settings does DBSCAN need?","A radius and a minimum number of points","The number of groups and a seed","A radius and the number of groups","The size of the smallest and the largest group","The number of groups comes out by itself."],
      ["Your radius is far too large. What happens?","Everything ends up in one group","Everything becomes noise","Each point is its own group","The groups become round","Then every point can reach every other one, like dominoes."],
      ["30% of your points are marked as noise. How should you see it?","They don't belong clearly to any group","The method has failed","The data must be wrong","Together they form one more group","It's honest. You can assign them to the nearest group afterwards, marked as uncertain."],
      ["You want to find anomalies. Which part of the result do you look at?","The leftover points","The largest group","The core points","The group in the middle","What no core point can reach is exactly what you're looking for."],
      ["What is a proven recipe for finding topics in texts?","Embeddings, UMAP, HDBSCAN","K-means on the raw letters","PCA, then sorting by length","DBSCAN on 768 columns","At the end, a language model can name the groups."]
    ],
    "pca-step-by-step": [
      ["What do you lose when one score replaces two marks?","The small distance from the line","The order in which the students are listed","The average of the marks","The direction of the line","If the points lie almost on a line, that's not much."],
      ["What is the first step of PCA?","Subtract the average of each column","Divide the data into folds","Sort the rows by size","Remove the column with the least spread","Then the middle of the cloud is at zero."],
      ["A restored row differs a lot from the original. What does it tell you?","The row is unusual","The row is average","The row was in training","The row has no score","Many people use this to find anomalies."],
      ["When may you leave out scaling?","When all columns have the same unit","When one column is much larger","When there are only two columns","When the data has been centred","With pixels or embeddings, the differences in spread are real."],
      ["Direction 1 mixes maths and physics. Does it mean “intelligence”?","No, that name would come from you","Yes, since it holds most spread","Yes, if it's above 90%","No, it means the average mark","It's a sum of columns and nothing more."],
      ["How do you best decide how many directions to keep?","See when your real task gets worse","Always keep exactly two","Keep as many as there are rows","Keep only those above zero","90 or 95% of the spread is a common rule, but your task is the better judge."]
    ],
    "reading-maps": [
      ["Two islands lie far apart on a UMAP map. What does it tell you?","Little, it may be chance","They are opposites","They share no points in the data","They need different models","Distances between islands aren't reliable."],
      ["A red point sits in the middle of blue ones. What is it worth checking?","Whether its label is wrong","Whether the axes are swapped","Whether the map is too small","Whether blue has too many points","Close neighbours are usually really similar, so this finds wrong labels."],
      ["Why must any flat map of 100 dimensions be partly wrong?","Not all distances fit on a flat page","Screens have too few pixels","The points are placed entirely at random","The method stops too early","Four points at equal distances already need a pyramid."],
      ["A pattern shows up in only one of three maps. What do you do?","Don't believe it","Show only that map","Average the three maps","Use the smallest setting","What's real should come back with small, medium and large settings."],
      ["Where should you do the clustering?","On 5 to 50 dimensions","On the 2D map","On the axes' values","On the colours of the map","Use the flat map only for looking."],
      ["You found an interesting island. How do you check it?","Go back to the original data","Turn the map round","Make the points larger","Measure its size on the map","Are its points closer to each other there, too? Look at ten of them."]
    ],
    "autoencoders": [
      ["What does the encoder produce?","A few numbers, the latent code","A label for the input","A larger copy of the input","The error of the network","The decoder makes the original out of them again."],
      ["Points lie on a spiral. What can an autoencoder do that PCA can't?","Describe each with one number","Find the average point","Remove every second point","Work without any data","With activations it follows the curve: how far along are you?"],
      ["Your bottleneck is too wide. What goes wrong?","It learns to copy","It forgets the input","It can't be trained","It needs labels","Then strange inputs are restored as well, and your alarm stays quiet."],
      ["Which examples do you train on to find anomalies?","Only normal ones","Only strange ones","An equal mix of both","Only labelled ones","What the network has never seen, it restores badly."],
      ["You make up a code for a normal autoencoder. What comes out?","Mostly rubbish","A training example","A perfect new picture","The average input","There are holes between the known codes. A VAE closes them."],
      ["What should you try before an autoencoder?","PCA","A language model","K-means","A larger bottleneck","If its restoration is nearly as good, you don't need a network."]
    ],
    "finding-frequent-sets": [
      ["Why can't you count every possible group of products?","There are far too many","Most shops forbid it","Baskets have no order","Groups change every day","1,000 products already give 41 billion groups of four."],
      ["In which order does Apriori work?","Single products, then pairs, then threes","Threes, then pairs, then single products","Pairs only","The largest baskets first","At each level the rare ones are thrown out, so little is left to count."],
      ["Only one pair is frequent. What about groups of three?","None can be frequent","Exactly one is frequent","All must be counted","Half of them are frequent","A frequent group of three would need three frequent pairs."],
      ["How often does FP-Growth read the baskets?","Twice","Once per level","Once per product","Never","It packs them into a tree and finds the groups there."],
      ["Your minimum support is too high. What do you see?","Only obvious pairs","Thousands of chance finds","Only rare products","No single products","Bread and milk, and little else."],
      ["What does a very long time window do?","Mixes summer and Christmas","Leaves too little data","Removes all popular products","Makes the limit useless","It gives more data, but the seasons blur."]
    ],
    "lift-traps": [
      ["What should you always look at beside the lift?","The number of shared baskets","The price of the products","The length of the names","The number of shops","Lift loves the rare, so demand at least 30 or 50 shared baskets."],
      ["You split the lift by summer and winter, and it disappears. What have you learned?","The season was the reason","The rule is proven","The data is too small","The products replace each other","The two had a hidden common cause."],
      ["Which measure is the same in both directions?","Lift","Confidence","Both","Neither","Lift finds the pair. Confidence shows which way round to recommend."],
      ["What is the truth about the beer and nappies story?","No proof of moved shelves or more sales","It doubled the sales of beer","It was measured in a careful experiment","It was found with a lift below 1","It shows how much we like surprising patterns."],
      ["A rule has lift 3. Will a change triple your sales?","No, lift only describes the past","Yes, if confidence is high","Yes, if the count is high","No, it will only double them","It doesn't tell you what a change would do."],
      ["Someone buys 60 things. Why are large baskets a problem?","They pair almost anything with anything","They contain nothing but bestsellers","They can't be counted","They are always errors","The size of the basket is one of the usual hidden reasons."]
    ],
    "rules-to-tests": [
      ["What is the real value of a recommendation?","How many more people buy","How many people see it","How many people click it","How many products it knows","Compared with what they'd have bought without it."],
      ["What should you write down before an A/B test starts?","What you measure and how long it runs","Which of the two groups will win","The names of the visitors","The final sales figure","And what you'll decide at what result."],
      ["Sales rose after the change last week. Why isn't that proof?","Something else may have changed too","A week has too few days","Sales always rise","The clicks weren't counted as well","Perhaps it rained. You need both groups at the same time."],
      ["Old data never showed product X. What does it say about recommending X?","Nothing","That X sells badly","That X sells well","That X was too expensive","Judging from old data only works if the old system tried out enough."],
      ["Your test finds no effect. What have you gained?","You avoid building something useless","Nothing, the test has failed","Proof that tests don't work","A reason to run it until it wins","A clear no is a useful answer as well."],
      ["You have few visitors. What should you test?","Bold changes","The colour of a button","Ten things at once","Only tiny changes","With few visitors, you'll only see large effects."]
    ]
  };
  for (const lesson of window.LESSONS) {
    const rows = QUIZ[lesson.id];
    if (rows) lesson.quiz = rows.map(([q, right, x, y, z, a]) => ({ q, o: [right, x, y, z], a }));
  }
})();
