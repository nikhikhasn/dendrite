/* The fundamentals, second part: neural networks and unsupervised learning. Then which posts build on which. */
{
const { list, HUB, BASIC } = window.BASICS;

/* ---------- Neural networks ---------- */
HUB("Neural networks", {
  id: "neural-networks", short: "Neural networks", rel: ["gradient-descent", "transformers"], fig: "Why one layer isn't enough",
  summary: "Many small, simple units in layers, trained together. Each does almost nothing, but as a whole they can learn nearly any relationship between input and output.",
  intro: "One ant is not very clever. A colony finds the shortest way to food, keeps farms and builds bridges. Neural networks work in a similar way: every single unit just multiplies and adds. The ability comes from how many there are and how they're connected.",
  sections: [
    { h: "One neuron", p: [
      "A neuron takes several numbers, multiplies each by a **weight**, adds them up together with a **bias**, and sends the result through a simple function. If that function is a sigmoid, you already know the thing: it's logistic regression.",
      "The name comes from the brain, but the likeness is loose. Real nerve cells are far more complicated. It's better to think of it as a small, adjustable calculation."],
      f: "output = f( w₁x₁ + w₂x₂ + … + b )" },
    { h: "Layers: the multilayer perceptron", p: [
      "Put several neurons next to each other and you have a **layer**. Let the outputs of one layer be the inputs of the next, and you have a **multilayer perceptron**, or MLP. The layers between input and output are called **hidden**.",
      "Each layer works with what the one before has found. With a photo, the first might respond to edges, the next to corners and circles, a later one to eyes. Nobody programs this. It emerges in training. “Deep” learning simply means many layers."] },
    { h: "Why one layer isn't enough", p: [
      "Take a light with two switches: it's on when **exactly one** of them is up. Try to separate the on cases from the off cases with one straight line. It can't be done, and so a single neuron can't learn it.",
      "Two hidden neurons solve it. The first counts how many switches are up. The second responds only when both are up. The output takes the first minus twice the second: 0, 1, 1, 0. Finished.",
      "For this to work, there must be a bend between the layers, an **activation function**. The most common is **ReLU**: negative becomes 0, positive stays as it is. Without it, a hundred layers would collapse into one straight line."],
      c: `relu = lambda z: max(0, z)

def light(a, b):
    one_up = relu(a + b)            # how many switches are up
    both_up = relu(a + b - 1)       # only responds to both
    return one_up - 2 * both_up

print([light(a, b) for a, b in ((0, 0), (0, 1), (1, 0), (1, 1))])   # [0, 1, 1, 0]` },
    { h: "Backpropagation: who's to blame?", p: [
      "The network makes a mistake. Which of the million weights is responsible, and by how much? **Backpropagation** works this out from back to front with the chain rule. Each layer tells the one before how its output should have been different.",
      "A tiny example: input 2, first weight 0.5, second weight 3. Result: 2 × 0.5 × 3 = 3, but it should be 5. The squared error is 4. For the second weight the gradient is 2 × (3 − 5) × 1 = −4. For the first it's 2 × (3 − 5) × 3 × 2 = **−24**. Both should go up, and the first has six times the influence. After one step of gradient descent at a rate of 0.01, the result is 4.5."] },
    { h: "Counting the weights", p: [
      "A classic network reads handwritten digits. The input is 28 × 28 = 784 pixels, then come 128 hidden neurons and 10 outputs. The first layer has 784 × 128 weights plus 128 biases, so 100,480. The second has 1,290. Together that's **101,770**.",
      "This gets about 97 to 98% of digits right. Llama 2 7B has 66,000 times as many weights, but the feed-forward part in each of its layers is still this same kind of network."] },
    { h: "Special shapes for special data", p: [
      "An MLP connects everything with everything. That's wasteful when the data has a structure. **Convolutional networks** (CNNs) use the fact that neighbouring pixels belong together. **Recurrent networks** (RNNs) read sequences step by step, such as sentences.",
      "**Transformers** let each word look directly at all the others, and have replaced RNNs for language. All of them are trained with the same loop: predict, measure, backpropagate, step."] },
    { h: "What people get wrong", p: [
      "**“More layers are always better.”** They need more data and are harder to train. For a table with 5,000 rows, decision trees often win.",
      "**“A network can learn anything, so it will.”** In theory a large enough one can represent almost any function. That doesn't mean training will find it.",
      "**“Raw numbers are fine as input.”** Ages from 0 to 100 next to incomes in the tens of thousands make training unstable. Scale first."] },
    { h: "When this matters in your work", p: [
      "For images, sound and text there's no way round neural networks, but you'll rarely start from zero. Take a pretrained one and adapt it.",
      "For tables, start with logistic regression or decision trees, and use a network only if it wins on unseen data. Even experienced teams need patience here, as the example below shows."] }],
  uses: [
    { h: "Images, speech and text", p: "Face unlock, dictation and translation all run on neural networks of different shapes." },
    { h: "Forecasts from many signals", p: "Arrival times or energy demand, when there's plenty of data and the inputs affect each other." }],
  cases: [C("Airbnb", "Airbnb's search ranking used to run on decision trees. In a very honest paper, the team describes its way to neural networks. The first complicated attempts failed. Then they took the smallest thing that could work: one hidden layer with 32 neurons and the same inputs as before. It was no better than the old model, but it ran, and it taught them how to operate such a system. The big gain came later with ten times the data and two hidden layers of 127 and 83 neurons. They also had to learn to scale their inputs properly.", "https://arxiv.org/abs/1810.09591", "Airbnb: Applying deep learning to Airbnb search")],
  research: [
    L("Deep Learning in Neural Networks: An Overview", "https://arxiv.org/abs/1404.7828", "The history of the field, with nearly every important source up to 2014."),
    L("Delving Deep into Rectifiers", "https://arxiv.org/abs/1502.01852", "How to choose the starting weights so that deep ReLU networks learn at all."),
    L("Batch Normalization", "https://arxiv.org/abs/1502.03167", "Keeps the numbers inside a network in a healthy range, which speeds up training."),
    L("Why Do Tree-Based Models Still Outperform Deep Learning on Tabular Data?", "https://arxiv.org/abs/2207.08815", "Explains why networks aren't the best choice for tables.")],
  links: [],
  cards: [
    Q("What does a single neuron calculate?", "A weighted sum of its inputs plus a bias, passed through a simple function.", ["A weighted sum, then a simple function", "The average of all its inputs", "The largest of its inputs", "A random share of its inputs"], ["weight", "function|activation|sum"]),
    Q("What would happen to a deep network without activation functions?", "It would collapse into a single linear layer.", ["It would equal one linear layer", "It would learn twice as fast", "It would memorise all its data", "It would need no weights"], ["linear|one layer|single|line"]),
    Q("What does backpropagation find out?", "How much each weight contributed to the error, from back to front.", ["Each weight's share of the error", "The best number of layers", "The correct answer for each input", "Which examples are wrongly labelled"], ["weight|gradient|error|blame"]),
    Q("What does ReLU do?", "It turns negative numbers into 0 and leaves positive ones as they are.", ["Negatives become 0, positives stay", "Positives become 1, negatives 0", "All numbers land between 0 and 1", "Negatives become positive"], ["negative|0|zero"]),
    Q("784 inputs, 128 hidden neurons. How many weights and biases does this layer have?", "784 × 128 + 128 = 100,480.", ["100,480", "912", "1,290", "7,840"], ["100,480|100480|100,000|100k"]),
    Q("Why can't one neuron learn “exactly one of two switches is up”?", "No single straight line separates those cases.", ["No straight line separates the cases", "Two inputs are too many for it", "It would need negative inputs", "The two switches aren't scaled"], ["line|separat|linear"])],
  scenarios: [
    { q: "A furniture dealer has 3,000 past orders with 12 columns, and wants to predict returns. A student builds a network with 8 layers. It gets 99% on the training data and 61% on new orders. Always saying “no return” would score 70%. What do you advise?",
      points: [P("It's overfitted: far too large for 3,000 rows", "overfit", "too large", "memoris"), P("Worse than the simplest baseline", "baseline", "70%", "worse"), P("Try logistic regression or decision trees", "logistic", "tree"), P("If a network, then small, scaled and stopped early", "small", "scale", "stop")],
      model: "The network has memorised the 3,000 orders. On new ones it's worse than always saying “no return”, so it would do harm at the moment. For a small table like this I'd start with logistic regression and then decision trees, both tested on the same new orders. If you'd like to try a network again, make it small, with one hidden layer of 16 to 32 neurons, scale the inputs, and stop when the validation error rises. And look at recall as well as accuracy, because what matters to the dealer is finding the returns." },
    { q: "You train a small network. The loss stays exactly the same from the first step on, no matter for how long. How do you look for the mistake?",
      points: [P("Test it on ten examples: it should memorise them", "ten examples", "memoris", "tiny"), P("Check gradients: are they zero? dead ReLUs, frozen weights", "gradient", "zero", "dead", "frozen"), P("Check learning rate and scaling of inputs", "learning rate", "scale"), P("Check that weights are actually updated and labels fit", "updated", "label")],
      model: "A loss that doesn't move at all means the weights aren't changing. I'd take ten examples and try to memorise them, because then every test takes seconds. Next I'd print the gradients. If they're zero, the weights may be frozen, all started at zero, or all ReLUs are stuck on the negative side, perhaps because the inputs are in the tens of thousands and not scaled. If there are gradients but the weights stay the same, the update step is missing or the learning rate is tiny. Finally I'd check that inputs and labels belong together. Once ten examples work, I go back to all the data." }]
});

BASIC("Neural networks", {
  id: "convolutional-networks", title: "Convolutional networks: how machines see", short: "CNNs", rel: ["dimensionality-reduction", "recurrent-networks"],
  summary: "Slide a small filter across the picture and look for the same pattern everywhere. That simple trick made computers able to see.",
  intro: "Look for the red button on this page, or for a cat in a photo. You don't care if it's at the top left or bottom right. A cat is a cat. A convolutional network, or CNN, has this knowledge built in, and that's why it needs so much less data than an ordinary network.",
  sections: [
    { h: "The problem with ordinary networks", p: [
      "A small photo has 224 × 224 pixels in 3 colours, so 150,528 numbers. Connect each with 1,000 neurons and you have 150 million weights, in the first layer alone.",
      "Worse still, the network would have to learn “cat at the top left” and “cat at the bottom right” separately. And it doesn't know that neighbouring pixels belong together. If you shuffled all the pixels, it would make no difference to it."] },
    { h: "The filter", p: [
      "A CNN uses a small grid of weights, often 3 × 3, called a **filter**. It lies on one spot in the picture, multiplies and adds up. The result says how well the pattern matches there. Then it moves on by one pixel. The finished map of all the results is called a **feature map**.",
      "The filter is the **same** everywhere. That's called **weight sharing**. A layer with 64 such filters for a colour picture has 64 × (3 × 3 × 3 + 1) = **1,792** weights in place of 150 million."] },
    { h: "A worked example", p: [
      "A strip of picture is dark on the left (0) and bright on the right (9). The filter has −1 on its left and +1 on its right side. Where everything is equally bright, minus and plus cancel out: 0. At the border between dark and bright it gives 27.",
      "So this filter is an **edge detector**. People used to design such filters by hand. A CNN learns them by itself, with gradient descent, and in the first layer finds remarkably similar ones."],
      c: `import numpy as np

picture = np.array([[0, 0, 0, 9, 9, 9]] * 4)
edge = np.array([[-1, 0, 1]] * 3)

rows, cols = picture.shape
out = [[(picture[r:r+3, c:c+3] * edge).sum() for c in range(cols - 2)]
       for r in range(rows - 2)]
print(np.array(out))
# [[ 0 27 27  0]
#  [ 0 27 27  0]]` },
    { h: "From edges to faces", p: [
      "The second layer doesn't look at pixels but at the maps of the first. So it can combine edges into corners and curves. The third turns those into eyes or wheels, and so on.",
      "With each layer, a neuron sees a larger piece of the original. One 3 × 3 filter sees 3 pixels across, two in a row see 5, three see 7. This is the **receptive field**."] },
    { h: "Making it smaller", p: [
      "In between, the maps are shrunk. **Pooling** takes, for example, the largest value from every 2 × 2 square. That halves width and height, saves computation, and makes the network less fussy: if the cat moves by one pixel, the result stays nearly the same.",
      "At the end there's a small classifier that turns the last maps into “cat: 94%”."] },
    { h: "What made them deep", p: [
      "For a long time, networks got worse beyond about 20 layers, because the signal got lost on the way back. In 2015 **ResNet** solved this with a shortcut: each block adds its result to its input and doesn't replace it. Suddenly 152 layers were possible.",
      "This shortcut, the **residual connection**, is now in every transformer as well. It may be the most important thing that CNNs gave to the rest of the field."] },
    { h: "What people get wrong", p: [
      "**“CNNs are only for pictures.”** They work wherever neighbours belong together: sound, sensor readings, DNA.",
      "**“Transformers have replaced them.”** With huge amounts of data, vision transformers are often ahead. With little data, on phones and in cameras, CNNs are still very strong.",
      "**“It recognises the cat.”** It recognises what cats look like in its training pictures. A cat on snow can fail if all the others lay on sofas."] },
    { h: "When this matters in your work", p: [
      "If you need to sort pictures, take a pretrained network and retrain only the end with your own examples. A few hundred per class are often enough. Vary them: flip, crop, change the brightness.",
      "And test under real conditions, with the actual camera, in bad light, at an angle. That's where most projects fail, not in the architecture."] }],
  uses: [
    { h: "Quality control", p: "A camera above the conveyor belt finds scratches and missing screws, in milliseconds and without getting tired." },
    { h: "Medical images", p: "Scans are searched for conspicuous spots, which a doctor then looks at first." }],
  cases: [C("Lucent and US banks", "One of the first big successes was the bank cheque. Yann LeCun's team at Bell Labs, which became part of Lucent, trained convolutional networks to read handwritten amounts. In August 1998 LeCun reported that the finished software was running in a number of banks and processing several million cheques a day. That was 14 years before the breakthrough with photos that made CNNs famous. The design from back then, with filters, shrinking and a small classifier at the end, is still recognisable in today's networks.", "https://mailman.srv.cs.cmu.edu/pipermail/connectionists/1998-August/018625.html", "Yann LeCun, 1998: A neural network success story")],
  bench: { p: "These three show how the field measured itself. A good score on them doesn't replace a test with your own pictures.", rows: [
    M("Fashion-MNIST", "60,000 small pictures of clothes for training and 10,000 for testing", "Made as a harder stand-in for the famous MNIST digits; good for a first exercise", "https://arxiv.org/abs/1708.07747"),
    M("ImageNet", "1.2 million photos in 1,000 classes", "The classic; the best models are above 90%, so small gains mean little", "https://arxiv.org/abs/1409.0575"),
    M("COCO", "Finding and outlining objects in everyday scenes", "Still used for object detection", "https://arxiv.org/abs/1405.0312")] },
  research: [
    L("Deep Residual Learning (ResNet)", "https://arxiv.org/abs/1512.03385", "The shortcut that made very deep networks possible."),
    L("Very Deep Convolutional Networks (VGG)", "https://arxiv.org/abs/1409.1556", "Showed that many small 3 × 3 filters beat a few large ones."),
    L("Visualizing and Understanding Convolutional Networks", "https://arxiv.org/abs/1311.2901", "Pictures of what the layers respond to, from edges to dog faces."),
    L("A ConvNet for the 2020s (ConvNeXt)", "https://arxiv.org/abs/2201.03545", "Modernises the CNN until it keeps up with transformers.")],
  links: [],
  cards: [
    Q("Why does a CNN need so few weights?", "The same small filter is used all over the picture.", ["The same filter is used everywhere", "It looks at only part of the picture", "It turns the picture to black and white", "It has only a single layer"], ["same|shar|reuse"]),
    Q("What does a feature map show?", "How well a pattern matches at each spot in the picture.", ["Where in the picture a pattern matches", "Which class the picture belongs to", "How the weights change in training", "Which pixels were deleted"], ["where|spot|match|location|position"]),
    Q("64 filters of 3 × 3 for a 3-colour picture. How many weights with biases?", "64 × (3 × 3 × 3 + 1) = 1,792.", ["1,792", "640", "576", "150,528"], ["1,792|1792"]),
    Q("What is pooling for?", "It shrinks the maps, saves work, and makes small shifts matter less.", ["Smaller maps that mind shifts less", "Larger maps with finer detail", "More colours in the picture", "Better labels for training"], ["small|shrink|shift|reduce"]),
    Q("What do later layers see that the first doesn't?", "Larger parts of the picture and more complex patterns, such as eyes.", ["Larger areas and complex patterns", "Single pixels in finer detail", "The original picture without filters", "Only the colours of the picture"], ["larger|complex|bigger|combin"]),
    Q("What does a residual connection do?", "It adds a block's input to its output, so the signal gets through deep networks.", ["Adds a block's input to its output", "Connects the first and the last pixel", "Removes layers that aren't needed", "Repeats each filter in every layer"], ["add|input|shortcut|skip"])],
  scenarios: [
    { q: "A bakery chain wants a camera to tell 20 kinds of bread roll apart at the till. A test with product photos from the website gives 98%. In the shop it only manages 55%. What do you do?",
      points: [P("Website photos don't match the shop: light, angle, tray", "light", "angle", "match", "different"), P("Take pictures with the real camera in several shops", "real camera", "in the shop", "several shops"), P("Fine-tune a pretrained network, with varied pictures", "pretrained", "fine-tun", "vary", "brightness"), P("Let staff confirm unsure cases and learn from them", "unsure", "staff", "confirm")],
      model: "The network learned what rolls look like in professional photos: bright, from above, one at a time. At the till they lie in a bag or on a tray, at an angle and in yellow light. I'd collect about 200 pictures of each kind with the real camera in several shops, at different times of day. With those I'd fine-tune a pretrained network and vary brightness and rotation. The test uses pictures from a shop that wasn't in training. In use, the till shows its top three when it's unsure, and staff tap the right one. Each tap is a new labelled example." },
    { q: "Your CNN detects skin cancer in photos with 95% accuracy. A doctor notices that it's suspiciously good whenever a ruler is in the picture. What's behind this, and what do you do?",
      points: [P("It learned a shortcut: rulers appear with suspicious moles", "shortcut", "ruler", "learned"), P("Test with rulers covered or removed", "cover", "without ruler", "crop", "remove"), P("Look at which parts of the picture matter", "which part", "heat", "highlight", "looks at"), P("Retrain with balanced data and test in another clinic", "balanced", "another clinic", "other clinic", "retrain")],
      model: "The network has found a shortcut. Doctors put a ruler next to moles that worry them, so the ruler predicts cancer, not the skin. I'd test it at once: the same pictures with the ruler covered. If accuracy falls sharply, that's confirmed. A heat map shows which part of a picture the decision rests on, and I'd go through 100 of them with a doctor, looking for other shortcuts such as pen marks. Then I'd crop to the mole, balance the data and retrain. Before anyone uses it, it needs a test with pictures from another clinic." }]
});

BASIC("Neural networks", {
  id: "recurrent-networks", title: "Recurrent networks: reading step by step", short: "RNNs", rel: ["attention", "convolutional-networks"],
  summary: "A recurrent network reads one word after another and keeps a running summary in its memory. It ruled language technology before transformers, and its weaknesses explain why attention was invented.",
  intro: "Read this sentence word by word and cover up what you've already read. You can still follow, because you keep a summary in your head. That's how a recurrent network, an RNN, works. And just like you, it eventually forgets how a long sentence began.",
  sections: [
    { h: "A network with a memory", p: [
      "An ordinary network gets an input of fixed size and starts afresh each time. A sentence, however, can have 3 words or 300, and the order matters: “dog bites man” isn't “man bites dog”.",
      "An RNN has a **hidden state**, a vector that serves as its memory. At each step it mixes the new word with the old memory and gets a new one. The same weights are used at every step, so it can handle any length."],
      f: "hₜ = tanh( W·xₜ + U·hₜ₋₁ + b )" },
    { h: "A worked example: how memory fades", p: [
      "Take the simplest possible RNN: new memory = 0.5 × old memory + input. A 1 comes in, followed by nothing but zeros. The memory goes 1, 0.5, 0.25, 0.125. After ten more steps it's below 0.001. The first word is gone.",
      "The same happens to the **gradient** during training. It's multiplied by a number at every step back. With 0.9 over 50 steps, 0.5% is left. With 1.1, it grows to 117 times its size. These are the **vanishing** and the **exploding** gradient."],
      c: `def read(inputs, keep=0.5):
    memory, history = 0, []
    for x in inputs:
        memory = keep * memory + x
        history.append(memory)
    return history

print(read([1, 0, 0, 0]))                      # [1.0, 0.5, 0.25, 0.125]
print(round(0.9 ** 50, 3), round(1.1 ** 50))   # 0.005 117` },
    { h: "LSTM: a memory with doors", p: [
      "The answer came in 1997: the **LSTM**, for long short-term memory. It has a second track on which information can travel almost unchanged. Three small **gates** control it: what to forget, what to write in, what to read out.",
      "Each gate is a tiny network with a sigmoid, so a value between 0 (closed) and 1 (open). If the forget gate stays near 1, a piece of information survives hundreds of steps. The **GRU** is a simpler version with two gates."] },
    { h: "From one sentence to another", p: [
      "For translation, people joined two RNNs. The **encoder** reads the German sentence and squeezes it into one vector. The **decoder** writes the English one from it.",
      "This works well for short sentences. For long ones, the single vector is a **bottleneck**: 60 words have to fit into the same space as 5. In 2014, researchers therefore let the decoder look back at all the encoder's steps and choose what it needed for each word. They called this **attention**."] },
    { h: "Why transformers took over", p: [
      "In 2017 came the question: if attention helps that much, do we need the RNN at all? The answer was the transformer, and the paper was called “Attention Is All You Need”.",
      "The main reason was speed. An RNN **has to** calculate word 500 after word 499. A transformer handles all the words at the same time, which suits GPUs perfectly. It also has a direct link between any two words, so nothing needs to be carried through 500 steps."] },
    { h: "Not finished yet", p: [
      "RNNs have one great advantage: the memory stays the **same size**, no matter how long the text is. With transformers, the cache grows with every word. So newer models such as Mamba, RWKV and xLSTM take up the old idea again and make it trainable in parallel.",
      "On tiny devices and for endless streams of sensor data, simple RNNs were never really gone."] },
    { h: "What people get wrong", p: [
      "**“An RNN has a separate network for each word.”** It's one and the same, used again and again. In diagrams it's only drawn unrolled.",
      "**“LSTMs never forget.”** They forget more slowly. After many hundreds of words, they too lose the thread.",
      "**“You can skip RNNs today.”** You'll meet hidden states, gates and vanishing gradients again in nearly every new design."] },
    { h: "When this matters in your work", p: [
      "For language, take a transformer. For time series, first try simple methods such as “same as last week”, then decision trees with past values as inputs. An LSTM is worth it if you have many long series, or if the device is small and has to answer at each new reading.",
      "And if you read a paper that says “linear-time sequence model”, you'll now know which old problem it wants to solve."] }],
  uses: [
    { h: "Sensors and wearables", p: "Step counters and machine monitoring, where a new value arrives every moment and there's little memory." },
    { h: "Handwriting and speech", p: "Many keyboards and dictation systems ran on LSTMs for years, directly on the phone." }],
  cases: [C("Google Translate", "Until 2016, Google Translate cut sentences into phrases and translated those one by one. Then it switched to a neural system made of LSTM layers with attention. It reads the whole sentence as a list of vectors and writes the translation word by word. In side-by-side ratings by people, errors fell by 55% to 85% for several major language pairs. It started with Chinese to English, straight away with all of the roughly 18 million translations a day. A year later the transformer came, also from Google, and gradually replaced this design.", "https://research.google/blog/a-neural-network-for-machine-translation-at-production-scale/", "Google: A neural network for machine translation, at production scale")],
  research: [
    L("Sequence to Sequence Learning with Neural Networks", "https://arxiv.org/abs/1409.3215", "Two LSTMs translate, one reading and the other writing."),
    L("Neural Machine Translation by Jointly Learning to Align and Translate", "https://arxiv.org/abs/1409.0473", "The birth of attention, as an aid for RNNs."),
    L("On the Difficulty of Training Recurrent Neural Networks", "https://arxiv.org/abs/1211.5063", "Explains vanishing and exploding gradients, and suggests clipping them."),
    L("xLSTM", "https://arxiv.org/abs/2405.04517", "The LSTM returns, with help from one of its inventors.")],
  links: [],
  cards: [
    Q("What is the hidden state of an RNN?", "A vector that serves as memory and is updated at every step.", ["A memory updated at every step", "A list of all the past words", "A layer that isn't trained", "The final answer of the network"], ["memory|summary"]),
    Q("What is a vanishing gradient?", "It's multiplied by a number below 1 at every step back, so early words hardly learn.", ["It shrinks at each step back in time", "It's deleted to save some memory", "It grows until training breaks down", "It's zero because the loss is zero"], ["shrink|small|below 1|fade"]),
    Q("What do the gates of an LSTM control?", "What is forgotten, written and read from the memory.", ["What to forget, write and read", "Which words are skipped entirely", "How many layers are used", "When training has to stop"], ["forget|write|read|keep"]),
    Q("Which problem was attention invented for?", "The whole sentence had to fit into a single vector, which fails for long ones.", ["Squeezing a long sentence into one vector", "Reading a sentence in the wrong order", "Storing too many words in the vocabulary", "Training on sentences without labels"], ["one vector|single vector|bottleneck|squeez"]),
    Q("What was the main reason transformers replaced RNNs?", "They process all words at the same time, so they train much faster on GPUs.", ["They process all words in parallel", "They need far fewer weights", "They read the words in order", "They have a memory of fixed size"], ["parallel|same time|at once|simultan"]),
    Q("What advantage do RNNs still have over transformers?", "Their memory stays the same size however long the text is.", ["Memory stays the same size", "Early words are never lost", "Training runs in parallel", "They need no gradients"], ["same size|constant|fixed|stays"])],
  scenarios: [
    { q: "A maker of heart-rate watches wants to detect irregular heartbeats on the device. There are only 200 KB of memory, and a new value comes in 25 times a second. The team suggests a transformer. What do you recommend?",
      points: [P("A small RNN such as a GRU, or a small CNN", "gru", "rnn", "lstm", "cnn"), P("Memory stays constant for an endless stream", "constant", "same size", "fixed", "endless"), P("Store the weights in 8 bits; check size and battery", "8 bits", "8-bit", "battery"), P("Test on people not in training; recall and false alarms", "people", "false alarm", "recall")],
      model: "A transformer would have to keep past values in a cache, and with an endless stream and 200 KB that gets tight quickly. A small GRU suits this better: its memory always stays the same size, and each new value needs only one short step. With 64 units it has around 13,000 weights, so 13 KB in 8 bits. I'd also try a small CNN on ten-second windows as a comparison. What counts is the test: on people who weren't in training, with recall and false alarms per day. A watch that raises the alarm every night ends up in a drawer." },
    { q: "Your LSTM predicts a shop's sales for the next day. It does well, but at Christmas it's far off each year, although it's seen three years of data. What do you suspect, and what do you try?",
      points: [P("Last Christmas is about 365 steps back, too far for its memory", "365", "too far", "forgot", "memory"), P("Give it the information directly: calendar, last year's value", "calendar", "last year", "input"), P("Only three examples of Christmas", "three", "few examples"), P("Compare with a simple baseline or decision trees", "baseline", "tree", "same day")],
      model: "The last Christmas is 365 steps back. Even an LSTM hardly carries anything that far. And there are only three Christmases in the data, so there's little to learn from. I wouldn't make the network larger but give it the knowledge directly: days until Christmas, public holidays, and the sales of the same week last year as extra inputs. If there are several shops, I'd train on all of them together, which gives more Christmases. As a comparison I'd use “last year's value plus this year's growth” and decision trees with the same inputs. They often win at this kind of task." }]
});

/* ---------- Unsupervised learning ---------- */
HUB("Unsupervised learning", {
  id: "unsupervised-learning", short: "Unsupervised", rel: ["fundamentals", "embeddings"],
  summary: "No answers, no teacher, only data. These methods look for groups, for things that go together, and for simpler ways to describe what's there.",
  intro: "Tip a box of a thousand old buttons onto the table and give it to a child. Without being told anything, they'll start sorting: by colour, by size, by number of holes. There's no right answer. But some ways of sorting are more useful than others. That's unsupervised learning.",
  sections: [
    { h: "What's different without answers", p: [
      "In supervised learning you know when you're wrong. Here you don't. The method is given data without labels and finds **structure**. Whether that structure means anything is for you to decide.",
      "The buttons show it: by colour or by size, both are correct. The result depends on which features you give the method and what you call similar."] },
    { h: "Three main questions", p: [
      "**Which things belong together?** That's **clustering**. It sorts customers, documents or stars into groups. The best-known method is k-means.",
      "**What occurs together?** That's **association**, the classic of data mining. Whoever buys butter also buys bread. The result is a list of rules.",
      "**Can it be said more briefly?** That's **dimensionality reduction**. It turns 500 columns into 2 or 20 and loses as little as possible. PCA is the starting point here."] },
    { h: "And a fourth: what doesn't fit?", p: [
      "Once you know what's normal, you also see what isn't. **Anomaly detection** looks for points far away from everything else: a stolen credit card, a bearing that's about to fail.",
      "This is so useful because you often have thousands of normal cases and hardly any bad ones. You can't train a classifier on three cases of fraud."] },
    { h: "A worked example", p: [
      "Eight customers, two columns: visits per month and money per visit. Looking at the numbers, you'll see it at once: three come often and spend little, three come rarely and spend a lot. Two are on their own, and one of them, with 30 visits at $200, is very far from everybody else.",
      "The code finds this without knowing what a customer is. It scales the columns and measures how far away each one's nearest neighbour is. The first six are at 0.14 or less. The seventh, who is on their own in the middle, has 0.77. The last one stands out with **3.57**."],
      c: `import numpy as np

visits = np.array([12, 14, 13, 2, 1, 3, 7, 30])
spend = np.array([8, 10, 9, 90, 95, 85, 40, 200])
data = np.column_stack([visits, spend]).astype(float)
data = (data - data.mean(0)) / data.std(0)            # same scale

gaps = np.linalg.norm(data[:, None] - data[None], axis=2)
np.fill_diagonal(gaps, np.inf)
print(gaps.min(1).round(2))                           # distance to the nearest` },
    { h: "How do you know if it's good?", p: [
      "There are key figures, such as how tight the groups are and how far apart. They help with comparing. But the real test is a different one: **does it help with a decision?** If all four customer groups get the same letter, you didn't need groups.",
      "Two checks are always worthwhile. Repeat the whole thing with a different random start or half the data. Do the same groups come out? And show ten examples of each group to someone who knows the business. Can they give it a name?"] },
    { h: "Its most famous relative", p: [
      "Language models learn from huge amounts of text without labels. That sounds unsupervised, but it's called **self-supervised**, because the text itself supplies the answer: the next word.",
      "The by-product is very valuable here: **embeddings**, vectors in which similar things lie close together. If you put clustering on top of them, you can sort 100,000 support messages by topic in an afternoon."] },
    { h: "What people get wrong", p: [
      "**“The algorithm found four types of customer.”** You told it to find four. It would've found seven just as readily, and even in pure noise.",
      "**“No labels means no bias.”** Choosing the columns is already an opinion.",
      "**“The groups are reality.”** They're a way of looking at it. People don't become a type because a method says so."] },
    { h: "When this matters in your work", p: [
      "At the start, when you don't yet know your data. Group, plot, look at examples, and you'll ask better questions afterwards.",
      "But as soon as you can name what you're looking for, label a few hundred examples and move on to supervised learning. It'll nearly always do that job better."] }],
  uses: [
    { h: "Getting an overview", p: "What are 50,000 open survey answers about? Groups give you a first map before anyone reads them all." },
    { h: "Early warning", p: "Machines, networks and accounts are watched for behaviour that doesn't match the usual pattern." }],
  cases: [C("Anthropic", "What do people use Claude for? Nobody can read millions of conversations, and for privacy reasons nobody should. So Anthropic built Clio. Claude writes a short, anonymous summary of each conversation, similar summaries are grouped, and people only see the groups with their names and sizes. With a million conversations, coding, writing and research turned out to be the main uses. Because there's no fixed list of categories, new kinds of use show up as well, including misuse that nobody had thought to look for.", "https://arxiv.org/abs/2412.13678", "Anthropic: Clio, privacy-preserving insights into real-world AI use")],
  research: [
    L("Clio", "https://arxiv.org/abs/2412.13678", "Unsupervised grouping with language models, at a scale of a million conversations."),
    L("Deep Clustering for Unsupervised Learning of Visual Features", "https://arxiv.org/abs/1807.05520", "Grouping serves as a teacher for a network that has no labels."),
    L("BERTopic", "https://arxiv.org/abs/2203.05794", "Finds topics in texts by combining embeddings and clustering."),
    L("Understanding Dimension Reduction Tools for Data Visualization", "https://arxiv.org/abs/2012.04456", "How to read those popular dot clouds without fooling yourself.")],
  links: [],
  cards: [
    Q("What's missing in unsupervised learning?", "The right answers, or labels.", ["Labels with the right answers", "Enough data for training", "A computer that calculates", "Numbers in the data"], ["label|answer"]),
    Q("What are its three classic tasks?", "Clustering, association and dimensionality reduction.", ["Clustering, association, dimensionality reduction", "Regression, classification, clustering", "Training, validation, testing", "Rewards, actions, association"], ["cluster|group", "associat|together", "dimension|reduc|simpl"]),
    Q("When is anomaly detection better than a classifier?", "When you have many normal cases and hardly any examples of the bad ones.", ["When bad examples are very rare", "When all the classes are the same size", "When every case has a label", "When there are only two columns"], ["rare|few|hardly|little"]),
    Q("You ask for five groups in pure noise. What do you get?", "Five groups. The method always delivers, whether there's something there or not.", ["Five groups that mean nothing", "An error, as there are none", "One group with everything in it", "As many groups as really exist"], ["five|5|meaningless|nothing"]),
    Q("What's the best test of whether groups are useful?", "Whether they change a decision, and experts recognise them.", ["Whether they change a decision", "Whether they're all the same size", "Whether there are many of them", "Whether the calculation was quick"], ["decision|use|action|expert"]),
    Q("Why is language model training called self-supervised?", "The text supplies the answer itself: the next word.", ["The text supplies its own answers", "The model marks other models", "People check each prediction", "It needs neither text nor answers"], ["next word|itself|own|text"])],
  scenarios: [
    { q: "A marketing team has had customers divided into six groups and given them lovely names: “bargain hunters”, “gourmets” and so on. They now want to spend $300,000 on six campaigns. What do you ask first?",
      points: [P("Are the groups stable with new data or another start?", "stable", "again", "half", "another start"), P("Why six? Which columns went in?", "why six", "columns", "number of groups"), P("Do they really behave differently?", "differently", "behave", "decision"), P("Small test against a single campaign", "small test", "test", "compare", "control")],
      model: "First I'd ask why six, and which columns went in. The method always delivers as many groups as you ask for, and the names make them sound more real than they are. Then I'd calculate it again on half the customers. If a third of the people end up in a different group, the whole thing is shaky. The main question is whether the groups really react differently. So before we spend $300,000, I'd do a small test for $15,000: two groups get their own campaign, and a randomly chosen part of each gets the standard one. If there's no difference in sales, one good campaign is enough." },
    { q: "You've inherited 80,000 customer complaints as free text. The board wants to know in a week “what people are complaining about”. How do you go about it?",
      points: [P("Embeddings, then clustering", "embedding", "cluster", "group"), P("Read samples and name the groups with an expert", "sample", "read", "examples", "name"), P("Label a few hundred and check the shares", "label", "hundred", "check"), P("Report uncertainty and what doesn't fit", "uncertain", "doesn't fit", "other", "leftover")],
      model: "I'd turn each complaint into an embedding and cluster them, first into about 30 groups. For each one I read 15 random examples and name it together with someone from customer service. Some will be merged and some split, which leaves maybe 12 topics. Then I'd label 400 random complaints by hand with these topics. That shows how reliable the grouping is and gives honest shares: “late delivery, 27%, give or take 4”. I'd also show the board the leftover that fits nowhere, because new problems often hide there. From next month a small classifier can sort new complaints straight away." }]
});

BASIC("Unsupervised learning", {
  id: "k-means", title: "K-means: finding groups", short: "K-means", rel: ["k-nearest-neighbours", "embeddings"], fig: "Two steps, again and again",
  summary: "Place k centres, give each point to the nearest one, move the centres to the middle of their points, and repeat. In a few rounds, groups appear.",
  intro: "A city wants to set up three ice cream stands so that everyone has as short a walk as possible. Put them anywhere to start with. Everyone goes to the nearest one. Now move each stand to the middle of its customers. Some people will find another one closer, so you repeat it. After a few rounds nothing moves any more. That's k-means.",
  sections: [
    { h: "Two steps, again and again", p: [
      "You choose the number of groups, **k**, and k starting points. Then two steps take turns. **Assign:** every point goes to its nearest centre. **Move:** every centre goes to the average of its points. That's where “means” comes from.",
      "Each step makes the total distance smaller or leaves it unchanged. So the method always comes to an end, usually after 10 to 50 rounds."],
      f: "minimise Σ ‖ point − its centre ‖²" },
    { h: "A worked example", p: [
      "Six points on a line: 1, 2, 3, 10, 11, 12. We want two groups and start badly, with centres at 1 and 2. Round one: only the 1 goes to the first centre, all the others to the second. The new centres are 1 and 7.6.",
      "Round two: now 2 and 3 are closer to the first centre. The groups are {1, 2, 3} and {10, 11, 12}, with centres at **2 and 11**. In round three nothing changes, so we're finished. The bad start was repaired in two rounds."],
      c: `import numpy as np

points = np.array([1, 2, 3, 10, 11, 12.])
centres = np.array([1, 2.])

while True:
    group = np.abs(points[:, None] - centres).argmin(1)            # assign
    new = np.array([points[group == k].mean() for k in range(2)])  # move
    print(group, new)
    if (new == centres).all(): break
    centres = new
# [0 1 1 1 1 1] [1.  7.6]
# [0 0 0 1 1 1] [ 2. 11.]
# [0 0 0 1 1 1] [ 2. 11.]` },
    { h: "A bad start", p: [
      "It doesn't always go so well. If two centres start in the same cloud, they may share it forever, while a third has to cover two clouds. The method finds **a** solution, not always the best.",
      "Two remedies are standard. **K-means++** spreads the starting points out. And you run the whole thing ten times and keep the result with the smallest total distance. Good libraries offer both."] },
    { h: "How many groups?", p: [
      "The total distance always falls when you add groups. With as many groups as points, it's zero, and useless. So you draw it for k = 1, 2, 3 and so on and look for the bend, the **elbow**, after which further groups hardly bring anything.",
      "Often there's no clear bend. Then usefulness decides. If marketing can handle three campaigns, seven groups help nobody."] },
    { h: "What k-means assumes", p: [
      "It likes **round** groups of roughly equal size, because only the distance from the centre counts. Long, curved or nested shapes are cut apart. For those there are methods such as DBSCAN, which follow the density of the points.",
      "It needs **scaled** columns, just as KNN does, or the biggest numbers decide alone. And a single extreme outlier can drag a centre far away."] },
    { h: "Also useful: compressing", p: [
      "If you replace each point with its centre, you've made the data smaller. A photo with 16 million colours becomes one with 64, each pixel now only needing the number of its colour.",
      "Vector databases use the same trick. They first find the nearest centres and then search only the points that belong to them. That makes searching many times faster."] },
    { h: "What people get wrong", p: [
      "**“It finds the true number of groups.”** You set that number.",
      "**“The result is always the same.”** It depends on the start. Fix the random seed if you want to repeat it, and check whether another one gives something similar.",
      "**“Works with any data.”** What's the average of “red” and “blue”? For categories you need other methods, or embeddings first."] },
    { h: "When this matters in your work", p: [
      "As a first look at a large pile: customers, documents, pictures. Scale, try k from 2 to 10, and look at examples from each group.",
      "Then describe each group in one sentence, using its averages. If you can't, it probably isn't a group."] }],
  uses: [
    { h: "Grouping customers", p: "A shop sees that it serves occasional large buyers and frequent small ones, and treats them differently." },
    { h: "Faster search", p: "Vector databases divide millions of vectors into thousands of cells and search only the nearest few." }],
  cases: [C("Square", "Square sells software to shops and wanted to know how differently they use it. The team took sellers who'd been with them for at least 30 days, and collected things such as number of locations, staff, devices, transactions and changes to stock. Columns that said nearly the same thing were removed. The elbow plot suggested three groups. The team compared three with four and chose four, because they described the sellers better. Only then did they add the industry and size of the shops, to understand the groups. One had mainly larger sellers, and two were especially likely to become paying customers.", "https://developer.squareup.com/blog/k-means-for-building-better-product-experiences/", "Square: K-means for building better product experiences")],
  research: [
    L("Scalable K-Means++", "https://arxiv.org/abs/1203.6402", "Good starting points, even for huge amounts of data."),
    L("Deep Clustering for Unsupervised Learning of Visual Features", "https://arxiv.org/abs/1807.05520", "K-means provides labels, a network learns from them, and so on in turns."),
    L("Billion-scale Similarity Search with GPUs", "https://arxiv.org/abs/1702.08734", "Uses k-means to divide a billion vectors into cells."),
    L("BERTopic", "https://arxiv.org/abs/2203.05794", "Groups texts by topic, with a method for uneven shapes in place of k-means.")],
  links: [],
  cards: [
    Q("Which two steps does k-means repeat?", "Assign each point to its nearest centre, then move each centre to the average of its points.", ["Assign to nearest centre, move the centres", "Split the largest group, merge the smallest", "Label the points, train a classifier", "Remove outliers, scale the columns"], ["assign|nearest", "move|average|mean|update"]),
    Q("Points 1, 2, 3, 10, 11, 12 and k = 2. Where do the centres end up?", "At 2 and 11.", ["2 and 11", "1 and 12", "3 and 10", "1 and 7.6"], ["2", "11"]),
    Q("Why do you run it several times?", "The result depends on the start, and some starts lead to poor groups.", ["Some starts lead to poor groups", "Each run adds one more group", "The groups get rounder each time", "The points move between runs"], ["start|random|init"]),
    Q("Why can't you just pick the k with the smallest total distance?", "It always falls as k grows, down to zero with one group per point.", ["It always falls when k grows", "It always grows when k grows", "It's the same for every k", "It can only be measured for k = 2"], ["falls|always|zero|decreas"]),
    Q("Which shape of group suits k-means?", "Round ones of similar size.", ["Round and of similar size", "Long and curved", "One inside another", "Any shape at all"], ["round|circ|spher|similar size"]),
    Q("How does k-means make vector search faster?", "Only the points in the cells of the nearest centres are searched.", ["Only the nearest cells are searched", "All the points are searched at once", "Distant points are deleted for good", "The vectors get more dimensions"], ["cell|nearest|only|part"])],
  scenarios: [
    { q: "A colleague groups customers by age (18 to 90) and yearly turnover ($0 to $200,000) with k-means and k = 4. The result: four groups by turnover alone, with every age mixed up in each. They ask what age is good for. What do you explain?",
      points: [P("The columns aren't scaled, so turnover decides alone", "scale", "scaled"), P("Scale both, perhaps log for turnover", "log", "spread", "standard"), P("Try several k and starts", "several", "different k", "starts"), P("Ask if age matters for the decision at all", "decision", "purpose", "what for", "matters")],
      model: "The two columns aren't on the same scale. A difference of 50 years counts as 50, and one of $5,000 as 5,000. So for the method, age is practically invisible. Divide each column by its spread, and take the logarithm of turnover first, since a few very large customers would otherwise pull the centres towards them. Then run it with several values of k and different starts, and look at the averages per group. And before that, one question: what are the groups for? If it's about discounts, turnover alone may be fine. If it's about how to address people, age matters." },
    { q: "A delivery service wants to place 5 depots for 40,000 addresses and uses k-means. One depot ends up in the middle of a lake, and another serves half of all the addresses. What do you do?",
      points: [P("The centre is just an average, not a possible location", "average", "possible", "location"), P("Use travel time and not straight lines", "travel time", "road", "driving"), P("Limit the load per depot", "no depot may take"), P("Choose from real sites; treat it as optimisation", "real sites", "candidate", "optimis", "available")],
      model: "K-means only knows averages and straight lines. It doesn't know about lakes, bridges or how much a depot can handle. As a first sketch it's fine, but now I'd set the task differently: there's a list of maybe 60 sites that are really available, we have driving times from each to the addresses, and no depot may take more than 10,000. Which five give the shortest total time? That's a classic problem from operations research, and there are ready-made solvers. The k-means result helps as a starting point: we look for real sites near its centres first." }]
});

BASIC("Unsupervised learning", {
  id: "dimensionality-reduction", title: "Dimensionality reduction: saying it with fewer numbers", short: "Fewer dimensions", rel: ["linear-regression", "embeddings"],
  summary: "Turn hundreds of columns into a few without losing what matters. PCA does it by turning the data until you see it from its most informative side.",
  intro: "Hold a hand in front of a lamp. Seen from the side, its shadow is a thin line. Turn it, and you can recognise all five fingers. Both shadows have two dimensions, but one tells you a lot more. Dimensionality reduction looks for the best shadow.",
  sections: [
    { h: "Why use fewer?", p: [
      "Many columns say nearly the same thing: height in centimetres and in inches, or marks in maths and physics. They cost memory and time, and make models unstable.",
      "There are also things you can only **see** in two or three dimensions. And in very high dimensions all points are about equally far apart, which spoils any search for neighbours."] },
    { h: "PCA in plain words", p: [
      "**Principal component analysis** looks for the direction in which the data is most spread out. That's the first component. The second is at a right angle to it and takes as much as possible of the rest, and so on.",
      "Then you keep the first few and drop the others. The idea: where there's a lot of difference between points, there's information. Where all are nearly the same, you don't lose much."] },
    { h: "A worked example", p: [
      "Five students with marks in maths and physics: (2, 3), (4, 4), (6, 7), (8, 8), (10, 8). Whoever is good at one is usually good at the other. PCA finds the direction 0.81 × maths + 0.59 × physics, something like “talent for science”.",
      "This one number explains **97.4%** of the differences. You could throw away the second column and hardly miss it. What's left, 2.6%, is whether someone is slightly better at maths or at physics."],
      c: `import numpy as np

marks = np.array([[2, 3], [4, 4], [6, 7], [8, 8], [10, 8.]])
centred = marks - marks.mean(0)

values, directions = np.linalg.eigh(np.cov(centred.T))
share = values[::-1] / values.sum()
first = directions[:, -1] * np.sign(directions[0, -1])

print(share.round(3))                 # [0.974 0.026]
print(first.round(2))                 # [0.81 0.59]
print((centred @ first).round(1))     # one number per student` },
    { h: "How many do you keep?", p: [
      "You add up the shares until you reach a target, often 90 or 95%. With pictures of faces, 100 numbers can take the place of 10,000 pixels, and you still recognise the person.",
      "But if you use the result to train a model, let the validation data decide. Sometimes the small remainder holds exactly what you need. The difference between a healthy and a damaged bearing can be a tiny vibration."] },
    { h: "For looking at: t-SNE and UMAP", p: [
      "PCA only turns and drops. Curved structures end up squashed. **t-SNE** and **UMAP** try something else: whatever is close together in many dimensions should also be close in the picture. This gives those pretty dot clouds with islands.",
      "Read them with care. The **distance between islands** and their **size** mean next to nothing, and different settings give different pictures. They're good for ideas and bad as proof."] },
    { h: "Learned compression", p: [
      "An **autoencoder** is a neural network with a narrow waist: it has to push the data through and restore it at the other end. What fits through the waist is the short version.",
      "Embeddings do something similar. Some newer ones are even trained so that you can simply cut off the back part of the vector: 256 numbers in place of 3,072, with only a small loss."] },
    { h: "What people get wrong", p: [
      "**“PCA picks the most important columns.”** It mixes all of them into new ones. If you want to keep fewer original columns, that's feature selection, a different task.",
      "**“Much spread means important.”** Only if the columns are scaled. Otherwise “income in cents” wins every time.",
      "**“Fewer dimensions always make models better.”** Decision trees and neural networks often cope well with many. Test it."] },
    { h: "When this matters in your work", p: [
      "When you have more than about 50 numeric columns, when a neighbour search is slow, or when you want to look at embeddings. Start with PCA, because it's quick and always gives the same result.",
      "Fit it on the training data only, then apply it to the test data. Otherwise a little of the test leaks into training."] }],
  uses: [
    { h: "Making data visible", p: "Thousands of documents become dots on a map, and you can see at a glance where topics lie." },
    { h: "Smaller vectors", p: "Shorter embeddings halve or quarter the memory of a search system, often with hardly any loss." }],
  cases: [C("Netflix", "Among tens of thousands of banks that process Netflix payments, which one has a fault right now? Netflix looks for this with robust PCA. The method divides the data into three parts: a simple, regular pattern (such as weekdays and seasons), ordinary noise, and outliers. The simple pattern is exactly what a few components can describe. Whatever doesn't fit is an alarm. The team first tried moving averages and similar methods, but they weren't reliable enough. The same tool watched sign-ups by country, device and language. Netflix released it as open source.", "https://github.com/Netflix/Surus", "Netflix: Surus, with robust anomaly detection")],
  research: [
    L("A Tutorial on Principal Component Analysis", "https://arxiv.org/abs/1404.1100", "The friendliest explanation, with all the maths step by step."),
    L("UMAP", "https://arxiv.org/abs/1802.03426", "The method behind many of today's dot clouds."),
    L("Understanding How Dimension Reduction Tools Work", "https://arxiv.org/abs/2012.04456", "Compares t-SNE, UMAP and others, and shows where they mislead."),
    L("Matryoshka Representation Learning", "https://arxiv.org/abs/2205.13147", "Embeddings you can shorten afterwards, like nested dolls.")],
  links: [],
  cards: [
    Q("What direction does the first component of PCA follow?", "The one in which the data is most spread out.", ["The one with the most spread", "The one with the least spread", "The one of the first column", "The one that separates the classes"], ["most|largest|greatest", "spread|varia"]),
    Q("The first component explains 97.4%. What does that mean?", "One number per point keeps nearly all the differences.", ["One number keeps nearly all differences", "97.4% of the rows are correct", "97.4% of the columns are needless", "The model is right 97.4% of the time"], ["difference|varia|one number|information"]),
    Q("Why should you scale the columns before PCA?", "Otherwise the column with the biggest numbers has the most spread and wins.", ["Or the column with big numbers wins", "Or the components aren't at right angles", "Or there would be too few components", "Or the averages wouldn't be zero"], ["big|large|unit|dominat"]),
    Q("What can't you read from a t-SNE or UMAP picture?", "How far apart the islands are, or how large they really are.", ["Real distances between islands", "Which points lie close together", "That there might be groups", "Which points you could look at"], ["distance|size|far"]),
    Q("How does PCA differ from choosing columns?", "It mixes all columns into new ones and doesn't keep the original ones.", ["It mixes all columns into new ones", "It keeps the best original columns", "It adds columns to the data", "It sorts the columns by name"], ["mix|combin|new"]),
    Q("Why might the 5% you drop be important after all?", "A small difference can be exactly the one you're looking for.", ["Small differences can be the vital ones", "The last 5% always holds the labels", "PCA drops the largest differences", "5% of the rows would be missing"], ["small|differ|signal|subtle"])],
  scenarios: [
    { q: "An analyst shows a UMAP picture of customer data in a meeting. Three islands are visible. “As you see, group C is far from the others, and very small. We can ignore it.” What do you say?",
      points: [P("Distance and size in such pictures aren't reliable", "how far apart"), P("Try other settings or seeds", "setting", "seed", "again"), P("Check with the original data: count and averages", "original", "count", "averages"), P("Small groups can be valuable", "valuable", "small", "turnover")],
      model: "Pictures like these are good for ideas, but two things can't be read from them: how far apart the islands really are, and how big they are. I'd first make the picture three more times with other settings. If the island is always there, that's a hint of a real group. Then I'd go back to the original data and count how many customers are in C, what they buy and how much they bring in. A small group can be the most valuable one, such as wholesalers. Only with these numbers would I decide whether to ignore it." },
    { q: "Your document search uses embeddings with 3,072 numbers. With 20 million documents it costs $4,000 a month in memory. Someone suggests PCA down to 256. How do you check whether that's a good idea?",
      points: [P("Memory falls to a twelfth", "twelfth", "12", "a lot less"), P("Compare search results on real queries with known answers", "queries", "recall", "compare"), P("Try steps in between, and shorter embeddings by design", "512", "in between", "matryoshka", "shortened"), P("Re-rank the top hits with the full vectors", "re-rank", "rerank", "full vector")],
      model: "The memory would fall to a twelfth, so it's worth a look. The question is what the search loses. I'd take 500 real queries with known relevant documents and compare how often they're in the top 10: with 3,072, 1,024, 512 and 256 numbers. I'd fit PCA on a sample of 200,000 documents. If our embedding model was built to be shortened, I'd test simply cutting it off as well, which needs no PCA. If 256 loses too much, there's a middle way: search with the short vectors, then re-rank the best 100 with the full ones from the disk." }]
});

BASIC("Unsupervised learning", {
  id: "association-rules", title: "Association rules: what goes with what", short: "Association rules", rel: ["k-means", "fundamentals"],
  summary: "Search through thousands of baskets for things that turn up together more often than chance allows. Three simple figures separate real links from obvious ones.",
  intro: "In your supermarket, the tortilla chips are next to the salsa. Nobody had to guess that. It's in the receipts. Finding rules such as “whoever buys X also buys Y” in large amounts of data is one of the oldest forms of data mining, and it works for error logs just as well as for shopping.",
  sections: [
    { h: "Baskets and rules", p: [
      "The data is a list of **baskets**. Each contains a few things: products on a receipt, pages in a visit, symptoms of a patient, features of a crashed server.",
      "We're looking for rules of the form **if A, then B**. With 10,000 products there are 100 million possible pairs, and far more with three or four. So we need a quick way to find them, and figures to judge them."] },
    { h: "Three figures", p: [
      "**Support:** how often do A and B occur together at all? This filters out coincidences. **Confidence:** if A is in the basket, how often is B in there too?",
      "**Lift:** how much more often than by chance? You divide the confidence by how common B is anyway. A lift of 1 means A tells you nothing about B. Above 1 they attract each other, below 1 they avoid each other."],
      f: "lift(A → B) = P(A and B) / ( P(A) · P(B) )" },
    { h: "A worked example", p: [
      "1,000 receipts. Bread is on 400, butter on 200, both on 160. Support: 16%. Butter → bread has a confidence of 160 / 200 = **80%**. The other way, bread → butter, it's only 40%. The lift is 0.16 / (0.4 × 0.2) = **2** in both directions: twice as often as by chance.",
      "Now milk. It's on 800 receipts, and on 320 of those with bread. Bread → milk also has a confidence of **80%**. Sounds just as good, but the lift is **1.0**. Everyone buys milk anyway. Bread has nothing to do with it."],
      c: `def rule(n, a, b, both):
    support = both / n
    confidence = both / a
    lift = confidence / (b / n)
    return round(support, 2), round(confidence, 2), round(lift, 2)

print("butter -> bread", rule(1000, 200, 400, 160))   # (0.16, 0.8, 2.0)
print("bread -> butter", rule(1000, 400, 200, 160))   # (0.16, 0.4, 2.0)
print("bread -> milk  ", rule(1000, 400, 800, 320))   # (0.32, 0.8, 1.0)` },
    { h: "Finding them without trying everything", p: [
      "A simple thought saves nearly all the work: if saffron is rare, then “saffron and rice” is at least as rare. So as soon as something falls below the minimum support, you can forget all combinations that contain it.",
      "The **Apriori** method uses this step by step: first single things, then pairs from the frequent ones, then triples. **FP-Growth** packs the baskets into a tree and usually needs only two passes through the data."] },
    { h: "Too many rules", p: [
      "The real trouble comes afterwards. With a low threshold you quickly get 50,000 rules, and most are trivial (“printer → paper”) or repeat each other.",
      "So sort by lift, demand a minimum number of cases, drop rules that say the same as a shorter one, and let someone who knows the business look at the best 50. And remember: if you test 100 million pairs, some will look good **by pure chance**. Check the rules on data from another month."] },
    { h: "What people get wrong", p: [
      "**“High confidence means a strong link.”** See the milk. Without lift, you'd fall for whatever is popular.",
      "**“A leads to B.”** The rule doesn't say what comes first or why. Sun cream and ice cream go together because of the sun.",
      "**“Beer and nappies!”** The famous story that fathers buy both on Friday evenings is told in every lecture. There's hardly any evidence that a shop ever used it. A nice story isn't a result."] },
    { h: "When this matters in your work", p: [
      "When your data consists of **lists**, and you want to explain what's going on in simple sentences. It's also great for finding faults: which features do all the crashed devices have in common?",
      "For recommendations on websites, embeddings and neural networks are now usually better. But a rule can be read, checked and discussed. That's often worth more than two points of accuracy."] }],
  uses: [
    { h: "Shops", p: "Shelf layout, bundles and “often bought together” are based on this kind of counting." },
    { h: "Medicine", p: "Which drugs turn up with a certain side effect more often than expected? That gives clues for proper studies." }],
  cases: [C("Facebook", "When servers fail at Facebook, each has hundreds of features: model, software version, location, service. What do the faulty ones have in common? Engineers used to spend hours searching by hand. The company then put association rules to work on this. A basket is one server event, and the rule they're after looks like “this version and this service → failure”. In one case with servers that didn't come back after a restart, the tool found a combination of three features within two seconds. The most useful rules were sometimes rare but had a high lift, and filters threw out up to 99% of the rules as repetitions.", "https://arxiv.org/abs/1911.01225", "Facebook: Fast dimensional analysis for root cause investigation")],
  research: [
    L("Fast Dimensional Analysis for Root Cause Investigation", "https://arxiv.org/abs/1911.01225", "Association rules in daily use on a huge number of servers."),
    L("Efficient Discovery of Association Rules through Sampling", "https://arxiv.org/abs/1111.6937", "How many baskets you need to look at to be nearly sure."),
    L("Neurosymbolic Association Rule Mining from Tabular Data", "https://arxiv.org/abs/2504.19354", "A small neural network finds fewer but better rules."),
    L("Item2Vec", "https://arxiv.org/abs/1603.04259", "The step from rules to embeddings: products that share baskets get similar vectors.")],
  links: [],
  cards: [
    Q("What does the confidence of A → B tell you?", "How often B is in the basket when A is.", ["How often B is there when A is", "How often A and B occur overall", "How sure the method is of the rule", "How often A is there when B is"], ["when a|if a|given a|b is"]),
    Q("What does a lift of 1 mean?", "A tells you nothing about B. They meet only as often as by chance.", ["They meet only as often as by chance", "They're always in the same basket", "They're never in the same basket", "B is twice as likely with A"], ["chance|nothing|independ"]),
    Q("Bread → milk has a confidence of 80%, and milk is on 80% of receipts. What's the lift?", "0.8 / 0.8 = 1, so there's no link.", ["1", "0.64", "1.6", "80"], ["1"]),
    Q("Which idea lets Apriori skip most combinations?", "If something is rare, every combination containing it is at least as rare.", ["Combinations of a rare item are rare too", "Rare items have the highest lift", "Every rule also holds in reverse", "Frequent items never go together"], ["rare|infrequent"]),
    Q("Why check the rules on data from another month?", "Among millions of pairs, some look good by pure chance.", ["Some rules look good by chance", "Rules only hold for one month", "The support is always higher then", "Lift can't be computed on one month"], ["chance|luck|coinciden|random"]),
    Q("When are rules a better choice than a neural recommender?", "When people need to read, check and discuss the result.", ["When people must be able to check them", "When there are no baskets at all", "When only accuracy matters", "When the data consists of photos"], ["read|check|explain|understand"])],
  scenarios: [
    { q: "A supermarket manager gets a report: “Rule found: frozen pizza → carrier bag, confidence 75%.” They want to put bags next to the pizza. What do you tell them?",
      points: [P("Ask how common bags are anyway, i.e. the lift", "lift", "anyway", "how common"), P("If 75% of all customers take a bag, there's no link", "75%", "no link", "all customers"), P("Look for rules with high lift and enough cases", "sorted by lift"), P("Test the new placing in a few shops", "test", "few shops", "compare")],
      model: "The 75% says little on its own. The question is how many customers take a bag anyway. If it's also about 75% of everyone, the lift is 1, and pizza has nothing to do with it. I'd have the report sorted by lift, with at least 200 receipts per rule, and leave out things that nearly everyone buys. Then something like “taco shells → sour cream, lift 6” turns up, which is a real link. Even that is only a suggestion: I'd try the new place in five shops for four weeks and compare with five similar ones." },
    { q: "Since yesterday, 2% of all payments in your app have been failing. You have logs with 40 features per payment: app version, bank, country, device and so on. How do you use association rules to find the cause?",
      points: [P("One payment is a basket, “failed” is the B", "basket", "failed"), P("Compare lift, not confidence or number alone", "lift"), P("Low minimum support, as failures are rare", "support", "rare", "low"), P("A rule is a lead: check it and compare with the day before", "day before", "check", "reproduce", "lead")],
      model: "Each payment is a basket with its 40 features, and I'm looking for rules of the form “these features → failed”. As failures are only 2%, I'd set the minimum support low, or count within the failed ones. I'd sort by lift: a version found in 60% of failures but only 5% of all payments has a lift of 12. Combinations are interesting, such as “version 8.2 and bank X”, when each alone looks harmless. I'd run the same rules on the day before. What was already there then isn't the cause. The best rule is only a lead, so next I'd reproduce exactly that combination and look at the changes in 8.2." }]
});

/* ---------- in front of everything else, and what builds on what ---------- */
window.LESSONS.unshift(...list);
const NEEDS = {
  "linear-regression": ["fundamentals"], "gradient-descent": ["linear-regression"], overfitting: ["linear-regression"], "logistic-regression": ["linear-regression", "gradient-descent"], "k-nearest-neighbours": ["overfitting"], "semi-supervised-learning": ["logistic-regression", "overfitting"],
  "neural-networks": ["logistic-regression", "gradient-descent"], "convolutional-networks": ["neural-networks"], "recurrent-networks": ["neural-networks"],
  "unsupervised-learning": ["fundamentals"], "k-means": ["unsupervised-learning"], "dimensionality-reduction": ["unsupervised-learning"], "association-rules": ["unsupervised-learning"],
  transformers: ["neural-networks", "recurrent-networks"], attention: ["neural-networks", "recurrent-networks"], moe: ["neural-networks"],
  retrieval: ["k-nearest-neighbours"], embeddings: ["neural-networks", "k-nearest-neighbours"], rag: ["k-nearest-neighbours"],
  "llm-applications": ["fundamentals"], evals: ["overfitting", "logistic-regression"], agents: ["fundamentals"],
  "efficient-inference": ["neural-networks"], "kv-cache": ["neural-networks"], quantization: ["neural-networks"],
  "model-adaptation": ["gradient-descent", "overfitting"], lora: ["neural-networks", "gradient-descent"], distillation: ["logistic-regression", "neural-networks"],
  "reinforcement-learning": ["fundamentals", "gradient-descent"], reasoning: ["fundamentals", "gradient-descent"]
};
for (const l of window.LESSONS) if (NEEDS[l.id]) l.needs = NEEDS[l.id];
}
