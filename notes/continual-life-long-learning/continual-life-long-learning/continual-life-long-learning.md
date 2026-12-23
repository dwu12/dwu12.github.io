<section class="study-note">
<h1>Continual / Life-long Learning</h1>
<p>Source: <a href="https://www.youtube.com/watch?v=EnWz5XuOnIQ&amp;t=2292s">https://www.youtube.com/watch?v=EnWz5XuOnIQ&amp;t=2292s</a></p>
<p>Why do base models / pre-trained models need to continue learning?</p>
<ol><li>
Knowledge update (President of the current U.S)
</li><li>
New Skills : understand another language
</li><li>
New concepts : new ways to interact with human
</li><li>
Obliviate: machine unlearning
</li></ol>
<p>How do I measure the success of continual learning?</p>
<ol><li>
Reliability: some modification objective get done
</li><li>
Generality: able to generalize
</li><li>
Locality: do not change un-related part
</li></ol>
<p>How can we change model behavior without any post-training or change model weight?</p>
<ol><li>
In-context learning / Context engineering
</li></ol>
<p>Only do post-training if your model cannot behavior well on prompt engineering / context engineering</p>
<p><strong>Use Gradient Descent to Fine-tuning model parameters</strong></p>
<ol><li>
Create Training data
</li><li>
Define training data
</li><li>
Which parameters in the foundation model can be trained
</li><li>
Optimization (Fine-tuning)
</li></ol>
<p>Pre-train style: Apple is red</p>
<p>SFT Style: &lt;input&gt;: what is the color of apple &lt;output&gt; red</p>
<p>RL Style : &lt;input&gt;: what is the color of apple &lt;output 1&gt; red (thumb up) &lt;output 2&gt; black (thumb down)</p>
<p>One Big Challenge is: Catastrophic Forgetting (model loss general ability). Solution:</p>
<ol><li>
Only fine-tune less parameters (LoRA) -&gt; LoRA learns less and Forgets Less
</li><li>
Add Regularization
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/010.png" width="800" height="279" alt="Continual / Life-long Learning · Figure 10"></p>
<ol><li>
Data Mixing / Experience Replay (new data + sample / original data)
</li><li>
On-Policy Distillation
</li></ol>
<p><strong>Model Editing </strong></p>
<ol><li>
Find which part of the Neural Net related to the training objective
</li><li>
Edit that part of Neural Net’s parameters
</li></ol>
<p>Rank-One Model Editing (ROME)</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/200.png" width="800" height="373" alt="Continual / Life-long Learning · Figure 200"></p>
<p><strong>Model Merging</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/105.png" width="800" height="434" alt="Continual / Life-long Learning · Figure 105"></p>
<p>Test-Time Training (TTT)</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/133.png" width="800" height="358" alt="Continual / Life-long Learning · Figure 133"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/204.png" width="800" height="445" alt="Continual / Life-long Learning · Figure 204"></p>
<nav class="study-links"><a href="#notes/fine-tuning/fine-tuning/fine-tuning.md">← Fine Tuning</a><a href="#notes/llm-inference/llm-inference/llm-inference.md">LLM Inference →</a></nav>
</section>
