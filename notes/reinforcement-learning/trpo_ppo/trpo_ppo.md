<section class="study-note">
<h1>TRPO &amp; PPO (2017)</h1>
<p>Let’s recall our policy gradient function:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/487.png" width="672" height="114" alt="TRPO &amp; PPO (2017) · Figure 487">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/579.png" width="800" height="144" alt="TRPO &amp; PPO (2017) · Figure 579">
<p>Since both action <strong>a</strong> and state <strong>s</strong> are dependent on the current <var>θ</var>, this means every time when we update <var>θ</var>, we have to resample the rejectory <var>τ</var> data again. This is very time consuming. Can we use the sample from <var>π<sub>θ<sup>new</sup></sub></var> (or we call it <var>θ'</var>) to collect data, and use the data to train <var>θ</var>. Therefore, we can reuse the sample data multiple times. This is the trick for important sampling.</p>
<p><strong>Important Sampling</strong>: is a Monte Carlo method for evaluating properties of a particular distribution, while only having samples generated from a different distribution than the distribution of interest.</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/492.png" width="640" height="364" alt="TRPO &amp; PPO (2017) · Figure 492">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/551.png" width="572" height="128" alt="TRPO &amp; PPO (2017) · Figure 551">
<p>Here, instead of sampling from distribution <strong>p</strong>, we can sampling from distribution <strong>q</strong> and add the importance weight to it. However, in reality, distribution <strong>p </strong>and distribution <strong>q</strong> shouldn’t vary a lot. If you think about the variance equation:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/469.png" width="800" height="256" alt="TRPO &amp; PPO (2017) · Figure 469">
<p>Notice here although the Expectations are the same, the Variances have tiny differences. If p(x) and q(x) vary large, the variance will be big. In theory, if we sample <strong>multiple enough times</strong>, the result should be the same. However, if we only <strong>sample less times</strong>, the variance can be huge.</p>
<p>Now we learned Importance sampling, here is how we leverage it to our policy gradient method:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/556.png" width="770" height="200" alt="TRPO &amp; PPO (2017) · Figure 556">
<p>Here we use <var>θ'</var> to interact with the environment and collect data trajectory <var>τ</var>. Since data collection has nothing to do with our original policy / actor <var>θ.</var> We can create large amount of data and use them to update <var>θ</var> parameter multiple times. When <var>θ</var> trains multiple times, we can then sample again from <var>θ'</var>. This can be treated as off-policy. <em><strong>Notice, normally we think PPO is an on-policy method, while the data collection part can be treated as off-policy. </strong></em></p>
<p>In real-world scenario, when we update gradient, we don’t update at the entire trajectory <var>τ</var> level, instead, we update on each state (s_t) and action (a_t)</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/508.png" width="800" height="283" alt="TRPO &amp; PPO (2017) · Figure 508">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/520.png" width="302" height="66" alt="TRPO &amp; PPO (2017) · Figure 520">
<p>Here we assume:</p>
<p>This is because the probability of seeing state <strong>(St)</strong> should be the same regardless which actor / policy (<var>θ, θ'</var>) we use. Normally state St is controlled by the environment. For example, in gaming, most of the time the frame of the game is roughly the same. Another reason is that the probability of the setting state St is very hard to calculate. So we can just ignore them.</p>
<p>If you remember the log derivative rules:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/465.png" width="472" height="66" alt="TRPO &amp; PPO (2017) · Figure 465"><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/518.png" width="368" height="128" alt="TRPO &amp; PPO (2017) · Figure 518">
<p>We can get the objective function as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/535.png" width="776" height="128" alt="TRPO &amp; PPO (2017) · Figure 535">
<p>Here:</p>
<ul><li>
<var>θ'</var> is the actor interacts with the environment and collect data trajectories
</li><li>
<var>θ</var> is the parameter we want to optimize
</li></ul>
<p>Remember when we discuss important sampling, one of the constraints is p(x) and q(x) shouldn't vary too much. Therefore, we want <var>θ</var> and <var>θ'</var> to be as similar as possible. In order to make it possible, we add KL divergence constraint, this is TRPO (Trust Region Policy Optimization)</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/540.png" width="800" height="91" alt="TRPO &amp; PPO (2017) · Figure 540">
<p>You might notice that this constraint makes it hard for us to calculate and optimize gradients. This is where we have the PPO (Proximal Policy Optimization) Algorithm. PPO slightly changes the objective function and add KL loss to the objective function, here we have PPO-penalty:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/456.png" width="800" height="201" alt="TRPO &amp; PPO (2017) · Figure 456">
<p><strong>How to select and set </strong><var>β</var><strong> ?</strong></p>
<p>In the original PPO paper, this is called adaptive KL divergence. We first set up the maximum and minimum value for the KL loss we can accept</p>
<ul><li>
If we find KL loss &gt; Max(KL) we set, we want to increase the KL penalty by increasing <var>β</var>
</li><li>
If we find KL loss &lt; Min(KL) we set, we want to decrease the KL penalty by decreasing <var>β</var>
</li></ul>
<p>How PPO works:</p>
<ol><li>
Initiate policy parameter <var>θ</var>
</li><li>
In each iteration:
<ol type="a"><li>
Using  <var>θ</var>’ to interact with the environment and collect large account of {s_t, a_t} pair, based on the <var>θ</var>’ result, we can compute the Advantage function
</li><li>
Using PPO to update parameter <var>θ</var> multiple times
<ol type="i"><li>
If KL loss &gt; Max(KL) we set, increase the KL penalty by increasing <var>β</var>
</li><li>
If KL loss &lt;= Max(KL) we set, decrease the KL penalty by decreasing <var>β</var>
</li></ol>
</li></ol>
</li></ol>
<p>Now you might think it is still very complex to calculate KL divergence. PPO-2 provide a new method called PPO-clip which use a clip method to remove the KL divergence loss</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/486.png" width="800" height="77" alt="TRPO &amp; PPO (2017) · Figure 486">
<p>Here we use clip method to control the behavior distance between <var>θ</var> and <var>θ'</var></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/507.png" width="538" height="128" alt="TRPO &amp; PPO (2017) · Figure 507">
<p>The idea is very intuitive:</p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/581.png" width="61" height="23" alt="TRPO &amp; PPO (2017) · Figure 581">
<ul><li>
When A &gt; 0, we want to increase the
</li></ul>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/543.png" width="61" height="23" alt="TRPO &amp; PPO (2017) · Figure 543">
<ul><li>
When A &lt; 0, we want to decrease the
</li></ul>
<p>However, we don’t want the <var>θ</var> to be updated too far away from the <var>θ'</var>. In LLM world settings, <var>θ</var> is the model we want to optimize, where <var>θ'</var> is the old model (reference model) we have.</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/412.png" width="800" height="369" alt="TRPO &amp; PPO (2017) · Figure 412">
<figcaption><em>Image Source from </em><a href="https://arxiv.org/pdf/2501.12948"><em>DeepSeek R1 Paper</em></a><em> for PPO &amp; GRPO</em></figcaption>
</figure>
<p><strong>In LLM setting: </strong></p>
<p>Reward Model:</p>
<ul><li>
An LLM with additional projection head
</li><li>
Predict reward given the<strong> entire completion </strong>as input
</li><li>
Trained before the RL Training
</li></ul>
<p>Value Model:</p>
<ul><li>
An LLM with additional projection head (same as reward model)
</li><li>
Predict reward given the <strong>partial completion</strong> as input at every time t
</li><li>
Trained along with the RL Training
</li><li>
Warm start helps improve the stability
</li></ul>
<p>The limitation of PPO:</p>
<ol><li>
<strong>High compute and memory overhead:</strong> PPO needs to keep the copies of 4 LLMs in memory: Policy, Reference Policy, Reward Model, Value Model (Critic). Updating critic and policy together requires high computation
</li><li>
<strong>Training instability &amp; Hyperparameters: </strong>
<ol type="a"><li>
Which <var>ϵ</var> to use in the PPO
</li><li>
How many policy updates we need to do for batch of data
</li><li>
Should we add KL divergence loss to the reward or to the object function
</li><li>
How to choose the scaling factor <var>β</var> for KL divergence
</li><li>
If we use GAE, how to choose <var>λ</var>
</li></ol>
</li></ol>
<p>Common tricks for PPO:</p>
<ol><li>
Reward whitening
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/423.png" width="800" height="156" alt="TRPO &amp; PPO (2017) · Figure 423"></p>
<ol><li>
No Dropout: avoid using dropout in PPO as dropout will add noise to the model’s forward pass, making the computation unreliable
<ol type="a"><li>
Disable dropout in all: policy, reference policy, value function (critic), reward model
</li></ol>
</li><li>
Warm start for Critic can help training instability
</li><li>
Subtract KL divergence in reward instead of in loss function
</li></ol>
<p><strong>Potential Solutions for PPO:</strong> DPO &amp; GRPO</p>
<nav class="study-links"><a href="#notes/reinforcement-learning/policy_gradient/policy_gradient.md">← Policy Gradient</a><a href="#notes/reinforcement-learning/rlhf/rlhf.md">RLHF →</a></nav>
</section>
