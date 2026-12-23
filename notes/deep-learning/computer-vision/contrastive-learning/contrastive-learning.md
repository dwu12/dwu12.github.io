<section class="study-note">
<h1>Contrastive Learning</h1>
<p><strong>Contrastive learning</strong> is a self-supervised learning approach to learning that focuses on extracting meaningful representations by contrasting positive and negative pairs of instances. It leverages the assumption that similar instances should be closer together in a learned embedding space, while dissimilar instances should be farther apart</p>
<p>Contrastive learning focuses more on learning the common feature within similar objects and trying to distinguish dissimilar instances. For example, if there are three images: people A, people B and dog. Contrastive learning does not need to know what those images represent. It only needs to know people A and people B are similar and they are different from image dogs.</p>
<p>Important: this similarity is based on image features (from CNN or transformer) not the raw images. We want the feature in the embedding space to be close to each other if they are similar and apart from each other if they are dissimilar</p>
<p>Although contrastive learning is unsupervised learning, meaning that we don’t need labels for that. However, the model still needs to know which images are similar and which images are not similar. This require some smart pretext task defined by human, For example:</p>
<ol><li>
Instance Discrimination
</li><li>
CPC
</li><li>
CMC
</li><li>
Image shuffling
</li></ol>
<h2>InstDisc (2018)</h2>
<p>InstDisc stands for instance discrimination, the basic idea is only images augmented by the same image are considered as positive and all the other images are negative. Therefore, each image is its own class. For ImageNet this is 12 million classes not 1000 classes.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/177.png" width="800" height="327" alt="InstDisc (2018) · Figure 177"></p>
<p>The steps for Instance discrimination is:</p>
<ol><li>
Randomly select an image x and make transformations (this could be random crop or data augmentation) to get x_1, x_2. Then x_1 is called anchor and x_2 is called positive sample. Since both x_1 and x_2 are transformed by x, although they may look different, the semantic information should be changed. All other images are negative.
</li><li>
Since we have positive and negative, x_1 will go to an encoder E_1 and x_2 and other negative sample will go to another encoder E_2, this could be a same encoder, if the encoder is different, at least they should be similar so that the comparison is meaningful.
</li><li>
Contrastive Learning is to make the feature between anchor and positive sample to be close and feature between anchor and negative sample to be far apart.
</li></ol>
<p>For the ImageNet dataset, since ImageNet contains 1,280,000 images, that means the memory bank needs 1,280,000 rows records. So in instance discrimination, the dimension is 128 because higher dimensions would have more storing issues.</p>
<p>The batch size =256, so each batch will contain 256 positive samples and 4096 negative samples. For Inference, after training a model, a new feature will be derived from a new image using that model. A similarity score will be calculated from all the memory bank features. The KNN algorithm will be performed to find the k similar images, the label is the majority voting.</p>
<h2>CPC (2018)</h2>
<p>Previously we covered instance discrimination as the pretext task. CPC (contrastive predictive coding) is a generative pretext task. The input could be a sequence, patches of an image, words, video or audio.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/169.png" width="800" height="404" alt="CPC (2018) · Figure 169"></p>
<p>For an input sequence x, if the current time is t. After the encoder G_enc, we will have a new feature Ct. If the Ct is good enough, then it is possible to predict the future time Z_{t+i}.</p>
<p>The positive sample is the future feature generated from the encoder with future input. The negative sample is the feature generated from the same encoder with any time within t.</p>
<h2>CPC v2 (2020)</h2>
<ol><li>
Use larger model
</li><li>
Use larger Image patches
</li><li>
Use more modality
</li><li>
Change Batch Norm to Layer Norm
</li><li>
Use more data augmentation
</li></ol>
<p>Increase 40% accuracy to 70% accuracy</p>
<h2>CMC (2019)</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/421.png" width="704" height="594" alt="CMC (2019) · Figure 421"></p>
<p>CMC stands for contrastive multiview coding, the idea is that different views of the same objects can be treated as a positive sample. This is intuitive like a human being. A dog can be seen, heard and felt. Therefore, the author think that:</p>
<ol><li>
A powerful feature representation should have view invariant.
</li><li>
The purpose of CMC is to use all different views and information.
</li></ol>
<p>CMC is trained with the NYU RGBD dataset, for each image there are 4 different views. CMC provided that multi-view and multi-modality is workable. I think this gives a great fundamental support for CLIP.</p>
<p>However CMC also has its limitation:</p>
<ol><li>
Different views / modality may need different encoders. The complexity is quite high.
</li><li>
In CLIP, text encoder is BERT and Image encoder is ResNet or ViT
</li></ol>
<p>Since Transformer can deal with both text and image. Using a transformer to multi-modal would have huge potential. In fact, this is the trend for 2023 and possibly 2024.</p>
<h2>InvaSpread (2019)</h2>
<p>InvaSpread stands for invariant and spreading, is an end-to-end model without memory bank, usually be considered as the former for SimCLR.</p>
<p>Basically, all the positive samples are from the same mini-batch. For an image x, the positive sample is the image (x_1) through data augmentation. The negative samples are all samples in the mini-batch but (x, x_1). Notice this is not the same on Instance Discrimination that uses all the data as negative samples.</p>
<p><strong>The reason why InvaSpread is not working: </strong></p>
<ol><li>
No MLP projector proposed by SimCLR
</li><li>
Data augmentation is small
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/306.png" width="800" height="310" alt="InvaSpread (2019) · Figure 306"></p>
<p>Similar images through the encoder should have similar feature representation (Invariant)</p>
<p>Dissimilar images through the encoder should have different feature representation (Spreading)</p>
<p>The batch size is set to be 256. After data augmentation, there are another 256 images. So each batch will contains 256 positive pairs and (256-1) * 2 negative pairs</p>
<h2>MoCo V1 (2020)</h2>
<p>Moco stands for Momentum Contrast for Unsupervised learning. They summarized that all the previous contrastive learning could be seen as a <strong>dynamic dictionary look-up</strong>. And MoCo can outperform supervised pre-training in many computer vision downstream tasks.</p>
<ol><li>
Why contrastive learning can be treated as a dynamic dictionary look-up
</li></ol>
<p>The keys (tokens) in the dictionary are sampled from data (images or patches) and are represented by an encoder network. The basic idea is that: An encoded “query” should be similar to its matching key and dissimilar to others. MoCo states that in order to learn great visual representations. <strong>The dictionary should be large and consistent.</strong></p>
<p>MoCo considers that the reason why unsupervised learning didn’t do well is because: Language is discrete, so that it is easier to make a model while images are continuous, so that is hard. The same idea is confirmed by MAE.</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/490.png" width="800" height="78" alt="MoCo V1 (2020) · Figure 490">
<ol><li>
What is Momentum
</li></ol>
<p>Momentum can be considered: The current output is dependent on previous step output and the current state. If m is large, then the current output depends more on the previous step. If m is small, the current output depends more on the current state.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/317.png" width="670" height="668" alt="MoCo V1 (2020) · Figure 317"></p>
<ol><li>
How to consider Large and Consistent?
</li></ol>
<p>Intuitively, a larger dictionary may better sample the underlying continuous, high dimensional visual space, while the keys in the dictionary should be represented by the same or similar encoder so that their comparisons to the query are consistent. If we directly copy the encoder to the key’s encoder, then many features will be generated by different encoders so that they are not consistent. The approach MoCo is trying to do:</p>
<ol><li>
Use queue data structure, since queue is first in first out, the dictionary could be decoupled with the mini-batch
</li><li>
Use momentum with a large m, like Figure 1. MoCo only has one encoder, in order to make the key encoder to be consistent, a large m will return a slowly progressing key encoder so that the encoder for each batch is consistent
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/536.png" width="544" height="76" alt="MoCo V1 (2020) · Figure 536">
<p>The loss function for MoCo is InfoNCE (Noise Contrastive Estimation)</p>
<p>If you see the formula closely, this just looks like a cross-entropy loss (in fact, the original pytorch code is written directly from cross-entropy) . For cross-entropy loss, the k is the number of classes, where here the k was supposed to be the number of negative samples. Since the number of negative samples is quite small. Here we consider K as two categories: positive and negative. Therefore, this could be a binary cross-entropy. Since we cannot process the whole data, instead, we can only calculate through a batch, that is why it is called “Estimation”</p>
<p>A second important note for InfoNCE is the temperature variable t. This idea is quite similar to knowledge distillation:</p>
<ul><li>
When t is large: the distribution will be more flatten, so all the negative samples are treat as the same
</li><li>
When t is small: the distribution will be more peak, so the model will focus only on the hard negative samples
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/339.png" width="800" height="296" alt="MoCo V1 (2020) · Figure 339"></p>
<p>Here MoCo summarized three different contrastive learning approaches:</p>
<ol><li>
<strong>End-to-End:</strong> The encoders for computing the query and key representations are updated end-to-end by back-propagation (the two encoders can be different)
<ol type="a"><li>
SimCLR is an end-to-end solution, since Google has TPU, they use 8192 batch size, the limitation is that the dictionary is the same as the batch size, if the batch size is not enough, the performance will be tiny
</li></ol>
</li><li>
<strong>Memory Bank:</strong> The key representations are sampled from memory bank
<ol type="a"><li>
InstDisc uses memory bank, since the encoder update every fast, the features inside the memory bank is not consistent
</li></ol>
</li><li>
<strong>MoCo: </strong>1) use queue to solve memory bank size issue by decoupling this from the mini-batch. 2) use momentum to slowly update the encoder to keys so that consistent
</li></ol>
<p><strong>MoCo: only need to 53 hours to train 200 epoch (batch size = 256, GPU memory = 5.3) </strong></p>
<p><strong>on 8 V100 16G GPUs</strong></p>
<p>Pseudo Code:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/024.png" width="702" height="860" alt="MoCo V1 (2020) · Figure 24"></p>
<h2>SimCLR V1 (2020)</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/347.png" width="678" height="658" alt="SimCLR V1 (2020) · Figure 347"></p>
<p>SimCLR: stands for simple framework for contrastive learning of visual representation. The idea is very simple. That's why nowadays people use SimCLR as an example for contrastive learning.</p>
<p>The steps are sample:</p>
<ol><li>
For any image x in a batch size N
</li><li>
Do first data augmentation from T1, put it into encoder (after the encoder, for example ResNet, the dimension could be 2048) , and then a projector (The dimension is 128)
</li><li>
Do second data augmentation from T2 put it into encoder (2048 dim) and then a projector (128 )
</li><li>
The contrastive loss will be provided
</li></ol>
<p>The projectors is a MLP layer (MLP + ReLU) , only used for training, when</p>
<p><strong>More details from the paper: </strong></p>
<p>We randomly sample a minibatch of <strong>N</strong> examples and define the contrastive prediction task on pairs of augmented examples derived from the minibatch, resulting in <strong>2N data points</strong>. We do not sample negative examples explicitly. Instead, given a positive pair, we treat the other<strong> </strong></p>
<p><strong>2(N − 1)</strong> augmented examples within a mini batch as negative examples.</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/466.png" width="636" height="96" alt="SimCLR V1 (2020) · Figure 466">
<p>The loss function for SimCLR is</p>
<p>Here the similarity score is cosine similarity. The temperature t is the same for MoCo.</p>
<p>Compared to InvaSpread, the most innovative point</p>
<ol><li>
is to add a projector into the image encoder. This simple projector can increase 10% accuracy on ImageNet.
</li><li>
Use more advanced data augmentation technique
</li><li>
Use large batch size (256 -&gt; 8192)
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/289.png" width="800" height="403" alt="SimCLR V1 (2020) · Figure 289"></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/494.png" width="706" height="596" alt="SimCLR V1 (2020) · Figure 494">
<p>They tried 10 different data augmentation and found that<strong> random crop</strong> and <strong>random color distortion</strong> is the best combination</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/558.png" width="676" height="408" alt="SimCLR V1 (2020) · Figure 558">
<p>Another Interesting finding is that using a <strong>Non-linear projector</strong> will give you more accurate Top1 accuracy but the dimension is not quite important. Therefore, they chose 128 as the dimension</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/549.png" width="684" height="836" alt="SimCLR V1 (2020) · Figure 549">
<p>Code: <a href="https://github.com/google-research/simclr">SimCLR — authors’ implementation</a></p>
<h2>MoCo V2 (2020)</h2>
<p>Since SimCLR v1 proposed some optimization that are really useful for example:</p>
<ol><li>
MLP projection head
</li><li>
More data augmentation
</li></ol>
<p>MoCo v2 use this and make two more changes:</p>
<ol><li>
Add projection head (same as SimCLR V1)<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/566.png" width="696" height="618" alt="MoCo V2 (2020) · Figure 566">
</li><li>
More data augmentation (same as SimCLR V1)
</li><li>
<strong>Use cosine learning rate schedule when training </strong>
</li><li>
<strong>Epoch from 200 -&gt; 800</strong>
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/559.png" width="660" height="396" alt="MoCo V2 (2020) · Figure 559">
<p>As we can see:</p>
<ul><li>
Simply adding a MLP projector will increase 6% accuracy.
</li><li>
For 200 epochs, MoCo V2 has better performance than SimCLR
</li><li>
For 800 epochs, MoCo V2 is 2% better than SimCLR that trains 1000 epochs. This means that MoCo v2 utilizes data more efficiently.
</li><li>
Training 200 epochs only need 53 hours on 8 V100 16G GPUs
</li></ul>
<h2>SimCLR V2 (2020)</h2>
<p>SimCLR V2 (Big Self-Supervised Models are Strong semi-supervised learners). The idea is directly coming from the title. The author proposed a new idea to train from a small amount of labeled data and large amounts of unlabeled data (Unsupervised learning: has to be a big model and fine tuning)</p>
<p>Steps:</p>
<ol><li>
Pretrain: do unsupervised learning on unlabeled data (SimCLR contrastive learning), a Big ResNet model (model size is very important) to learn visual presentation
</li><li>
Fine-tune: Fine-tune data on small amount of labeled data
</li><li>
Distill: After fine-tuning, the model will be a teacher model. This will generate pseudo labels on the unlabeled dataset (like noisy student methods). A student model will be trained based on the pseudo model. (Distill will use KL divergent)
</li></ol>
<p>Finding:</p>
<ol><li>
Using model distillation can give you a small network that has even better accuracy without additional complexity
</li><li>
Only use 1% and 10% labeled data to achieve 73.9% and 77.5% TOP-1 Accuracy on ImageNet with ResNet50
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/375.png" width="800" height="428" alt="SimCLR V2 (2020) · Figure 375"></p>
<p>Compared to SimCLR V1:</p>
<ol><li>
Bigger model: from ResNet50 to ResNet152 + SK net
</li><li>
Add one more layer for projection head ( from 1 to 2)
</li><li>
Use momentum encoder from MoCo, but only increase 1%. This is because SimCLR uses a big enough batch size. Therefore, the consistent issue is pretty good already
</li><li>
When fine tuning, keep the first layer of the projection head instead of removing them
</li></ol>
<h2>BYOL (2020)</h2>
<p>BYOL Stands for Bootstrap Your Own Latent. Unlike all the other contrastive learning. BYOL doesn’t have negative pairs. That means, BYOL wants all the positive pairs to be as close as possible. However, there is a huge potential shortcut:</p>
<ol><li>
If the model always outputs the same result, it guarantees that the positive pairs will be close
</li><li>
This is called mode collapse
</li></ol>
<p>This seems like a really big problem. Let’s see how BYOL works</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/008.png" width="800" height="364" alt="BYOL (2020) · Figure 8"></p>
<p>BYOL contains two projection heads (projector + predictor). It is trying to use the predictor to predict the output of the encoder.</p>
<ul><li>
The bottom encoder uses dynamic momentum update like MoCo.
</li><li>
Same Encoder like SimCLR (if both encoders are ResNet50, the output dim is 2048)
</li><li>
Projector head also uses MLP structural and reduce the dim to 256
</li><li>
Since BYOL is a prediction task, so the MSELoss is used
</li></ul>
<p>For inference, only the encoder layer is used.</p>
<p>BYOL has 74.3% Top-1 Accuracy, and there are several reasons why BYOL works.</p>
<ol><li>
Batch Norm (Batch Norm is quite important in projection head, many test shows that without batch norm, the model cannot learn. Since batch norm calculates the running mean and running variance. To some extension, the model already see the data, so there is data leakage, MoCo v2 use shuffle BN to prevent this) -&gt; However, this is not true
</li><li>
BYOL thinks that BN can help model training robustly. However a good initialization is the key point. Use group norm + weight standardization can even work without BN (74.1% Accuracy) - compared to original 74.3%
</li><li>
BYOL is quite good at classification but not detection and segmentation
</li></ol>
<h2>SwAV (2020)</h2>
<p>SwAV (unsupervised learning of Visual Features by Contrasting Cluster Assignments). SwAV stands for swap assignment view. The basic idea is that the different views from the same image can predict each other (This is quite similar to CMC). However, SwAV adds a cluster center to the contrastive learning that switches the matching problem into a prediction problem.</p>
<p>Idea:</p>
<ol><li>
Directly comparing all the encoding representation from images is a huge burden for computing resources because each image is its own class. Can we use some inductive bias to do approximation (Comparison with something more concise and meaningful)
<ol type="a"><li>
For ImageNet (1,280,000) images can be clustering into 3000 cluster center
</li><li>
The idea is quite simple because cluster is quite similar to contrastive learning that similar object should be in the same cluster while dissimilar objects should be in different custer, another reason is that the author previous published deep cluster (an unsupervised learning for clustering)
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/239.png" width="800" height="250" alt="SwAV (2020) · Figure 239"></p>
<p>Step for SwAV:</p>
<ol><li>
For image x in the batch, try two different data augmentation, get x1, x2
</li><li>
Both x1, x2 in encoder to get z1 and z2 (dim N x d)
</li><li>
For each K cluster center prototypes (dim K x d). Calculate the similarity for z1 and z2, get q1 and q2 (dim K x N)
<ol type="a"><li>
Sample in the same cluster will have a similarity score 1
</li><li>
Sample in different clusters will have a similarity score 0
</li><li>
Use soft label
</li></ol>
</li></ol>
<p>In theory, different views from the same image should be able to predict each other. That means, z1 dot product c should be able to predict q2 and z2 dot product c should be able to predict q1. Therefore the loss is symmetric:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/476.png" width="460" height="104" alt="SwAV (2020) · Figure 476"><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/522.png" width="382" height="82" alt="SwAV (2020) · Figure 522"><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/553.png" width="458" height="74" alt="SwAV (2020) · Figure 553">
<p>Benefit for cluster center:</p>
<ol><li>
Reduce computing complexity. Since only 3000 cluster center less comparison
</li><li>
It is reasonable to do clustering since some images are supposed to be similar together
</li></ol>
<p>Other technical details:</p>
<ol><li>
Multi-crop: Previous working is first resize to 256 x 256 then random crop to 224 x 224
</li><li>
A image:
<ol type="a"><li>
Two 160 x 160 crops (learn global information)
</li><li>
Four 96 x 96 crops    (learn local information)
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/086.png" width="800" height="487" alt="SwAV (2020) · Figure 86"></p>
<p>The above results use batch size = 4096 and 800 epoch, which is +4.2% higher than MoCo v2 and -1.2% than supervised learning</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/357.png" width="800" height="964" alt="SwAV (2020) · Figure 357"></p>
<h2>SimSam (2020)</h2>
<p>SimSam stands for Simple Siameses Network. After BYOL gets published, there are so many analytic works for contrastive learning. People are trying to find which tricks are more important:</p>
<ol><li>
Projection head
</li><li>
More data augmentation
</li><li>
Momentum encoder
</li><li>
Large batchsize
</li></ol>
<p>SimSiam has a really simple architecture: <strong>without negative sample pairs like (BYOL), large batch size and momentum encoder    </strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/062.png" width="670" height="520" alt="SimSam (2020) · Figure 62"></p>
<p>Steps:</p>
<ol><li>
Image x went through two augmentation to get x1 and x2
</li><li>
x1 and x2 go to siamese encoder network (share the same weight) to get z1 and z2
</li><li>
z1 and z2 go to projectors to get p1 and p2
</li><li>
Symmetric MSE loss is done by (p1 predict z2 and p2 predict z1)
</li></ol>
<p>They found that the reason why SimSiam works is because of the <strong>stop-gradient</strong>.</p>
<ul><li>
Batch size = 256
</li><li>
Remove BN simsiam can still learn but the accuracy is bad (34.6%). Adding BN to the hidden layer of backbone can increase the accuracy to 67.4%. Add BN to MLP layer can increase to 68.1%
</li><li>
Adding Batch norm to the projector is not good. The model is not stable when training.
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/332.png" width="684" height="740" alt="SimSam (2020) · Figure 332"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/325.png" width="714" height="506" alt="SimSam (2020) · Figure 325"></p>
<p>Code: <a href="https://github.com/facebookresearch/simsiam">SimSiam — official implementation</a></p>
<h2>MoCo V3 (2021)</h2>
<p>Since 2021, Vision transformer and BERT / GPT has made great progress. Transformer for vision is now the most popular test. However, people found that using ViT as a backbone to train a model is very unstable. The author find an easy approach to solve this issue:  Freezing the patch embedding layer</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/391.png" width="696" height="610" alt="MoCo V3 (2021) · Figure 391"></p>
<p>The whole architecture is the combination of MoCo v2 and SimSiam, because it contains a momentum encoder, projection head and predictor and also symmetric loss.</p>
<p>How to freeze patch-embedding works:</p>
<ol><li>
Initialize weights for patch embedding layer
</li><li>
No more update
</li></ol>
<h2>DINO V1 V2 (2021, 2023)</h2>
<p>DINO stands for self-distillation with no labels. It is another self-supervised learning that uses Vision Transformer. But the author uses one more trick to make ViT more stable: Centering</p>
<p>The motivation of DINO is that:</p>
<ol><li>
Although ViT can have comparable results like traditional CNN. The advantage is not remarkable. Compared to CNN, ViT needs more computing resources and data, but the features don’t have much outperforming uniqueness.
</li></ol>
<p>DINO found that through self-supervised learning. ViT features now have some unique features. If we extract the attention map. Those attention maps catch the pixel level of the image, this is almost doing segmentation for you!</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/290.png" width="800" height="289" alt="DINO V1 V2 (2021, 2023) · Figure 290"></p>
<p>DINO only uses a small ViT backbone (ViT-S / 8). The ViT feature + KNN can have a really good TOP-1 accuracy (78.3%) on ImageNet, higher than the previous self-supervised learning. This method requires no MLP projector or even fine-tuning. Directly use the ViT features to do KNN)</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/521.png" width="720" height="604" alt="DINO V1 V2 (2021, 2023) · Figure 521">
<p>They also found those tricks are helpful:</p>
<ol><li>
Momentum encoder
</li><li>
Data augmentation
</li><li>
Multi-Crop
</li><li>
And small ViT patches (although need more computing resources)
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/344.png" width="714" height="794" alt="DINO V1 V2 (2021, 2023) · Figure 344"></p>
<nav class="study-links"><a href="#notes/deep-learning/computer-vision/video-understanding/video-understanding.md">← Video Understanding</a><a href="#notes/deep-learning/computer-vision/transformer/transformer.md">Transformer →</a></nav>
</section>
