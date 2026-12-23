<section class="study-note">
<h1>Deepseek R1 &amp; GRPO (2025)</h1>
<p>Paper <a href="https://arxiv.org/pdf/2501.12948">Link</a></p>
<p>DeepSeek R1 presents a pure reinforcement learning method, obviating the need for human-labeled reasoning trajectories (usually for SFT). The proposed RL framework facilitates the emergent development of advanced reasoning patterns, such as <strong>self-reflection, verification, and dynamic strategy adaptation</strong> via RL training.</p>
<p>What is Reasoning in an LLM setting?</p>
<ul><li>
Instead of generating a direct final answer, the LLM will first generate a Long CoT (Chain of Thought / Reasoning Trace / Trajectory), then give a final answer based on the Long CoT. Notice that the Long CoT will normally not show to the users. Instead, a summary of the Long CoT will be presented to the users to understand its thought process
</li></ul>
<p>How does the DeepSeek reasoning model work?</p>
<ul><li>
The model is built on DeepSeek-V3-Base and employs the Group Relative Policy Optimization (GRPO) as the RL framework.
</li></ul>
<p>Why only use RL only without SFT?</p>
<ol><li>
Human-defined reasoning patterns may limit model exploration, whereas unrestricted RL training can better incentivize the emergence of novel reasoning capabilities in LLMs.
</li><li>
Human demonstration is very hard to get. It needs large human effort
</li></ol>
<p><strong>DeepSeek-R1-Zero</strong>: first stage model for R1 which relies exclusively on reinforcement learning without supervised fine-tuning via GRPO. Recall the following plot from PPO section</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/454.png" width="800" height="389" alt="Deepseek R1 &amp; GRPO (2025) · Figure 454">
<figcaption><em>[Image Source From </em><a href="https://arxiv.org/pdf/2501.12948"><em>DeepSeek R1 Paper</em></a><em>]</em></figcaption>
</figure>
<p>Recall that PPO is computational and memory heavy and that we need 4 models (policy model, reference model, reward model and value function model). GRPO is trying to remove the value function model by sampling a group of outputs. Lets first recall the PPO’s Objective function</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/538.png" width="800" height="77" alt="Deepseek R1 &amp; GRPO (2025) · Figure 538">
<p>The advantage function A is calculated with GAE for bias-variance tradeoff. However, under GRPO settings:</p>
<ul><li>
For each question q, GRPO samples a group of output {o1, o2, o3, … o_G} from the reference policy. Each output will have a corresponding reward {r1, r2, r3 … , r_G}. The advantage function is calculated as below. Here the same advantage is assigned to every token <strong>t</strong> in the sequence <strong>i</strong>
</li></ul>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/586.png" width="622" height="128" alt="Deepseek R1 &amp; GRPO (2025) · Figure 586">
<p>The GRPO objective is as follow:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/502.png" width="800" height="102" alt="Deepseek R1 &amp; GRPO (2025) · Figure 502"><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/525.png" width="800" height="61" alt="Deepseek R1 &amp; GRPO (2025) · Figure 525">
<p>Detailed Code Implementation <a href="https://rlhfbook.com/c/06-policy-gradients">here</a></p>
<p>In DeepSeek R1 paper, the reward model can be both:</p>
<ol><li>
Rule-Based reward for close-ended question (RLVR: Reinforcement Learning with verifiable Rewards)
<ol type="a"><li>
<strong>Accuracy rewards:</strong> evaluate whether the response is correct
</li><li>
<strong>Format rewards:</strong> complement the accuracy reward model by enforcing specific formatting requirements. In particular, the model is incentivized to encapsulate its reasoning process within designated tags, specifically ‘&lt;think&gt; ’ and ‘&lt;/think&gt; ’. This ensures that the model’s thought process is explicitly delineated, enhancing interpretability and facilitating subsequent analysis.
</li></ol>
</li><li>
Model reward for open-ended question: Like traditional RLHF with reward model trained with Bradley-Terry model we have discussed in RLHF section - Need to train the model
</li></ol>
<p>How is DeepSeek-R1 being trained?</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/334.png" width="800" height="400" alt="Deepseek R1 &amp; GRPO (2025) · Figure 334"></p>
<p>The DeepSeek R1 is trained with multiple-stage:</p>
<p><strong>Stage 0: Train DeepSeek R1 Zero Using GRPO only </strong></p>
<p>Using GRPO to train DeepSeek V3 Base, the reward model is a rule-based method for Accuracy &amp; Format. This will lead to DeepSeek R1 Zero. Since DeepSeek R1 Zero has couple issues like:</p>
<ol><li>
Poor readability
</li><li>
Language mixing
</li></ol>
<p><strong>Stage 1: Collect thousands of cold-start data that exhibits a conversational, human-aligned thinking process</strong></p>
<p>Collect thousands data from:</p>
<ol><li>
Using DeepSeek R1 Zero to collect input and output (long CoT) pairs. Filter out those with inaccurate or wrong format data points with reject sampling
<ol type="a"><li>
Reject Sampling (Best of N): generate N results and use the best results for SFT training data. Note Reject Sampling can be both used in training and inference time
</li></ol>
</li><li>
Direct prompt DeepSeek V3 to generate long CoT. Use human evaluation to manually filter and clean the data
</li></ol>
<p><strong>Stage 2: Train DeepSeek R1 Dev-1 and DeepSeek R1 Dev-2</strong></p>
<ol><li>
Use the SFT data generated in stage 1 to train a DeepSeek V3 Base in supervised manner to get DeepSeek R1 Dev-1 -&gt; This give the model initial reasoning capabilities
</li><li>
Use GRPO to train DeepSeek R1 Dev-1 with rule-based reward &amp; Language consistency to get DeepSeek R1 Dev-2
</li></ol>
<p><strong>Stage 3: Collect large amount of reasoning and Non-reasoning data and train Deep Seek R1 Dev-3</strong></p>
<p>Use DeepSeek R1 Dev-2 for another round of reject sampling to get the reasoning data, re-using DeepSeek V3 data for non-reasoning data. Train another DeepSeek V3 base model with SFT to get DeepSeek R1 Dev-3</p>
<p><strong>Stage 4: Train a DeepSeek R1 Model </strong></p>
<p>Use GRPO to train DeepSeek R1 Dev-3 with rule-based reward &amp; preference reward to get DeepSeek R1</p>
<p>Note here:</p>
<ol><li>
Rule Based Reward is normally a python matching to see whether the close-ended results are correct or the format is corrected embedded in &lt;think&gt; tag. For coding problem, this can be tested with an isolated coding interpreter to see whether the code compiles and how many test cases it passes
</li><li>
Model Based Reward is a LLM reward model like we discussed in the RLHF pipeline. It usually uses for open-ended question like: helpfulness, safety, etc
</li></ol>
<p><strong>Model Distillation</strong></p>
<p>In Particular. DeepSeek R1 Paper introduces distillation to reduce energy-intensive and computational resources. Specifically, Model Distillation is to fine-tune open-source foundation models such as Qwen  and LLaMA using a curated dataset comprising 800,000 samples generated with DeepSeek-R1. The models distilled from high-quality teacher outputs consistently outperform those trained directly on human-generated data.</p>
<p>For distilled models, only the SFT stage is included (no RL), even though incorporating RL could substantially boost model performance. Now the question is: can the model achieve comparable performance through the large-scale RL training for the small mode (7B)l discussed in the paper without distillation?</p>
<p>Two conclusions:</p>
<ol><li>
Distilling more powerful models into smaller ones yields excellent results, whereas smaller models relying on the large-scale RL mentioned in this paper require enormous computational power and may not even achieve the performance of distillation.
</li><li>
While distillation strategies are both economical and effective, advancing beyond the boundaries of human intelligence may still require more powerful base models and larger-scale reinforcement learning.
</li></ol>
<p><strong>What can a reasoning model do? </strong></p>
<ul><li>
Task decomposition
</li><li>
Self-criticism
</li><li>
Explore alternative solutions
</li></ul>
<p><strong>Additional Tricks for Inference time generation: </strong></p>
<ol><li>
Use Long CoT to generate more tokens: unlike traditional CoT, Long CoT usually is not provided to the human and it is not usually human readable. However, for certain model we can control the reasoning capability through: light, medium, heavy -&gt; corresponding to the length of CoT
</li><li>
Generate multiple outputs then use either (Super useful trick):
<ol type="a"><li>
Max
</li><li>
Average
</li><li>
Best of N (Reject Sampling)
</li><li>
Majority Vote
</li><li>
Weighted
</li></ol>
</li><li>
Self-refinement: use LLM or external LLM (LLM as a Judge) to provide feedback and then revise / refine the result
<ol type="a"><li>
Notice that the external critic can also be code-based such as a code interpreter to test whether the code compiles and pass all the unit tests
</li></ol>
</li><li>
Use beam decoding instead of greedy decoding
</li></ol>
<p>Future Research Ideas:</p>
<ul><li>
Improve GRPO (Dr GRPO, GDPO, etc)
</li><li>
Rubric-based reward model for open-ended questions
</li><li>
Curriculum Learning to improve RLVR
</li></ul>
<p>Examples for public models that generate human readable trajectories</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/512.png" width="800" height="568" alt="Deepseek R1 &amp; GRPO (2025) · Figure 512">
<p><strong>GRPO Limitations &amp; Tricks</strong></p>
<p>Source <a href="https://substack.com/@cwolferesearch/p-181791956">here</a></p>
<p>Starting from 2025, GRPO has gained a lot of attention on Research interests. Many Researchers notices certain limitations for GRPO especially in large scale RL training:</p>
<ul><li>
Instability and noise in training
</li><li>
Long response but incorrect answers
</li><li>
Collapse of the LLM’s entropy (reduced exploration)
<ul><li>
Entropy of policy’s next token prediction distribution serves as a proxy for exploration during RL training. We want entropy to lie in a reasonable range—not too low and not too high. Low entropy means that the next token distribution is too sharp (i.e., all probability is assigned to a single token), which limits exploration. On the other hand, entropy that is too high may indicate the policy is just outputting gibberish. Similarly to entropy, we can also monitor the model’s generation probabilities during RL training.
</li></ul>
</li><li>
Poor sample efficiency and slow learning.
</li></ul>
<p><strong>GRPO Training Tricks: </strong></p>
<ol><li>
<strong>GRPO needs relatively large batch size to work well</strong>
<ol type="a"><li>
Olmo 3 uses a batch size of 512 with 64 prompts and 8 rollouts per prompt
</li></ol>
</li><li>
<strong>Data should be diversity with high quality </strong>
<ol type="a"><li>
Olmo 3 incorporates several domains - math, coding, instruction following and general chat. It use another LLM to gauge prompt difficulty by measuring Pass@K performance to filter prompts that are too easy or too difficult
</li><li>
Certain categories of questions—specifically those that are easily guessable without any true reasoning—can damage the fidelity of RL training. For example, multiple choice questions can easily be reward hacked if the policy randomly guesses an answer to each question. Therefore, removing this style of easily-guessable questions from RL training is a common practic
</li></ol>
</li><li>
<strong>Zero Gradient Filtering: </strong>prompts for which the entire group of completions or rollouts in GRPO receive the same reward are removed (DAPO)
</li><li>
<strong>Active Sampling</strong>: to maintain a constant batch size despite filtering zero-gradient examples, additional samples are always available to replace those that are filtered out. (DAPO)
</li><li>
<strong>Token-Level Loss:</strong> the GRPO loss is normalized by the total number of tokens across the batch instead of per-sequence, which avoids instilling a length bias in the loss (DAPO).
</li><li>
<strong>No KL Loss:</strong> the KL divergence term is removed from the GRPO loss to allow for more flexibility in the policy updates, which is a common choice in recent reasoning research.
</li><li>
<strong>Clipping Upper Bound:</strong><strong> </strong>the upper bound in the PPO-style clipping used by GRPO is set higher than the lower bound to enable larger policy updates (DAPO).
</li><li>
<strong>Truncated Importance Sampling (TIS)</strong>: an extra importance sampling term is added to the GRPO loss to adjust for differences in log probabilities between engines used for training and inference (<a href="https://fengyao.notion.site/off-policy-rl">Off-policy-rl</a>)
</li><li>
<strong>No Standard Deviation</strong>: the standard deviation of rewards in a group is excluded from the denominator of the GRPO advantage calculation (Dr GRPO)
</li><li>
GDPO
</li></ol>
<p>Example modified GRPO objective for Olmo 3:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/159.png" width="800" height="234" alt="Deepseek R1 &amp; GRPO (2025) · Figure 159"></p>
<p>Additional Concepts:</p>
<ol><li>
<strong>Rollouts</strong>: given a set of prompts, sample multiple completions for each prompt using the current LLM.
</li><li>
<strong>Policy Updates</strong>: compute a weight update for the LLM using the sampled rollouts and the given objective function (e.g., from GRPO).
</li></ol>
<nav class="study-links"><a href="#notes/reinforcement-learning/reft/reft.md">← ReFT</a><a href="#notes/reinforcement-learning/dapo/dapo.md">DAPO →</a></nav>
</section>
