<section class="study-note">
<h1>Generative Model</h1>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/007.png" width="800" height="427" alt="Generative Model · Figure 7"></p>
<p><strong>Generative model </strong>tries to learn a distribution of classes.</p>
<h2>VAE (2013)</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/443.png" width="680" height="500" alt="VAE (2013) · Figure 443"></p>
<p>VAE stands for Variational Autoencoders, VAE has two parts: an <strong>encoder</strong> and a <strong>decoder</strong>. Instead of mapping each image to a single point in Z-space, the encoder outputs the <strong>means</strong> and <strong>covariance </strong>matrices of a multivariate normal distribution where all of the dimensions are independent. You can think of the output of the encoder of a VAE this way: the means and standard deviations of a set of independent normal distributions, with one normal distribution (one mean and standard deviation) for each latent dimension.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/305.png" width="800" height="419" alt="VAE (2013) · Figure 305"></p>
<p>VAE contains two loss function:</p>
<ol><li>
<strong>Reconstruction term</strong> (on the final layer): that tends to make the encoding-decoding scheme as performant as possible
</li><li>
<strong>Regularization term</strong> (on the latent layer): that tends to regularize the organization of the latent space by making the distributions returned by the encoder close to a standard normal distribution. That regularization term is expressed as the Kulback-Leibler divergence between the returned distribution and a standard Gaussian. We can notice that the Kullback-Leibler divergence between two Gaussian distributions has a closed form that can be directly expressed in terms of the means and the covariance matrices of the two distributions.
</li></ol>
<p>VAE can be defined using the encoder and decoder as follows. In the forward pass, the VAE samples from the encoder's output distribution before passing a value to the decoder. A common mistake is to pass the mean to the decoder --- this leads to blurrier images and is not the way in which VAEs are designed to be used. So, the steps you'll take are:</p>
<ul><li>
Real image input to encoder
</li><li>
Encoder outputs mean and standard deviation
</li><li>
Sample from distribution with the output mean and standard deviation
</li><li>
Take sampled value (vector/latent) as the input to the decoder
</li><li>
Get fake sample
</li><li>
Use reconstruction loss between the fake output of the decoder and the original real input to the encoder (more about this later - keep reading!)
</li><li>
Backpropagate through
</li></ul>
<p><strong>ELBO</strong></p>
<p>When training a VAE, you're trying to maximize the likelihood of the real images. What this means is that you'd like the learned probability distribution to think it's likely that a real image (and the features in that real image) occurs -- as opposed to, say, random noise or weird-looking things. And you want to maximize the likelihood of the real stuff occurring and appropriately associate it with a point in the latent space distribution prior     which is where your learned latent noise vectors will live.</p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/477.png" width="29" height="15" alt="VAE (2013) · Figure 477">
<p>However, finding this likelihood explicitly is mathematically intractable. So, instead, you can get a good lower bound on the likelihood, meaning you can figure out what the worst-case scenario of the likelihood is (its lower bound which <em>is</em> mathematically tractable) and try to maximize that instead. Because if you maximize its lower bound, or worst-case, then you probably are making the likelihood better too. And this neat technique is known as maximizing the Evidence Lower Bound (ELBO).</p>
<p>Some notation before jumping into explaining<strong> ELBO</strong>: First, the prior latent space distribution <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=P(z)#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/116.png" width="29" height="15" alt="VAE (2013) · Figure 116"></a> is the prior probability you have on the latent space <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=z#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/404.png" width="7" height="7" alt="VAE (2013) · Figure 404"></a>. This represents the likelihood of a given latent point in the latent space, and you know what this actually is because you set it in the beginning as a multivariate normal distribution. Additionally, <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=q(z)#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/098.png" width="24" height="15" alt="VAE (2013) · Figure 98"></a> refers to the posterior probability, or the distribution of the encoded images. Keep in mind that when each image is passed through the encoder, its encoding is a probability distribution.</p>
<p>Knowing that notation, here's the mathematical notation for the ELBO of a VAE, which is the lower bound you want to maximize:</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/106.png" width="800" height="156" alt="VAE (2013) · Figure 106">
<figcaption>Formula source: <a href="https://www.codecogs.com/eqnedit.php?latex=%5Cmathbb%7BE%7D%5Cleft(%5Clog%20p(x%7Cz)%5Cright)%20%2B%20%5Cmathbb%7BE%7D%5Cleft(%5Clog%20%5Cfrac%7Bp(z)%7D%7Bq(z)%7D%5Cright)#0">CodeCogs</a></figcaption>
</figure>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/530.png" width="800" height="57" alt="VAE (2013) · Figure 530">
<p>which is equivalent to</p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/505.png" width="85" height="15" alt="VAE (2013) · Figure 505">
<p>ELBO can be broken down into two parts: the reconstruction loss</p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/453.png" width="112" height="16" alt="VAE (2013) · Figure 453">
<p>and the KL divergence term</p>
<p>Notice the KL divergence is the distribution between</p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/547.png" width="51" height="17" alt="VAE (2013) · Figure 547">
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/015.png" width="800" height="203" alt="VAE (2013) · Figure 15"></p>
<p>code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/GANs/VAE.ipynb">VAE </a></p>
<h2>GAN (2014)</h2>
<p>GANs stands for Generative Adversarial Networks that contains two different networks:</p>
<ol><li>
Generator: Learns to make fake that looks real
<ol type="a"><li>
Learns the probability of feature X
</li><li>
Improve its performance
</li><li>
Take random noise as input
</li></ol>
</li><li>
Discriminator: Learns to distinguish real from fake
<ol type="a"><li>
learns the probability P(real / fake | feature X)
</li></ol>
</li></ol>
<p>Generator and Discriminator learn from the competition with each other.</p>
<p><strong>Loss Function</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/422.png" width="800" height="293" alt="GAN (2014) · Figure 422"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/136.png" width="800" height="354" alt="GAN (2014) · Figure 136"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/176.png" width="800" height="370" alt="GAN (2014) · Figure 176"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/298.png" width="800" height="368" alt="GAN (2014) · Figure 298"></p>
<p>Problems for GANs:</p>
<ol><li>
Mode Collapse: Mode collapse occurs when the generator starts producing a limited variety of outputs, or even the same output, regardless of the input. This happens because the generator finds a particular type of output that seems to consistently fool the discriminator. As a result, the generator &quot;collapses&quot; to this mode (or a few modes) and keeps generating very similar data samples. This issue is a reflection of the generator's behavior, but it's also tied to how the discriminator is responding. If the discriminator is easily fooled by certain types of outputs, it can inadvertently encourage the generator to keep producing those outputs, leading to mode collapse. Enhancing the discriminator's ability to evaluate more critically can sometimes help in mitigating mode collapse, but it's a delicate balance; if the discriminator becomes too powerful, it can hinder the generator's ability to learn effectively.
</li><li>
Problem with BCE loss, since discriminator outputs only a single output but generator needs to output a distribution, discriminator is quite easier to train compared to generator. Therefore, When the discriminator improves too much, the function approximated by BCE Loss will contain flat regions
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/249.png" width="800" height="168" alt="GAN (2014) · Figure 249"></p>
<p>The solution could be W-Loss, W-Loss is trying to approximate Earth Mover’s Distance (which measures the efforts to make the generated distribution equal to the real distribution). Therefore, the output is a real value not between (0,1) -&gt; Notice the (0,1) boundary is down by sigmoid function and sigmoid function suffers the vanishing gradients problem</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/067.png" width="800" height="363" alt="GAN (2014) · Figure 67"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/038.png" width="800" height="333" alt="GAN (2014) · Figure 38"></p>
<p>More than this, we also need continuity conditions on the critic’s neural networks, we use 1-Lipschitz Continuous ( The norm of the gradient should be at most 1 for every points )</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/420.png" width="800" height="391" alt="GAN (2014) · Figure 420"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/405.png" width="800" height="352" alt="GAN (2014) · Figure 405"></p>
<p>Finally, we can add gradient penalty to make it work better</p>
<p><strong>Unconditional Generation VS Conditional Generation</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/220.png" width="800" height="398" alt="GAN (2014) · Figure 220"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/345.png" width="800" height="392" alt="GAN (2014) · Figure 345"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/115.png" width="800" height="329" alt="GAN (2014) · Figure 115"></p>
<p>In order to tell the generator what type of examples to produce, we need to insert input embeddings.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/258.png" width="800" height="404" alt="GAN (2014) · Figure 258"></p>
<p>● The class is passed to the generator as one-hot vectors</p>
<p>● The class is passed to the discriminator as one-hot matrices</p>
<p>● The size of the vector and the number of matrices represent the number of classes</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/273.png" width="800" height="397" alt="GAN (2014) · Figure 273"></p>
<p><strong>Controllable</strong> <strong>Generation VS Conditional Generation</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/263.png" width="800" height="369" alt="GAN (2014) · Figure 263"></p>
<p><strong>Limitations for Controllable Generation</strong></p>
<p>● When trying to control one feature, others that are correlated change</p>
<p>● Z-space entanglement makes controllability difficult, if not impossible</p>
<p>● Entanglement happens when z does not have enough dimensions</p>
<h3>Evaluation</h3>
<ol><li>
Two properties: Fidelity (Quality of Images) and Diversity (Variety of Images)
</li><li>
No Ground Truth: Challenge to evaluate
</li></ol>
<p>How to compare images:</p>
<ol><li>
Pixel Distance: simple but unreliable
</li><li>
Feature Distance: use high level features of an image, more reliable
<ol type="a"><li>
Commonly use feature extractor: Inception-V3 classifier, which is pre-trained on the ImageNet with the last output layer cut off
</li><li>
These features are called embeddings
</li><li>
We can then compare embeddings to get feature distance
</li></ol>
</li></ol>
<p><strong>Frechet Inception Distance (FID) </strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/387.png" width="800" height="349" alt="Evaluation · Figure 387"></p>
<p>Limitation for FID</p>
<ol><li>
Since uses the pretrained model, might not be able to capture all features
</li><li>
Usually need large sample size
</li><li>
Quite slow to run
</li><li>
Limited statistics: Only mean and Covariances
</li></ol>
<p><strong>Inception Score (IS) </strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/196.png" width="800" height="376" alt="Evaluation · Figure 196"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/278.png" width="800" height="341" alt="Evaluation · Figure 278"></p>
<p>Limitation for IS:</p>
<ol><li>
Can be exploited or gamed
<ol type="a"><li>
Generate one realistic image of each class
</li></ol>
</li><li>
Only looks at fake images
<ol type="a"><li>
No comparison to real images
</li></ol>
</li><li>
Can miss useful features
<ol type="a"><li>
ImageNet isn’t everything
</li></ol>
</li></ol>
<p>Instead of using IS and FID, we can also use sampling truncate to generate better images</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/266.png" width="800" height="422" alt="Evaluation · Figure 266"></p>
<p>The more you truncate, the higher fidelity (precision) and lower diversity (Recall)</p>
<ul><li>
Models tend to be better at recall
</li><li>
Use truncate trick to increase precision
</li></ul>
<p><strong>Pros and Cons for GANs</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/248.png" width="800" height="266" alt="Evaluation · Figure 248"></p>
<h2>DCGAN (2015)</h2>
<p>Deep Convolutional Version of GANs</p>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/GANs/DCGANs.ipynb">DCGANs</a></p>
<h2>Pix2Pix (2016)</h2>
<p>Pix2Pix is an image-to-image translation technique. Pix2Pix is quite similar to condition GAN:</p>
<ol><li>
Take the original input, instead of the class vector
</li><li>
No explicit noise as input
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/084.png" width="800" height="367" alt="Pix2Pix (2016) · Figure 84"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/399.png" width="800" height="388" alt="Pix2Pix (2016) · Figure 399"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/350.png" width="800" height="419" alt="Pix2Pix (2016) · Figure 350"></p>
<p>Discriminator uses PatchGAN, which uses BCE loss:</p>
<ol><li>
For real images, the output is a matrix with 1
</li><li>
For fake images, the output is a matrix with 0
</li></ol>
<p>Since Pix2Pix is basically an image-to-image techniques, the generator is done by a U-net structure</p>
<ul><li>
Skip connections help the decoder learn details from the encoder directly
</li><li>
Skip connections the encoder learn from more gradients flowing from decoder
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/140.png" width="800" height="375" alt="Pix2Pix (2016) · Figure 140"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/427.png" width="800" height="198" alt="Pix2Pix (2016) · Figure 427"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/108.png" width="800" height="225" alt="Pix2Pix (2016) · Figure 108"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/101.png" width="800" height="350" alt="Pix2Pix (2016) · Figure 101"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/362.png" width="800" height="349" alt="Pix2Pix (2016) · Figure 362"></p>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/GANs/Pix2PixHD.ipynb">Pix2Pix</a></p>
<h2>SRGAN (2016)</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/418.png" width="800" height="357" alt="SRGAN (2016) · Figure 418"></p>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/GANs/SNGAN.ipynb">SRGAN</a></p>
<h2>VQ-VAE (2017)</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/147.png" width="800" height="269" alt="VQ-VAE (2017) · Figure 147"></p>
<ol><li>
The encoder output discrete codes rather than continuous
</li><li>
The prior distribution is learned rather than statics
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/471.png" width="800" height="49" alt="VQ-VAE (2017) · Figure 471">
<p>The loss function contains three parts:</p>
<ol><li>
Reconstruction Loss
</li><li>
Codebook alignment loss: codebook vector as close to the encoder output as possible in order to optimize the codebook
</li><li>
Commitment loss: the encoding commit an embedding vector
</li></ol>
<p>For inference, PixCNN will be used to generate the Image.</p>
<ul><li>
PixCNN: Mask all the further image pixels
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/364.png" width="800" height="259" alt="VQ-VAE (2017) · Figure 364"></p>
<h2>WGAN (2017)</h2>
<p>Introduce W-Loss to GANs (Described in GANs)</p>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/GANs/WGANs.ipynb">WGANs</a></p>
<h2>CycleGAN (2017)</h2>
<p>Unlike Pix2Pix which need paired images, CycleGANs introduce the new technique for unpaired image to image translation.</p>
<p>○ Mapping between two piles of image styles</p>
<p>○ Finding commonalities and differences</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/031.png" width="800" height="346" alt="CycleGAN (2017) · Figure 31"></p>
<p>● Unpaired image-to-image translation:</p>
<ul><li>
Learns a mapping between two piles of images
</li><li>
Examines common elements of the two piles (content) and unique elements of each pile (style)
</li></ul>
<p>● Unlike paired image-to-image translation, this method is unsupervised</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/112.png" width="800" height="304" alt="CycleGAN (2017) · Figure 112"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/384.png" width="800" height="450" alt="CycleGAN (2017) · Figure 384"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/018.png" width="800" height="450" alt="CycleGAN (2017) · Figure 18"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/142.png" width="800" height="450" alt="CycleGAN (2017) · Figure 142"><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/156.png" width="800" height="450" alt="CycleGAN (2017) · Figure 156"><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/036.png" width="800" height="450" alt="CycleGAN (2017) · Figure 36"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/213.png" width="800" height="450" alt="CycleGAN (2017) · Figure 213"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/219.png" width="800" height="450" alt="CycleGAN (2017) · Figure 219"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/232.png" width="800" height="450" alt="CycleGAN (2017) · Figure 232"></p>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/GANs/CycleGANs.ipynb">CycleGAN</a></p>
<h2>ProGAN (2017)</h2>
<h2>StyleGAN (2018)</h2>
<p>Current GANs can be improved in three directions:</p>
<ol><li>
Stability: Longer training and better images
</li><li>
Capacity: Large models and higher resolution images
</li><li>
Diversity: Increasing variety in generated images
</li></ol>
<p>The goals for StyleGAN:</p>
<ol><li>
Greater fidelity on high resolution images
</li><li>
Increase diversity of outputs
</li><li>
More control over image features
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/225.png" width="800" height="394" alt="StyleGAN (2018) · Figure 225"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/192.png" width="800" height="285" alt="StyleGAN (2018) · Figure 192"></p>
<p>The main component of StyleGANs:</p>
<ol><li>
<strong>Progressive growing: </strong>Progressive growing gradually doubles image resolution, Helps with faster, more stable training for higher resolutions
</li><li>
<strong>Noise mapping network:</strong> Noise mapping allows for a more disentangled noise space, The intermediate noise vector is used as input to the generator
</li><li>
<strong>Adaptive instance normalization (AdaIN): </strong>AdaIN transfers style information onto the generated image from the intermediate noise vector
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/338.png" width="800" height="385" alt="StyleGAN (2018) · Figure 338"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/194.png" width="800" height="387" alt="StyleGAN (2018) · Figure 194"></p>
<p>StyleGAN starts with a constant 4 x 4 (x 512 channel) tensor which is put through an iteration of the generator without upsampling. The output is some noise that can then be transformed into a blurry 4 x 4 image. This is where the progressive growing process begins. The 4 x 4 noise can be further passed through a generator block with upsampling to produce an 8 x 8 output. However, this will be done gradually.</p>
<p>You will simulate progressive growing from an 8 x 8 image to a 16 x 16 image. Instead of simply passing it to the generator block with upsampling, StyleGAN gradually trains the generator to the new size by mixing in an image that was only upsampled. By mixing an upsampled 8 x 8 image (which is 16 x 16) with increasingly more of the 16 x 16 generator output, the generator is more stable as it progressively trains. As such, you will do two separate operations with the 8 x 8 noise:</p>
<ul><li>
Pass it into the next generator block to create an output noise, that you will then transform to an image.
</li><li>
Transform it into an image and then upsample it to be 16 x 16.
</li></ul>
<p>You will now have two images that are both double the resolution of the 8 x 8 noise. Then, using an alpha (<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Calpha#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/270.png" width="8" height="6" alt="StyleGAN (2018) · Figure 270"></a>) term, you combine the higher resolution images obtained from (1) and (2). You would then pass this into the discriminator and use the feedback to update the weights of your generator. The key here is that the <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Calpha#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/265.png" width="8" height="6" alt="StyleGAN (2018) · Figure 265"></a> term is gradually increased until eventually, only the image from (1), the generator, is used. That is your final image or you could continue this process to make a 32 x 32 image or 64 x 64, 128 x 128, etc.</p>
<p>The next component you need to implement is the mapping network. It takes the noise vector z</p>
<p>, and maps it to an intermediate noise vector w. This makes it so z can be represented in a more disentangled space which makes the features easier to control later.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/150.png" width="800" height="389" alt="StyleGAN (2018) · Figure 150"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/058.png" width="800" height="376" alt="StyleGAN (2018) · Figure 58"></p>
<p>The noise tensor is not entirely random; it is initialized as one random channel that is then multiplied by learned weights for each channel in the image. For example, imagine an image has 512 channels and its height and width are (4 x 4). You would first create a random (4 x 4) noise matrix with one channel. Then, your model would create 512 values—one for each channel. Next, you multiply the (4 x 4) matrix by each one of these values. This creates a &quot;random&quot; tensor of 512 channels and (4 x 4) pixels, the same dimensions as the image. Finally, you add this noise tensor to the image. This introduces uncorrelated noise and is meant to increase the diversity in the image.</p>
<p>The next component you will implement is AdaIN. To increase control over the image, you inject <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=w#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/376.png" width="9" height="6" alt="StyleGAN (2018) · Figure 376"></a> — the intermediate noise vector — multiple times throughout StyleGAN. This is done by transforming it into a set of style parameters and introducing the style to the image through AdaIN. Given an image (<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=x_i#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/388.png" width="12" height="10" alt="StyleGAN (2018) · Figure 388"></a>) and the intermediate vector (<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=w#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/439.png" width="9" height="6" alt="StyleGAN (2018) · Figure 439"></a>), AdaIN takes the instance normalization of the image and multiplies it by the style scale (<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=y_s#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/074.png" width="12" height="10" alt="StyleGAN (2018) · Figure 74"></a>) and adds the style bias (<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=y_b#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/096.png" width="12" height="10" alt="StyleGAN (2018) · Figure 96"></a>). You need to calculate the learnable style scale and bias by using linear mappings from <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=w#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/182.png" width="9" height="6" alt="StyleGAN (2018) · Figure 182"></a>).</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/218.png" width="800" height="325" alt="StyleGAN (2018) · Figure 218"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/313.png" width="800" height="362" alt="StyleGAN (2018) · Figure 313"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/309.png" width="800" height="354" alt="StyleGAN (2018) · Figure 309"></p>
<p>Putting Everything Together:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/139.png" width="800" height="403" alt="StyleGAN (2018) · Figure 139"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/107.png" width="800" height="422" alt="StyleGAN (2018) · Figure 107"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/340.png" width="800" height="433" alt="StyleGAN (2018) · Figure 340"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/045.png" width="800" height="427" alt="StyleGAN (2018) · Figure 45"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/446.png" width="800" height="384" alt="StyleGAN (2018) · Figure 446"></p>
<p>code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/GANs/StyleGANs.ipynb">StyleGAN</a></p>
<h2>StyleGAN2 (2019)</h2>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/GANs/StyleGAN2.ipynb">StyleGAN2</a></p>
<h2>DDPM (2020)</h2>
<p>DDPM stands for Denoising Diffusion Probabilistic Models. The idea for DDPM is to gradually add gaussian noise to the original data in the<strong> forward diffusion process</strong> and learn a model to remove the noise in the <strong>reverse diffusion process. </strong></p>
<p>DDPM consist of three process:</p>
<ol><li>
Forward process
<ol type="a"><li>
Gradually add noise to the original image until it become gaussian noise
</li></ol>
</li><li>
Backward process
<ol type="a"><li>
The model learns to take different noisy images and turn them back to the original
</li></ol>
</li><li>
Sampling
<ol type="a"><li>
Start from a pure noise, gradually denoise until given a clear image
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/221.png" width="800" height="845" alt="DDPM (2020) · Figure 221"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/165.png" width="800" height="204" alt="DDPM (2020) · Figure 165"></p>
<p><strong>Training Architecture</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/383.png" width="800" height="624" alt="DDPM (2020) · Figure 383"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/310.png" width="800" height="518" alt="DDPM (2020) · Figure 310"></p>
<p><strong>Training </strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/016.png" width="800" height="341" alt="DDPM (2020) · Figure 16"></p>
<p><strong>Adding Context information through Embedding</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/118.png" width="800" height="740" alt="DDPM (2020) · Figure 118"></p>
<p>For Fast sampling, we can try DDIM:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/026.png" width="800" height="100" alt="DDPM (2020) · Figure 26"></p>
<p>When sigma is 0 -&gt; Lead to DDIM</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/319.png" width="752" height="114" alt="DDPM (2020) · Figure 319"></p>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/tree/main/Deep%20Learning/Diffusion">DDPM, DDIM</a></p>
<h2>Improved DDPM (2021)</h2>
<h2>Guided Diffusion Model (2021)</h2>
<h2>StyleGAN 3 (2021)</h2>
<h2>DALL E2(2022)</h2>
<h2>Stable Diffusion(2022)</h2>
<p>Stable Diffusion is a Latent Diffusion Model, instead of apply the model on the pixel level, stable diffusion apply them in the latent space of powerful pretrained auto-encoders</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/063.png" width="688" height="420" alt="Stable Diffusion(2022) · Figure 63"></p>
<p><strong>What does Generative model do? </strong></p>
<ul><li>
A generative model learns a probability distribution of the data set such that we can then sample from the distribution to create new instances of data. For example, if we have many pictures of cats and we train a generative model on it, we then sample from this distribution to create new images of cats.
</li></ul>
<p><strong>How to condition on the reversed process? </strong></p>
<ol><li>
The latest and most successful approach is called <strong>classifier-free guidance</strong>, in which, instead of training two networks, one conditional network and an unconditional network, we train a single network and during training, with some probability, we set the conditional signal to zero, this way the network becomes a mix of conditioned and unconditioned network, and we can take the conditioned and unconditioned output and combine them with a weight that indicates how much we want the network to pay attention to the conditioning signal.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/373.png" width="800" height="46" alt="Stable Diffusion(2022) · Figure 373"></p>
<p>Stable Diffusion contains three major parts:</p>
<ol><li>
<strong>VAE: variational autoencoder to compress the image into latent space</strong>
<ol type="a"><li>
Why VAE not AE：
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/123.png" width="800" height="276" alt="Stable Diffusion(2022) · Figure 123"></p>
<p>The code learned by the model makes no sense. That is, the model can just assign any vector to the inputs without the numbers in the vector representing any pattern. The model doesn’t capture any semantic relationship between the data</p>
<p>The variational autoencoder, instead of learning a code, learns a “latent space”. The latent space represents the parameters of a (multivariate) distribution</p>
<ol><li>
<strong>Unet: A Unet to denoise the noise </strong>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/046.png" width="800" height="371" alt="Stable Diffusion(2022) · Figure 46"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/027.png" width="800" height="356" alt="Stable Diffusion(2022) · Figure 27"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/135.png" width="800" height="425" alt="Stable Diffusion(2022) · Figure 135"></p>
<ol><li>
CLIP: A clip encoder to encode text information
</li></ol>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/tree/main/Deep%20Learning/Stable%20Diffusion">Stable Diffusion</a></p>
<p>Reference:</p>
<ul><li>
<a href="https://github.com/CompVis/stable-diffusion/">https://github.com/CompVis/stable-diffusion/</a>
</li><li>
<a href="https://github.com/divamgupta/stable-diffusion-tensorflow">https://github.com/divamgupta/stable-diffusion-tensorflow</a>
</li><li>
<a href="https://github.com/kjsman/stable-diffusion-pytorch">https://github.com/kjsman/stable-diffusion-pytorch</a>
</li><li>
<a href="https://github.com/huggingface/diffusers/">https://github.com/huggingface/diffusers/</a>
</li><li>
<a href="https://github.com/hkproj/pytorch-stable-diffusion">https://github.com/hkproj/pytorch-stable-diffusion</a>
</li></ul>
<h2>ViT-VQGANs (2022)</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/320.png" width="800" height="339" alt="ViT-VQGANs (2022) · Figure 320"></p>
<h2>Mask-GiT (2022)</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/318.png" width="646" height="422" alt="Mask-GiT (2022) · Figure 318"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/164.png" width="800" height="379" alt="Mask-GiT (2022) · Figure 164"></p>
<h2>DALL E3(2023)</h2>
<h2>ControlNet (2023)</h2>
<p>Control Net Original Paper: <a href="https://arxiv.org/pdf/2302.05543.pdf">Adding Conditional Control to Text-to-Image Diffusion Models</a></p>
<p>ControlNet allows users to add conditions like Canny edges (top), human pose (bottom), etc., to control the image generation of large pretrained diffusion models. The default results use the prompt “a high-quality, detailed, and professional image”</p>
<p>The basic idea of ControlNet is to use an image to guide the image generation. Unlike other works that use CLIP to guide the image generation, the author of ControlNet thinks it would be hard to get exactly the shape we want through text prompt. This could easily be solved to think as an image-to-image translation.</p>
<p>ControlNet summarized 5 approaches to fine-tune the model. This includes:</p>
<ol><li>
Hyper network: use a small RNN model to influence the weight of a larger one
</li><li>
Adapter (My favorite): building additional new module layer into it
</li><li>
Additive learning: freeze the original model weights and add a small number of new parameters using learned weight masks, pruning, or hard attention
</li><li>
LoRA  learning the offset of parameters with low rank matrices, based on the observation that many over- parameterized models reside in a low intrinsic dimension subspace
</li><li>
Zero-initialized layer (Used in ControlNet): progressively grow the parameters from zero and ensure that no harmful noise could affect the finetuning.
</li></ol>
<p>Model architecture:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/093.png" width="800" height="393" alt="ControlNet (2023) · Figure 93"></p>
<p>In Summary:</p>
<p>ControlNet is a neural network structure that learns conditional control for large pretrained text-to-image diffusion models. It reuses the large-scale pretrained layers of source models to build a deep and strong encoder to learn specific conditions. The original model and trainable copy are connected via “zero convolution” layers that eliminate harmful noise during training. Extensive experiments verify that ControlNet can effectively control Stable Diffusion with single or multiple conditions, with or without prompts. Results on diverse conditioning datasets show that the ControlNet structure is likely to be applicable to a wider range of conditions, and facilitate relevant applications.</p>
<nav class="study-links"><a href="#notes/deep-learning/graph-neural-network/graph-neural-network.md">← Graph-Neural Network</a><a href="#notes/deep-learning/ssm/ssm.md">SSM →</a></nav>
</section>
