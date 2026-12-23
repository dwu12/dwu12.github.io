<section class="study-note">
<h1>Transformer</h1>
<h2>ViT (2021)</h2>
<p>The first model that achieved comparable results than CNN models, which use less computation resource than other large models ( 2500 days TPU V3  -&gt; still very expansive )</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/132.png" width="642" height="488" alt="ViT (2021) · Figure 132"></p>
<p>Current CNN models have some limitations:</p>
<ol><li>
Occlusion
</li><li>
Distribution Shrift
</li><li>
Adversarial Patch
</li><li>
Permutation
</li></ol>
<p>Directly use pixel points as the sequence is expensive, for an 224 x 224 image, the sequence length is 50176 which is too large. Therefore, ViT divided the image into 16 x 16 patches (196 words ). In order to deal with long sequence length, previous work includes:</p>
<ol><li>
Local Network (CNN + Transformer): use the last layer of the CNN as the input to ViT
</li><li>
Stand Alone: Perform attention on a small window
</li><li>
Axial: N = H x W  -&gt; Do attention on both H and W dimension
</li></ol>
<p>ViT lack of inductive bias (only perform it on MLP layer and patch embedding):</p>
<ul><li>
Locality: closer data will have strong similarities
</li><li>
Translation equivalent: f(g(x)) = g(f(x))
</li></ul>
<p>Advantage:</p>
<ol><li>
When large enough training dataset, ViT is better for transfer learning and need less inductive bias
</li></ol>
<p>Cons:</p>
<ol><li>
For short distance, ViT is not good compared to CNN
</li><li>
For dataset larger like ImageNet-21K, ViT will have better results than BiT (ResNet)
</li></ol>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/Transformer/ViT.ipynb">ViT</a></p>
<p>Code for 3D ViT:</p>
<p>Code for 3D ViT with weight inflation:</p>
<h2>Swin-Transformer / V2 (2021)</h2>
<p>Swin Transformer stands for Shifted Window transformer, it serves as a general-purpose backbone for computer vision. The hierarchical design can be also used for all-MLP architectures (MLP-Mixer)</p>
<p>Why Shift-Window?</p>
<ol><li>
The global computation leads to quadratic complexity with respect to the number of tokens, making it unsuitable for many vision problems requiring an immense set of tokens for dense prediction or to represent a high-resolution image
</li></ol>
<p>Current transformer has two issues:</p>
<ol><li>
Large variations in the scale of visual entities (the ratio between different objects in an image could be large)
</li><li>
Image resolution is large compared to words in text
</li></ol>
<p>By using a shift window, we can perform attention within the window and each window is cross connected. Since the self-attention is calculated within a window, the complexity is linear, unlike ViT that has quadratic computation complexity to input image size.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/268.png" width="800" height="311" alt="Swin-Transformer / V2 (2021) · Figure 268"></p>
<p>How shifted-window works: The whole window is moved to the bottom-right by half the size of the patch window. The patch window is a 7x7. Therefore the moving is 3 pixels. After shifting, originally there are two solution to calculate attention:</p>
<ol><li>
Padding 0 to the window partition, will increase to 9 windows and increase complexity
</li><li>
Shift and revert the image from A,B,C to C,A,B. Since C,A,B are from different areas of the image, after shifting the attention shouldn’t be performed together. That's why we need masks on those three.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/019.png" width="700" height="270" alt="Swin-Transformer / V2 (2021) · Figure 19"></p>
<p>Three different attention mask is apply <a href="https://github.com/microsoft/Swin-Transformer/issues/52">here</a>:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/348.png" width="800" height="420" alt="Swin-Transformer / V2 (2021) · Figure 348"></p>
<p>For Swim-Transformer V2, they made three different improvement:</p>
<ol><li>
A res-post-norm to replace the previous prenorm configuration;
</li><li>
A scaled cosine attention to replace the original dot product attention;
</li><li>
A log-spaced continuous relative position bias approach to replace the previous parameterized approach.
</li></ol>
<p>Adaptions 1) and 2) make it easier for the model to scale up capacity. Adaption 3) makes the model to be transferred more effectively across window resolutions. The adapted architecture is named Swin Transformer V2.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/449.png" width="562" height="490" alt="Swin-Transformer / V2 (2021) · Figure 449"></p>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/Transformer/SwinTransformer.ipynb">Swin-Transformer</a></p>
<h2>MLP-Mixer (2021)</h2>
<p>MLP Mixer is an architecture based exclusively on MLPs. It contains two types of layers:</p>
<ol><li>
MLP applied independently to image patches (mixing per-location features)
</li><li>
Across patches (mixing spatial information)
</li></ol>
<p>The Result is competitive on attention mechanism and CNN architecture <img loading="lazy" decoding="async" class="note-figure" src="/images/learning/075.png" width="800" height="489" alt="MLP-Mixer (2021) · Figure 75"></p>
<p>The basic idea for channel mixing and patch (token) mixing is done by the reshape part. Let’s say the original input is [1,3,224,224]. The patch strategy is the same for ViT with patch size 16 x 16. Therefore, after patching it will become a 14 x 14 = 196 image patch. The dimension is increased to 512. So:</p>
<ol><li>
[n, h, w, c] -&gt; [n, (h w) c], now we call this as [b, n, c]
</li><li>
The token-mixing is by [b, c, n] where we perform MLP on n dimension
</li><li>
The channel-missing is by [b, n, c] where we perform MLP on c dimension
</li><li>
Global average -&gt; [ b, c ]
</li><li>
Fully-connected map -&gt; [b, # of classes]
</li></ol>
<p>Compared to ViT, MLP-Mixer is more computational efficient because MLP-Mixer is mainly based on matrix multiplication.  Like other Language models, MLP-Mixer also forms the pre-training and fine-tuning strategy that first pretraining with supervised learning on a large dataset. Then fine-tuning on specific tasks.</p>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/MLP-Mixer.ipynb">MLP-Mixer</a></p>
<h2>MAE (2021)</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/198.png" width="800" height="753" alt="MAE (2021) · Figure 198"></p>
<p>MAE stands for Masked Autoencoders, which is a self-supervised learner for computer vision. The approach is to randomly mask the patches of input images and reconstruct the missing pixels. As above shows, MAE is:</p>
<ol><li>
An asymmetric encoder-decoder architecture
</li><li>
Masking high proportion (75%) of the input images, which could yields a nontrivial and meaningful self-supervisory task
<ol type="a"><li>
Reason: a missing patch can be recovered from neighboring patches with extrapolation
</li></ol>
</li></ol>
<p>Before MAE, most of the masked auto-encoding didn't work quite well on the computer vision part but worked pretty good on NLP like BERT. What makes masked autoencoding different between Vision and Language:</p>
<ol><li>
Unitil ViT, Traditional CNN is not straightforward to integrate “indicators” such as mask tokens or positional embeddings
</li><li>
Information density is different where language usually have more semantic and information meanings
</li><li>
Decoder is different, for language the decoder is trying to reconstruct high semantic information while for computer vision is more low semantic information (pixel info)
</li></ol>
<p>MAE shows that instead of reconstructing the pixel values, this could be improved by reconstructing normalized pixel values of each masked patch. Computer the mean and standard deviation of the pixels in a patch and use them to normalized the patch</p>
<p>Steps for MAE:</p>
<ol><li>
Generate a token for every input patch (by linear projection + positional embedding)
</li><li>
Randomly shuffle the list of tokens and remove the last portion of the list based on the ratio
</li><li>
Encoding through ViT
</li><li>
Append a list of mask tokens to the list of encoded patches and unshuffle this full list to align all tokens with their target
</li><li>
Add positional embedding to the full tokens
</li><li>
Applied decoder to the full tokens for reconstruction
</li></ol>
<p>MAE also points out that currently the exploration for ViT is not enough so the training is very unstable, which means it's more likely to have NaN values. MAE provides an recipe for training ViT</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/078.png" width="756" height="550" alt="MAE (2021) · Figure 78"></p>
<p>Other design choice:</p>
<ol><li>
Deep decoder can improve linear probing accuracy
</li><li>
Decoder can be narrow than encoder
</li><li>
An encoder without mask tokens is more accurate and faster
</li><li>
Pixels as reconstruction are effective
</li><li>
Data augmentation can be minimal or no augmentation
</li><li>
Random sampling works the best than (block / grid ) sampling
</li></ol>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/Transformer/MAE.ipynb">MAE</a></p>
<nav class="study-links"><a href="#notes/deep-learning/computer-vision/contrastive-learning/contrastive-learning.md">← Contrastive Learning</a><a href="#notes/deep-learning/nlp/nlp.md">NLP →</a></nav>
</section>
