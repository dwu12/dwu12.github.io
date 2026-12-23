<section class="study-note">
<h1>AlexNet (2012)</h1>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/358.png" width="417" height="621" alt="AlexNet (2012) · Figure 358"></p>
<ul><li>
Paper : <a href="https://proceedings.neurips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf">AlexNet</a>
</li><li>
Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/Basic%20Network/AlexNet%20from%20scratch.ipynb">AlexNet from scratch (notebook)</a>
</li></ul>
<p>AlexNet trained a 8 layer CNN model with tricks:</p>
<ol><li>
Increase efficiency:
<ol type="a"><li>
ReLU (non-saturating nonlinearity) is faster than Tanh (saturating nonlinearity)
</li><li>
Training on Multiple GPUs
</li><li>
Local Response Normalization ( Found not useful in later work)
</li><li>
Use Weight decay
</li></ol>
</li><li>
Prevent Overfitting:
<ol type="a"><li>
Data Augmentation through:
<ol type="i"><li>
Image flipping
</li><li>
RGB Intensity change
</li></ol>
</li><li>
Overlapping Pooling, kernel size  &gt; stride
</li><li>
Dropout Layer
</li></ol>
</li></ol>
<ul><li>
Mentioned Image Retrieval Techniques: training Auto-Encoder on the hidden layer (4096) and compressing these vectors to short binary codes.
</li><li>
Using unsupervised pre-training will help
</li></ul>
<p>Why ReLU:</p>
<ol><li>
ReLU is simpler, it doesn’t not have the exponentiation operation found in the sigmoid activation function
</li><li>
The ReLU activation function makes model training easier when using different parameter initialization methods. This is because, when the output of the sigmoid activation function is very close to 0 or 1, the gradient of these regions is almost 0, so that backpropagation cannot continue to update some of the model parameters.
</li></ol>
<p><a href="#notes/deep-learning/computer-vision/general-computer-vision/alexnet/alexnet-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/deep-learning/computer-vision/general-computer-vision/general-computer-vision.md">← General Computer Vision</a><a href="#notes/deep-learning/computer-vision/general-computer-vision/architectures/architectures.md">NiN (2014) →</a></nav>
</section>
