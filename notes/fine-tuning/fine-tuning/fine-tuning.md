<section class="study-note">
<h1>Fine Tuning</h1>
<h2>LLM Calculator</h2>
<ol><li>
Training: P(number of parameters) * Q(Quantization) / 8 (bits per bytes)
</li><li>
Inference: [P(number of parameters) * Q(Quantization) / 8 (bits per bytes)] * 1.2
<ol type="a"><li>
KV Cache per token = 2 * Q(Quantization) / 8 (bits per bytes)  * num_hidden_layer * hidden_size
</li><li>
KV Cache per token * 4096 (token) * 4 (concurrent requests)
</li></ol>
</li></ol>
<p>Additional memory overhead (2-3GB)</p>
<p><a href="https://arxiv.org/pdf/2308.10462">Exploring Parameter-Efficient Fine-Tuning Techniques for Code Generation with Large Language Models (2024)</a></p>
<p>Fine Tuning requires high computational costs for models with Billions parameters.</p>
<ul><li>
ICL (In-Context Learning)
</li><li>
RAG (Retrieval Augmented Generation)
</li></ul>
<p>However, both ICL and RAG introduce inconveniences, such as the need for designing contextually relevant prompts and the absence of learning task-specific parameters, thereby limiting downstream task performance</p>
<p>Limitation:</p>
<ul><li>
The introduction of extra input tokens in the prompt, which may be infeasible when the contextual information is too large.
</li><li>
The reliance on the quality and relevance of the retrieved examples.
</li></ul>
<p>Q1: How do LLMs and SLMs perform using ICL on the Conala and CodeAlpacaPy datasets?</p>
<ul><li>
ICL drastically improves the effectiveness of all models compared to a zero-shot prompt for code generation on Conala and CodeAlpacaPy
</li><li>
Increasing the number of ICL examples does not always lead to improvement in effectiveness. Models achieve peak effectiveness with eight and four examples for Conala and CodeAlpacaPy, respectively.
</li></ul>
<p>Answer to Q1: ICL drastically improves the effectiveness of all models compared to zero-shot. Our best model, CodeLlama-7B, achieves EM@10 scores of 29.83 (7.73) and 11.62 (7.01) on Conala and CodeAlpacaPy with ICL (zero-shot), respectively.</p>
<p>Q2: How do LLMs and SLMs perform using PEFT techniques on the Conala and CodeAlpacaPy datasets?</p>
<ul><li>
LLMs fine-tuned with LoRA, IA3, and Prompt tuning, i.e., a few millions of parameters, consistently outperform SLMs fully fine-tuned with hundreds of millions of parameters.
</li><li>
Among PEFT techniques, LoRA achieves the highest effectiveness for the LLMs and SLMs.
</li></ul>
<p>Answer to Q2: LLMs with PEFT consistently and significantly outperform SLMs under the same GPU limit. Specifically, the best-performing LLM with PEFT surpasses the best small model by 39.8– 72.3% in terms of EM@𝑘. Among different PEFT techniques, LoRA is the most effective. In addition, applying quantization with LoRA results in a drastic decrease in GPU usage while maintaining effectiveness on both datasets and accommodating the fine-tuning of larger models up to 34B parameters.</p>
<p>Q3: How does LoRA compare with ICL and RAG on the Conala and CodeAlpacaPy datasets?</p>
<ul><li>
LoRA significantly enhances the performance of all models compared to ICL and RAG for code generation on Conala and CodeAlpacaPy.
</li></ul>
<p>Answer to Q3: LoRA is superior to ICL and RAG on Conala and CodeAlpacaPy datasets across the three CodeLlama-7B variants.</p>
<p>Q4: Can we enhance the effectiveness of LLMs for code generation in the APPS dataset using LoRA and QLoRA?<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/276.png" width="800" height="367" alt="LLM Calculator · Figure 276"><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/061.png" width="800" height="207" alt="LLM Calculator · Figure 61"></p>
<ul><li>
QLoRA considerably reduces memory usage, achieving up to a 2-fold decrease compared to LoRA while improving or preserving the models’ effectiveness. Furthermore, QLoRA enables the fine-tuning of LLMs up to 34B parameters for less than 24GB of GPU memory.
</li><li>
LoRA and QLoRA improve CodeLlama-7B-Instruct’s effectiveness for code generation on the APPS dataset.
</li></ul>
<p>Answer to Q4: LoRA and QLoRA enhance CodeLlama-7B-Instruct’s effectiveness on APPs, particularly at the introductory level, with QLoRA-4bit boosting the average number of passed test cases by 52% and Pass@5 by 40%. However, improvements are less notable for interview and competition-level tasks.</p>
<p>Notably, QLoRA-4bit outperformed LoRA and QLoRA-8bit on the Conala and APPs datasets. We hypothesize that this improvement stems from the regularization effect of reducing weight precision to 4 bits, which helps stabilize fine-tuning and mitigates overfitting. These findings highlight the potential for more efficient PEFT techniques, though further exploration is needed to fully understand their broader applicability.</p>
<p>Terminology:</p>
<ol><li>
Prompt tuning involves the process of prepending virtual tokens to the input tokens of the LLM
</li><li>
Prefix tuning inserts virtual tokens in all the layers of the target model and thus requires learning more parameters.
</li></ol>
<p><u><em>These virtual tokens are differentiable, allowing them to be learned through backpropagation during fine-tuning, while the rest of the LLM remains frozen. </em></u></p>
<ol><li>
QLoRA combines LoRA with model quantization, enabling the fine-tuning of LLMs with less GPU memory by reducing the precision of floating point data types within the model
</li></ol>
<p>Key points about QLoRA:</p>
<ul><li>
<strong>4-bit Quantization:<br></strong>The core idea is to quantize the model weights down to 4 bits, which drastically reduces the storage space required for the model parameters.
</li><li>
<strong>NF4 Data Type:<br></strong>QLoRA utilizes a specific 4-bit quantization method called &quot;NormalFloat 4&quot; (NF4) which is designed to better represent the distribution of weights in neural networks, leading to better accuracy compared to other 4-bit quantization techniques.
</li><li>
<strong>Dequantization during computation:<br></strong>When performing calculations during forward and backward passes, the 4-bit quantized weights are dequantized back to a higher precision like 16-bit (BFloat16) to ensure accurate computations.
</li><li>
<strong>Low-Rank Adapters (LoRA):<br></strong>QLoRA often uses LoRA, a technique where only a small set of &quot;adapter&quot; parameters are fine-tuned while keeping the majority of the pre-trained model frozen, further reducing memory usage and improving training efficiency.
</li></ul>
<p>Evaluation Metric:</p>
<ul><li>
Exact Match (EM)
</li><li>
CodeBLEU
</li></ul>
<h2>Fine-Tune a Large Language Model with Multi-GPUs</h2>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/033.png" width="800" height="907" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 33">
<figcaption>Source from <a href="https://www.youtube.com/watch?v=mpuRca2UZtI">here</a></figcaption>
</figure>
<p>Introduction:</p>
<ol><li>
Forward &amp; Backward pass
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/257.png" width="800" height="460" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 257"></p>
<ol><li>
Memory Needed, assuming LLM is a 8B model
<ol type="a"><li>
FP 32: 8B params = 8 * 10^9 * 32bit = 32GB
</li><li>
FP 16: 8B params = 8 * 10^9 * 32bit = 16GB
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/226.png" width="800" height="357" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 226"></p>
<ol><li>
Activations
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/428.png" width="800" height="386" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 428"></p>
<ol><li>
Batch Size
<ol type="a"><li>
Batch size should be large enough to provide clear gradient
</li><li>
Generally 4-60M tokens per batch
</li><li>
DeepSeek V3 uses batch size 1920 for 32k context, which is 61M tokens
</li><li>
Gradient accumulation:
<ol type="i"><li>
Global batch size = mini batch size * gradient accumulation
</li><li>
(1920 = 16 * 120)
</li></ol>
</li></ol>
</li><li>
Challenges
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/450.png" width="800" height="249" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 450"></p>
<p>Part 1: Parameters, gradients and optimizer states</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/137.png" width="800" height="333" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 137"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/300.png" width="800" height="658" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 300"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/389.png" width="800" height="399" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 389"></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/524.png" width="800" height="832" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 524">
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/166.png" width="800" height="409" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 166"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/240.png" width="800" height="433" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 240"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/066.png" width="800" height="866" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 66"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/315.png" width="800" height="598" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 315"></p>
<p>Part 2: Activations</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/262.png" width="800" height="377" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 262"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/199.png" width="800" height="887" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 199"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/060.png" width="800" height="961" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 60"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/381.png" width="800" height="680" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 381"></p>
<p>Part 3: Quantization</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/409.png" width="800" height="465" alt="Fine-Tune a Large Language Model with Multi-GPUs · Figure 409"></p>
<nav class="study-links"><a href="#notes/world-model/world-model/world-model.md">← World Model</a><a href="#notes/continual-life-long-learning/continual-life-long-learning/continual-life-long-learning.md">Continual / Life-long Learning →</a></nav>
</section>
