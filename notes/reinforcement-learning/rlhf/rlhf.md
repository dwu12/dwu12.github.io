<section class="study-note">
<h1>RLHF (2018)</h1>
<p>RLHF: Reinforcement Learning with Human Feedback is a technique to help LLM generate outputs aligned with human preference. It's usually used in non-Verifiable tasks (we will cover Reinforcement Learning with Verifiable Rewards) in DeepSeek R1 &amp; GRPO), such as writing, summarization, etc.</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/438.png" width="800" height="236" alt="RLHF (2018) · Figure 438">
<figcaption><em>Image Source </em><a href="https://substack.com/@cwolferesearch/p-138218863"><em>Here</em></a></figcaption>
</figure>
<p>Why do we need Reinforcement Learning instead of SFT?</p>
<ol><li>
Training SFT needs domain experts to manually generate a lot of samples
</li><li>
SFT is trying to maximize the likelihood of human written text in the training sample, while we care about the quality of the generated LLM outputs. Both objectives are not always aligned
</li></ol>
<p>Common alignment criteria includes:</p>
<ul><li>
<strong>Fairness &amp; Inclusiveness: </strong>AI response should treat all people fairly, minimizing bias and ensuring accessibility for diverse groups.
</li><li>
<strong>Reliability &amp; Safety: </strong>AI response should be intended, minimizing risks and negative outcomes.
</li><li>
<strong>Helpfulness</strong>: AI response should be helpful to the user query
</li><li>
<strong>Factuality:</strong> No hallucination or generate wrong output
</li></ul>
<p>How does RLHF work (Usually multiple rounds / iterations for Step 3-5):</p>
<ol><li>
<strong>Human Demonstration Data Collection: </strong>Collect Human demonstration data
</li><li>
<strong>Train the model with SFT: </strong>Train the model over the Human demonstration data
</li><li>
<strong>Offline comparison Data Collection: </strong>Define a set of prompts, let LLM generate multiple responses per prompt. Human or LLM as a judge to rank the responses based on preference (usually given a pair of responses and let the judge to decide which one is better)
</li><li>
<strong>Train a reward model:</strong> a reward model is trained based on the preference dataset (Usually using Bradley Terry method)
</li><li>
Post Fine-tuning your LLM (policy) using reinforcement learning (E.g PPO)
</li></ol>
<p><strong>Training a Reward Model:</strong> The reward model is initialized with the same weight as the Policy LLM (pretrained model or SFT model) to ensure that the reward model shares the same world knowledge. The classification Head will be replaced by the regression head to predict the preference score</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/324.png" width="800" height="451" alt="RLHF (2018) · Figure 324">
<figcaption><em>Image Source </em><a href="https://substack.com/@cwolferesearch/p-138218863"><em>Here</em></a></figcaption>
</figure>
<p>Given the input pair (Chosen Output c and Reject Output r). We can use the Bradely-Terry model as the loss function. Recall Bradley-Terry can be defined exponential score as below:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/514.png" width="678" height="128" alt="RLHF (2018) · Figure 514">
<p>If we apply this to the LLM setting, we can get:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/496.png" width="800" height="106" alt="RLHF (2018) · Figure 496">
<p>The goal is to maximize the probability that the chosen response is preferred to the rejected response. Therefore we can form the loss function as below:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/552.png" width="662" height="66" alt="RLHF (2018) · Figure 552">
<p>The loss is very intuitive if you think about the sigmoid function and negative log function</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/567.png" width="362" height="370" alt="RLHF (2018) · Figure 567">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/458.png" width="312" height="211" alt="RLHF (2018) · Figure 458">
<ul><li>
If the reward for chosen response is greater than the reward for rejected response, the value will be large and positive, and the sigmoid function will reach to 1, in this case the negative log loss will be 0
</li><li>
If the reward for chosen response is less than the reward for rejected response, the value will be small and negative, and the sigmoid function will reach to 0, in this case the negative log loss will be infinite large
</li></ul>
<p>Therefore, the main idea for the negative log loss is for the model to output higher score for the chosen output and low score for the rejected output. Remember here, when training the reward model, we use pairs of ranked responses as the input. While when we perform RL training, we only put a single prompt as the input and let the reward model generate a single score associated with it.</p>
<p>To Fine-tune the LLM:</p>
<ol><li>
Each token is considered as a single time step
</li><li>
The entire episode is completed when the LLM see the &lt;EOS&gt; token, this is where the single reward get received
</li><li>
We use this reward to perform Reinforcement training normally with PPO we discussed before
</li></ol>
<p>Note that RLHF usually applies multiple rounds in the offline fashion, as we keep collecting new data over time.</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/328.png" width="800" height="493" alt="RLHF (2018) · Figure 328">
<figcaption><em>【Image Source </em><a href="https://substack.com/@cwolferesearch/p-138218863"><em>Here</em></a>】</figcaption>
</figure>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/314.png" width="800" height="342" alt="RLHF (2018) · Figure 314"></p>
<p><em>[Image from RLAIF Paper]</em></p>
<p><strong>Some tricks for RLHF: </strong></p>
<ol><li>
LLM trained using SFT over human reference data as the baseline
</li><li>
Add KL divergence to the RL objective to avoid mode collapse and catastrophic forgetting
</li><li>
Additional pre-training updates are mixed in the process to maintain the model performance
</li><li>
Data collection for single criteria at a time would be helpful (E.g only collect data for “safety” criteria then &quot;helpfulness&quot;, etc). This is because combining multiple criteria sometimes raise conflicts when human choose the preference response
</li><li>
RLAIF: RLHF requires a lot of human work for the data collection. We can use the modern LLM to provide feedback instead of humans
</li><li>
DPO instead of PPO: Compared to PPO which is training unstable, DPO is a reinforcement learning - free technique which doesn’t need a reward model. We will cover DPO in next section
</li><li>
Reject Sampling: During the RL training, instead of generating a single response, the LLM generate multiple responses and use the largest reward for gradient updates
</li><li>
Large size of model improves the quality of reward model
</li></ol>
<p>​​</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/091.png" width="800" height="335" alt="RLHF (2018) · Figure 91"></p>
<nav class="study-links"><a href="#notes/reinforcement-learning/trpo_ppo/trpo_ppo.md">← TRPO &amp; PPO</a><a href="#notes/reinforcement-learning/dpo/dpo.md">DPO →</a></nav>
</section>
