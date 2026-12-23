<section class="study-note">
<h1>General DL (Feedforward)</h1>
<p><strong>Backpropagation:</strong> short for backward propagation of errors, is a key algorithm for training deep neural networks. During the forward pass, input data is fed through the network, predictions are generated, and a scalar loss value is calculated using the loss function. During backpropagation, we calculate the gradient of the loss function with respect to the weights of the network. This gradient information is then used to update the weights in an effort to minimize the difference between predicted and target values. Backpropagation is an application of the chain rule for computing derivatives. After the backward pass, the optimization algorithm takes these gradients and adjusts the learnable parameters (weights and biases) of the NN, which, in turn, will result in the minimization of the loss value in the next batch. Common optimization methods include gradient descent, stochastic gradient descent (SGD), Adam (Adaptive Moment Estimation and many others. (Cite from <a href="https://arxiv.org/pdf/2403.02469">https://arxiv.org/pdf/2403.02469</a>)</p>
<p>Quantization: Mixed Precision Training</p>
<ul><li>
Do computation in smaller precision (FP16, BF16, FP8)
</li><li>
Store and update weight in higher precision (FP32)
</li></ul>
<p><a href="#notes/deep-learning/general-dl/general-dl-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/deep-learning/overview/overview.md">← Deep Learning Overview</a><a href="#notes/deep-learning/computer-vision/computer-vision.md">Computer Vision →</a></nav>
</section>
