/* Optional posts under Convolutional networks and Recurrent networks. */
POST("convolutional-networks", 0, {
  id: "receptive-field", title: "Receptive field: how much a neuron can see", short: "Receptive field", rel: ["transfer-learning", "encoder-decoder"],
  subs: ["A narrow view", "Growing layer by layer", "Skipping with dilation", "Strides and pooling", "Theory and practice", "Too small or too large"],
  summary: "Each neuron in a CNN sees only a small window of the picture. How large that window gets decides whether the network can recognise what you're after.",
  intro: "Look at a poster through a drinking straw. You can see colour and maybe an edge, but not that it shows an elephant. You'd have to step back, or combine many glimpses. A CNN does both.",
  sections: [
    { h: "A narrow view", p: [
      "A neuron in the first layer sees 3 × 3 pixels and nothing else. Its **receptive field** is the part of the input that can influence it at all.",
      "If something is larger than that field, this neuron can't recognise it, however long you train. So the field has to match the size of what you're looking for."] },
    { h: "Growing layer by layer", p: [
      "The second layer looks at 3 × 3 results of the first. Each of them saw 3 pixels, so together it's 5. Each further layer adds 2: 7, 9, 11.",
      "That's **slow**. To cover 224 pixels that way, you'd need 112 layers. So networks need tricks to grow faster."] },
    { h: "Strides and pooling", p: [
      "If you halve the picture after a few layers, one step there equals two pixels in the original. From then on, the field grows twice as fast. After five halvings, it's 32 times as fast.",
      "You pay with **detail**. For “Is there a cat?” that's fine. If you have to mark every pixel of the cat, you need the detail back. Networks such as U-Net therefore pass the fine early maps on to the end."] },
    { h: "A worked example: skipping with dilation", p: [
      "**Dilated** convolutions leave gaps. The filter doesn't take direct neighbours but every second, fourth or eighth value. It still has just as few weights.",
      "Let's compare for sound, with a filter that takes two values. With 10 normal layers, it sees 11 values. If the gap doubles in every layer, it's **1,024**. The number of weights is the same."],
      c: `def field(gaps, size=2):
    seen = 1
    for gap in gaps:
        seen += (size - 1) * gap
    return seen

print(field([1] * 10))                      # 11
print(field([2 ** i for i in range(10)]))   # 1024` },
    { h: "Theory and practice", p: [
      "What a neuron **could** see is not what it uses. Pixels in the middle reach it by many paths, those at the edge by just one. So the real influence looks like a hill: high in the centre and nearly zero outside.",
      "The **effective** field is often only a fraction of the calculated one. So plan for a good deal more than you think you need."] },
    { h: "What people get wrong", p: [
      "**“The network sees the whole picture.”** Only at the very end, if at all. A classifier can call something a wolf because of the snow in one corner.",
      "**“Larger is always better.”** For fine cracks in metal, a small field is ideal. A large one tempts the model to learn the background.",
      "**“Transformers have no such problem.”** True, each patch can look at every other from the first layer on. But they have to learn from data that neighbours belong together."] },
    { h: "When this matters in your work", p: [
      "When a network recognises small things well and large ones badly, or the other way round. Measure how many pixels your objects cover, and compare that with the field.",
      "Often you don't need a new network at all. It's enough to feed the picture in **smaller**, so that the object fits, or to cut it into tiles if you're looking for something tiny."] }],
  uses: [
    { h: "Checking surfaces", p: "Scratches of 5 pixels need a small field and high resolution, so the picture is cut into tiles." },
    { h: "Satellite pictures", p: "A tennis court is easy to spot locally. An airport needs a view of several hundred pixels." }],
  cases: [C("Google DeepMind", "Speech consists of 16,000 or more values per second. To make a voice sound natural, a model has to look back over thousands of them. DeepMind's WaveNet did this with dilated convolutions whose gap doubles from layer to layer. The first version was far too slow, since it made one value after another. A smaller network, also dilated, learned from it to make them all at once, more than 1,000 times faster. It then provided voices for Google Assistant.", "https://deepmind.google/blog/high-fidelity-speech-synthesis-with-wavenet/", "Google DeepMind: High-fidelity speech synthesis with WaveNet")],
  research: [
    L("WaveNet", "https://arxiv.org/abs/1609.03499", "Dilated convolutions for sound."),
    L("Multi-Scale Context Aggregation by Dilated Convolutions", "https://arxiv.org/abs/1511.07122", "The same idea for pictures, without losing detail."),
    L("Understanding the Effective Receptive Field", "https://arxiv.org/abs/1701.04128", "Shows that the real field is much smaller than the calculated one."),
    L("Very Deep Convolutional Networks (VGG)", "https://arxiv.org/abs/1409.1556", "Many small filters in place of a few large ones.")],
  links: [],
  cards: [
    Q("What is the receptive field of a neuron?", "The part of the input that can influence it.", ["The input area that can influence it", "The number of weights it has", "The area where the object is", "The size of the output map"], ["input|influence"]),
    Q("Three layers of 3 × 3 filters in a row. How many pixels across does a neuron see?", "7, because each layer after the first adds 2.", ["7", "9", "3", "27"], ["7|seven"]),
    Q("What do dilated filters do?", "They leave gaps, so they see further with the same number of weights.", ["They see further with the same weights", "They use more weights per filter", "They shrink the picture by half", "They sharpen the edges"], ["further|gaps|wider"]),
    Q("What do you lose by shrinking the maps?", "Fine detail, such as exact edges.", ["Fine detail", "The colours", "The receptive field", "The trained weights"], ["detail|fine|precis"]),
    Q("How does the effective field compare with the calculated one?", "It's usually much smaller and strongest in the centre.", ["Usually much smaller", "Usually much larger", "Always exactly equal", "It has nothing to do with it"], ["smaller"]),
    Q("A network finds small objects well but misses large ones. What's a quick thing to try?", "Feed the picture in smaller, so the object fits the field.", ["Feed the picture in smaller", "Feed the picture in larger", "Remove half of the layers", "Use more colours"], ["smaller|shrink|resize"])],
  scenarios: [
    { q: "Your network for damaged roofs finds single broken tiles perfectly, but misses roofs that have sagged as a whole. The photos have 4,000 pixels per side and are cut into tiles of 256. Why?",
      points: [P("A tile shows only a small part of the roof", "small part", "piece", "never sees"), P("A second model on the whole picture, made smaller", "whole", "shrunk", "smaller"), P("Combine both results", "combine", "both", "either"), P("Check on examples of sagging", "test", "examples", "photos of")],
      model: "The network never sees a whole roof. In a tile of 256 pixels there may be 20 roof tiles, and each of them looks fine on its own. Sagging only shows in the long line of the ridge. So I'd add a second view: the entire photo, shrunk to about 512 pixels. Broken tiles disappear in that, but the shape is clear. Each model does what its field is good for, and if either raises an alarm, someone takes a look. I'd collect some 100 photos of sagging roofs and test how small the picture may get before the bend can't be seen any more." },
    { q: "A colleague wants to detect heartbeats lasting several seconds in sensor data with 1,000 values per second. They use 6 normal layers with filters of 3. It doesn't work. What do you explain?",
      points: [P("The field: 13 values, so 13 milliseconds", "13"), P("Much too short for something lasting seconds", "too short", "far less", "seconds"), P("Dilation or shrinking", "dilat", "pooling", "doubl"), P("Or fewer values per second", "fewer values", "100 values", "reduce")],
      model: "Each layer with a filter of 3 adds two values. After six layers, a neuron sees 13 values, and that's 13 milliseconds. The pattern lasts seconds, so the network is looking at it through a keyhole, and more training won't help. First I'd reduce the data to 100 values per second, if the heartbeat can still be seen in it. Then I'd use dilated layers whose gap doubles: 1, 2, 4 and so on. With 8 of them, the field is 511 values, or about 5 seconds. That needs hardly more weights than now. Since the effective field is smaller, I'd add one or two layers to be safe." }]
});
POST("convolutional-networks", 1, {
  id: "data-augmentation", title: "Data augmentation: more from the same pictures", short: "Augmentation", rel: ["overfitting", "self-supervised-learning"],
  subs: ["One photo, many versions", "Which changes are allowed", "How many versions?", "Mixing pictures", "Letting a program choose", "Beyond pictures"],
  summary: "Flip, crop, darken: each change that leaves the meaning intact teaches the model what doesn't matter. It's the cheapest way to get more data.",
  intro: "A child who's only ever seen one cat, always from the left, will still recognise it from the right. A network won't. For it, the mirrored cat is a completely new pattern of numbers. You have to show it.",
  sections: [
    { h: "One photo, many versions", p: [
      "**Data augmentation** changes the training pictures at random each time they're used: flipped, cropped, a little rotated, brighter or darker. The label stays “cat”.",
      "So the model never sees exactly the same picture twice, and can't learn it by heart. And it learns that position, light and direction have nothing to do with being a cat."] },
    { h: "A worked example: how many versions?", p: [
      "You have a photo of 256 × 256 pixels and cut out pieces of 224 × 224. The piece can start at 33 positions across and 33 down, so there are 1,089 different ones. With mirroring it's **2,178**.",
      "Of course these aren't 2,178 new photos. They all show the same cat. It works as if you had a bit more data, and not 2,000 times as much."],
      c: `positions = 256 - 224 + 1
crops = positions ** 2
print(positions, crops, crops * 2)   # 33 1089 2178` },
    { h: "Which changes are allowed", p: [
      "The rule is: would a person still give the **same label**? A mirrored cat is a cat. A mirrored “b” is a “d”. A “6” turned upside down is a “9”.",
      "In X-rays, the heart is usually on the left. If you mirror them, you make a rare condition look normal. With ripe and unripe tomatoes, don't touch the colour. So you need to know your subject, and it's not just a setting."] },
    { h: "Mixing pictures", p: [
      "It sounds crazy, but it works: **Mixup** lays two pictures on top of each other, for example 70% cat and 30% dog, and the label is also “70% cat, 30% dog”. **CutMix** pastes a piece of one into the other.",
      "The model learns softer borders this way and is less often completely sure and completely wrong."] },
    { h: "Letting a program choose", p: [
      "How far should you rotate? How dark may it get? At first, people tried thousands of combinations with an expensive search. **RandAugment** showed that two settings are enough: how many changes per picture, and how strong. The rest is random.",
      "The larger the model and the longer the training, the stronger the changes may be."] },
    { h: "What people get wrong", p: [
      "**“We change the test pictures as well.”** The test should look like real life. (One exception: predict several versions of the same picture and take the average.)",
      "**“We'll make ten copies of each and save them.”** It's better to change them freshly each time. That saves space and gives more variety.",
      "**“That replaces real data.”** If you have no pictures at night, darkening helps a little. Real night pictures help much more."] },
    { h: "When this matters in your work", p: [
      "Always with pictures. Start with flipping, cropping and a little light, and look at 50 results **yourself**. If you can't recognise the object, neither can the model.",
      "The idea works elsewhere, too: background noise for speech, small shifts for sensor data. With text it's harder, because a single changed word can turn the meaning round."] }],
  uses: [
    { h: "Small collections", p: "200 photos per type of mushroom are enough if each looks slightly different in every round." },
    { h: "Bad cameras", p: "Blur and noise in training prepare the model for cheap devices in the field." }],
  cases: [C("Waymo", "Waymo's cars see their surroundings with laser scanners, which give clouds of points and not photos. Labelling these is especially slow. So Waymo developed a method that searches for good changes automatically during training. For example, it places additional cars, pedestrians and cyclists into a scene or shifts everything a little. According to Waymo, a detector with this method needs up to ten times less labelled data to reach the same quality as one without any changes.", "https://waymo.com/blog/2020/04/using-automated-data-augmentation-to/", "Waymo: Using automated data augmentation")],
  research: [
    L("RandAugment", "https://arxiv.org/abs/1909.13719", "Two settings in place of an expensive search."),
    L("Mixup", "https://arxiv.org/abs/1710.09412", "Trains on blends of two examples."),
    L("Progressive Population Based Augmentation", "https://arxiv.org/abs/2004.00831", "Waymo's method for laser data."),
    L("AutoAugment", "https://arxiv.org/abs/1805.09501", "The first well-known automatic search for changes.")],
  links: [],
  cards: [
    Q("Which rule decides if a change is allowed?", "A person must still give the changed version the same label.", ["The label must stay the same", "The file size must stay the same", "The colours must stay the same", "The object must be in the centre"], ["label|same meaning"]),
    Q("Why shouldn't you mirror handwritten letters?", "A “b” becomes a “d”, so the label would be wrong.", ["The label would become wrong", "The letters would be too small", "The model can't read ink", "Mirroring takes too long"], ["label|wrong|different letter"]),
    Q("256-pixel photos, pieces of 224, mirrored or not. How many versions are there?", "33 × 33 × 2 = 2,178.", ["2,178", "1,089", "66", "32"], ["2,178|2178"]),
    Q("What does Mixup do?", "It blends two pictures and their labels in the same proportion.", ["Blends two pictures and their labels", "Swaps the labels of two pictures", "Sorts the pictures into a new order", "Mixes training and test pictures"], ["blend|mix|overlay"]),
    Q("Why change pictures afresh in each round and not save ten copies?", "It gives more variety and needs no space.", ["More variety, and no storage needed", "The labels stay correct that way", "The model needs identical pictures", "Saved copies lose their colours"], ["variety|different"]),
    Q("What does augmentation teach the model?", "What doesn't matter, such as position or light.", ["What doesn't matter", "Which labels are wrong", "How to compress pictures", "How many classes there are"], ["doesn't matter|irrelevant|ignore"])],
  scenarios: [
    { q: "Your app recognises skin changes from phone photos. A colleague adds: mirror, rotate, change colours strongly, and crop to 30% of the area. What do you accept, and what not?",
      points: [P("Mirroring and rotating are fine", "mirror", "rotat"), P("Strong colour changes destroy the signal", "colour"), P("30% may cut out the spot", "cut", "crop", "outside"), P("Look at the results together with a doctor", "doctor", "look at")],
      model: "Mirroring and rotating are fine: skin has no up or down. Strong colour changes are not. Colour is one of the most important signs here, and we'd teach the model to ignore it. A slight change in brightness and warmth is good, though, because phones really do differ in that. Cropping to 30% is risky, since the spot may lie outside the piece, and then healthy skin is labelled “suspicious”. I'd leave at least 80%. Then I'd look at 100 changed pictures together with a doctor. If they'd give the same diagnosis for each, we're fine. And we should check that all skin tones are well represented, because no trick can replace that." },
    { q: "With strong augmentation, your training accuracy fell from 99% to 88%, and your validation accuracy rose from 80% to 86%. A colleague thinks something's broken. What do you say?",
      points: [P("That's intended: training got harder", "harder", "intended", "expected"), P("Validation counts, and it's better", "validation", "80", "86"), P("The gap has become small", "gap"), P("Train longer or use a larger model", "longer", "larger")],
      model: "That's just what we want. The training pictures are now harder, because each looks different every time, so the model can't learn them by heart. What counts is the validation, and it went from 80% to 86%. The gap between the two used to be 19 points, which was clear overfitting. Now it's 2. This also tells us what to do next. Because the model is no longer memorising, there's room for a longer training or a larger model. And I'd try it slightly weaker and slightly stronger, to see whether we've already found the best strength." }]
});
POST("convolutional-networks", 2, {
  id: "transfer-learning", title: "Transfer learning: start with what others learned", short: "Transfer learning", rel: ["lora", "self-supervised-learning"],
  subs: ["Why it works", "Freeze or fine-tune", "How little you train", "Different learning rates", "When it doesn't help", "A good first day"],
  summary: "A network that knows a million pictures already understands edges, textures and shapes. You only need to teach it the last step.",
  intro: "If you play the piano and want to learn the organ, you don't start with reading notes. You keep nearly everything and learn what's new: the pedals. Transfer learning does the same with networks.",
  sections: [
    { h: "Why it works", p: [
      "The first layers of an image network learn edges and colours, the middle ones patterns and parts. That's useful **for any picture**, whether it shows dogs or screws. Only the last layers are about the original task.",
      "So you take a trained network, remove the end and put a new one on it for your own classes. This is called **transfer learning**."] },
    { h: "Freeze or fine-tune", p: [
      "**Freeze:** all old layers stay as they are, and only the new end learns. It's quick, works with very few examples, and hardly overfits.",
      "**Fine-tune:** everything keeps learning, but in tiny steps. This gets more out of it if you have a few thousand examples, or if your pictures look quite different.",
      "A tried and tested order: first train only the end, then release the rest."] },
    { h: "A worked example: how little you train", p: [
      "ResNet-50 has about 25.6 million weights. At the end it describes each picture with 2,048 numbers. For 5 types of screw, you need a new last layer: 2,048 × 5 weights plus 5 biases, so **10,245**.",
      "That's 0.04% of the network. You can learn those with 100 pictures per class, on a laptop, in minutes. For 25 million from scratch, you'd need a hundred thousand pictures or more."],
      c: `whole, features, classes = 25_600_000, 2_048, 5
new = features * classes + classes
print(new, f"{new / whole:.2%}")   # 10245 0.04%` },
    { h: "Different learning rates", p: [
      "If you release all layers and use a normal learning rate, the first steps with the random new end will wreck what was there. It's called **catastrophic forgetting**.",
      "So use a rate 10 to 100 times smaller for the old layers than for the new one. Many people go further: the earlier the layer, the smaller the rate, since edges are the same everywhere."] },
    { h: "When it doesn't help", p: [
      "**Very different pictures:** microscope images have little to do with holiday photos. It often still helps you to get started faster, but not always in the final result.",
      "**A great deal of your own data:** researchers showed that a network started from scratch can catch up if it trains long enough. Transfer then mainly saves time.",
      "**Old baggage:** the old model brings its prejudices along. If it had only seen Western kitchens, it won't recognise others so well."] },
    { h: "What people get wrong", p: [
      "**“Different picture size or colours don't matter.”** Prepare your pictures in **exactly** the same way as for the original training. This is the most common silent mistake.",
      "**“The best ImageNet model is best for me.”** Often, but not always. Try two or three.",
      "**“That's only for pictures.”** Fine-tuning a language model is the same idea, and LoRA is a thrifty version of it."] },
    { h: "When this matters in your work", p: [
      "Nearly always. Training from scratch is the exception today and needs a good reason.",
      "A good first day: turn all pictures into vectors with a pretrained network, put logistic regression on top, and look at the result. Often this gets you 90% of the way, and you know whether the task can be solved at all."] }],
  uses: [
    { h: "Plant diseases", p: "Fifty photos per disease and a pretrained network make an app that's useful in the field." },
    { h: "Sorting parts", p: "A new part arrives? Take 30 photos, retrain the last layer, and you're ready in the afternoon." }],
  cases: [C("Google", "With Big Transfer, BiT for short, Google asked how far you can take this. The largest model learned from 300 million pictures. Then it was given new tasks. On the CIFAR-10 test with ten kinds of object, it got 64% right after a **single** picture per class, so ten in total. With five per class, it was 95%. The team also found a simple recipe that sets everything according to picture size and number of examples, so that you don't have to search for settings for each task.", "https://research.google/blog/open-sourcing-bit-exploring-large-scale-pre-training-for-computer-vision/", "Google Research: Open-sourcing BiT")],
  research: [
    L("How Transferable Are Features in Deep Neural Networks?", "https://arxiv.org/abs/1411.1792", "Measures layer by layer what can be reused."),
    L("Big Transfer (BiT)", "https://arxiv.org/abs/1912.11370", "Google's paper with the simple recipe."),
    L("Do Better ImageNet Models Transfer Better?", "https://arxiv.org/abs/1805.08974", "Mostly yes, with interesting exceptions."),
    L("Rethinking ImageNet Pre-training", "https://arxiv.org/abs/1811.08883", "Starting from scratch can catch up, given enough data and time.")],
  links: [],
  cards: [
    Q("Why can the first layers be reused for nearly any picture?", "They recognise edges and colours, which occur everywhere.", ["They recognise edges and colours", "They contain the class names", "They have the most weights", "They were never trained"], ["edges|colour|general"]),
    Q("2,048 numbers per picture, 5 classes. How many weights and biases does the new last layer have?", "2,048 × 5 + 5 = 10,245.", ["10,245", "2,053", "10,240", "25.6 million"], ["10,245|10245"]),
    Q("When is freezing better than fine-tuning everything?", "When you have very few examples, because it hardly overfits.", ["When you have very few examples", "When you have millions of examples", "When the pictures are very different", "When you have unlimited time"], ["few"]),
    Q("What is catastrophic forgetting?", "Large steps on a new task wipe out what the network knew.", ["New training wipes out old knowledge", "The network loses its new classes", "The training data gets deleted", "The learning rate falls to zero"], ["wipe|lose|destroy|old"]),
    Q("What's the most common silent mistake?", "Preparing your pictures differently from the original training.", ["Preparing pictures differently", "Using too few classes", "Saving the network twice", "Training on a laptop"], ["prepar|size|colour|same way"]),
    Q("What does transfer still give you if you have lots of your own data?", "Mainly time. A network from scratch can catch up.", ["Mainly time saved", "A guaranteed better result", "Nothing at all", "Fewer classes to learn"], ["time|faster"])],
  scenarios: [
    { q: "A bakery wants to recognise 12 types of bread at the till by camera. It has 40 photos per type, all taken on a white table. How do you go about it?",
      points: [P("Pretrained network, train only the end", "pretrained", "last layer", "freeze"), P("Photos from the real till", "real", "at the till", "till"), P("Change light and position", "light", "flip", "augment"), P("Say “not sure” and let staff choose", "isn't sure", "unsure", "three most likely")],
      model: "480 photos are enough to begin, if I take a pretrained network, freeze it and only train a new last layer. That takes minutes. What worries me is the white table. At the till, there's paper, hands and changing light. So I'd have the staff take 30 more photos of each type right at the till, on different days, and test only on those. In training, I'd flip and rotate, and vary the light. If the model isn't sure, it shows the three most likely types, and the cashier taps the right one. This tap is a new label at the same time, so we'll improve every week without extra work." },
    { q: "You're fine-tuning a pretrained network with 3,000 pictures of your own. After the first pass, it's worse than with the frozen version. What do you suspect?",
      points: [P("Learning rate too high for the old layers", "learning rate", "too high", "rate"), P("Train the new end first, then release", "first", "only the end", "new layer"), P("Check preparation: size, colours, normalisation", "same way", "prepar", "size"), P("Watch for overfitting, more augmentation", "overfit", "augment")],
      model: "Most likely the learning rate is too high for the old layers. The new end is still random at first, sends back wild gradients, and those wreck what the network knew. I'd start again from the original: first only the new end until it settles, then release the rest with a rate a hundred times smaller and a warm-up. I'd also check whether my pictures are prepared in the same way as in the original training, so size, order of the colours and scaling. If training accuracy then climbs and validation doesn't, it's overfitting, and I'd use stronger augmentation or release only the last few layers." }]
});
POST("recurrent-networks", 0, {
  id: "vanishing-gradients", title: "Vanishing and exploding gradients", short: "Vanishing gradients", rel: ["lstm-gates", "momentum-and-adam"],
  subs: ["Telephone game", "Two ways to fail", "Clipping", "Better starts and shapes", "A direct path", "Spotting it"],
  summary: "Learning means sending a correction back through every step. On the way it's multiplied again and again, until it's nothing or far too much.",
  intro: "In the telephone game, you whisper a sentence to your neighbour, and so on round the room. After twenty people, hardly anything of it is left. A deep network passes its corrections on in the same way, and the first in line often hears nothing.",
  sections: [
    { h: "Where it comes from", p: [
      "**Backpropagation** starts at the error and works backwards. At each layer, or in an RNN at each word, the gradient is multiplied by a number that depends on the weights and the activation function.",
      "Many multiplications in a row are merciless. If the number is a bit below 1, the result shrinks towards zero. If it's a bit above 1, it explodes."] },
    { h: "Two ways to fail", p: [
      "**Vanishing** is quiet. The training looks normal, the loss falls, but the model only learns connections over short distances. That the subject was 40 words ago never gets through.",
      "**Exploding** is loud. One huge step ruins all the weights, and the loss shows “NaN”. That's annoying, but at least you notice."] },
    { h: "A worked example: clipping", p: [
      "Explosions can be stopped very simply: if the gradient is too long, **shorten** it. The direction stays, and only the length is limited. This is called **gradient clipping**.",
      "A gradient of (30, 40) has a length of 50. If the limit is 5, it becomes (3, 4). It still points the same way, but it can't do any damage."],
      c: `import numpy as np

def clip(gradient, limit):
    length = np.linalg.norm(gradient)
    return gradient * min(1, limit / length)

print(clip(np.array([30.0, 40.0]), 5))   # [3. 4.]
print(clip(np.array([0.3, 0.4]), 5))     # [0.3 0.4]
print(round(0.9 ** 50, 3), round(1.1 ** 50))   # 0.005 117` },
    { h: "Against vanishing: better starts and shapes", p: [
      "**Activation:** the old sigmoid has a slope of at most 0.25. Four layers of it already make the gradient 256 times smaller. **ReLU** has a slope of exactly 1 for positive values.",
      "**Starting weights:** they're drawn so that signals keep about the same strength from layer to layer.",
      "**Normalising:** after each layer, the values are brought back to a sensible range."] },
    { h: "The real solution: a direct path", p: [
      "The strongest idea is a shortcut. If a layer calculates “input **plus** something”, the gradient can flow back through the plus unhindered. It isn't multiplied by anything on that path.",
      "**Residual connections** do this through the depth of a network, and the **LSTM** does it through time. All today's large models have such a path. Without it, 100 layers couldn't be trained."] },
    { h: "What people get wrong", p: [
      "**“Clipping also helps against vanishing.”** No. You can shorten something that's too long, but you can't make something out of nothing.",
      "**“If the loss falls, it's all fine.”** With vanishing gradients, it falls too, just not as far as it could.",
      "**“That was a problem of the past.”** It's been solved so well that you only notice it once you build something of your own."] },
    { h: "When this matters in your work", p: [
      "Record the length of the gradient for **each layer**. If the first layers get a thousandth of what the last ones get, it's vanishing. If you see spikes, clip.",
      "In large projects, clipping to 1.0 is practically standard. It costs nothing, and one spike less can save a week of training."] }],
  uses: [
    { h: "Long training runs", p: "A limit on the gradient stops a single bad batch from ruining days of work." },
    { h: "Fault finding", p: "A chart with the gradient length per layer shows in seconds where learning stops." }],
  cases: [C("Baidu", "For its speech recognition Deep Speech 2, Baidu trained networks with seven recurrent layers. Long recordings were dangerous, because early in training they could make the inner values explode. Three things helped. Gradients longer than 400 were cut to 400. In the first round, the recordings were sorted from short to long. And values were normalised. Sorting alone lowered the error rate from 12.0% to 10.8%. With normalisation as well, it was 9.5%.", "https://arxiv.org/abs/1512.02595", "Baidu: Deep Speech 2")],
  research: [
    L("On the Difficulty of Training Recurrent Neural Networks", "https://arxiv.org/abs/1211.5063", "Explains both problems and suggests clipping."),
    L("Why Gradient Clipping Accelerates Training", "https://arxiv.org/abs/1905.11881", "Clipping isn't only a safety net, it also speeds things up."),
    L("Deep Residual Learning (ResNet)", "https://arxiv.org/abs/1512.03385", "The shortcut that made 152 layers possible."),
    L("Deep Speech 2", "https://arxiv.org/abs/1512.02595", "Shows how these tricks work together in a real system.")],
  links: [],
  cards: [
    Q("Why do gradients vanish in deep networks?", "They're multiplied by numbers below 1 at every step back.", ["They're multiplied by small numbers", "They're rounded to whole numbers", "They're divided by the batch size", "They're deleted after each layer"], ["multipl"]),
    Q("Gradient (30, 40), limit 5. What does clipping make of it?", "(3, 4): the same direction with length 5.", ["(3, 4)", "(5, 5)", "(30, 5)", "(0, 0)"], ["3, 4|(3"]),
    Q("Why is vanishing harder to notice than exploding?", "The loss keeps falling, and only long connections are missing.", ["The loss still falls", "The loss turns into NaN", "The gradient gets very long", "The training stops at once"], ["fall|normal"]),
    Q("How does a residual connection help the gradient?", "It flows back through the plus without being multiplied.", ["It can pass back unchanged", "It gets multiplied by ten", "It skips the last layer only", "It gets stored for later"], ["unchanged|without|direct"]),
    Q("Does clipping help against vanishing gradients?", "No. It can shorten what's too long but not create what's missing.", ["No, it only shortens long ones", "Yes, it lengthens the short ones", "Yes, but only with ReLU", "No, it causes them"], ["no"]),
    Q("What's the largest slope of a sigmoid?", "0.25, so gradients shrink at least four times per layer.", ["0.25", "1", "0.5", "4"], ["0.25|quarter"])],
  scenarios: [
    { q: "You build a network with 30 layers and sigmoid activations. The loss hardly moves. A chart shows that the first layers have gradients of 0.0000001. What do you change?",
      points: [P("Sigmoid multiplies by at most 0.25 each time", "0.25", "sigmoid"), P("ReLU or a relative", "relu"), P("Residual connections", "residual", "shortcut"), P("Normalisation and good starting weights", "normalis", "normaliz", "starting weights")],
      model: "That's a textbook case of vanishing gradients. A sigmoid passes on at most 0.25 of the gradient. Over 30 layers there's practically nothing left, so the first layers learn nothing. I'd replace the sigmoid with ReLU, add a residual connection every two layers, and normalise in between, with starting weights that suit ReLU. That's the standard recipe today. Then I'd look at the same chart again: all layers should be within a factor of about ten. And I'd ask whether 30 layers are needed at all. With 5, there'd have been no problem, and perhaps the same result." },
    { q: "Your language model has been training for six days. The loss was falling calmly, and suddenly it jumps from 2.1 to 9.8. What do you do now, and how do you prevent it?",
      points: [P("Go back to a save before the jump", "save", "before the jump", "checkpoint"), P("Switch on or tighten clipping", "clip"), P("Look at the batch", "batch"), P("Watch the gradient length, save more often", "gradient length", "record", "every few hours")],
      model: "First I'd stop, because the weights are probably ruined. I'd go back to the last save before the jump. Then I'd look at the batch where it happened. It's often broken data, such as a page full of repeated characters. I'd leave that out. I'd check whether clipping is on, and set the limit to 1.0, or a little above the usual length of the gradient. If it jumps again in the same place, I'd lower the learning rate slightly. For the future, I'd record the gradient length at every step with an alarm for spikes, and save every few hours. Then the next jump costs us hours and not days." }]
});
POST("recurrent-networks", 1, {
  id: "lstm-gates", title: "Inside an LSTM: three gates and a conveyor belt", short: "LSTM gates", rel: ["vanishing-gradients", "encoder-decoder"],
  subs: ["Two kinds of memory", "Three gates", "One step by hand", "How long it remembers", "The GRU", "Gates today"],
  summary: "An LSTM keeps important things on a separate track, and small learned gates decide what gets on, what gets off and what is shown.",
  intro: "On a baggage carousel, suitcases go round without anyone touching them. At some places, someone puts one on or takes one off. That's how an LSTM remembers: things simply ride along until something happens.",
  sections: [
    { h: "Two kinds of memory", p: [
      "A simple RNN has one memory and rewrites it completely at each step. That's why it forgets so fast.",
      "The LSTM has two. The **cell state** is the belt: it runs through almost unchanged. The **hidden state** is what's shown to the outside right now. So it can know something without mentioning it all the time."] },
    { h: "Three gates", p: [
      "**Forget gate:** how much of the old content stays? 1 means everything, 0 means nothing.",
      "**Input gate:** how much of the new suggestion goes on the belt?",
      "**Output gate:** how much of the belt is shown now?",
      "Each gate looks at the current word and the last hidden state, and returns values between 0 and 1. It does this separately for each of, say, 512 places in memory. What it opens for is **learned**."] },
    { h: "One step by hand", p: [
      "One place on the belt holds the value 2.0. The forget gate says 0.9, the input gate 0.2, and the new suggestion is −1. Then: 0.9 × 2.0 + 0.2 × (−1) = **1.6**.",
      "The output gate says 0.5. So 0.5 × tanh(1.6) = 0.46 is shown. The belt itself keeps 1.6, whatever is shown."],
      c: `from math import tanh

belt, forget, let_in, show, new = 2.0, 0.9, 0.2, 0.5, -1.0
belt = forget * belt + let_in * new
print(round(belt, 2), round(show * tanh(belt), 2))   # 1.6 0.46

for f in (0.9, 0.99, 0.999):
    print(f, f"{f ** 100:.5f}")
# 0.9 0.00003
# 0.99 0.36603
# 0.999 0.90479` },
    { h: "How long it remembers", p: [
      "The forget gate decides. With 0.9, nothing is left after 100 steps. With 0.99 it's still **37%**, with 0.999 it's 90%. The network can learn this for each place: some for the last word, others for the whole paragraph.",
      "The most important thing here is the **plus**. New content is added and doesn't replace the old. Going back, the gradient is only multiplied by the forget gate, which can be close to 1.",
      "A practical tip follows from this: start the forget gate **open**. Then the network begins by remembering, and learns to forget."] },
    { h: "The GRU", p: [
      "The **GRU** makes do with two gates and one memory. One of them decides about old and new together: what comes in pushes out as much of the old.",
      "It has about a quarter fewer weights. In comparisons, sometimes one is ahead and sometimes the other. If you need to save memory, take the GRU."] },
    { h: "What people get wrong", p: [
      "**“The gates are switches.”** They're dimmers, with all values between 0 and 1.",
      "**“Someone set what they remember.”** No one did. Researchers did find single places that count brackets, for instance. But most can't be explained that neatly.",
      "**“More cells, longer memory.”** More cells remember **more at the same time**. How long depends on the gates."] },
    { h: "When this matters in your work", p: [
      "For small, continuous tasks: sensors, wake words, simple forecasts. An LSTM with 64 cells runs on a chip that costs a dollar.",
      "The idea of the learned gate is found everywhere now. Mixture-of-experts routers, new models such as Mamba, and the feed-forward layers of many transformers all multiply by a learned “how much”."] }],
  uses: [
    { h: "Wake words", p: "A tiny LSTM listens all the time and only wakes the rest when it hears its name." },
    { h: "Handwriting", p: "The network remembers the last strokes while the pen is still moving." }],
  cases: [C("Google Voice", "Google Voice turns voicemails into text. In 2015 Google replaced the old system with LSTM networks. In its report, it explains the memory cells with their three gates: they let the network keep in mind what it's heard so far, just as we understand a word from the ones before it. For training, users could donate their voicemails, which no person listened to. The error rate fell to roughly half of what it had been.", "https://www.research.google/blog/the-neural-networks-behind-google-voice-transcription/", "Google Research: The neural networks behind Google Voice transcription")],
  research: [
    L("LSTM: A Search Space Odyssey", "https://arxiv.org/abs/1503.04069", "Compares eight variants. The forget gate is one of the parts that matter most."),
    L("Learning Phrase Representations Using RNN Encoder-Decoder", "https://arxiv.org/abs/1406.1078", "Introduces the simpler unit now called the GRU."),
    L("Empirical Evaluation of Gated Recurrent Neural Networks", "https://arxiv.org/abs/1412.3555", "GRU and LSTM are about equal, and both beat the simple RNN."),
    L("xLSTM", "https://arxiv.org/abs/2405.04517", "A modern version from the inventor of the LSTM.")],
  links: [],
  cards: [
    Q("What's the difference between cell state and hidden state?", "The cell state is the long memory, the hidden state is what's shown now.", ["Long memory, and what's shown now", "Input data, and output data", "Old weights, and new weights", "First layer, and last layer"], ["memory", "shown|output|now"]),
    Q("Belt 2.0, forget gate 0.9, input gate 0.2, new value −1. What's on the belt afterwards?", "0.9 × 2.0 − 0.2 = 1.6.", ["1.6", "1.8", "2.0", "0.8"], ["1.6"]),
    Q("Why does the gradient survive longer than in a simple RNN?", "New content is added, and it's only multiplied by the forget gate.", ["The memory is updated by adding", "The memory is rewritten each step", "The gradient is clipped at each step", "The gates have no weights"], ["add|plus"]),
    Q("Forget gate at 0.99. How much is left after 100 steps?", "About 37%.", ["About 37%", "About 99%", "About 1%", "Nothing"], ["37"]),
    Q("How does a GRU differ from an LSTM?", "It has two gates, one memory and fewer weights.", ["Two gates and one memory", "Four gates and two memories", "No gates at all", "Fixed gates that don't learn"], ["two|fewer"]),
    Q("Why start with the forget gate open?", "Then the network begins by remembering and learns what to forget.", ["So it starts by remembering", "So it starts with an empty memory", "So training needs less data", "So the output is always zero"], ["remember"])],
  scenarios: [
    { q: "An LSTM predicts a building's power use hour by hour. It copes well with day and night but doesn't recognise weekends. What could be the reason, and what do you do?",
      points: [P("A week is 168 steps, the memory is too short", "168", "too short", "fades"), P("Give it the weekday as an input", "weekday", "day of the week"), P("Train on longer pieces", "longer", "two weeks", "sequences"), P("Compare with “same hour last week”", "last week", "baseline")],
      model: "A week has 168 hourly steps. To notice that it's Saturday, the network would have to carry something along for five days, and that fades. Perhaps it's also only trained on pieces of 48 hours, and then it can't learn a week at all. The simplest solution needs no better memory: I give it the weekday and the hour as inputs, plus public holidays. I'd also add the value from the same hour last week. If that's not enough, I train on longer pieces of two weeks. And I'd compare everything with the simple forecast “same as last week”, because that's hard to beat with buildings." },
    { q: "You need a model for a hearing aid that suppresses noise: tiny chip, a response within 5 milliseconds, always on. A colleague suggests a transformer. What do you think?",
      points: [P("Fixed small memory of an RNN fits here", "fixed", "same size", "small memory"), P("A transformer has to look back over a growing past", "grows", "look back", "past"), P("GRU to save weights", "gru"), P("Quantise and test on the real chip", "quanti", "8 bits", "real chip")],
      model: "For this I'd take a small GRU. Sound comes in without end, and a GRU keeps a memory of a fixed size and does the same small calculation for each piece. A transformer has to look back at the past every time. You can limit how far, but it still needs more memory and energy than such a chip has. A GRU has about a quarter fewer weights than an LSTM, and that counts here. I'd store it in 8 bits, and measure on the real chip: response time, battery life, and with people in a noisy restaurant. If the quality isn't enough, a small transformer could serve as its teacher." }]
});
POST("recurrent-networks", 2, {
  id: "encoder-decoder", title: "Encoder and decoder: one sentence in, another out", short: "Encoder and decoder", rel: ["query-key-value", "lstm-gates"],
  subs: ["Different lengths", "Two networks", "Teacher forcing", "Greedy or beam", "The bottleneck", "What's left of it"],
  summary: "How do you turn a sequence into another of a different length? Read it all first, then write. This simple split still shapes today's language models.",
  intro: "A good interpreter doesn't translate word by word. They listen to the end of the sentence, understand it, and then say it in their own words. In German, the verb often comes last, so there's no other way.",
  sections: [
    { h: "Different lengths", p: [
      "“I miss you” becomes “Tu me manques” in French, literally “you are missing to me”. The order is different, and often the length too. A network that puts out one word for each word can't do that.",
      "It has to separate **understanding** and **writing**."] },
    { h: "Two networks", p: [
      "The **encoder** reads the input word by word. Its final state is a summary, once nicely called a **thought vector**.",
      "The **decoder** starts with this vector and writes one word after another. Each word it has written is its next input. It stops when it produces a special **end sign**. So the length takes care of itself.",
      "Both are trained together, from pairs of input and output."] },
    { h: "Teacher forcing", p: [
      "In training, the decoder is fed the **correct** previous word, even if it had written something else. Otherwise one early mistake would spoil the rest of the sentence, and it would learn slowly.",
      "The downside: in real use, it has only its own words. It never practised getting out of a mistake. One slip can lead to the next."] },
    { h: "A worked example: greedy or beam", p: [
      "The first word is “A” with 50% or “B” with 40%. After “A”, the best continuation has 40%, after “B” it's 90%. If you always take the best word, you choose “A”, and the sentence has 0.5 × 0.4 = **20%**. With “B” it would have been 0.4 × 0.9 = **36%**.",
      "**Beam search** keeps several beginnings open, for instance the best five, and decides later. It costs about five times as much and finds better sentences."],
      c: `first = {"A": 0.5, "B": 0.4}
then = {"A": 0.4, "B": 0.9}

greedy = max(first, key=first.get)
print(greedy, round(first[greedy] * then[greedy], 2))      # A 0.2
beam = max(first, key=lambda w: first[w] * then[w])
print(beam, round(first[beam] * then[beam], 2))            # B 0.36` },
    { h: "The bottleneck", p: [
      "The whole input has to fit into **one** vector, whether it's five words or fifty. With long sentences, the quality dropped sharply.",
      "The solution was **attention**: the encoder keeps a vector for every word, and the decoder looks up the ones it needs at each step. From there it was only a small step to the transformer."] },
    { h: "What people get wrong", p: [
      "**“That's old technology.”** The first transformer was an encoder-decoder. Models for translation, speech recognition and summaries are often still built this way.",
      "**“Chat models have an encoder, too.”** Most are pure decoders. They read the question and write the answer with the same network, as one long text.",
      "**“Beam search is always better.”** For translation, yes. For free text, it gives dull, repetitive sentences, so people use controlled randomness there."] },
    { h: "When this matters in your work", p: [
      "If your input and output are clearly separate, such as audio to text, or long text to summary, look at encoder-decoder models. They're often smaller and faster than a chat model for the same job.",
      "For conversations and mixed tasks, pure decoders are the simpler choice."] }],
  uses: [
    { h: "Speech to text", p: "The encoder listens to the sound, and the decoder writes the sentence with punctuation." },
    { h: "Subtitles", p: "The output should be shorter than the original, and the end sign makes sure it is." }],
  cases: [C("Gmail", "In 2015 Gmail introduced Smart Reply, three short suggested answers under an email. An encoder made of LSTMs read the email, a decoder wrote the reply. In the first prototype, all three often said the same thing. And the model liked to suggest “I love you”, even for work emails, because this sentence is so common that it's never entirely wrong. Google solved it by dividing: how likely is the answer to this email, compared with how likely it is anyway?", "https://research.google/blog/computer-respond-to-this-email", "Google Research: Computer, respond to this email")],
  research: [
    L("Sequence to Sequence Learning with Neural Networks", "https://arxiv.org/abs/1409.3215", "The paper that made the two-part design famous."),
    L("Neural Machine Translation by Jointly Learning to Align and Translate", "https://arxiv.org/abs/1409.0473", "Attention as the way out of the bottleneck."),
    L("Smart Reply", "https://arxiv.org/abs/1606.04870", "Details of the Gmail system."),
    L("The Curious Case of Neural Text Degeneration", "https://arxiv.org/abs/1904.09751", "Why beam search makes free text dull.")],
  links: [],
  cards: [
    Q("What do the encoder and the decoder do?", "The encoder reads and summarises the input, the decoder writes the output.", ["One reads the input, one writes output", "One trains, one tests the result", "One stores words, one deletes them", "One translates, one checks spelling"], ["read|understand", "writ|output|generat"]),
    Q("How does the decoder know when to stop?", "It produces a special end sign.", ["It produces an end sign", "It counts the input words", "It stops after 50 words", "The encoder tells it to"], ["end"]),
    Q("What is teacher forcing?", "In training, the decoder gets the correct previous word, not its own.", ["It's fed the correct previous word", "It's fed its own previous word", "It has to repeat each mistake", "It learns from a larger model"], ["correct|right|true"]),
    Q("“A” 50% then 40%, “B” 40% then 90%. What do greedy and beam search choose?", "Greedy takes A with 20% in total, beam search takes B with 36%.", ["Greedy A, beam search B", "Greedy B, beam search A", "Both choose A", "Both choose B"], ["greedy a|greedy takes a", "beam search b|beam search takes b"]),
    Q("What was the bottleneck of the first encoder-decoder models?", "The whole input had to fit into one vector.", ["Everything had to fit in one vector", "The decoder was too slow to write", "There were too few language pairs", "The end sign was often missing"], ["one vector|single vector|fixed"]),
    Q("Why did Smart Reply suggest “I love you” so often?", "It's so common that the model saw it as a safe answer.", ["It's common, so it seemed safe", "It was in most work emails", "The encoder couldn't read names", "Users had asked for it"], ["common|frequent|safe"])],
  scenarios: [
    { q: "You want to turn support calls (audio) into short summaries. Someone suggests one large chat model for everything. Which alternatives do you compare?",
      points: [P("Two steps: speech to text, then a summary", "two steps", "transcript", "first"), P("Encoder-decoder models suit this", "encoder-decoder", "encoder"), P("Compare cost, speed and errors", "cost", "compare"), P("Check the summary against the call", "check", "facts", "against")],
      model: "I'd compare two routes. The first has two steps: an encoder-decoder model for speech recognition makes a transcript, and a second model writes the summary. The second is a large model that listens itself. With two steps, I can check in between, and I have the text for searching. The speech part is small and cheap. The weak point: if a name is misheard, it's wrong in the summary as well. I'd test both on 50 calls and compare cost, time and above all the facts: is the order number right, and what was promised? People should check each summary against the call, not just whether it reads well." },
    { q: "Your translation model is good on short sentences. From about 60 words on, it leaves out parts of the text. What could be behind it?",
      points: [P("Old design: everything in one vector", "one vector", "bottleneck"), P("Attention or a transformer", "attention", "transformer"), P("Hardly any long examples in training", "long examples", "training data", "few long"), P("Beam search prefers short outputs", "short", "beam", "length")],
      model: "I'd look at three things. If it's an old model without attention, the whole sentence is squeezed into one vector, and with 60 words something gets lost. Then the answer is a transformer, or at least attention. If it has attention, I'd look at the training data: perhaps there are hardly any long examples in it, because someone removed them to save memory. The third is the search. Each further word makes the total probability smaller, so beam search prefers short sentences and stops early. A correction for the length helps with that. As a quick aid, I'd split long texts at sentence ends, and compare the length of input and output to notice gaps." }]
});
