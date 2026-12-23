<section class="study-note">
<h1>DPO (2023)</h1>
<ul><li>
DPO Paper <a href="https://arxiv.org/pdf/2305.18290">Here</a>
</li></ul>
<p><strong>Direct Preference Optimization</strong> is a new parameterization of the reward model in RLHF that enables extraction of the corresponding optimal policy in closed form, allowing us to solve the standard RLHF problem with only a simple classification loss. Compared to PPO (Recall we list a bunch of limitations from PPO section), DPO is <strong>stable, performant, and computationally lightweight</strong>, eliminating the need for sampling from the LM during fine-tuning or performing significant hyperparameter tuning.</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/337.png" width="800" height="287" alt="DPO (2023) · Figure 337">
<figcaption><em>[Image source from <a href="https://arxiv.org/pdf/2305.18290">DPO Paper</a>]</em></figcaption>
</figure>
<p>DPO implicitly optimizes the same objective as existing RLHF algorithms (reward maximization with a KL-divergence constraint) but is simple to implement and straightforward to train. Intuitively, the DPO update increases the relative log probability of preferred to dispreferred responses, but it incorporates a dynamic, per-example importance weight that prevents the model degeneration that we find occurs with a naive probability ratio objective. Like the reward model training, DPO also relies on a theoretical preference model (such as the Bradley-Terry model)</p>
<p><strong>Current LLM Training Stage:</strong> Pretraining -&gt; SFT / IFT -&gt; RLHF / PreFT -&gt; RLVR / RFT</p>
<p>Let dive into the equation and recall some of the concepts for DPO:</p>
<ul><li>
<strong>Static Preference Dataset: D</strong>
</li></ul>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/513.png" width="800" height="285" alt="DPO (2023) · Figure 513">
<ul><li>
<strong>Bredley-Terry Model</strong>
</li></ul>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/560.png" width="800" height="192" alt="DPO (2023) · Figure 560">
<ul><li>
<strong>Loss Function for Reward Model</strong>
</li></ul>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/534.png" width="800" height="54" alt="DPO (2023) · Figure 534">
<p>To Ensure a reward function with lower variance, prior works normalize the rewards such that:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/517.png" width="630" height="68" alt="DPO (2023) · Figure 517">
<ul><li>
<strong>RL Fine-Tuning Objective Function</strong><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/504.png" width="800" height="213" alt="DPO (2023) · Figure 504">
</li><li>
<strong>KL Divergence </strong><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/600.png" width="800" height="281" alt="DPO (2023) · Figure 600">
</li></ul>
<p>Now let's dive into the equation!</p>
<p><strong>Step 1: Show the KL-constrained Reward Maximization Objective </strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/555.png" width="800" height="64" alt="DPO (2023) · Figure 555">
<p><strong>Step 2: Rearrange the objective function to yield an implicit reward function </strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/481.png" width="800" height="498" alt="DPO (2023) · Figure 481">
<p>Now if you take a look at this part:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/472.png" width="800" height="103" alt="DPO (2023) · Figure 472">
<p>This looks pretty much the same as the KL divergence! But remember KL divergence is trying to compare the probability distribution. We already know <var>π</var> is a LLM (of course this is a probability distribution). How can we make sure the denominator is also a probability distribution?</p>
<p>To do that we define Z as below:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/545.png" width="684" height="138" alt="DPO (2023) · Figure 545">
<p>We define Z as the partition function. Partition function is a function of only x and the reference policy, and it doesn’t depend on the current policy. So we can define:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/564.png" width="772" height="124" alt="DPO (2023) · Figure 564">
<p>We can easily approve that this is a valid probability distribution as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/527.png" width="800" height="115" alt="DPO (2023) · Figure 527">
<p>Since Z(x) is not a function of y, we can re-organize the objective as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/467.png" width="800" height="213" alt="DPO (2023) · Figure 467">
<p>Again, since Z doesn’t depend on <var>π</var>, therefore the minimum is achieved by the policy to minimize the KL term. The KL value is 0 if and only if the two distributions are identical. Therefore we have the following optimal solution as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/592.png" width="800" height="104" alt="DPO (2023) · Figure 592">
<p>If we rearrange this, we can get the implicit reward function as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/501.png" width="800" height="354" alt="DPO (2023) · Figure 501">
<p><strong>Step 3: Apply the implicit reward model to the Bradley-Terry Model </strong></p>
<p>Recall the Bradley-Terry Model and the loss function</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/563.png" width="800" height="192" alt="DPO (2023) · Figure 563">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/498.png" width="800" height="54" alt="DPO (2023) · Figure 498">
<p>Now let’s apply the reward we have derived to it</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/571.png" width="800" height="167" alt="DPO (2023) · Figure 571">
<p><strong>Step 4: Train the LLM with Loss function </strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/455.png" width="800" height="75" alt="DPO (2023) · Figure 455">
<p><strong>Standard DPO Pipeline</strong></p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/082.png" width="800" height="290" alt="DPO (2023) · Figure 82">
<figcaption><em>[Image Source </em><a href="https://substack.com/@cwolferesearch/p-167254905"><em>Here</em></a><em>]</em></figcaption>
</figure>
<p><strong>DPO Training code</strong></p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/216.png" width="800" height="375" alt="DPO (2023) · Figure 216">
<figcaption><em>[Image Source </em><a href="https://substack.com/@cwolferesearch/p-167254905"><em>Here</em></a><em>]</em></figcaption>
</figure>
<p>Steps:</p>
<ol><li>
Get the log probabilities for each chosen and rejected completion by current policy and reference policy
</li><li>
For both current policy and reference policy, compute the probability ratio between chosen and rejected completions
</li><li>
Using the probability ratios to calculate DPO loss
</li></ol>
<p><strong>DPO Tricks:</strong></p>
<ol><li>
When you don’t have a reference model for a particular dataset. For example, you download a dataset from HuggingFace. To better align with the preference setting, you can perform SFT on chosen completion for the reference model. Then use that for DPO training. This preliminary SFT training stage ensures the reference policy in DPO is not too different from the true reference policy used to create the preference dataset.
</li><li>
The hyperparameter <var>β</var> need to be chosen carefully between [0,1]. Lower <var>β</var> will lead to more aggressive updates. Usually set <var>β</var> to 0.1 or 0.5
</li></ol>
<nav class="study-links"><a href="#notes/reinforcement-learning/rlhf/rlhf.md">← RLHF</a><a href="#notes/reinforcement-learning/reft/reft.md">ReFT →</a></nav>
</section>
