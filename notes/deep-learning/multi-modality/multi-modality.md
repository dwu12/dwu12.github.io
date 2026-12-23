<section class="study-note">
<h1>Multi-Modality</h1>
<h2>Oscar (2020)</h2>
<p>Oscar stands for Object-Semantics Aligned Pre-training for Vision-Language Tasks. OSCAR uses <strong>object tags</strong> detected in images as anchor points to significantly ease the learning of alignments.The method is motivated by the observation that the salient objects in an image can be accurately detected, and are often mentioned in the paired text.</p>
<p>Current Limitation:</p>
<ol><li>
Existing methods simply concatenate image region features and text features as input to the model to be pre-trained and use self-attention to learn image-text semantic alignments in a brute force manner; The <strong>lack of explicit alignment information between the image regions and text poses alignment </strong>modeling a weakly-supervised learning task.
</li><li>
<strong>Ambiguity:</strong> The visual region features are usually extracted from over-sampled regions via Faster R-CNN object detectors, which inevitably results in overlaps among image regions at different positions. This renders ambiguities for the extracted visual embeddings
</li><li>
<strong>Lack of grounding</strong>: VLP is naturally a weakly-supervised learning problem because there is no explicitly labeled alignments between regions or objects in an image and words or phrases in text.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/330.png" width="800" height="320" alt="Oscar (2020) · Figure 330"></p>
<p>Oscar Shows that: The learning of cross-modal representations can be significantly improved by introducing <strong>object tags detected in images as anchor points</strong> to ease the learning of semantic alignments between images and texts. The motivation is:<strong> the salient objects in an image can be accurately detected by modern object detectors, and that these objects are often mentioned in the paired text</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/052.png" width="800" height="219" alt="Oscar (2020) · Figure 52"></p>
<p>Illustration on the process that Oscar represents an image-text pair into semantic space via dictionary look up.</p>
<ol><li>
An example of input image-text pair
</li><li>
The object tags are used as anchor points to align image regions with word embeddings of pre-trained language models.
</li><li>
The word semantic space is more representative than image region features. In this example, dog and couch are similar in the visual feature space due to the overlap regions, but distinctive in the word embedding space
</li></ol>
<p>Pre-training Details:</p>
<ol><li>
Input (w,q,v): w is the word embedding of text, q is the word embedding of object tags from image, v is the image tag
</li><li>
Since the alignments between q and w, both in text, are relatively easy to identified by using pre-trained BERT models, which are used as initialization for VLP in Oscar, the image regions from which the object tags are detected are likely to have higher attention weights than other regions, when queried by the semantically related words in the text. The process can also be interpreted as learning to ground the image objects
</li><li>
Loss = Mask Token Loss + Contrastive Loss
</li></ol>
<h2>UNITER (2020)</h2>
<p><strong>UNITER: </strong>UNiversal Image-TExt Representation, learned through large-scale pre-training over four image-text datasets (COCO, Visual Genome, Conceptual Captions, and SBU Captions), introduce 4 pre-training tasks:</p>
<ol><li>
<strong>Masked Language Modeling (MLM) conditioned on image</strong>
</li><li>
<strong>Masked Region Modeling (MRM, with three variants) conditioned on text</strong>
</li><li>
ImageText Matching (ITM)
</li><li>
Word-Region Alignment (WRA)
</li></ol>
<p>To further investigate the effectiveness of MRM, UNITER proposes three MRM variants: (i) Masked Region Classification (MRC); (ii) Masked Region Feature Regression (MRFR); and (iii) Masked Region Classification with KL-divergence (MRC-kl).</p>
<p>Different from previous work that applies joint random masking to both modalities, UNITER uses conditional masking on pre-training tasks (i.e., masked language/region modeling is conditioned on full observation of image/text)</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/167.png" width="800" height="326" alt="UNITER (2020) · Figure 167"></p>
<p>Current Limitation:</p>
<ol><li>
<strong>Current models are task specific, lacking generalizability.</strong> While each of these models has pushed the state of the art on respective benchmarks, their architectures are diverse and the learned representations are highly task-specific, preventing them from being generalizable to other tasks
</li></ol>
<p>Steps:</p>
<ol><li>
Encodes image regions (visual features and bounding box features) and textual words (tokens and positions) into a common embedding space with Image Embedder and Text Embedder
</li><li>
A Transformer module is applied to learn generalizable contextualized embeddings for each region and each word through well-designed pre-training tasks
</li></ol>
<p>Self-supervised learning utilizes original data as its own source of supervision, which has been applied to many Computer Vision tasks:</p>
<ol><li>
image colorization
</li><li>
solving jigsaw puzzles
</li><li>
inpainting
</li><li>
rotation prediction
</li><li>
relative location prediction
</li></ol>
<p><strong>Details: </strong></p>
<p>In Image Embedder, we first use Faster R-CNN to extract the visual features (pooled ROI features) for each region. We also encode the location features for each region via a 7-dimensional vector. Both visual and location features are then fed through a fully-connected (FC) layer, to be projected into the same embedding space. The final visual embedding for each region is obtained by summing up the two FC outputs and then passing through a layer normalization (LN) layer</p>
<p>For Text Embedder, we follow BERT and tokenize the input sentence into WordPieces. The final representation for each sub-word token is obtained via summing up its word embedding and position embedding, followed by another LN layer</p>
<p>Furthermore, in order to provide a more fine-grained alignment between word tokens and image regions, we propose WRA via the use of Optimal Transport, which effectively calculates the minimum cost of transporting the contextualized image embeddings to word embeddings (and vice versa).</p>
<h2>CLIP (2021)</h2>
<p>CLIP represents Contrastive Language-Image Pre-training, it uses contrastive learning to pre-train the model in a 400 million (Open-AI self-created dataset Web Image Test: WIT). CLIP has a really good zero-shot ability (76.2% accuracy on ImageNet)</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/322.png" width="800" height="364" alt="CLIP (2021) · Figure 322"></p>
<p>The image for CLIP model is a image-text pair:</p>
<ol><li>
Image goes into image encoder
</li><li>
Text goes into text encoder
</li></ol>
<p>Suppose the input is N (Image - Text) pairs, so there are N positive pairs and N^2 - N negative pairs. We want to maximize the similarity of positive pairs and minimize the similarity of negative pairs.</p>
<p>The benefit of CLIP is that we don’t need a predefined label. We can give different texts to an image and let the model tell us which text is more close to the image. For example, “red envelope” is not in the 1000 class of ImageNet, if you give a red envelope image and some texts that contain “red envelope”, after the softmax, “red envelope” should have the largest probability.</p>
<p>Why CLIP success:</p>
<ol><li>
Early stage before transformer, language model such as n-gram is hard to learn
</li><li>
The scale of dataset and model size is small
</li></ol>
<p>CLIP training details:</p>
<ol><li>
Since dataset is large, it is hard to overfit
</li><li>
Only use linear projection layer (like SimCLR), no much difference between linear and nonlinear
</li><li>
Random Crop as the only data augmentation
</li><li>
Inside of set t as hyper-parameter, there the t is a learnable parameter
</li></ol>
<p>Pseudo Code:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/087.png" width="684" height="698" alt="CLIP (2021) · Figure 87"></p>
<p>CLIP Prompt Engineering and Ensembling</p>
<p>Why CLIP need prompt engineering:</p>
<ol><li>
Polysemy ( a word could have multi-meanings)
<ol type="a"><li>
For example, boxer could be a breed of dog or a player
</li><li>
Solution: “a photo of a {label}, a type of a pet”
</li></ol>
</li><li>
If training use a prompt sentence, it wouldn’t make sense to use a single word for inference
</li></ol>
<p>In order to solve the above questions, CLIP uses <strong>80 </strong>different prototypes for <strong>prompt ensembling</strong>, see here for the <a href="https://github.com/openai/CLIP/blob/main/notebooks/Prompt_Engineering_for_ImageNet.ipynb">ImageNet template </a></p>
<p>Limitation:</p>
<ol><li>
<strong>Need better performance:</strong> although CLIP can have equal performance than ResNet-50 (76.2%). However, there is still a big gap between the current state of art model (ViT-H/14, MAE &gt; 90% accuracy), they will need at least 1000x current model size to reach to 90%, this is not gonna happen in current hardware computing.
</li><li>
<strong>Hard to understand complex and abstract information </strong>
</li><li>
<strong>Doesn’t generalize well on out-of-distribution</strong> (For example MNIST)
</li><li>
<strong>Although CLIP can do zero-shot, it still chooses from the given class, not directly generating text like image captioning.</strong>
<ol type="a"><li>
Future work could be the combination of generative loss and contrastive loss
</li></ol>
</li><li>
<strong>Not efficient for such large data</strong>
<ol type="a"><li>
32 epochs on 400 million data
</li><li>
Consider data augmentation, self-supervised learning
</li></ol>
</li><li>
Only use ImageNet as inference would <strong>increase bias</strong> toward to the model, so the model will tend to be more accurate for ImageNet-like data
</li><li>
<strong>Social Bias</strong>: most of the data are crawling from the internet without filtering. Could have potential social bias such as race, sex.
</li><li>
<strong>Need better performance on few-shot</strong>
</li></ol>
<h2>VLMo(2021)</h2>
<p>VLMo stands for <strong>V</strong>ision <strong>L</strong>anguage pretrained <strong>Mo</strong>del that jointly learns a dual encoder and a fusion encoder with a modular Transformer network.</p>
<ol><li>
Introduce Mixture-of-Modality-Experts (MOME) Transformer, where each block contains a pool of modality-specific experts and a shared self-attention layer. Because of the modeling flexibility of MOME, pretrained VLMO can be fine-tuned as a fusion encoder for vision-language classification tasks, or used as a dual encoder for efficient image-text retrieval.
</li><li>
Propose a stagewise pre-training strategy, which effectively leverages large-scale image-only and text-only data besides image-text pairs.
</li></ol>
<p>Current Limitation:</p>
<ol><li>
CLIP and ALIGN uses dual encoder architecture with shallow interaction (Cos Similarity), <strong>good at information retrieval, not at generation text tasks </strong>
</li><li>
Another line of work relies on a fusion encoder with cross-modal attention to model image-text pairs. Multi-layer Transformer networks are usually employed to fuse image and text representations. However the quadratic time complexity leads to a much slower inference speed than the dual-encoder models whose time complexity is linear. (<strong>Slow</strong>)
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/246.png" width="800" height="628" alt="VLMo(2021) · Figure 246"></p>
<p>VLMo, takes the strategy of Mix-Of-Modality-Expert (MOME) like we did in natural language tasks, consists of three modality experts:</p>
<ol><li>
Vision expert for image encoding
</li><li>
Language expert for text encoding
</li><li>
Vision-language expert for image-text fusion
</li></ol>
<p>VLMo Training Details:</p>
<ol><li>
First pretrain vision experts and self-attention modules of MOME Transformer on image-only data using masked image modeling proposed in BEIT
</li><li>
Pretrain language experts on text-only data using masked language modeling
</li><li>
Finally, the model is used to initialize vision-language pre-training. By getting rid of the limited size of image-text pairs and their simple and short captions, stagewise pre-training on large amounts of image-only and text-only data helps VLMO to learn more generalizable representations.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/368.png" width="800" height="237" alt="VLMo(2021) · Figure 368"></p>
<p><strong>Stagewise pre-training:</strong> using image-only and text-only corpora. We first pretrain the vision expert (V-FFN) and self-attention module on large-scale image-only data as in BEIT. Then the parameters of the vision expert and self-attention module are frozen, and we train the language expert (L-FFN) by masked language modeling on large amounts of text-only data. Finally, we train the whole model with vision-language pre-training.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/029.png" width="800" height="257" alt="VLMo(2021) · Figure 29"></p>
<h2>ViLT (2021)</h2>
<p>Vision-and-Language Transformer (ViLT): monolithic in the sense that the processing of visual inputs is drastically simplified to just the convolution-free manner that people process textual inputs. ViLT is up to tens of times faster than previous VLP models, yet with competitive or better downstream task performance.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/247.png" width="800" height="770" alt="ViLT (2021) · Figure 247"></p>
<p><strong>Current Limitation: </strong></p>
<ol><li>
Heavily rely on image feature extraction processes, most of which involve region supervision, and CNN
</li><li>
Efficiency/speed, that simply extracting input features requires much more computation than the multimodal interaction steps;
</li><li>
Expressive power, as it is upper bound to the expressive power of the visual embedder and its predefined visual vocabulary.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/432.png" width="800" height="214" alt="ViLT (2021) · Figure 432"></p>
<p><strong>Proposed:</strong></p>
<p>Vision-and-Language Transformer (ViLT) that handles two modalities in a single unified manner. It mainly differs from previous VLP models in its shallow, convolution-free embedding of pixel-level inputs.</p>
<p><strong>Contribution:</strong></p>
<ol><li>
ViLT is the simplest architecture by far for a vision-and-language model as it commissions the transformer module to extract and process visual features in place of a separate deep visual embedder. This design inherently leads to significant runtime and parameter efficiency.
</li><li>
For the first time, we achieve competent performance on vision-and-language tasks without using region features or deep convolutional visual embedders in general.
</li><li>
Also, for the first time, we empirically show that whole word masking and image augmentations that were unprecedented in VLP training schemes further drive downstream performance.
</li></ol>
<p><strong>Key Finding: </strong></p>
<p>Simple fusion of outputs even from high-performing unimodal embedders may not be sufficient to learn complex vision-and-language tasks, bolstering the need for a more rigorous inter-modal interaction scheme.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/146.png" width="800" height="330" alt="ViLT (2021) · Figure 146"></p>
<p>Technical Details:</p>
<p><strong>Whole Word Masking: </strong></p>
<p>We hypothesize that whole word masking is particularly crucial for VLP in order to make full use of information from the other modality. For example, the word “giraffe” is tokenized into three WordPiece tokens [&quot;gi&quot;, &quot;##raf&quot;, &quot;##fe&quot;] with the pre-trained bert-base-uncased tokenizer. If not all tokens are masked, say, [&quot;gi&quot;, &quot;[MASK]&quot;, &quot;##fe&quot;], the model may solely rely on the nearby two language tokens [&quot;gi&quot;, &quot;##fe&quot;] to predict the masked &quot;##raf&quot; rather than using the information from the image.</p>
<p><strong>RandAugment (Cubuk et al., 2020):  </strong>during fine-tuning. We use all the original policies except two: color inversion, because texts often contain color information as well, and cutout, as it may clear out small but important objects dispersed throughout the whole image.</p>
<p>Objective Function:</p>
<ol><li>
ITM: We randomly replace the aligned image with a different image with the probability of 0.5. A single linear layer ITM head projects the pooled output feature p to logits over binary class, and we compute negative log-likelihood loss as our ITM loss.
</li><li>
We design word patch alignment (WPA) that computes the alignment score between two subsets of z D: z D|t (textual subset) and z D|v (visual subset), using the inexact proximal point method for optimal transports (Proved that not helpful in the future)
</li><li>
MLM: mask language modeling using whole word mask
</li></ol>
<h2>ALBEF (2021)</h2>
<p>ALBEF stands for <strong>Al</strong>ign <strong>be</strong>fore <strong>F</strong>usion, introducing a contrastive loss to ALign the image and text representations BEfore Fusing (ALBEF) them through cross-modal attention, which enables more grounded vision and language representation learning.</p>
<p>Current Limitation:</p>
<ol><li>
Previous existing methods employ a transformer-based multimodal encoder to jointly model visual tokens (<strong>region-based</strong> image features) and word tokens. Because the visual tokens and word tokens are unaligned, it is challenging for the multimodal encoder to learn image-text interactions.
</li><li>
The image features and the word token embeddings reside in their own spaces, which makes it challenging for the multimodal encoder to learn to model their interactions
</li><li>
The object detector is both annotation-expensive and compute-expensive, because it requires bounding box annotations during pre-training, and high resolution (e.g. 600×1000) images during inference;
</li><li>
The widely used image-text datasets are collected from the web and are inherently noisy, and existing pre-training objectives such as MLM may overfit to the noisy text and degrade the model’s generalization performance.
</li></ol>
<p>ALBEF advantage:</p>
<ol><li>
Not require bounding box annotations nor high-resolution images
</li><li>
Propose momentum distillation, a self-training method which learns from pseudo-targets produced by a momentum model
</li></ol>
<p>ALBEF Approaches to solve the above limitation:</p>
<ol><li>
First encode the image and text independently with a detector-free image encoder and a text encoder. Then we use a multimodal encoder to fuse the image features with the text features through cross modal attention.
</li><li>
To improve learning under noisy supervision, we propose Momentum Distillation (MoD), a simple method which enables the model to leverage a larger uncurated web dataset. During training, we keep a momentum version of the model by taking the moving-average of its parameters, and use the momentum model to generate pseudo-targets as additional supervision. With MoD, the model is not penalized for producing other reasonable outputs that are different from the web annotation. We show that MoD not only improves pre-training, but also downstream tasks with clean annotations.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/274.png" width="800" height="429" alt="ALBEF (2021) · Figure 274"></p>
<p><strong>ALBEF architecture:</strong> It consists of an image encoder, a text encoder, and a multimodal encoder. We propose an image-text contrastive loss to align the unimodal representations of an image-text pair before fusion. An image-text matching loss (using in-batch hard negatives mined through contrastive similarity) and a masked-language-modeling loss are applied to learn multimodal interactions between image and text. In order to improve learning with noisy data, we generate pseudo-targets using the momentum model (a moving-average version of the base model) as additional supervision during training.</p>
<p>Loss Function: ITM + MLM + ITC</p>
<p><strong>Why Momentum Model: </strong>The image-text pairs used for pre-training are mostly collected from the web and they tend to be noisy. Positive pairs are usually weakly-correlated: the text may contain words that are unrelated to the image, or the image may contain entities that are not described in the text. For ITC learning, negative texts for an image may also match the image’s content. For MLM, there may exist other words different from the annotation that describes the image equally well (or better). However, the one-hot labels for ITC and MLM penalize all negative predictions regardless of their correctness.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/143.png" width="800" height="252" alt="ALBEF (2021) · Figure 143"></p>
<h2>SimVLM (2021)</h2>
<p>SimVLM stands for Simple Visual Language Model (SimVLM) is trained end-to-end with a single prefix language modeling objective without utilizing extra data or task-specific customization</p>
<p><strong>Current Limitation:</strong></p>
<ol><li>
The requirement for expensive annotations including clean image captions and regional labels limits the scalability of existing approaches, and complicates the pretraining procedure with the introduction of multiple dataset-specific objectives.
</li><li>
For object detection based algorithms, due to the limited scale of human annotated data, various task-specific auxiliary losses have been introduced in order to improve performance. These design choices complicate the pretraining protocol of VLP, creating a bottleneck for further quality improvement. Reason: These methods rely on a strong object detection model like Fast(er) R-CNN (Ren et al., 2015), which is often trained on human annotated datasets like Visual Genome (Krishna et al., 2016). Using such labeled training data as a prerequisite increases the cost of building the training pipeline, and makes the approach less scalable
</li><li>
For weakly labeled/aligned data crawled from the web to perform pretraining (like CLIP) These methods mainly focus on specific tasks of consideration and thus may not serve as a generic pretraining-FineTuning representation for VL benchmarks
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/400.png" width="800" height="414" alt="SimVLM (2021) · Figure 400"></p>
<p>Motivated by the zero-shot capability introduced by pre-training with LM loss, SimVLM proposes to pretrain vision-language representation using the Prefix Language Modeling (PrefixLM). PrefixLM differs from the standard LM such that it enables bi-directional attention on the prefix sequence</p>
<p><strong>SimVLM advantage:</strong> Propose SimVLM, standing for Simple Visual Language Model, which significantly simplifies VLP by solely exploiting language modeling objectives on weakly aligned image-text pairs</p>
<ol><li>
<strong>Objective.</strong> It is trained end-to-end from scratch with a single objective of Prefix Language Modeling (PrefixLM), which can not only naturally perform text generation as GPT-3, but also process contextual information in a bidirectional manner as BERT does.
</li><li>
<strong>Architecture. </strong>The framework employs ViT/CoAtNet and directly takes raw images as inputs. These models can also fit the large-scale data and are readily compatible with the PrefixLM objective.
</li><li>
<strong>Data. </strong>These setups relieve the requirement for object detection and allow the model to utilize the large-scale weakly labeled dataset, which has better potential towards zero-shot generalization
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/591.png" width="800" height="97" alt="SimVLM (2021) · Figure 591">
<p>Intuitively, images can be considered as prefixes for their textual descriptions as they often appear before text in a web document. Therefore, for a given image-text pair, we prepend image feature sequence of length Ti to the text sequence, and enforce the model to sample a prefix of length Tp ≥ Ti to calculate LM loss on text data only. Compared to prior MLM style VLP methods, our PrefixLM model under the sequence-to-sequence framework not only enjoys the bidirectional contextualized representation as in MLM, but also can perform text generation similar to LM.</p>
<h2>VL-BEiT(2022)</h2>
<p>VL-BEIT, which is a bidirectional multimodal Transformer learned by generative pretraining. Our minimalist solution conducts masked prediction on both monomodal and multimodal data with a shared Transformer, the masked vision-language modeling is performed on:</p>
<ol><li>
image-text pairs
</li><li>
masked language modeling on texts
</li><li>
masked image modeling on images
</li></ol>
<p>VL-BEiT is benefiting from the multimodal pretraining objective (three masking strategies) and the shared Transformer backbone (VLMo), VL-BEIT can be used as an image encoder for downstream vision tasks, or fine-tuned as a dual encoder or fusion encoder for vision-language tasks.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/416.png" width="800" height="791" alt="VL-BEiT(2022) · Figure 416"></p>
<h2>CoCa (2022)</h2>
<p>CoCa stands for Contrastive Captioner (CoCa), a minimalist design to pretrain an image-text encoder-decoder foundation model jointly with <strong>contrastive loss</strong> and <strong>captioning loss</strong>. CoCa split the decoder into two parts:</p>
<ol><li>
First part along with image encoder for unimodal contrastive loss
</li><li>
Second part along with image encoder for cross-attention [captioning loss]
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/295.png" width="800" height="325" alt="CoCa (2022) · Figure 295"></p>
<p><strong>Coca Architecture Overview:</strong> Decouple the decoder transformer into two parts, a unimodal decoder and a multimodal decoder. We omit cross-attention in unimodal decoder layers to encode text-only representations, and cascade multimodal decoder layers cross-attending to image encoder outputs to learn multimodal image-text representations.</p>
<p>Current Limitation:</p>
<ol><li>
<strong>Single-Encoder model </strong>(Image Modality only model): These models rely heavily on image annotations as labeled vectors and do not bake in knowledge of free-form human natural language, hindering their application to downstream tasks that involving both vision and language modalities
</li><li>
<strong>Dual-Encoder model (CLIP): </strong>these models are not directly applicable for joint vision-language understanding tasks such as visual question answering (VQA), due to missing joint components to learn fused image and text representations
</li><li>
<strong>Previous encoder-decoder models (SimVLM)</strong>: During pre-training, the model takes images on the encoder side and applies Language Modeling (LM) loss (or PrefixLM) on the decoder outputs. For downstream tasks, the decoder outputs can then be used as joint representations for multimodal understanding tasks. While superior vision-language results have been attained with pretrained encoder-decoder models,<strong> they do not produce text-only representations </strong>aligned with image embeddings, thereby being less feasible and efficient for crossmodal alignment tasks.
</li></ol>
<p>Advantage of CoCa:</p>
<ol><li>
CoCa only performs one forward and backward propagation for a batch of image-text pairs while ALBEF requires two (one on corrupted inputs and another without corruption)
</li><li>
CoCa is trained from scratch on the two objectives only while ALBEF is initialized from pretrained visual and textual encoders with additional training signals including momentum modules
</li><li>
The decoder architecture with generative loss is preferred for natural language generation and thus directly enables image captioning and zero-shot learning
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/020.png" width="800" height="348" alt="CoCa (2022) · Figure 20"></p>
<p><strong>CoCa architecture in depth details:</strong> Decoupled decoder design where we split the decoder into unimodal and multimodal components, by skipping the cross-attention mechanism in the unimodal decoder layers. That is, the bottom [number of uni] unimodal decoder layers encode the input text as latent vectors with causally-masked self-attention, and the top [number of multi] multimodal layers further apply causally-masked self-attention and together with cross-attention to the output of the visual encoder. All decoder layers prohibit tokens from attending to future tokens, and it is straightforward to use the multimodal text decoder output for the captioning objective (caption loss). For the contrastive objective (contrastive loss), we append a learnable [CLS] token at the end of the input sentence and use its corresponding output of unimodal decoder as the text embedding. We split the decoder in half [half uni and half multi]</p>
<p><strong>Attention Pooling:</strong> Our preliminary experiments show that a single pooled image embedding helps visual recognition tasks as a <strong>global representation (single embedding for contrastive learning)</strong>, while more visual tokens (thus more fine-grained) are beneficial for multimodal understanding tasks which <strong>require region-level features (for cross-modal learning) </strong></p>
<h2>Flamingo (2022)</h2>
<p>Flamingo is a family of Visual Language Models (VLM) with this ability to perform few-shot learning. The key architectural innovation is to:</p>
<ol><li>
bridge powerful pretrained vision-only and language-only models
</li><li>
handle sequences of arbitrarily interleaved visual and textual data
</li><li>
seamlessly ingest images or videos as inputs
</li></ol>
<p>Current Limitation:</p>
<ol><li>
Previous mainstream model still follows pretraining and fine tuning, however, successful finetuning often <strong>requires many thousands of annotated data points</strong>. In addition, it often requires <strong>careful per-task hyperparameter tuning</strong> and is also<strong> resource intensive</strong>
</li><li>
Recently Multi-modal VLM trained with Contrastive Learning have enabled zero-shot adaptation to novel tasks, without the need for fine-tuning, However, because these models simply provide a similarity score between a text and an image, they can <strong>only address limited use cases such as classification, where a finite set of outcomes is provided beforehand</strong>. Lack of ability for generating language (QA, VQA, Caption)
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/250.png" width="800" height="364" alt="Flamingo (2022) · Figure 250"></p>
<p>Approach:</p>
<ol><li>
The Perceiver Resampler receives spatio-temporal features from the Vision Encoder (obtained from either an image or a video) and outputs a fixed number of visual tokens
</li><li>
These visual tokens are used to condition the frozen LM using freshly initialized cross-attention layers that are interleaved between the pretrained LM layers.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/128.png" width="800" height="304" alt="Flamingo (2022) · Figure 128"></p>
<p><strong>Gated Attention Layer:</strong> To condition the LM on visual inputs, we insert new cross-attention layers between existing pre-trained and frozen LM layers. The keys and values in these layers are obtained from the vision features while the queries are derived from the language inputs. They are followed by dense feed-forward layers. These layers are gated so that the LM is kept intact at initialization for improved stability and performance.</p>
<p><strong>Vision Encoder:</strong> from pixels to features. Our vision encoder is a pre-trained and frozen NormalizerFree ResNet (NFNet) – we use the F6 model. We pretrain the vision encoder using a contrastive objective on our datasets of image and text pairs, using the two-term contrastive loss from Radford et al. We use the output of the final stage, a 2D spatial grid of features that is flattened to a 1D sequence.</p>
<p><strong>Perceiver Resampler:</strong> from varying-size large feature maps to few visual tokens. This module connects the vision encoder to the frozen language model. It takes as input a variable number of image or video features from the vision encoder and produces a fixed number of visual outputs (64), reducing the computational complexity of the vision-text cross-attention. Similar to Perceiver and DETR, we learn a predefined number of latent input queries which are fed to a Transformer and cross-attend to the visual features. Better than just using a plain Transformer and an MLP.</p>
<p><strong>Interleaving new GATED XATTN-DENSE layers:</strong> within a frozen pre-trained LM. We freeze the pretrained LM blocks, and insert gated cross-attention dense blocks between the original layers, trained from scratch. To ensure that at initialization, the conditioned model yields the same results as the original language model, we use a tanh-gating mechanism. This multiplies the output of a newly added layer by tanh(𝛼) before adding it to the input representation from the residual connection, where 𝛼 is a layer-specific learnable scalar initialized to 0. Thus, at initialization, the model output matches that of the pretrained LM, improving training stability and final performance.</p>
<p><strong>Limitation:</strong></p>
<ol><li>
Since the model is built on the pre-trained LLM, it directly inherit their weaknesses: occasional hallucinations and ungrounded guesses
</li><li>
LMs generalize poorly to sequences longer than the training ones. They also suffer from poor sample efficiency during training.
</li><li>
The classification performance of Flamingo lags behind that of state-of-the-art contrastive models. These models directly optimize for text-image retrieval, of which classification is a special case. In contrast, our models handle a wider range of tasks, such as open-ended ones.
</li><li>
In-context learning has significant advantages over gradient-based few-shot learning methods, but also suffers from drawbacks depending on the characteristics of the application at hand.
</li></ol>
<p><strong>Conclusion:</strong> We proposed Flamingo, a general-purpose family of models that can be applied to image and video tasks with minimal task-specific training data. We also qualitatively explored interactive abilities of Flamingo such as “chatting” with the model, demonstrating flexibility beyond traditional vision benchmarks. Our results suggest that connecting pre-trained large language models with powerful visual models is an important step towards general-purpose visual understanding.</p>
<p><strong>Additional Note: Flamingo may need more few-shots to make it perform better</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/004.png" width="800" height="287" alt="Flamingo (2022) · Figure 4"></p>
<h2>BEiT v3 (2022)</h2>
<p>BEiT V3 is considered as a big convergence of language, vision, and multimodal pretraining model that advance the big convergence from three aspect: <strong>backbone architecture</strong>, <strong>pretraining task</strong> and <strong>model scale up</strong></p>
<p>Current Limitation and BEiT v3 advantage :</p>
<ol><li>
Most foundation models have to manually convert the end-task formats according to the specific architectures. Moreover, the parameters are usually not effectively shared across modalities
<ol type="a"><li>
BEiT v3: One unified architecture shared for various downstream tasks. The modular network also comprehensively considers modality-specific encoding and cross-modality fusion
</li></ol>
</li><li>
Current vision-language foundation models usually multitask other pre-training objectives (such as image-text matching), rendering scaling-up unfriendly and inefficient.
<ol type="a"><li>
BEiT v3: we only use one pretraining task, i.e., mask-then-predict, to train a general-purpose multimodal foundation model. By regarding the image as a foreign language (i.e., Imglish), we handle texts and images in the same manner without fundamental modeling differences.
</li></ol>
</li><li>
Previous model uses private data
<ol type="a"><li>
BEiT v3:  Moreover, we scale up the pretraining data size in our experiments while only using publicly accessible resources for academic reproducibility
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/012.png" width="774" height="340" alt="BEiT v3 (2022) · Figure 12"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/419.png" width="800" height="498" alt="BEiT v3 (2022) · Figure 419"></p>
<p>BEIT-3 can be transferred to various vision and vision-language downstream tasks. With a shared Multiway Transformer, we can reuse the model as:</p>
<p>(a)(b) vision or language encoders;</p>
<p>(c) fusion encoders that jointly encode image-text pairs for deep interaction;</p>
<p>(d) dual encoders that separately encode modalities for efficient retrieval;</p>
<p>(e) sequence-to-sequence learning for image-to text generation.</p>
<p>Unlike previous VLM models use of ITM, ITC and LM, BEiT v3 only uses a unified masked data modeling objective on monomodal (i.e., images, and texts) and multimodal data (i.e., image-text pairs).</p>
<p>During pre-training, we randomly mask some percentage of text tokens or image patches and train the model to recover the masked tokens. The unified mask-then-predict task not only learns representations but also learns the alignment of different modalities. Specifically, text data is tokenized by a SentencePiece tokenizer. Image data is tokenized by the tokenizer of BEIT v2 to obtain the discrete visual tokens as the reconstructed targets. We randomly mask <strong>15% tokens of monomodal texts</strong> and <strong>50% tokens of texts from image-text pairs</strong>. For images, we mask <strong>40% of image patches</strong> using a block-wise masking strategy as in BEIT. (Since BEiT v3 only use one pre-training task, these make the training process scaling up friendly)</p>
<h2>BLIP (2022)</h2>
<p>BLIP is a Vision-Language Pretraining (VLP) model from SalesForce, transfers flexibly to both vision-language understanding and generation tasks (Claims that previous model only focus on either V-L Understanding or Generation task not both). BLIP effectively utilizes the noisy web data by bootstrapping the captions, where a captioner generates synthetic captions and a filter removes the noisy ones.</p>
<p><strong>Limitation on Model Perspective:</strong> Most of the model either adopt an encoder-based model or an encoder-decoder model</p>
<ul><li>
Encoder-based model are less straightforward to directly transfer to text generation tasks (Image Captioning)
</li><li>
Encoder-decoder models have not been successfully adopted for image-text retrieval tasks
</li></ul>
<p><strong>Limitation on Data Perspective:</strong> Most of the state of art model pre-trained on image-text pairs collected from the internet, but this is suboptimal due to mismatch.</p>
<p>That is why they introduce Proposed BLIP (Bootstrapping LanguageImage Pre-training for unified vision-language understanding and generation. BLIP is a new VLP framework which enables a wider range of downstream tasks than existing methods)</p>
<ol><li>
<strong>Multimodal mixture of Encoder-Decoder (MED)</strong>: a new model architecture for effective multi-task pre-training and flexible transfer learning. An MED can operate either as a unimodal encoder, or an image-grounded text encoder, or an image-grounded text decoder. The model is jointly pre-trained with three vision-language objectives: image-text contrastive learning (ITC), image-text matching (ITM), and image conditioned language modeling (LM)
</li><li>
<strong>Captioning and Filtering (CapFilt)</strong>: a new dataset boostrapping method for learning from noisy image-text pairs. We finetune a pre-trained MED into two modules: a captioner to produce synthetic captions given web images, and a filter to remove noisy captions from both the original web texts and the synthetic texts.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/369.png" width="800" height="325" alt="BLIP (2022) · Figure 369"></p>
<p><strong>Overall Model Structural for BLIP:</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/056.png" width="800" height="346" alt="BLIP (2022) · Figure 56"></p>
<ol><li>
Unimodal encoder is trained with an image-text contrastive (ITC) loss to align the vision and language representations.
<ol type="a"><li>
(VIT + BERT with “CLS” token injected)
</li><li>
Compared to other object detector, using VIT for global image representative is more computational effective
</li><li>
ITC is followed by ALBEF paper
</li></ol>
</li><li>
Image-grounded text encoder uses additional cross-attention layers to model vision-language interactions, and is trained with an image-text matching (ITM) loss to distinguish between positive and negative image-text pairs.
<ol type="a"><li>
(VIT + BERT with “Encode” token injected), use [Encode] token for output
</li><li>
In order to find more informative negatives, Adopt the hard negative mining strategy by ALBEF paper, where negative pairs with higher contrastive similarity in a batch are more likely to be selected to compute the loss.
</li></ol>
</li><li>
Image-grounded text decoder replaces the bi-directional self-attention layers with causal self-attention layers, and shares the same cross-attention layers and feed forward networks as the encoder. The decoder is trained with a language modeling (LM) loss to generate captions given images.
<ol type="a"><li>
(replaces the bidirectional self-attention layers in the image-grounded text encoder with causal self-attention layers. A [Decode] token is used to signal the beginning of a sequence, and an end-of-sequence token is used to signal its end)
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/397.png" width="800" height="262" alt="BLIP (2022) · Figure 397"></p>
<ol><li>
A captioner to generate captions given web images,
</li><li>
A filter to remove noisy image-text pairs.
</li></ol>
<p>Both the captioner and the filter are initialized from the same pre-trained MED model, and fine tuned individually on the COCO dataset. The finetuning is a lightweight procedure.</p>
<p>Specifically, the captioner is an image-grounded text decoder. It is finetuned with the LM objective to decode texts given images. Given the web images “Iw”, the captioner generates synthetic captions “Ts” with one caption per image. The filter is an image-grounded text encoder. It is finetuned with the ITC and ITM objectives to learn whether a text matches an image. The filter removes noisy texts in both the original web texts “Tw” and the synthetic texts “Ts”, where a text is considered to be noisy if the ITM head predicts it as unmatched to the image. Finally, we combine the filtered image-text pairs with the human-annotated pairs to form a new dataset, which we use to pre-train a new model.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/275.png" width="800" height="147" alt="BLIP (2022) · Figure 275"></p>
<p>Future Direction:</p>
<ol><li>
Multiple rounds of dataset bootstrapping;
</li><li>
Generate multiple synthetic captions per image to further enlarge the pre-training corpus;
</li><li>
Model ensemble by training multiple different captioners and filters and combining their forces in CapFilt.
</li></ol>
<h2>BLIP 2 (2023)</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/321.png" width="800" height="366" alt="BLIP 2 (2023) · Figure 321"></p>
<p>BLIP-2, a generic and efficient pre-training strategy that bootstraps vision-language pre-training from off-the-shelf frozen pre-trained image encoders and frozen large language models. BLIP-2 bridges the modality gap with a lightweight Querying Transformer, which is pre-trained in two stages:</p>
<ol><li>
bootstraps vision-language representation learning from a frozen image encoder
</li><li>
bootstraps vision-to-language generative learning from a frozen language model
</li></ol>
<p>BLIP-2 achieves state-of-the-art performance on various vision language tasks, despite having significantly fewer trainable parameters than existing methods.</p>
<p><strong>Previous Limitation: </strong></p>
<ol><li>
Pre-training a model is quite expensive due to end-to-end training using large-scale models and datasets
</li><li>
It is inflexible for end-to-end pre-trained models to leverage readily-available unimodal pre-trained models, such as LLMs
</li></ol>
<p><strong>Propose:</strong></p>
<ol><li>
A generic and compute-efficient VLP method by bootstrapping from off-the-shelf pre-trained vision models and language models. Pre-trained vision models offer high-quality visual representation. Pre-trained language models, in particular large language models (LLMs), offer strong language generation and zero-shot transfer abilities. To reduce computation cost and counteract the issue of catastrophic forgetting, the <strong>unimodal pre-trained models remain frozen</strong> during the pre-trainings.
</li><li>
A Q-Former：
<ol type="a"><li>
In order to leverage pre-trained unimodal models for VLP, it is key to facilitate cross-modal alignment. However, since LLMs have not seen images during their unimodal pretraining, freezing them makes vision-language alignment in particular challenging. In this regard, existing methods (e.g. Frozen (Tsimpoukelli et al., 2021), Flamingo (Alayrac et al., 2022)) resort to an image-to-text generation loss, which we show is insufficient to bridge the modality gap.
</li><li>
A Querying Transformer (QFormer) pre-trained with a new two-stage pre-training strategy. Q-Former is a lightweight transformer which employs a set of learnable query vectors to extract visual features from the frozen image encoder. It acts as an information bottleneck between the frozen image encoder and the frozen LLM, where it feeds the most useful feature for the LLM to output the desired text. <strong>In the first pre-training stage</strong>, perform vision-language representation learning which enforces the Q-Former to learn visual representation most relevant to the text. <strong>In the second pre-training stage</strong>, perform vision-to-language generative learning by connecting the output of the Q-Former to a frozen LLM, and train the Q-Former such that its output visual representation can be interpreted by the LLM.
</li></ol>
</li></ol>
<p><strong>Contribute for BLIP 2:</strong></p>
<ol><li>
(<strong>Use Frozen Visual and Language Models</strong>) BLIP-2 effectively leverages both frozen pre-trained image models and language models; bridge the modality gap using a Q-Former pre-trained in two-stages: representation learning stage and generative learning stage. BLIP-2 achieves state-of-the-art performance on various vision-language tasks including visual question answering, image captioning, and image-text retrieval
</li><li>
<strong>(Zero-shot Capacity) </strong>Powered by LLMs (e.g. OPT (Zhang et al., 2022), FlanT5 (Chung et al., 2022)), BLIP-2 can be prompted to perform zero-shot image-to-text generation that follows natural language instructions, which enables emerging capabilities such as visual knowledge reasoning, visual conversation
</li><li>
<strong>(Much less parameters)</strong> Due to the use of frozen unimodal models and a lightweight Q-Former, BLIP-2 is more compute-efficient than existing state-of-the-arts. For example, BLIP-2 outperforms Flamingo (Alayrac et al., 2022) by 8.7% on zero-shot VQAv2, while using 54× fewer trainable parameters. Furthermore, our results show that BLIP-2 is a generic method that can harvest more advanced unimodal models for better VLP performance
</li></ol>
<p>Querying Transformer (Q-Former) pre-trained in two stages:</p>
<ol><li>
vision-language representation learning stage with a frozen image encoder
</li><li>
vision-to-language generative learning stage with a frozen LLM.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/041.png" width="800" height="177" alt="BLIP 2 (2023) · Figure 41"></p>
<p>Q-Former consists of two transformer submodules that share the same self-attention layers:</p>
<p>(1) an image transformer that interacts with the frozen image encoder</p>
<p>(2) a text transformer that can function as both a text encoder and a text decoder</p>
<p>Create a set number of learnable query [Z (32 × 768)] embeddings as input to the image transformer. The queries interact with each other through self-attention layers, and interact with frozen image features through cross-attention layers (inserted every other transformer block). The queries can additionally interact with the text through the same self-attention layers. Depending on the pre-training task, we apply different self-attention masks to control query-text interaction. The author initialize QFormer with the pre-trained weights of BERT-base</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/359.png" width="800" height="225" alt="BLIP 2 (2023) · Figure 359"></p>
<p><strong>Examples for VQA:</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/396.png" width="800" height="464" alt="BLIP 2 (2023) · Figure 396"></p>
<p>Future Work and Limitation:</p>
<ol><li>
Do not observe an improved VQA performance when providing the LLM with in-context VQA examples
</li><li>
BLIP-2’s image-to-text generation could have unsatisfactory results due to various reasons including inaccurate knowledge from the LLM, activating the incorrect reasoning path, or not having up-to-date information about new image content
</li><li>
Potential to use Modern LLM (LLaMA)
</li></ol>
<h2>FLIP (2022)</h2>
<p>FLIP stands for Fast Language-Image Pre-training, is a simple and more efficient method for training CLIP.</p>
<p>Method: randomly remove a large portion of image patches during training. This design introduces a trade-off between “how carefully we look at a sample pair” vs. “how many sample pairs we can process”. Using masking, we can:</p>
<ol><li>
see more sample pairs (i.e., more epochs) under the same wall-clock training time
</li><li>
Compare/contrast more sample pairs at each step (i.e., larger batches) under a similar memory footprint. <strong>(Recently people question FLIP accuracy is due to large batches, So they introduce a new paper A-CLIP, which keep the semantic content from the text and mask out other part) </strong>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/171.png" width="800" height="633" alt="FLIP (2022) · Figure 171"></p>
<p>Other Details</p>
<ul><li>
Contrastive Loss: InfoNCE Loss (Do not use reconstruction loss, no decoder used)
</li><li>
Image Masking: 50% (better result) , 75%
</li><li>
Text Masking: optional because text encoder is already lightweight
</li><li>
While the encoder is pre-trained on masked images, it can be directly applied on intact images without changes. To close the distribution gap caused by masking, we can set the masking ratio as 0% and continue pre-training for a small number of steps. This unmasking tuning strategy produces a more favorable accuracy/time trade-off.
</li></ul>
<h2>SAM (2023)</h2>
<p>SAM (Segment Anything Model), considered as the vision language foundation model for image segmentation that has really good generalizability with prompt.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/333.png" width="800" height="287" alt="SAM (2023) · Figure 333"></p>
<p>Contribution:</p>
<ol><li>
1 billion masks image segmentation dataset
</li><li>
An reliable data engine to generate data
<ol type="a"><li>
Stage 1: Assisted-manual
</li><li>
Stage 2: Semi-automatic
</li><li>
Stage 3: Fully-automatic (99.1% data is generated by full automatic way)
</li></ol>
</li></ol>
<p>Automatic Mask Generation Details</p>
<ol><li>
Cropping
<ol type="a"><li>
Masks were generated from a regular grid of 32×32 points on the full image and 20 additional zoomed in image crops arising from 2×2 and 4×4 partially overlapping windows using 16×16 and 8×8 regular point grids, respectively.
</li><li>
NMS threshold = 0.7
</li></ol>
</li><li>
Filtering
<ol type="a"><li>
Keep IoU threshold = 0.88
</li><li>
Keep a stable image that the prediction (i.e., the binary mask resulting from thresholding logits at 0) only if the IoU between its pair of -1 and +1 thresholded masks was equal to or greater than 95.0.
</li><li>
Removing masks that covered 95% or more of an image
</li></ol>
</li><li>
Post Processing
<ol type="a"><li>
First, an estimated 4% of masks include small, spurious components. Removed connected components with area less than 100 pixels (including removing entire masks if the largest component is below this threshold).
</li><li>
Second, another estimated 4% of masks include small, spurious holes. Filled holes with an area less than 100 pixels. Holes were identified as components of inverted masks
</li></ol>
</li></ol>
<p>Loss Function: Focal + Dice loss</p>
<p>SAM support 4 prompts:</p>
<ol><li>
Sparse Prompt:
<ol type="a"><li>
Point
</li><li>
Box
</li><li>
Text
</li></ol>
</li><li>
Dense prompt:
<ol type="a"><li>
Mask
</li></ol>
</li></ol>
<p>In fact, when a user uses a prompt, this is a binary segmentation task where the prompt object is the foreground and others (background).</p>
<p>Overall Structural</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/190.png" width="800" height="231" alt="SAM (2023) · Figure 190"></p>
<p>Image Encoder: Like ViT, has four steps:</p>
<ol><li>
Reduce image size x16, channel 3 -&gt; 768
</li><li>
Add learnable positional embedding
</li><li>
16 transformer block
<ol type="a"><li>
12 transformer ( window partition: local attention on 14 x 14 feature map)
</li><li>
4 transformer ( global attention )
</li><li>
Global attention and window attention mixed together
</li><li>
2 convolutional nets (channel 768 -&gt; 256)
</li></ol>
</li><li>
Output: 256 x 64 x 64
</li></ol>
<p>Image encoder is done by the server of Meta, while prompt encoder and decoder is done by browser or local memory</p>
<p>Prompt Encoder:</p>
<ol><li>
Sparse (Box, Text, Point): use CLIP text encoder
</li><li>
Dense (Mask): use convolutional nets + 1x1 conv to have same dimension (256)
</li></ol>
<p>Decoder</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/161.png" width="800" height="282" alt="SAM (2023) · Figure 161"></p>
<p>Decoder:</p>
<ol><li>
Output tokens (three token concatenation):
<ol type="a"><li>
IoU Token (check IoU reliability): calculate IoU through MSE
</li><li>
Mask Token (predict outcome mask): focal loss + dice loss (20: 1) ratio
</li><li>
Prompt token
</li></ol>
</li><li>
Image embedding need to concat with mask embedding
</li><li>
Image embedding + positional embedding + prompt token as an input to a two layer transformer. In order to keep positional information, for every attention: 1) tokens add initial tokens, image embedding + positional encoding + layer norm
</li><li>
After transformer block, image embedding up-sampling (transpose conv) to 4x
</li><li>
Mask token + MLP x 3: predict mask
</li><li>
IoU token: predict IoU
</li></ol>
<p>Code: <a href="https://github.com/facebookresearch/segment-anything">Segment Anything — official implementation</a></p>
<h2>LLaVA (2023)</h2>
<p>LLaVA stands for Large Language and Vision Assistant, uses machine-generated instruction-following data and has improved zero-shot capabilities on new tasks in the language domain, but the idea is less explored in the multimodal field.</p>
<p>First model to utilize Visual Instruction Tuning in an end-to-end formulation.</p>
<p>Contribution:</p>
<ol><li>
<strong>Multimodal Instruct Data</strong>:  Present the first attempt to use language-only GPT-4 to generate multimodal language-image instruction-following data.
</li><li>
<strong>LLaVA Model</strong>: Introduce LLaVA (Large Language-and-Vision Assistant), an end-to-end trained large multimodal model that connects a vision encoder and LLM for general-purpose visual and language understanding.
</li><li>
<strong>Performance</strong>: Our early experiments show that LLaVA demonstrates impressive multimodel chat abilities, sometimes exhibiting the behaviors of multimodal GPT-4 on unseen images/instructions, and yields a 85.1% relative score compared with GPT-4 on a synthetic multimodal instruction-following dataset. When fine-tuned on Science QA, the synergy of LLaVA and GPT-4 achieves a new state-of-the-art accuracy of 92.53%.
</li><li>
<strong>Open-source</strong>: Make GPT-4 generated visual instruction tuning data, our model and code base publicly available.
</li></ol>
<p>Based on the COCO dataset, they interact with language-only GPT-4, and collect 158K unique language-image instruction-following samples in total, including 58K in conversations, 23K in detailed description, and 77k in complex reasoning, respectively.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/392.png" width="800" height="270" alt="LLaVA (2023) · Figure 392"></p>
<p>GPT4 Data creation:</p>
<p>First manually design a few examples. They are the only human annotations we have during data collection, and are used as seed examples in in-context-learning to query GPT-4</p>
<p>We collect 158K unique language-image instruction-following samples in total, including 58K in conversations, 23K in detailed description, and 77k in complex reasoning, respectively.</p>
<p>LLaVa connects pre-trained CLIP ViT-L/14 visual encoder and large language model Vicuna, using a simple projection matrix. Two-stage instruction-tuning procedure:</p>
<ul><li>
Stage 1: Pre-training for Feature Alignment. Only the projection matrix is updated, based on a subset of CC3M.
<ul><li>
Use <a href="https://huggingface.co/datasets/liuhaotian/LLaVA-Pretrain">dataset</a>: use BLIP synthetic dataset to answer the content information
</li></ul>
</li><li>
Stage 2: Fine-tuning End-to-End. Both the projection matrix and LLM are updated for two different use scenarios:
<ul><li>
Visual Chat: LLaVA is fine-tuned on the generated multimodal instruction-following data for daily user-oriented applications.
</li><li>
Science QA: LLaVA is fine-tuned on this multimodal reasonsing dataset for the science domain.
</li></ul>
</li></ul>
<h2>CLIP in Medical Image Survey (2023)</h2>
<h2>VLM for Medical RG and VQA Survey (2024)</h2>
<h2>A Comprehensive Benchmark for medical VLM (2024)</h2>
<ol><li>
Trustfulness:
<ol type="a"><li>
Factuality hallucination
</li><li>
For uncertainty: over confident
</li></ol>
</li><li>
Fairness:
<ol type="a"><li>
Demographic group: age, sex, race
</li></ol>
</li><li>
Safety:
<ol type="a"><li>
Jailbreaking
</li><li>
Toxicity
</li><li>
Over-cautiousness
</li></ol>
</li><li>
Privacy:
<ol type="a"><li>
Leak private information that includes the input prompt
</li></ol>
</li><li>
Robustness:
<ol type="a"><li>
Input-level data shift: Corrupt training data
</li><li>
Semantic-level data shift: use different modalities
</li></ol>
</li></ol>
<h2>InternVL (2024)</h2>
<h2>BiomedParse (2024)</h2>
<nav class="study-links"><a href="#notes/deep-learning/nlp/nlp.md">← NLP</a><a href="#notes/deep-learning/graph-neural-network/graph-neural-network.md">Graph-Neural Network →</a></nav>
</section>
