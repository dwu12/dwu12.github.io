<section class="study-note">
<h1>Policy Gradient</h1>
<p><strong>Actor / Policy </strong><var>π</var><strong>:</strong></p>
<ul><li>
how to interact with the environment. For example, when playing go, Alpha Go will be the actor and knows where to put the go given the board
</li><li>
Normally a neural nets
</li></ul>
<p><strong>Reward: </strong>Measures how good the actor is</p>
<p><strong>Actions</strong>: Set of all possible actions in an environment</p>
<p><strong>Trajectory </strong><var>τ</var><strong>: </strong>The combination of all the state <strong>s</strong> and action <strong>a</strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/519.png" width="560" height="66" alt="Policy Gradient · Figure 519">
<p>Given the policy’s parameter <var>θ</var>, we can calculate the probability of a trajectory <var>τ</var> as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/537.png" width="800" height="50" alt="Policy Gradient · Figure 537">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/596.png" width="650" height="74" alt="Policy Gradient · Figure 596">
<p>In reinforcement learning, reward model will give reward score <strong>r</strong> based on the current state (<strong>s</strong>) and current action (<strong>a</strong>), you can re-think of trajectory <var>τ</var> as:</p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/460.png" width="80" height="52" alt="Policy Gradient · Figure 460">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/493.png" width="748" height="66" alt="Policy Gradient · Figure 493">
<p>What we want is to adjust policy <var>π</var> (actor) parameter <var>θ</var> to make the cumulative reward R as large as possible. However, R is a random variable given the following two randomness</p>
<ul><li>
Given the same state, the actor might choose different action
</li><li>
Environment change may also be random
</li></ul>
<p>What we can do is to estimate the expectation of R for all trajectory <var>τ</var>:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/489.png" width="672" height="114" alt="Policy Gradient · Figure 489">
<p>Since we want to maximize the accumulative reward, we can use gradient ascent. Here the reward model R doesn’t have to be differentiable. It can be a black box</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/584.png" width="460" height="114" alt="Policy Gradient · Figure 584">
<p>Now we can expand the above equation with <strong>log derivative rules</strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/526.png" width="634" height="418" alt="Policy Gradient · Figure 526">
<p>In reality, sometimes the Expectation might not be able to calculate as it need to calculate all the possible trajectory <var>τ</var>, we can approximate it by sampling N trajectory <var>τ</var> to calculate the gradient. Therefore:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/473.png" width="800" height="119" alt="Policy Gradient · Figure 473">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/497.png" width="650" height="154" alt="Policy Gradient · Figure 497">
<p>Remember we defined:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/544.png" width="800" height="50" alt="Policy Gradient · Figure 544">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/495.png" width="650" height="74" alt="Policy Gradient · Figure 495">
<p>Therefore we have:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/570.png" width="800" height="349" alt="Policy Gradient · Figure 570">
<p><em><strong>Notice </strong></em><var>p<sub>θ</sub></var><em><strong> is from our policy </strong></em><var>π</var><em><strong> and </strong></em><var>p</var><em><strong>is from the environment</strong></em></p>
<p>Now we can rewrite the derivative of the reward model, and objective function as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/575.png" width="778" height="714" alt="Policy Gradient · Figure 575">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/510.png" width="686" height="154" alt="Policy Gradient · Figure 510">
<p>Here the result is very intuitive, for a given state s if the action a can lead to positive total reward, then we want to increase the P(a|s), else if the total reward is negative, then we want to decrease the P(a|s). Finally we can use gradient ascent to adjust the parameter <var>θ</var></p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/464.png" width="109" height="27" alt="Policy Gradient · Figure 464">
<p><strong>Policy Gradient Steps: </strong></p>
<ol><li>
Initialize an actor / policy <var>π</var>
</li><li>
Repeat n times, in each iteration
<ol type="a"><li>
The actor interacts with environment to sample some new trajectories
</li><li>
Calculate derivative of the total reward
</li><li>
Update actor / policy <var>π</var>
</li></ol>
</li></ol>
<p><strong>Policy Gradient Tricks: </strong></p>
<ul><li>
<strong>Baseline:</strong> In certain use cases, the reward model could be all positive. In reality, we are sampling from the action space, it could be the case that some very good actions never been sampled while some sub-optimal actions sampled multiple times. In this case, the policy model <var>π</var> will learn sub-optimal solutions. Therefore, we want to introduce the baseline b to make the total reward both positive and negative. Where normally we chose b as:<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/577.png" width="712" height="66" alt="Policy Gradient · Figure 577">
</li></ul>
<p>Therefore, we can rewrite the equation as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/550.png" width="800" height="140" alt="Policy Gradient · Figure 550">
<ul><li>
<strong>Reward discount:</strong> Due to the randomness of the action in each state, the impact for future action should be small when the time t becomes large. We want to focus more on the current action. Therefore, we introduce a discount factor <var>γ</var>, where <var>γ∈ [0, 1]</var>
</li></ul>
<p>Therefore, we can rewrite the total reward as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/574.png" width="344" height="154" alt="Policy Gradient · Figure 574">
<ul><li>
<strong>Reward from time (t) onward:</strong>  When you think about the reward function, if the previous action has a very large reward, even if the following future actions lead to bad results, the total reward will still be positive. In order to focus on the real impact, we only care about the reward after the current action.
</li></ul>
<p>Therefore, the we can further rewrite the total reward as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/484.png" width="384" height="154" alt="Policy Gradient · Figure 484">
<p>Now if we combine every trick together, we will get the following formula:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/541.png" width="800" height="119" alt="Policy Gradient · Figure 541">
<p>Normally, people call the baseline b as a <strong>value function</strong>. This value function is <strong>state-dependent</strong> and can be estimated by a neural network. We call Reward (R) - Baseline (B) as the <strong>advantage function. </strong>Advantage function measures how good it is if we take an action other than other actions. We also call the advantage function as a <strong>critic</strong>.</p>
<p>We can approximate the value function with a neural network</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/516.png" width="800" height="155" alt="Policy Gradient · Figure 516">
<p>Here is the loss for value function:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/528.png" width="800" height="124" alt="Policy Gradient · Figure 528">
<p>Recall from the Q learning:</p>
<ul><li>
Q(s,a) is the cumulated reward expected to be obtained after taking action <strong>a</strong> at state <strong>s</strong><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/593.png" width="800" height="61" alt="Policy Gradient · Figure 593">
</li></ul>
<p>We can write the <strong>Advantage Function</strong> as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/568.png" width="620" height="66" alt="Policy Gradient · Figure 568">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/597.png" width="800" height="144" alt="Policy Gradient · Figure 597">
<p>Recall that:</p>
<ul><li>
Q function is state-action function, it measures the expected cumulated reward when choosing action (<strong>a</strong>) in state (<strong>s</strong>) via the policy <var>π</var>
</li><li>
Value function is a state function, it measures the expected cumulated reward when seeing a state (<strong>s</strong>) via the policy <var>π</var>
</li></ul>
<p>Therefore, the Advantage function is very intuitive. It tells how useful or how good a given Action (<strong>a</strong>) is taking compared to the general expected reward from State (<strong>s</strong>). If the Advantage is positive, that means the action (a) is higher than the expected, then that’s a good action!</p>
<p>Here are multiple approaches we can calculate the Advantage function:</p>
<p><strong>Monte-Carlo</strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/599.png" width="800" height="51" alt="Policy Gradient · Figure 599">
<p><strong>Temporal-Difference</strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/503.png" width="626" height="72" alt="Policy Gradient · Figure 503">
<p><strong>Generalized Advantage Estimation (GAE)</strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/542.png" width="800" height="213" alt="Policy Gradient · Figure 542">
<p><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/353.png" width="74" height="20" alt="Policy Gradient · Figure 353"></p>
<p><strong>Notice: </strong></p>
<ul><li>
Monte-Carlo calculation is based on the single trajectory with all rewards calculated. Thus it is <strong>low bias but high variance </strong>
</li><li>
Temporal-Difference use Value function to estimate the total reward, thus it is <strong>high bias but low variance</strong>
</li><li>
Generalized Advantage Estimation is the balance between Monte-Carlo and Temporal-Difference, which gives robust estimation
</li></ul>
<p>Now if you combine them all, you will have the Actor-Critic methods (Advance policy gradient):</p>
<ol><li>
Initiate policy network <strong>(Actor)</strong> and value network <strong>(Critic)</strong>
</li><li>
Collect {state, action, reward} and the corresponding Q function
</li><li>
Update both value network and policy network
</li></ol>
<p><strong>In LLM setting</strong></p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/569.png" width="800" height="674" alt="Policy Gradient · Figure 569">
<figcaption>[Image source from <a href="https://cameronrwolfe.substack.com/p/ppo-llm">here</a>]</figcaption>
</figure>
<p>Here are two settings for LLM:</p>
<ul><li>
<strong>Bandit formulation</strong>: the entire completion or response from the LLM is modeled as a single action.
</li><li>
<strong>Markov Decision Process (MDP) formulation</strong>: each token within the LLM’s output is modeled as an individual action. This is how PPO how in LLM setting
</li></ul>
<p><strong>RL training in LLM:</strong> We first sample a batch of prompts and generate completions to the prompt via our policy (LLM). Then we compute the reward for these completions and use rewards to update policy</p>
<nav class="study-links"><a href="#notes/reinforcement-learning/deep_q_learning/deep_q_learning.md">← Deep Q Learning</a><a href="#notes/reinforcement-learning/trpo_ppo/trpo_ppo.md">TRPO &amp; PPO →</a></nav>
</section>
