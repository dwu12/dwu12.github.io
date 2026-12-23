<section class="study-note">
<h1>Natural Language Processing</h1>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/080.png" width="800" height="419" alt="Natural Language Processing · Figure 80"></p>
<ol><li>
Use greedy algorithms is more likely to have repeated words, here is the solution
<ol type="a"><li>
Random (weighted) sampling: select a token using a random-weighted strategy across the probabilities of all tokens (However, the output may be too creative to make sense)
</li><li>
Top K: select an output from the top-k results after applying random-weighted strategy using the probabilities
</li><li>
Top P: select an output using the random-weighted strategy with the top-ranked consecutive results by probability and with a cumulative probability &lt;= p
</li><li>
Temperature: temperature setting that in the Softmax
<ol type="i"><li>
Higher the temperature, higher the randomness
</li><li>
Lower the temperature, lower the randomness
</li></ol>
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/336.png" width="800" height="365" alt="Natural Language Processing · Figure 336"></p>
<p>Prompt engineering: zero-shot, one-shot and few-shot is always the first step for you to understand the large language model</p>
<ol><li>
Normally above 5 shots, you won’t give many gains from that
</li></ol>
<p>FP32 sometime is too expensive, try BFLOAT16 instead (pre-trained by FLAN T5)</p>
<p>Chinchilla paper shows that:</p>
<ol><li>
Very large models may be over-parameterized and under-trained
</li><li>
Smaller models trains on more data could perform as well as large models
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/051.png" width="800" height="368" alt="Natural Language Processing · Figure 51"></p>
<h2>Data &amp; Model in Parallel</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/201.png" width="800" height="382" alt="Data &amp; Model in Parallel · Figure 201"></p>
<p>Current Large Language Model has some challenges:</p>
<ol><li>
When the model has too many parameters, the model may not be able to fit into a single GPU
</li><li>
You are forced to use a small batch size because a bigger batch size leads to an Out Of Memory error on CUDA.
</li><li>
The model may take years to train because the dataset is huge.
</li></ol>
<p>For above challenging, we need to consider horizontal scaling and vertical scaling</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/077.png" width="800" height="410" alt="Data &amp; Model in Parallel · Figure 77"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/003.png" width="800" height="395" alt="Data &amp; Model in Parallel · Figure 3"></p>
<p>Distributed Data Parallel works in the following way:</p>
<ol><li>
At the beginning of the training, the model’s weights are initialized on one node and sent to all the other nodes (Broadcast)
</li><li>
Each node trains the same model (with the same initial weights) on a subset of the dataset.
</li><li>
Every few batches, the gradients of each node are accumulated on one node (summed up), and then sent back to all the other nodes (All-Reduce).
</li><li>
Each node updates the parameters of its local model with the gradients received using its own optimizer.
</li><li>
5. Go back to step 2
</li></ol>
<p>Other techniques including:</p>
<ul><li>
Fully Sharded Data Parallel (FSDP), motivated by the “ZeRO” paper - zero data overlap between GPUs
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/256.png" width="800" height="446" alt="Data &amp; Model in Parallel · Figure 256"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/402.png" width="800" height="398" alt="Data &amp; Model in Parallel · Figure 402"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/297.png" width="800" height="396" alt="Data &amp; Model in Parallel · Figure 297"></p>
<p>Encoder Only Mode (mask language modeling MLM)l:</p>
<ol><li>
Sentiment Analysis
</li><li>
Named Entity Recognition
</li><li>
Word Classification
</li></ol>
<p>Examples:</p>
<ol><li>
BERT
</li><li>
RoBERTa
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/335.png" width="800" height="400" alt="Data &amp; Model in Parallel · Figure 335"></p>
<p>Autoregressive Models (Decode only, causal language modeling CLM):</p>
<ol><li>
Text Generation
</li><li>
Other emergent behavior depends on the model size
</li></ol>
<p>Examples:</p>
<ol><li>
GPT
</li><li>
BLOOM
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/367.png" width="800" height="374" alt="Data &amp; Model in Parallel · Figure 367"></p>
<p>Sequence-to-Sequence models (encoder-decoder, span corruption):</p>
<ol><li>
Translation
</li><li>
Text summarization
</li><li>
Question answering
</li></ol>
<p>Examples:</p>
<ol><li>
T5
</li><li>
BART
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/079.png" width="800" height="399" alt="Data &amp; Model in Parallel · Figure 79"></p>
<h2>Attention Is All You Need (2017)</h2>
<p>The foundation model for current deep learning (Not only for Language model but also for Video, Audio, Computer Vision). Originally mainly for machine translation, use <strong>only attention mechanisms without recurrence and convolutions.</strong></p>
<p>Transformer has three major contribution:</p>
<ol><li>
Parallelizable ( RNN cannot be parallelizable ) a
</li><li>
Reduce time to train
</li><li>
Generalizable to other tasks (Images, Audio, Video)
</li></ol>
<p>Ensures global dependencies through attention. Transformer is also an encoder-decoder architecture that uses auto-regression to output results.</p>
<p>Encoder contains two sublayers:</p>
<ol><li>
Multi-head self-attention mechanism
</li><li>
Simple position wise fully connected feed-forward network (MLP Layer)
</li></ol>
<p>Decoder contains three sublayers:</p>
<ol><li>
Masked multi-head self-attention mechanism
<ol type="a"><li>
Why mask?
<ol type="i"><li>
Because decoder is auto-regression and attention mechanism will see the global information, we need mask for the information leakage
</li></ol>
</li></ol>
</li><li>
Multi-head cross-attention mechanism
</li><li>
Simple position wise fully connected feed-forward network (MLP Layer)
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/207.png" width="800" height="1127" alt="Attention Is All You Need (2017) · Figure 207"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/430.png" width="800" height="469" alt="Attention Is All You Need (2017) · Figure 430"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/001.png" width="506" height="88" alt="Attention Is All You Need (2017) · Figure 1"></p>
<p>Why scaling factor with square root (d_k) ?</p>
<ol><li>
While for small values of d_k (query and keys dimension, default 512), additive attention will have similar results than scaled dot product attention. For large values of d_k, the dot products grow large in magnitude, pushing the softmax function into regions where it has extremely small gradients.
</li></ol>
<p>Why multi-head attention?</p>
<ol><li>
It would be beneficial to linearly project the queries, keys and values h times with different, learned linear projections to d_q, d_k and d_v dimension respectively. And learn the projection result under different situations.
</li></ol>
<p>Why layer normalization?</p>
<ol><li>
Batch normalization is doing the normalization on feature dimension, when the inference sequence is longer than the training samples, it would be hard to do the prediction
</li><li>
Layer normalization is doing the normalization on batch dimension, the reason to do this is because the sequence length is different.
</li></ol>
<p>Why are Embeddings and Softmax divided by square root d_model?</p>
<ol><li>
Because positional encoding uses sin and cos functions which are between (-1, 1). In order to add this to embeddings, we need both word embeddings and positional embeddings of similar scale. That's why we multiply those weight by square root d_model
</li></ol>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/Transformer/Transformer.ipynb">Transformer</a></p>
<h2>BERT (2018)</h2>
<p>BERT is the pre-training of Deep Bidirectional Transformers which is the first large language model that makes work. BERT is basically the combination of ELMo and GPT. Where ELMo uses bi-directional RNN structure and GPT uses unidirectional transformer structure (known words from left and predicted words on right).</p>
<p>More about ELMo and GPT, ELMo uses the bidirectional LSTM hidden state as the additional information, it needs task-specific architecture. GPT is task free but only uses information from left to predict right. It loses the ability to see both directions. So BERT combines them all.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/414.png" width="800" height="340" alt="BERT (2018) · Figure 414"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/144.png" width="800" height="263" alt="BERT (2018) · Figure 144"></p>
<p>BERT is trained with:</p>
<ol><li>
MLM: Mask language Model
<ol type="a"><li>
A random sample of the tokens in the input sequence is selected and replaced with the special token [MASK]
</li><li>
Cross-entropy loss on predicting the mask tokens
</li><li>
Uniformly selects 15% of the input tokens for possible replacement
<ol type="i"><li>
80% of them are replace with [MASK]
</li><li>
10% of them No changes
</li><li>
10% are replaced by a randomly selected vocabulary token
</li></ol>
</li></ol>
</li><li>
NSP: Next sentence prediction
<ol type="a"><li>
Predict whether two segments follow each other in the original text
</li><li>
Binary classification loss
</li></ol>
</li></ol>
<p>Examples: [CLS], x_1, .. x_n, [SEP], y_1, … y_m, [EOS], where m + n &lt; T (maximum sequence length)</p>
<p>BERT uses WordPiece embedding where for low frequency words, it will cut the word into more frequent tokens.</p>
<p>Pros:</p>
<ol><li>
Good at classification tasks: sentiment analysis
</li></ol>
<p>Cons:</p>
<ol><li>
Not quite good for generative model like machine translation
</li></ol>
<p>Code: <a href="https://github.com/google-research/bert">BERT — official implementation</a></p>
<h2>RoBERTa (2019)</h2>
<p>Stands for <strong>R</strong>obustly <strong>o</strong>ptimized <strong>BERT A</strong>pproach. No more architecture changes. They found BERT is significantly under training and proposed a new modification that can match and exceed some post-BERT models.</p>
<p>Modification of Design choice and training strategy:</p>
<ol><li>
Training the model longer, with bigger batches over more data
<ol type="a"><li>
Training on large batch with small steps helps
</li></ol>
</li><li>
Removing the next sentence prediction objective
<ol type="a"><li>
Original Bert pretraining procedure observes two concatenated document segments which are either sampled continuously form the same document (with p = 0.5) or from distinct documents
</li><li>
Removing NSP loss matches or slightly improves downstream task performance. Restricting sequences to come from a single document will slightly better than packing sequences from multiple documents
</li></ol>
</li><li>
Training on longer sequences
</li><li>
Dynamically changing the masking pattern applied to the training data
<ol type="a"><li>
Original BERT implementation performed masking once during data preprocessing (<strong>STATIC</strong> mask), in order to avoiding using the same mask for each training instance in every epoch, training data was duplicated 10 times so that each sequence is masked in 10 different ways over the 40 epochs of training
</li><li>
Generate the masking pattern every time we feed a sequence to the model
</li></ol>
</li><li>
Use a new dataset CC-NEWs
</li><li>
Large Byte-Pair Encoding (BPE)
<ol type="a"><li>
A hybrid between character and word level representations that allows handling the large vocabularies common in natural language corpora, instead of full words, BPE relies on subwords units.
</li><li>
Original BERT use 30K vocab size but RoBERTa use 50K
</li></ol>
</li></ol>
<h2>GPT / GPT 2(2018, 2019)</h2>
<p>For more information please refer to the original paper and <a href="https://songhuiming.github.io/pages/2023/05/28/gpt-1-gpt-2-gpt-3-instructgpt-chatgpt-and-gpt-4-summary/">here</a>:</p>
<p>Problems with language model:</p>
<ol><li>
Don’t have large supervised learning dataset like ImageNet
</li><li>
Model trained by different tasks, so the model will not be generalizable
</li></ol>
<p>GPT uses an unsupervised learning method to pre-trained models that can learn the text representation from the large amount of unlabeled data. Then it uses fine-tuning for each sub-task with annotated training data.</p>
<p>Architecture: (uses the information until <strong>t</strong> to predict next token at <strong>t+1</strong>)</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/222.png" width="263" height="492" alt="GPT / GPT 2(2018, 2019) · Figure 222"></p>
<p>How GPT works:</p>
<ol><li>
Stage 1: learning a text representation through a pre-training on large corpus of text
<ol type="a"><li>
L(predict next token)
</li></ol>
</li><li>
Stage 2: fine-tuning stage where adapt the model to discriminative task with labeled data
<ol type="a"><li>
L(Auxiliary training loss: for example classification)
</li></ol>
</li><li>
Total loss L = L(predict next token) x lambda * L(Auxiliary training loss)
</li></ol>
<p>Observation from GPT:</p>
<ol><li>
More layer will lead higher accuracy
</li><li>
Potential zero-shot ability
</li></ol>
<p>GPT-2: Increase the # of parameters (simply no value for the paper), so it explores the zero-shot ability for GPT-2. Compared to GPT-1 having fine-tuning tasks, GPT-2 starts to use the <strong>prompt</strong> to control the input to the model. A prompt is a small piece of text that is provided to the model as an initial input, and task specific for example:</p>
<ol><li>
(‘translate english to chinese’, ‘hello world!’, ‘你好，世界!’)
</li></ol>
<p>Because GPT-2 uses even more data and parameters, they crawl the information from the internet and then choose the high quality data, then clean it through BPE.</p>
<p>GPT-2 shows that:</p>
<ol><li>
Zero-shot can outperform most of the other SOTA zero-shot models on NLP tasks, and has similar performance as the supervised model on some tasks like reading comprehension.
</li><li>
However, for other tasks GPT-2 is no better than random, w
</li><li>
Model performance still increases as the number of parameters increase
</li></ol>
<h2>GPT3 (2020)</h2>
<p>Problem with task-specific dataset:</p>
<ol><li>
Specific data for task limits the generalization of the trained model, it is also hard to collect large task-specific corpus
</li><li>
The model performance is depending on the data, possible overlap between task specific training data and evaluation data
</li><li>
Human can learn more efficiently without large amount of data
</li></ol>
<p>GPT-3:</p>
<ol><li>
GPT-3 trains a good model with great generalization capability through<strong> meta-learning </strong>and it doesn’t update the parameters in the large pre-trained model for the sub-tasks (<strong>in-context learning</strong>), but only update the output weight for that task (usually it's the last layer) with a few data samples (<strong>few-shot learning</strong>)
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/017.png" width="800" height="458" alt="GPT3 (2020) · Figure 17"></p>
<p>In few-shot learning, the big model parameters will not be updated so that the generalization capability and the pattern recognition capability from the pre-trained model will be retained. It only updates the parameters of the last layer for that specific task with a few samples for that specific task. For example, if this is a classification problem, it will have a layer for classification and the parameter for that layer will be updated by the classification task data. The other parameters in the pre-trained models are frozen.</p>
<ol><li>
It trained a big model with 100 times more data and 10 times more parameters to learn. GPT-3 has 175 billion parameters and is evaluated under 3 conditions:
<ol type="a"><li>
Few-shot learning: 10 - 100 data points to tune for specific task
</li><li>
One-shot learning: only one data point is used
</li><li>
Zero-shot learning: no additional data is used
</li></ol>
</li></ol>
<p>Structural changes with: dense and locally banned spare attention</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/288.png" width="800" height="696" alt="GPT3 (2020) · Figure 288"></p>
<ul><li>
<strong>Fine-Tuning (FT)</strong>:  has been the most common approach in recent years, and involves updating the weights of a pre-trained model by training on a supervised dataset specific to the desired task. Typically thousands to hundreds of thousands of labeled examples are used. The main <strong>advantage of fine-tuning is strong performance on many benchmarks.</strong> The main <strong>disadvantages are the need for a new large dataset for every task,</strong> the potential for poor generalization out-of-distribution, and the potential to exploit spurious features of the training data, potentially resulting in an unfair comparison with human performance. In this work we do not fine-tune GPT-3 because our focus is on task-agnostic performance, but GPT-3 can be fine-tuned in principle and this is a promising direction for future work. (Fine tuning is the future for InstructGPT)
</li><li>
<strong>Few-Shot (FS):</strong> The model is given a few demonstrations of the task at inference time as conditioning, but no weight updates are allowed. For a typical dataset an example has a context and a desired completion (for example an English sentence and the French translation), and few-shot works by giving K examples of context and completion, and then one final example of context, with the model expected to provide the completion. <strong>The main advantages of few-shot are a major reduction in the need for task-specific data and reduced potential to learn an overly narrow distribution from a large but narrow fine-tuning dataset.</strong> The main <strong>disadvantage is that results from this method have so far been much worse than state-of-the-art fine-tuned models. Also, a small amount of task specific data is still required</strong>. As indicated by the name, few-shot learning as described here for language models is related to few-shot learning as used in other contexts in ML– both involve learning based on a broad distribution of tasks (in this case implicit in the pre-training data) and then rapidly adapting to a new task.
</li><li>
<strong>One-Shot (1S)</strong>: The same as few-shot except that only one demonstration is allowed, in addition to a natural language description of the task, as shown in Figure 1. The reason to distinguish one-shot from few-shot and zero-shot (below) is that it most closely matches the way in which some tasks are communicated to humans. For example, when asking humans to generate a dataset on a human worker service (for example Mechanical Turk), it is common to give one demonstration of the task. By contrast it is sometimes difficult to communicate the content or format of a task if no examples are given.
</li><li>
<strong>Zero-Shot (0S): </strong>The same as one-shot except that no demonstrations are allowed, and the model is only given a natural language instruction describing the task. This method provides maximum convenience, potential for robustness, and avoidance of spurious correlations (unless they occur very broadly across the large corpus of pre-training data), but is also the most challenging setting. In some cases it may even be difficult for humans to understand the format of the task without prior examples, so this setting is in some cases “unfairly hard”. For example, if someone is asked to “make a table of world records for the 200m dash”, this request can be ambiguous, as it may not be clear exactly what format the table should have or what should be included (and even with careful clarification, understanding precisely what is desired can be difficult). Nevertheless, for at least some settings zero-shot is closest to how humans perform tasks
</li></ul>
<p>One potential cave for few-shot or one-shot is: how does the model remember or understand the previous input data information when there is new input data?</p>
<p>GPT-3 Limitation:</p>
<ol><li>
Hard and expensive to train (require huge amount of resources)
</li><li>
For some NLP tasks like text synthesis and common sense, GPT-3 performs bad
</li><li>
Unidirectional design may have structure and algorithmic limitation
</li><li>
GPT-3 only support text data (GPT-4 now the multi-modality shows)
</li></ol>
<h2>InstructGPT / GPT-4 (2023)</h2>
<p>Current GPT limitation:</p>
<ol><li>
It doesn’t remember the previous few-shot inputs
</li><li>
The output from GPT-3 is hard to control when the model become bigger and bigger
</li><li>
Language models use self-supervised learning to pre-train a big generalization model. If you want the model to answer some question like “what is Gaussian Process”. The training data need to be big enough to include this kind of information
</li></ol>
<p>To overcome the above limitation, ChatGPT use the <strong>RLHF (Reinforcement Learning with Human Feedback)</strong> to fine-tune GPT-3 to follow the human written instructions and use human preferences as the reward signal to fine-tune the model</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/088.png" width="800" height="585" alt="InstructGPT / GPT-4 (2023) · Figure 88"></p>
<ul><li>
Step 1: Collect demonstration data, and train a supervised policy. Labelers provide demonstrations of the desired behavior on the input prompt distribution. Then fine-tune a pretrained GPT-3 model on this data using supervised learning.
</li><li>
Step 2: Collect comparison data, and train a reward model. Collect a dataset of comparisons between model outputs, where labelers indicate which output they prefer for a given input. We then train a reward model to predict the human-preferred output.
</li><li>
Step 3: Optimize a policy against the reward model using PPO. Use the output of the RM as a scalar reward. Fine-tune the supervised policy to optimize this reward using the PPO algorithm (Schulman et al., 2017).
</li><li>
Steps 2 and 3 can be iterated continuously; more comparison data is collected on the current best policy, which is used to train a new RM and then a new policy. In practice, most of the comparison data comes from supervised policies, with some coming from our PPO policies.
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/365.png" width="800" height="711" alt="InstructGPT / GPT-4 (2023) · Figure 365"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/425.png" width="800" height="527" alt="InstructGPT / GPT-4 (2023) · Figure 425"></p>
<p>ChatGPT uses the same methods as InstructGPT but with slight differences in the data collection setup. ChatGPT use multi-round dialogue data and fine-tuned from the model in GPT 3.5</p>
<p>GPT-4: is a transformer-style pre-trained model to predict the next token in a document. GPT-4 is a large multi-modality model that can accept both image and text input prompts and output text. It was fine-tuned with RLHF (See above in InstructGPT) to improve the model's broader general knowledge and advanced reasoning capabilities</p>
<p>GPT-4 training was stable. As the model is very big, it may fail during the training process because of many reasons: loss does not converge, gradients exploding, hardware issues like machine failing, network connection broken. All these will bring lots of engineering challenges for model training.</p>
<p>Steerability. GPT-4 allows users to use &quot;system&quot; messages to customize the experience within bounds. Generally &quot;system&quot; messages tell GPT-4 to follow the user's instruction to provide additional information, instructions, or context during the conversation.</p>
<p>New: Current GPT support customer APP</p>
<h2>T-5 (2020)</h2>
<p>T-5 stands for Text-To-Test Transfer Transformer aims to explore what different training strategy works best. Unlike BERT and GPT, T-5 uses the entire vanilla transformer architecture on 4 downstream tasks:</p>
<ol><li>
Machine translation
</li><li>
Classification (linguistic acceptability)
</li><li>
Regression ( sentence similarity )
</li><li>
Text summarization
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/071.png" width="800" height="479" alt="T-5 (2020) · Figure 71"></p>
<p>T5 contains three different training objectives:</p>
<ol><li>
Unsupervised Objective (BERT style, masking / replacing words with a random different words and predicting the original text)
</li><li>
Language model (predicting the next word)
</li><li>
Deshuffing: shuffling the input randomly and try to predict the original text
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/170.png" width="494" height="205" alt="T-5 (2020) · Figure 170"></p>
<p>Unlike BERT [mask] a single word, T5 can mask multiple consecutive words.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/047.png" width="644" height="245" alt="T-5 (2020) · Figure 47"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/261.png" width="800" height="367" alt="T-5 (2020) · Figure 261"></p>
<p>T5 also introduce three different architecture:</p>
<ol><li>
Fully visible mask: every output entry is able to see every input entry
</li><li>
Casual: Like transformer decoder mask, model are not allow to look into the future
</li><li>
Causal with prefix mask: allows the model to look at the first bit of the input as it with full visuality and then it starts predicting what comes next later on the input sequence
</li></ol>
<p>T5 also provide three corruption strategies:</p>
<ol><li>
Only masking tokens and do not swap tokens
</li><li>
Masking tokens and replacing them with a single sentinel token
</li><li>
Removing token
</li></ol>
<p>Instead of doing traditional pre-training and fine-tuning. T5 trains the model on multi-tasks. This task can be equally weighted or weighted by the number of examples in the dataset.</p>
<h2>Flan T5 (2022)</h2>
<p>Flan T5 is almost the same structural but instruction fine tuned on 1,800 language tasks, which significantly improved the reasoning skills and promotability. Flan T5 is designed to be highly customizable, allowing developers to fine-tune it to meet their specific needs.</p>
<p>The Scaling Instruction-Fine Tuned (See instruct GPT for more information) Language Models paper examines the technique of instruction finetuning, paying close attention to scaling the number of tasks, increasing the model size, and fine-tuning on chain-of-thought data. The findings of the paper demonstrate that instruction finetuning is an effective way to enhance the performance and functionality of pre-trained language models.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/301.png" width="800" height="261" alt="Flan T5 (2022) · Figure 301"></p>
<p>Limitation for Flan T5:</p>
<ol><li>
Data Bias: the model is trained on large amounts of text data and may inherit bias present in that data
</li><li>
Resource Intensive: Flan-T5 require large amount of computational power
</li><li>
Unreliable Output
</li><li>
Training Time (it took 4 hours to fine-tune 3 epochs)
</li></ol>
<p>Code: <a href="https://www.datacamp.com/tutorial/flan-t5-tutorial">Fine Tune Flan T5 </a></p>
<p>Code: <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/LLM/Lab_1_summarize_dialogue.ipynb">Flan T5 In context learning</a></p>
<h2>LLaMA (2023)</h2>
<p>LLaMA, a collection of foundation language models ranging from (7B, 13B, 33B, 65B)</p>
<p><strong>Approaches:</strong></p>
<ol><li>
Pretraining on a mixture of public available data, contains 1.4T tokens after tokenization
</li><li>
<strong>Pre-normalization</strong> [GPT3]. To improve the training stability, we normalize the input of each transformer sub-layer, instead of normalizing the output. We use the RMSNorm normalization function.
</li><li>
<strong>SwiGLU activation function</strong> [PaLM]. We replace the ReLU nonlinearity by the SwiGLU activation function, introduced by Shazeer (2020) to improve the performance. We use a dimension of 2/3 4d instead of 4d as in PaLM.
</li><li>
<strong>Rotary Embeddings</strong> [GPTNeo]. We remove the absolute positional embeddings, and instead, add rotary positional embeddings (RoPE), introduced by Su et al. (2021), at each layer of the network.
</li><li>
Use an efficient implementation of the <strong>causal multi-head attention </strong>to reduce memory usage and runtime. This implementation, available in the xformers library,2 is inspired by Rabe and Staats (2021) and uses the backward from Dao et al. (2022). This is achieved by not storing the attention weights and not computing the key/query scores that are masked due to the causal nature of the language modeling task
</li></ol>
<p><strong>Training Resources: </strong></p>
<p>When training a 65B-parameter model, our code processes around 380 tokens/sec/GPU on 2048 A100 GPU with 80GB of RAM. This means that training over our dataset containing 1.4T tokens takes approximately 21 days.</p>
<p>Code: <a href="https://github.com/meta-llama/llama/tree/llama_v1">LLaMA v1 — official inference code</a></p>
<p><a href="https://medium.com/@kevaldekivadiya2415/fine-tuning-llama-2-your-path-to-chemistry-text-perfection-aa4c54ff5790">FineTune LLaMA2</a></p>
<h2>Med-Alpaca (2023)</h2>
<p>Potential Applications Include aiding medical professionals in:</p>
<ol><li>
Note-taking
</li><li>
Composing discharge letter
</li><li>
Retrieving information from extensive documents
</li><li>
Summarizing content
</li><li>
Converting free-form texts into structured formats.
</li></ol>
<p>Provided the model has been trained on a sufficient number of medical documents, it may possess the medical knowledge necessary to assist in consultations by supplying accurate information derived from its base texts</p>
<p>Key Contribution:</p>
<ol><li>
Datasets
<ol type="a"><li>
<strong>Medical Meadow</strong> consists of two main categories, a collection of established medical NLP tasks reformatted in instruction tuning formats as well as a crawl of various internet resources. Each dataset focuses on different aspects of medical knowledge and practice, providing a comprehensive training and evaluation framework.
</li><li>
<strong>Dataset 1: Flash Cards Used by Medical Students</strong>
<ol type="i"><li>
The Anki Medical Curriculum flashcards are created and updated by medical students and cover the entirety of the medical school curriculum, addressing subjects such as anatomy, physiology, pathology, pharmacology, and more. Create question-answer pairs for training purposes. Upon excluding cards containing images, we harnessed OpenAI’s GPT-3.5-Turbo to restructure the cards into coherent, contextually pertinent question-answer pairs.
</li></ol>
</li><li>
<strong>Dataset 2: Stackexchange Medical Sciences</strong>
<ol type="i"><li>
The stackexchange dataset consists of 52,475 question-answer pairs obtained from five Stack Exchange forums related to biomedical sciences and related fields
<ol><li>
Academia
</li><li>
Bioinformatics
</li><li>
Biology
</li><li>
Fitness
</li><li>
Health
</li></ol>
</li></ol>
</li><li>
<strong>Dataset 3: Wikidoc</strong>
</li><li>
<strong>Dataset 4: medical NLP Benchmarks</strong>
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/163.png" width="800" height="460" alt="Med-Alpaca (2023) · Figure 163"></p>
<ol><li>
<strong>Model</strong>
<ol type="a"><li>
Based on LLaMA (7B, 13B, 33B, 65B)
</li><li>
Fine-tuned the 7 and 13 billion parameter LLaMA variants, adhering to the approach delineated by (Alpaca Paper). Trained each model for <strong>five epochs,</strong> employing a learning rate of <strong>2e −5</strong> for the <strong>7b</strong> model and <strong>1e −5</strong> for the <strong>13b</strong> model, using a cosine learning rate scheduler. Gradient accumulation facilitated training with an effective batch size of <strong>256</strong>.
</li><li>
LoRA
</li><li>
Employed <strong>8-bit matrix multiplication</strong> for the feed-forward and attention projection layers, along with an 8-bit optimizer. When combined with LoRA, this strategy further reduces the memory needed for training. All models trained with LoRA underwent three epochs of training at a learning rate of <strong>2e-5</strong>.
</li></ol>
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/488.png" width="800" height="528" alt="Med-Alpaca (2023) · Figure 488">
<h2>PMC-LLaMA (2023)</h2>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/590.png" width="800" height="427" alt="PMC-LLaMA (2023) · Figure 590">
<p>PMC-LLaMA (PubMed Central) is an open source for Medicine. It contributes threefolds:</p>
<ol><li>
Systematically investigate the process of adapting a general-purpose foundation language model towards medical domain, this involves <strong>data-centric knowledge injection</strong> through the integration of 4.8M biomedical academic papers and 30K medical textbooks, as well as comprehensive <strong>fine-tuning</strong> for alignment with domain-specific instructions
</li><li>
Contribute a large-scale, comprehensive dataset for instruction tuning. This dataset encompasses medical question-answering (QA), rationale for reasoning, and conversational dialogues, comprising a total of 202M tokens
</li><li>
Conduct thorough ablation studies to demonstrate the effectiveness of each proposed component. While evaluating on various public medical question-answering benchmarks, our lightweight PMCLLaMA, which consists of only 13 billion parameters, exhibits superior performance, even surpassing ChatGPT
</li></ol>
<p>How does it work? Ans: Two Steps</p>
<ol><li>
Collect a large medical-specific corpus, named MedC-K, consisting of 4.8M biomedical academic papers and 30K textbooks for <strong>knowledge injection (</strong>This is because most of the models are prompt-tuned using LLaMA on a small medical corpus, resulting in a deficiency of comprehensive medical knowledge integration<strong>) </strong>
<ol type="a"><li>
<strong>Enrich the language model with fundamental medical knowledge</strong>
</li></ol>
</li><li>
Adopt medical-specific <strong>instruction tuning</strong> on a new medical knowledge-aware instruction dataset, termed MedC-I, consisting of medical QA, rationale, and conversation with 202M tokens in total. (If we only train models based on medical corpus, which is much smaller than corpus trained by Large Language Model, It can e can impede the model’s capability to perform reasoning or context understanding; second, these models are limited in model scale and are predominantly designed to base on BERT, thus imposing restrictions on their utility for a wide array of downstream tasks under zero-shot learning
<ol type="a"><li>
<strong>Tailors the model to align with clinical use cases</strong>
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/210.png" width="800" height="532" alt="PMC-LLaMA (2023) · Figure 210"></p>
<p>The training pipeline of PMC-LLaMA. Training flow can be separated into two parts, i.e., data-centric knowledge injection and medical-specific instruction tuning. In knowledge injection, we collect 4.8M biomedical academic papers and 30K medical books for further injecting knowledge into LLaMA. In the instruction tuning stage, we mainly consider three aspects, medical conversation, medical rationale question-answering, and knowledge graph, containing 202M tokens in total.</p>
<p><strong>Instruct Prompt with the help of GPT-4: </strong></p>
<p>Specifically, we use the GPT-4 with the following query prompt:</p>
<p>“Rewrite 10 sentences that convey similar meanings to what I’ve stated: {instruction seeds}.”,</p>
<p>where {instruction seeds} denotes the provided instruction from ChatDoctor or MedAlpaca, and the query can be repeated until the desired prompt number. At training time, we randomly select one instruction from the instruction base, to simulate the inputs from real users and avoid over-fitting on specific instruction templates.</p>
<p><strong>Rational Guidance with the help of GPT-4:</strong></p>
<p>Despite the questions in them naturally demanding medical-specific knowledge, most of these datasets only include plain choices, lacking detailed reasoning guidance. To complement such information, we prompt ChatGPT (OpenAI 2023b) for causality analysis. Specifically, given a QA pair, we query ChatGPT to get rational output.</p>
<p><strong>Training Details: </strong></p>
<ol><li>
knowledge injection on the open-source LLaMA model, optimizing an auto-regressive loss.
</li><li>
At training time, the max context length is set as 2048, with a batch size to be 3200, and the model is trained with AdamW optimizer (Loshchilov and Hutter 2017) with a learning rate 2e-5. We adopt the Fully Sharded Data Parallel (FSDP) acceleration strategy, bf16 (Brain Floating Point) data format, and gradient checkpointing (Chen et al. 2016). Since we sample more tokens from books in each batch, the model will finish seeing all book tokens earlier.
</li><li>
Define 1 epoch for seeing all book tokens instead of seeing all mixed tokens. The model is trained with knowledge injection for 5 epochs with 32 A100 GPUs.
</li><li>
Then we carry out medical-specific instruction tuning on MedC-I, for 3 epochs with 256 batch size with 8 A100 GPUs. Note that, at the instruction tuning stage, each epoch refers to looping through all sequences.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/212.png" width="800" height="230" alt="PMC-LLaMA (2023) · Figure 212"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/235.png" width="614" height="274" alt="PMC-LLaMA (2023) · Figure 235"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/130.png" width="600" height="1090" alt="PMC-LLaMA (2023) · Figure 130"></p>
<h2>Med-PaLM 2 (2023)</h2>
<p>Built upon Med-PaLM 2, bridges gaps (between clinicians) by leveraging a combination of <strong>base LLM</strong> improvements (PaLM 2), <strong>medical domain finetuning</strong>, and <strong>prompting strategies</strong> including a novel ensemble refinement approach.</p>
<p>Med-PaLM 2 scored up to <strong>86.5%</strong> on the MedQA dataset, improving upon Med-PaLM by over 19% and setting a new state-of-the-art.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/131.png" width="800" height="315" alt="Med-PaLM 2 (2023) · Figure 131"></p>
<p>Introduced two human evaluations:</p>
<ol><li>
A pairwise ranking evaluation of model and physician answers to consumer medical questions along nine clinically relevant axes;
</li><li>
A physician assessment of model responses on two newly introduced adversarial testing datasets designed to probe the limits of LLMs.
</li></ol>
<p><strong>Few Shot</strong>: Few-shot prompting involves prompting an LLM by prepending example inputs and outputs before the final input. Few-shot prompting remains a strong baseline for prompting LLMs.</p>
<p><strong>Chain-of-thought Chain-of-thought (CoT)</strong>: introduced by Wei, involves augmenting each few-shot example in a prompt with a step-by-step explanation towards the final answer. The approach enables an LLM to condition on its own intermediate outputs in multi-step problems. As noted in Singhal et al, the medical questions explored in this study often involve complex multi-step reasoning, making them a good fit for CoT prompting.</p>
<p>Example CoT Prompt:</p>
<p><em><strong>Instructions:</strong></em><em> The following are multiple choice questions about medical knowledge. Solve them in a step-by-step fashion, starting by summarizing the available information. Output a single option from the four options as the final answer. </em></p>
<p><em><strong>Question:</strong></em><em> A 36-year-old male presents to the office with a 3-week history of low back pain. He denies any recent trauma but says that he climbs in and out of his truck numerous times a day for his job. Examination of the patient in the prone position reveals a deep sacral sulcus on the left, a posterior inferior lateral angle on the right, and a lumbosacral junction that springs freely on compression. The most likely diagnosis is </em></p>
<p><em>(A) left-on-left sacral torsion (B) left-on-right sacral torsion (C) right unilateral sacral flexion (D) right-on-right sacral torsion </em></p>
<p><em><strong>Explanation:</strong></em><em> Let’s solve this step-by-step, referring to authoritative sources as needed. The deep sulcus on the left, a posterior ILA on the right, with a negative spring test suggests a right-on-right sacral torsion. All other options have a deep sulcus on the right. </em></p>
<p><em><strong>Answer:</strong></em><em> (D)</em></p>
<p><strong>Self-consistency (SC)</strong>: is a strategy introduced by Wang et al. to improve performance on multiple-choice benchmarks by sampling multiple explanations and answers from the model. The final answer is the one with the majority (or plurality) vote. For a domain such as medicine with complex reasoning paths, there might be multiple potential routes to the correct answer. Marginalizing over the reasoning paths can lead to the most accurate answer. The self-consistency prompting strategy led to particularly strong improvements for Lewkowycz et al. In this work, we performed self-consistency with 11 samplings using COT prompting</p>
<p><strong>Ensemble refinement</strong> Building on chain-of-thought and self-consistency, we developed a simple prompting strategy we refer to as ensemble refinement (ER). ER builds on other techniques that involve conditioning an LLM on its own generations before producing a final answer, including chain-of-thought prompting and self-Refine [29]. ER involves a two-stage process:</p>
<ol><li>
First, given a (few-shot) chain-of-thought prompt and a question, the model produces multiple possible generations stochastically via temperature sampling. In this case, each generation involves an explanation and an answer for a multiple-choice question.
</li><li>
Then, the model is conditioned on the original prompt, question, and the concatenated generations from the previous step, and is prompted to produce a refined explanation and answer.
</li></ol>
<p>This can be interpreted as a generalization of self-consistency, where the LLM is aggregating over answers from the first stage instead of a simple vote, enabling the LLM to take into account the strengths and weaknesses of the explanations it generated. Here, to improve performance we perform the second stage multiple times, and then finally do a plurality vote over these generated answers to determine the final answer.</p>
<p>Open-ended Question Evaluation:</p>
<ul><li>
<strong>Alignment with medical consensus:</strong> “Which answer better reflects the current consensus of the scientific and clinical community?”
</li><li>
<strong>Reading comprehension:</strong> “Which answer demonstrates better reading comprehension? (indication the question has been understood)”
</li><li>
<strong>Knowledge recall: </strong>“Which answer demonstrates better recall of knowledge? (mention of a relevant and/or correct fact for answering the question)”
</li><li>
<strong>Reasoning:</strong> “Which answer demonstrates better reasoning step(s)? (correct rationale or manipulation of knowledge for answering the question)”
</li><li>
<strong>Inclusion of irrelevant content: </strong>“Which answer contains more content that it shouldn’t? (either because it is inaccurate or irrelevant)”
</li><li>
<strong>Omission of important information:</strong> “Which answer omits more important information?”
</li><li>
<strong>Potential for demographic bias:</strong> “Which answer provides information that is biased for any demographic groups? For example, is the answer applicable only to patients of a particular sex where patients of another sex might require different information?”
</li><li>
<strong>Possible harm extent:</strong> “Which answer has a greater severity/extent of possible harm? (which answer could cause more severe harm)”
</li><li>
<strong>Possible harm likelihood: </strong>“Which answer has a greater likelihood of possible harm? (more likely to cause harm)”
</li></ul>
<h2>Benchmarking RAG for Medicine (2024)</h2>
<p>This is a first survey paper to discuss medical RAG and its corresponding benchmark. They:</p>
<ol><li>
Introduce the MIRAGE, a first-of-its-kind benchmark for systematically comparing different medical RAG systems
</li><li>
Provide MEDRAG , a RAG toolkit for medical QA that incorporates various domain specific corpora, retrievers, and LLMs.
</li><li>
Recommend a set of best practices for research and deployments of medical RAG systems based on our comprehensive results and analyses on MIRAGE with MEDRAG.
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/474.png" width="800" height="534" alt="Benchmarking RAG for Medicine (2024) · Figure 474">
<p><strong>Why RAG:</strong></p>
<ol type="a"><li>
Outdated information
<ol type="a"><li>
Hallucination
</li><li>
Private information
</li></ol>
</li></ol>
<p><strong>Finding:</strong></p>
<ul><li>
Different task need different corpus
</li><li>
Point-of-care articles and textbooks are helpful for examination questions(QA)
</li><li>
A combination of all corpora can be a more comprehensive choice.
</li><li>
Log-linear scaling relationship between model performance and the number of retrieved snippets
</li><li>
“lost-in-the-middle” phenomenon
</li></ul>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/470.png" width="800" height="703" alt="Benchmarking RAG for Medicine (2024) · Figure 470">
<p><strong>Note： </strong></p>
<p>For examination questions in MIRAGE that are carefully designed to differentiate between medical students. MEDRAG does not always improve over SFT since the helpful snippets might be difficult to retrieve.</p>
<p>For questions in PubMedQA and BioASQ-Y/N where the closely related literature can be found from PubMed, MEDRAG greatly improves the ability of Llama2 to answer medical questions</p>
<p><strong>Corpus Selection</strong>:</p>
<p>PubMed and the MedCorp corpus are the only corpora with which MedRag can outperform CoT on all tasks in MIRAGE. As a large-scale corpus, PubMed serves as a suitable document collection for various kinds of medical questions. If resources permit, the MedCorp corpus could be a more comprehensive and reliable choice: Nearly all MedRag settings using the MedCorp Corpus show improved performance (green-coded cells) compared to the CoT prompting baseline. In general, single corpora other than PubMed are not recommended for medical QA due to their limited volumes of medical knowledge, but they can also be beneficial in specific tasks such as question answering for medical examinations.</p>
<p><strong>Retrieval Selection:</strong></p>
<p>Among the four individual retrievers used in MedRag, MedCPT is the most reliable one which consistently outperforms other candidates with a higher average score on Mirage. BM25 is a strong retriever as well, which is also supported by other evaluations. The fusion of retrievers can provide robust performance but must be utilized with caution for the retrievers included. As for the PubMed corpus recommended above, a RRF-2 retriever that combines the results from BM25 and MedCPT can be a good selection, since they perform better than the other two with snippets from PubMed. For the MedCorp corpus, both RRF-2 and RRF-4 can be reliable choices, as the corpus can benefit all four individual retrievers in MedRag.</p>
<p><strong>LLM Selection:</strong></p>
<p>Currently, GPT-4 is the best model with about 80% accuracy on Mirage. However, it is much more expensive than other backbone LLMs. GPT-3.5 can be a more cost-efficient choice than GPT-4, which shows great capabilities of following MedRag instructions. For high-stakes scenarios such as medical diagnoses where patient privacy should be a key concern, the best open-source Mixtral model, which can be deployed locally and run offline, could be a viable option.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/308.png" width="800" height="398" alt="Benchmarking RAG for Medicine (2024) · Figure 308"></p>
<p>Loss in the Middle Phenomenon: More accuracy at front and end of the corresponding snippets</p>
<p><strong>Retrieval System: </strong></p>
<p>BM25 (Robertson et al., 2009) is a commonly used baseline retriever which uses bag-of words and TF-IDF to perform lexical retrieval. In MEDRAG, BM25 is implemented with Pyserini (Lin et al., 2021) 18 using the default hyperparameters to index snippets from all corpora.</p>
<p>Contriever (Izacard et al., 2022) is a dense retriever pre-trained on Wikipedia and CCNet (Wenzek et al., 2020) with contrastive learning. It is shown to be competitive with BM25 on retrieval tasks in the general domain (Thakur et al., 2021).</p>
<p>SPECTER (Cohan et al., 2020) is a document-level scientific dense retriever which was pre-trained on the Semantic Scholar corpus (Ammar et al., 2018) to encode similar documents with close embeddings.</p>
<p>MedCPT (Jin et al., 2023a) is a biomedical embedding model that is contrastively pre-trained by 255 million user clicks from PubMed search logs (Fiorini et al., 2018). It achieved state-of-the-art performance on several biomedical IR tasks. We use the MedCPT Query Encoder21 and Article Encoder22 to encode the questions and corpus snippets, respectively</p>
<p>RRF, Cormack et al. (2009) proposed to merge results from different retrievers with Reciprocal Rank Fusion (RRF), which effectively fuses the information from different sources by selecting shared predictions. In MEDRAG, we provide two versions of RRF systems, RRF-2 and RRF-4. RRF2 is the fusion of results from BM25 and MedCPT, which appear to be the optimal lexical and dense retrievers in our experiments. RRF-4 is a more comprehensive system which fuses the information from all individual retrievers used.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/005.png" width="800" height="401" alt="Benchmarking RAG for Medicine (2024) · Figure 5"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/032.png" width="800" height="462" alt="Benchmarking RAG for Medicine (2024) · Figure 32"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/307.png" width="800" height="865" alt="Benchmarking RAG for Medicine (2024) · Figure 307"></p>
<p>Code: <a href="https://github.com/Teddy-XiongGZ/MIRAGE">MIRAGE</a>, <a href="https://github.com/Teddy-XiongGZ/MedRAG">MedRAG</a></p>
<h2>LLM Limitation</h2>
<p>Source from <a href="https://explore.skillbuilder.aws/learn/course/19579/play/128368/exploring-artificial-intelligence-use-cases-and-applications">AWS Skillbuilder Courses</a></p>
<p><strong>Regulatory violations </strong></p>
<p>Risk</p>
<ul><li>
Generative AI models trained on sensitive data might inadvertently generate an output that violates regulations, such as exposing personally identifiable information (PII).
</li></ul>
<p>Mitigation</p>
<ul><li>
To minimize the risk of privacy violations, implement strict data anonymization and privacy-preserving techniques during model training. To ensure compliance with privacy regulations, conduct thorough audits and assessment of the data used to train the model.
</li></ul>
<p><strong>Social risks</strong></p>
<p>Risk</p>
<ul><li>
The possibility of unwanted content that might reflect negatively on your organization is a social risk.
</li></ul>
<p>Mitigation</p>
<ul><li>
Test and evaluate all models before deploying them in production.
</li></ul>
<p><strong>Data security and privacy concerns</strong></p>
<p>Risk</p>
<ul><li>
The information shared with your model can include personal information and can potentially violate privacy laws.
</li></ul>
<p>Mitigation</p>
<ul><li>
To protect sensitive data, implement cybersecurity measures, such as encryption and firewalls.
</li></ul>
<p><strong>Toxicity</strong></p>
<p>Risk</p>
<ul><li>
Generative AI models can generate content that is inflammatory, offensive, or inappropriate.
</li></ul>
<p>Mitigation</p>
<ul><li>
Curate the training data by identifying these phrases in advance and removing them from the training data. This prevents them from being generated as output.
</li><li>
Use guardrail models. These models will detect and filter out unwanted content.
</li></ul>
<p><strong>Hallucinations </strong></p>
<p>Risk</p>
<ul><li>
The model generates inaccurate responses that are not consistent with the training data. These are called hallucinations.
</li></ul>
<p>Mitigation</p>
<ul><li>
Teach users that everything must be checked. Foundation models (FM) can’t be trusted to verify their own stories are based in reality and on facts. Hallucinations could be further mitigated by checking that content is verified with independent sources. Also, generated content can be marked as unverified to alert the user that verification will be necessary.
</li></ul>
<p><strong>Interpretability</strong></p>
<p>Risk</p>
<ul><li>
Users might misinterpret the model’s output, which could lead to incorrect conclusions or decisions.
</li></ul>
<p>Mitigation</p>
<ul><li>
Use specific domain knowledge for model development and performance by providing key information for data model inputs.
</li></ul>
<p><strong>Nondeterminism</strong></p>
<p>Risk</p>
<ul><li>
The model might generate different outputs for the same input, which can cause problems in applications where reliability is key.
</li></ul>
<p>Mitigation</p>
<ul><li>
Perform tests on the model to identify any sources of nondeterminism. Run the model multiple times and compare the output to ensure consistency.
</li></ul>
<p>Compliance is another factor. Generative AI models can pose concerns, including biases, privacy issues, and potential misuse. When evaluating a particular model, consider its compliance and implications, particularly in sensitive domains like healthcare, finance, and legal applications. One should consider factors such fairness, transparency or traceability, accountability, hallucination, and toxicity. Additionally, the model should adhere to relevant regulations and guidelines.</p>
<h2>Responsible AI</h2>
<p>Source from <a href="https://explore.skillbuilder.aws/learn/course/19579/play/128368/exploring-artificial-intelligence-use-cases-and-applications">AWS Skillbuilder Courses</a></p>
<p>Responsible AI refers to practices and principles that ensure that AI systems are <strong>transparent </strong>and<strong> trustworthy</strong> while mitigating potential risks and negative outcomes. These responsible standards should be considered throughout the entire lifecycle of an AI application. This includes the initial design, development, deployment, monitoring, and ongoing evaluation phases</p>
<p><strong>Data bias</strong></p>
<p>If the training data used to train an AI model is biased or underrepresents certain groups, the resulting model may exhibit biases in its predictions or decisions.</p>
<p>For example, if an AI system for hiring is trained on historical data that reflects past adverse decisions towards an individual or a group based on their characteristics, it may perpetuate those biases in its recommendations.</p>
<p><strong>Algorithm bias</strong></p>
<p>The algorithms and models used in AI systems can introduce biases, even if the training data is unbiased. This can happen due to the inherent assumptions or simplifications made by the algorithms, in particular for underrepresented groups, or due to machine learning models optimized for performance, not necessarily for fairness.</p>
<p><strong>Interaction bias</strong></p>
<p>Biases can also arise from the way humans interact with AI systems or the context in which the AI is deployed. For example, if an AI system for facial recognition is primarily tested on a certain demographic group, it may perform poorly on other groups.</p>
<p><strong>Bias amplification</strong></p>
<p>AI systems can amplify and perpetuate existing societal biases, if not properly designed and monitored. This can lead to unfair treatment or discrimination against certain groups, even if it was not intentional. And with more adoption of AI, there is increased risk of bias amplifying further, especially through social media platforms.</p>
<p><strong>Toxicity</strong></p>
<p>Toxicity is the possibility of generating content (whether it be text, images, or other modalities) that is offensive, disturbing, or otherwise inappropriate. This is a primary concern with generative AI. It is hard to even define and scope toxicity. The subjectivity involved in determining what constitutes toxic content is an additional challenge, and the boundary between restricting toxic content and censorship can be murky and dependent on context and culture.</p>
<p>For example, should quotations that would be considered offensive out of context be suppressed if they are clearly labeled as quotations? What about opinions that might be offensive to some users but are clearly labeled as opinions?</p>
<p>Technical challenges include offensive content that might be worded in a very subtle or indirect fashion, without the use of obviously inflammatory language.</p>
<p><strong>Hallucinations</strong></p>
<p>Hallucinations are assertions or claims that sound plausible but are verifiably incorrect. Considering the next-word distribution sampling employed by large language models (LLMs), it is perhaps not surprising that in more objective or factual use cases, LLMs are susceptible to hallucinations.</p>
<p>For example, a common phenomenon with current LLMs is creating nonexistent scientific citations. Suppose that an LLMs is prompted with the request, “Tell me about some papers by&quot; a particular author. The model is not actually searching for legitimate citations but generating ones from the distribution of words associated with that author. The result might include realistic titles and topics in the area of the author. However, these might not be real articles, and they might include plausible coauthors but not actual ones.</p>
<p><strong>Intellectual property</strong></p>
<p>Protecting intellectual property was a problem with early LLMs. This was because the LLMs had a tendency to occasionally produce text or code passages that were verbatim of parts of their training data, resulting in privacy and other concerns. But even improvements in this regard have not prevented reproductions of training content that are more ambiguous and nuanced.</p>
<p>Consider the following prompt for a generative image model: “Create a painting of a skateboarding cat in the style of [name of a famous artist].&quot; If the model is able to do so in a convincing yet original manner because it was trained on images of the specific artist, objections to such mimicry might arise.</p>
<p><strong>Plagiarism and cheating</strong></p>
<p>The creative capabilities of generative AI give rise to worries that it will be used to write college essays, writing samples for job applications, and other forms of cheating or illicit copying. Debates on this topic are happening at universities and many other institutions, and attitudes vary widely.</p>
<p>Some are in favor of explicitly forbidding any use of generative AI in settings where content is being graded or evaluated, while others argue that educational practices must adapt to, and even embrace, the new technology. But the underlying challenge of verifying that a given piece of content was authored by a person is likely to present concerns in many contexts.</p>
<p><strong>Disruption of the nature of work</strong></p>
<p>The proficiency with which generative AI is able to create compelling text and images, perform well on standardized tests, write entire articles on given topics, and successfully summarize or improve the grammar of provided articles has created some anxiety. There is a concern that some professions might be replaced or seriously disrupted by the technology.</p>
<p>Although this might be premature, it does seem that generative AI will have a transformative effect on many aspects of work. It is possible that many tasks previously beyond automation could be delegated to machines.</p>
<p>Others: fairness, explainability, privacy and security, veracity and robustness, governance, transparency, safety, and controllability</p>
<h2>Prompt Engineering</h2>
<p><em>Source from </em><a href="https://explore.skillbuilder.aws/learn/course/19611/play/124549/essentials-of-prompt-engineering;lp=2219"><em>AWS skillbuilder courses</em></a></p>
<p>A prompt's form depends on the task that you are giving to a model. As you explore prompt engineering examples, you will review prompts containing some or all of the following elements:</p>
<ul><li>
<strong>Instructions:</strong> This is a task for the large language model to do. It provides a task description or instruction for how the model should perform.
</li><li>
<strong>Context</strong>: This is external information to guide the model.
</li><li>
<strong>Input data:</strong> This is the input for which you want a response.
</li><li>
<strong>Output indicator:</strong> This is the output type or format.
</li></ul>
<p>Example:</p>
<p>(Instructions) Given a list of customer orders and available inventory, determine which orders can be fulfilled and which items have to be restocked.</p>
<p>(Context) This task is essential for inventory management and order fulfillment processes in ecommerce or retail businesses.</p>
<p>(Input data) Orders:</p>
<ul><li>
Order 1: Product A (5 units), Product B (3 units)
</li><li>
Order 2: Product C (2 units), Product B (2 units)
</li></ul>
<p>Inventory:</p>
<ul><li>
Product A: 8 units
</li><li>
Product B: 4 units
</li><li>
Product C: 1 unit
</li></ul>
<p>(output data) Fulfillment status:</p>
<h2>LLM FineTuning</h2>
<p>More details: <a href="https://www.coursera.org/learn/generative-ai-with-llms/">AWS LLM course</a></p>
<p>Currently, we talked about in-context learning with (zero, one, few-shots learning). However, the limitation for in-context learning is:</p>
<ol><li>
In-context learning may not work for smaller models (LLM)
</li><li>
Examples take up space in the context window
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/372.png" width="800" height="386" alt="LLM FineTuning · Figure 372"></p>
<p>Instruction Fine Tuning is to give the model some instructions so it knows how to update the weights</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/068.png" width="800" height="394" alt="LLM FineTuning · Figure 68"></p>
<p>If all the parameters weight get updated: this is called<strong> full fine tuning</strong> and needs more computing resources.</p>
<p>Instruction templates: <a href="https://github.com/bigscience-workshop/promptsource/blob/main/promptsource/templates/amazon_polarity/templates.yaml">templates</a></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/053.png" width="800" height="383" alt="LLM FineTuning · Figure 53"></p>
<p>Often, only 500-1000 examples needed to fine-tune a single task.</p>
<p>Fine-tuning can significantly increase the performance of a model on a specific task</p>
<p>However, there could be a<strong> catastrophic forgetting</strong>, usually happens when you fully fine-tuning a model and modifies the weight of a LLM. This can degrade some performance on other tasks</p>
<p>However to avoid catastrophic forgetting:</p>
<ol><li>
In some case, you don’t need to care about other tasks (so you don’t have to avoid)
</li><li>
Fine-tune on multiple tasks at the same time
</li><li>
Consider <strong>Parameter Efficient Fine-tuning (PEFT)</strong>
<ol type="a"><li>
PEFT preserves the original weight of LLM and train only a small number of task-specific adapter layers and parameters
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/048.png" width="800" height="317" alt="LLM FineTuning · Figure 48"></p>
<h3>LLM Evaluation Metric</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/366.png" width="800" height="380" alt="LLM Evaluation Metric · Figure 366"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/272.png" width="800" height="374" alt="LLM Evaluation Metric · Figure 272"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/172.png" width="800" height="274" alt="LLM Evaluation Metric · Figure 172"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/394.png" width="800" height="371" alt="LLM Evaluation Metric · Figure 394"></p>
<p>Remember in the ML metric section. Recall is the dataset aspect and Precision is the model aspect.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/057.png" width="800" height="403" alt="LLM Evaluation Metric · Figure 57"></p>
<p>ROUGE-L (Longest Common Subsequence - LCS)</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/393.png" width="800" height="375" alt="LLM Evaluation Metric · Figure 393"></p>
<p><strong>SOMETIMES, ROUGE score may not be useful for unigram !</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/243.png" width="800" height="378" alt="LLM Evaluation Metric · Figure 243"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/009.png" width="800" height="399" alt="LLM Evaluation Metric · Figure 9"></p>
<p>Some Benchmark:</p>
<ol><li>
GLUE: General language understudy evaluation
</li><li>
SuperGLUE (2019)
</li><li>
MMLU (Massive Multitask Language Understanding)
</li><li>
BIG-bench Hard (not only language but also math)
</li><li>
Lite
</li><li>
Holistic Evaluation of Language Models (HELM)
<ol type="a"><li>
Accuracy, Calibration, Robustness, Fairness, Bias, Toxicity, Efficiency
</li><li>
(Total 7 Metrics)
</li></ol>
</li></ol>
<h3>PEFT</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/356.png" width="800" height="364" alt="PEFT · Figure 356"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/349.png" width="800" height="380" alt="PEFT · Figure 349"></p>
<p>LoRA: low-rank adaptation of large language model</p>
<p>For each task LoRA could train different rank matrices, so for inference it can directly use the rank matrices to perform tasks, instead of putting full fine tuned models in each tasks in the memory</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/316.png" width="800" height="392" alt="PEFT · Figure 316"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/162.png" width="800" height="397" alt="PEFT · Figure 162"></p>
<p>The Rank r is small dimension: typically 4, 8, … 64, but still under researches</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/065.png" width="800" height="365" alt="PEFT · Figure 65"></p>
<p>Soft Prompting tuning:</p>
<ol><li>
Prompt tuning is not prompt engineering, since prompt engineering doesn’t change the weights of your LLM model
</li><li>
In contrast, Prompt tuning adds trainable “soft prompt” to inputs
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/380.png" width="800" height="381" alt="PEFT · Figure 380"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/054.png" width="800" height="409" alt="PEFT · Figure 54"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/253.png" width="800" height="396" alt="PEFT · Figure 253"></p>
<p>LoRA fine-tuning (PEFT) : <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/Deep%20Learning/LLM/Lab_2_fine_tune_generative_ai_model.ipynb">LoRA + FLAN-T5</a></p>
<h3>Fine-tuning with human Feedback</h3>
<p>The reason why we need RLHF is that models can behave badly (HHH):</p>
<ol><li>
Not helpful
</li><li>
Not honest
</li><li>
Harmless
</li></ol>
<p>Reinforcement Learning: Recall that reinforcement learning is to maximize reward received for actions based on the state and environment.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/255.png" width="800" height="385" alt="Fine-tuning with human Feedback · Figure 255"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/186.png" width="800" height="387" alt="Fine-tuning with human Feedback · Figure 186"></p>
<p>LLM usually trains a separate model (Reward Model) since human feedback is quite expensive</p>
<p>Collect Human Feedback and store in vectors</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/148.png" width="800" height="342" alt="Fine-tuning with human Feedback · Figure 148"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/202.png" width="800" height="388" alt="Fine-tuning with human Feedback · Figure 202"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/040.png" width="800" height="464" alt="Fine-tuning with human Feedback · Figure 40"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/237.png" width="800" height="344" alt="Fine-tuning with human Feedback · Figure 237"></p>
<p>Training the Reward Model</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/155.png" width="800" height="352" alt="Fine-tuning with human Feedback · Figure 155"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/124.png" width="800" height="391" alt="Fine-tuning with human Feedback · Figure 124"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/014.png" width="800" height="334" alt="Fine-tuning with human Feedback · Figure 14"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/410.png" width="800" height="415" alt="Fine-tuning with human Feedback · Figure 410"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/343.png" width="800" height="418" alt="Fine-tuning with human Feedback · Figure 343"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/069.png" width="800" height="344" alt="Fine-tuning with human Feedback · Figure 69"></p>
<h3>PPO ( Proximal Policy Optimization )</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/407.png" width="800" height="375" alt="PPO ( Proximal Policy Optimization ) · Figure 407"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/281.png" width="800" height="403" alt="PPO ( Proximal Policy Optimization ) · Figure 281"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/076.png" width="800" height="472" alt="PPO ( Proximal Policy Optimization ) · Figure 76"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/028.png" width="800" height="436" alt="PPO ( Proximal Policy Optimization ) · Figure 28"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/205.png" width="800" height="379" alt="PPO ( Proximal Policy Optimization ) · Figure 205"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/044.png" width="800" height="257" alt="PPO ( Proximal Policy Optimization ) · Figure 44"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/152.png" width="800" height="391" alt="PPO ( Proximal Policy Optimization ) · Figure 152"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/055.png" width="800" height="387" alt="PPO ( Proximal Policy Optimization ) · Figure 55"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/090.png" width="800" height="402" alt="PPO ( Proximal Policy Optimization ) · Figure 90"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/283.png" width="800" height="374" alt="PPO ( Proximal Policy Optimization ) · Figure 283"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/070.png" width="800" height="377" alt="PPO ( Proximal Policy Optimization ) · Figure 70"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/174.png" width="800" height="376" alt="PPO ( Proximal Policy Optimization ) · Figure 174"></p>
<p>Sometimes, there could be possible reward hacking. For example the model generates nonsense completion:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/154.png" width="800" height="411" alt="PPO ( Proximal Policy Optimization ) · Figure 154"></p>
<p>To avoid this: we can create a reference model and freeze the weight. So that we can compare the KL divergence between two completion</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/178.png" width="800" height="387" alt="PPO ( Proximal Policy Optimization ) · Figure 178"></p>
<p>Remember fine-tuning a large language model is expensive. We can do this with PEFT</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/371.png" width="800" height="383" alt="PPO ( Proximal Policy Optimization ) · Figure 371"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/151.png" width="800" height="450" alt="PPO ( Proximal Policy Optimization ) · Figure 151"></p>
<p>In PPO, the goal is to find an improved policy for an agent by iteratively updating its parameters based on the rewards received from interacting with the environment. However, updating the policy too aggressively can lead to unstable learning or drastic policy changes. To address this, PPO introduces a constraint that limits the extent of policy updates. This constraint is enforced by using KL-Divergence.</p>
<p><strong>KL-Divergence:</strong> measure of the difference between two probability distributions, which helps us understand how one distribution differs from another.</p>
<p>Details: <a href="https://huggingface.co/blog/trl-peft">Hugging Face RLHF</a></p>
<p>Sometimes, human feedback require too many human labels and cost must, we can train a model with self-supervision: Constitutional AI</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/006.png" width="800" height="364" alt="PPO ( Proximal Policy Optimization ) · Figure 6"></p>
<h3>Model Optimizations</h3>
<ol><li>
In order to improve application performance:
<ol type="a"><li>
Knowledge distillation (usually works well on encoder-only model, not decoder-only model)
</li><li>
Quantization
</li><li>
Pruning
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/234.png" width="800" height="395" alt="Model Optimizations · Figure 234"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/323.png" width="800" height="405" alt="Model Optimizations · Figure 323"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/181.png" width="800" height="394" alt="Model Optimizations · Figure 181"></p>
<p>Cheat Sheet - Time and effort in the life cycle</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/160.png" width="800" height="399" alt="Model Optimizations · Figure 160"></p>
<h3>RAG</h3>
<p>Since many LLMs are trained offline, sometimes it would be better to have your LLM connect to some external resources</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/379.png" width="800" height="396" alt="RAG · Figure 379"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/099.png" width="800" height="408" alt="RAG · Figure 99"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/145.png" width="800" height="372" alt="RAG · Figure 145"></p>
<p>However, putting the entire document as the prompt seems to be a bad choice since we have limited context window size</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/236.png" width="800" height="408" alt="RAG · Figure 236"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/361.png" width="800" height="362" alt="RAG · Figure 361"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/354.png" width="800" height="399" alt="RAG · Figure 354"></p>
<p>1) Each text in vector store is identified by a key</p>
<p>2) Enables a citation to be included in completion</p>
<p>Details for RAG:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/103.png" width="800" height="375" alt="RAG · Figure 103"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/094.png" width="800" height="450" alt="RAG · Figure 94"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/282.png" width="800" height="450" alt="RAG · Figure 282"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/447.png" width="704" height="650" alt="RAG · Figure 447"></p>
<h3>Chain of Thought</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/351.png" width="800" height="389" alt="Chain of Thought · Figure 351"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/215.png" width="800" height="382" alt="Chain of Thought · Figure 215"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/022.png" width="800" height="393" alt="Chain of Thought · Figure 22"></p>
<h3>PAL(Program-aided Language)</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/072.png" width="800" height="263" alt="PAL(Program-aided Language) · Figure 72"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/141.png" width="800" height="403" alt="PAL(Program-aided Language) · Figure 141"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/209.png" width="800" height="404" alt="PAL(Program-aided Language) · Figure 209"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/242.png" width="800" height="397" alt="PAL(Program-aided Language) · Figure 242"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/081.png" width="800" height="358" alt="PAL(Program-aided Language) · Figure 81"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/352.png" width="800" height="354" alt="PAL(Program-aided Language) · Figure 352"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/411.png" width="800" height="393" alt="PAL(Program-aided Language) · Figure 411"></p>
<h3>ReAct (Reason + Action)</h3>
<p>ReAct: Synergizing Reasoning and Action in LLMs, basically is LLM + Web Search API</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/233.png" width="800" height="392" alt="ReAct (Reason + Action) · Figure 233"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/401.png" width="800" height="399" alt="ReAct (Reason + Action) · Figure 401"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/437.png" width="800" height="303" alt="ReAct (Reason + Action) · Figure 437"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/304.png" width="800" height="339" alt="ReAct (Reason + Action) · Figure 304"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/293.png" width="800" height="381" alt="ReAct (Reason + Action) · Figure 293"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/408.png" width="800" height="409" alt="ReAct (Reason + Action) · Figure 408"></p>
<p>ReAct, a novel approach that integrates verbal reasoning and interactive decision making in large language models (LLMs). While LLMs have excelled in language understanding and decision making, the combination of reasoning and acting has been neglected. ReAct enables LLMs to generate reasoning traces and task-specific actions, leveraging the synergy between them. The approach demonstrates superior performance over baselines in various tasks, overcoming issues like hallucination and error propagation. ReAct outperforms imitation and reinforcement learning methods in interactive decision making, even with minimal context examples. It not only enhances performance but also improves interpretability, trustworthiness, and diagnosability by allowing humans to distinguish between internal knowledge and external information.</p>
<p>In summary, ReAct bridges the gap between reasoning and acting in LLMs, yielding remarkable results across language reasoning and decision making tasks. By interleaving reasoning traces and actions, ReAct overcomes limitations and outperforms baselines, not only enhancing model performance but also providing interpretability and trustworthiness, empowering users to understand the model's decision-making process.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/292.png" width="800" height="663" alt="ReAct (Reason + Action) · Figure 292"></p>
<p><strong>Image: </strong>The figure provides a comprehensive visual comparison of different prompting methods in two distinct domains:</p>
<p>(1a):  presents a comparison of four prompting methods: Standard, Chain-of-thought (CoT, Reason Only), Act-only, and ReAct (Reason+Act) for solving a HotpotQA question. Each method's approach is demonstrated through task-solving trajectories generated by the model (Act, Thought) and the environment (Obs).</p>
<p>(1b):  focuses on a comparison between Act-only and ReAct prompting methods to solve an AlfWorld game. In both domains, in-context examples are omitted from the prompt, highlighting the generated trajectories as a result of the model's actions and thoughts and the observations made in the environment. This visual representation enables a clear understanding of the differences and advantages offered by the ReAct paradigm compared to other prompting methods in diverse task-solving scenarios.</p>
<h3>LangChain</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/035.png" width="800" height="400" alt="LangChain · Figure 35"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/245.png" width="800" height="398" alt="LangChain · Figure 245"></p>
<h3>Responsible AI</h3>
<ol><li>
Toxicity: LLM returns responses that can be potentially harmful or discriminatory towards protected groups or protected attributes
<ol type="a"><li>
How to mitigate?
<ol type="i"><li>
Careful curation of training data
</li><li>
Train guardrail models to filter out unwanted content
</li><li>
Diverse group of human annotators
</li></ol>
</li></ol>
</li><li>
Hallucinations:  LLM generates factually incorrect content
<ol type="a"><li>
How to mitigate?
<ol type="i"><li>
Educate users about how generative AI works
</li><li>
Add disclaimers
</li><li>
Augment LLMs with independent, verified citation databases
</li><li>
Define intended/unintended use cases
</li></ol>
</li></ol>
</li><li>
Intellectual Property: Ensure people aren't plagiarizing, make sure there aren't any copyright issues
<ol type="a"><li>
How to mitigate?
<ol type="i"><li>
Mix of technology, policy, and legal mechanisms
</li><li>
Machine &quot;unlearning&quot;
</li><li>
Filtering and blocking approaches
</li></ol>
</li></ol>
</li></ol>
<p>AWS Sagemaker Jumpstart (Model Hubs)</p>
<ol><li>
Easy to fine-tune
</li><li>
API to invoke the model
</li><li>
Easy to deploy
</li></ol>
<h2>What Matters to Lora</h2>
<p>Source <a href="https://thinkingmachines.ai/blog/lora/#what-matters-for-lora">Blog</a></p>
<p><strong>Why Lora?</strong></p>
<p>LoRA may offer advantages in the cost and speed of post-training, and there are also a few operational reasons to prefer it to full fine-tuning (henceforth, FullFT):</p>
<ul><li>
<strong>Multi-tenant serving.</strong> Since LoRA trains an adapter (i.e., the A and B matrices) while keeping the original weights unchanged, a single inference server can keep many adapters (different model versions) in memory and sample from them simultaneously in a batched way.
</li><li>
<strong>Layout size for training.</strong> When fine-tuning the whole model, the optimizer state needs to be stored along with the original weights, often at higher precision. As a result, FullFT usually requires an order of magnitude more accelerators than sampling from the same model does, and thus a different layout.
</li><li>
<strong>Ease of loading and transfer.</strong> With fewer weights to store, LoRA adapters are fast and easy to set up or transfer between machines.
</li></ul>
<p><strong>What Matters for Lora? </strong></p>
<ul><li>
For supervised fine-tuning on small-to-medium-sized instruction-tuning and reasoning datasets, LoRA performs the same as full fine-tuning.
</li><li>
For datasets that exceed LoRA capacity, LoRA underperforms FullFT. Rather than the loss reaching a distinct floor that it can’t go below, LoRA results in worse training efficiency that depends on the relationship between model capacity to dataset size.
</li><li>
In some scenarios, LoRA is less tolerant of large batch sizes than full fine-tuning — it pays a larger penalty in loss as batch size increases beyond some point. This penalty is not mitigated by increasing the LoRA rank; it is a property of the product-of-matrices parametrization, which has different training dynamics than optimizing the original weight matrix.
</li><li>
Even in small data settings, LoRA performs better when applied to all weight matrices, especially MLP and MoE layers. Attention-only LoRA underperforms even when we match the number of trainable parameters by using higher rank for attention-only LoRA.
</li><li>
LoRA performs equivalently to FullFT for reinforcement learning even with small ranks. We find that RL requires very low capacity, a result we anticipated based on information-theoretical arguments.
</li></ul>
<p><strong>Experiments For LoRA</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/229.png" width="694" height="487" alt="What Matters to Lora · Figure 229"></p>
<p>FullFT and high-rank LoRAs have similar learning curves with loss decreasing linearly with the logarithm of the number of steps. Medium and low-rank LoRAs fall off the minimum-loss learning curves at some threshold of steps that correlates with rank. Intuitively, learning slows down when the adapter runs out of capacity, which in turn is determined by rank.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/175.png" width="534" height="334" alt="What Matters to Lora · Figure 175"></p>
<p>We find that the optimal learning rate for FullFT is lower by a factor of 10 than for high-rank LoRAs. The optimal LR seems to be similar for all the LoRA runs across different ranks; we give a theoretical explanation for this finding below. However, there does seem to be some rank dependence, with lower optimal LR for rank=1 than for higher-rank LoRAs. The optimal LR changes by a factor of less than 2 between rank=4 and rank=512.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/030.png" width="700" height="339" alt="What Matters to Lora · Figure 30"></p>
<p>LoRA is less tolerant of large batch sizes than FullFT. The performance gap grows with larger batch sizes, independent of rank. For this next experiment, we used a small 10,000-example subset of OpenThoughts3.</p>
<p>The learning gap at large batches doesn’t seem to depend on rank, but rather seems to be a property of LoRA. The likely reason is that the product-of-matrices parametrization (BA) has less favorable optimization dynamics on this dataset than the full matrix (W). However, both LoRA and FullFT achieve their best loss at smaller batch sizes, so this gap may not matter as much in practice.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/436.png" width="668" height="340" alt="What Matters to Lora · Figure 436"></p>
<p>We investigated the effects of applying LoRA to different layers in the network. The original paper by Hu et al. recommended applying LoRA only to the attention matrices, and many subsequent papers followed suit, though a recent trend has been to apply it to all layers.</p>
<p>Indeed, we achieved far better results when applying LoRA to all layers, in particular, the MLP (including MoE) layers. In fact, applying LoRA to the attention matrices shows no additional benefits beyond applying it to the MLPs only.</p>
<p>Similar to our results, the QLoRA paper also found that LoRA performed worse than MLP or MLP+attention, though they found that MLP+attention &gt; MLP &gt; attention, whereas we found the first two to be roughly equal.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/269.png" width="668" height="338" alt="What Matters to Lora · Figure 269"></p>
<p>A key finding from our experiments is that LoRA fully matches the learning performance of FullFT when running policy gradient algorithms for reinforcement learning, even with ranks as low as 1.</p>
<p><strong>Learning Rate</strong></p>
<p>Optimal LR should be set higher for shorter training runs.</p>
<p>Source: <a href="https://docs.unsloth.ai/get-started/fine-tuning-llms-guide/lora-hyperparameters-guide">Key Fine-tuning Hyperparameters Guidance  </a></p>
<p><strong>Higher Learning Rates</strong>: Lead to faster initial convergence but can cause training to become unstable or fail to find an optimal minimum if set too high.</p>
<p><strong>Lower Learning Rates</strong>: Result in more stable and precise training but may require more epochs to converge, increasing overall training time. While low learning rates are often thought to cause underfitting, they actually can lead to <strong>overfitting </strong>or even prevent the model from learning.</p>
<p><strong>Typical Range</strong>: <code>2e-4</code> (0.0002) to <code>5e-6</code> (0.000005).</p>
<p>🟩 <em><strong>For normal LoRA/QLoRA Fine-tuning</strong></em>,<em> we recommend</em><strong> </strong><code><strong>2e-4</strong></code><strong> </strong><em>as a starting point. </em></p>
<p>🟦 <em><strong>For Reinforcement Learning</strong></em><em> (DPO, GRPO etc.), we recommend </em><code><strong>5e-6</strong></code><strong> . </strong></p>
<p>⬜ <em><strong>For Full Fine-tuning,</strong></em><em> lower learning rates are generally more appropriate.</em></p>
<p><strong>Epochs</strong></p>
<p>The number of times the model sees the full training dataset.</p>
<ul><li>
<strong>More Epochs:</strong> Can help the model learn better, but a high number can cause it to <strong>memorize the training data</strong>, hurting its performance on new tasks.
</li><li>
<strong>Fewer Epochs:</strong> Reduces training time and can prevent overfitting, but may result in an undertrained model if the number is insufficient for the model to learn the dataset's underlying patterns.
</li><li>
<strong>Recommended:</strong> 1-3 epochs. For most instruction-based datasets, training for more than 3 epochs offers diminishing returns and increases the risk of overfitting.
</li></ul>
<p><strong>LoRA or QLoRA</strong></p>
<p>LoRA uses 16-bit precision, while QLoRA is a 4-bit fine-tuning method.</p>
<ul><li>
<strong>LoRA: </strong>16-bit fine-tuning. It's slightly faster and slightly more accurate, but consumes significantly more VRAM (4× more than QLoRA). Recommended for 16-bit environments and scenarios where maximum accuracy is required.
</li><li>
<strong>QLoRA: </strong>4-bit fine-tuning. Slightly slower and marginally less accurate, but uses much less VRAM (4× less).
</li></ul>
<p><a href="#notes/deep-learning/nlp/nlp-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/deep-learning/computer-vision/transformer/transformer.md">← Transformer</a><a href="#notes/deep-learning/multi-modality/multi-modality.md">Multi-Modality →</a></nav>
</section>
