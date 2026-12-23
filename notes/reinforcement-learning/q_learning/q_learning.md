<section class="study-note">
<h1>Q-Learning</h1>
<p>Q-Learning (Critic) is an <strong>off-policy</strong> value-based method that uses a TD approach to train its <strong>action-value</strong> function.</p>
<p>Before we jump into Q-learning, let's recall some of the concepts:</p>
<ul><li>
<strong>Off-policy:</strong> using a different policy for acting (inference) and updating (training).
</li><li>
<strong>Value-based method</strong><strong>:</strong> finds the optimal policy indirectly by training a value or action-value function that will tell us the value of each state or each state-action pair.
</li><li>
<strong>TD (temporal difference) approach</strong><em><strong>:</strong></em> updates its action-value function at each step instead of at the end of the episode.
</li></ul>
<p>Here are two types of Value-Based method:</p>
<ul><li>
<strong>State Value Function:</strong> For each state, the state-value function outputs the expected return if the agent starts at that state and then follows the policy forever afterward (for all future timesteps, if you prefer).
</li><li>
<strong>Action-value function:</strong> For each state and action, we calculate the value of the state-action pair (state, action). Hence the value of taking that action at that state.
</li></ul>
<p>Here are two approaches to calculate the cumulated reward after visiting a <strong>state</strong> or <strong>state-action</strong> pair.</p>
<p><strong>Monte-Carlo (MC) based approach</strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/582.png" width="800" height="450" alt="Q-Learning · Figure 582">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/585.png" width="800" height="450" alt="Q-Learning · Figure 585">
<p>As you can see, the MC method requires a complete episode of interaction before updating our value function.The problem is that to <strong>calculate EACH value of a state or a state-action pair, we need to sum all the rewards an agent can get if it starts at that state. </strong>This can be a computationally expensive process.</p>
<p><strong>Temporal Difference (TD) based approach</strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/562.png" width="800" height="450" alt="Q-Learning · Figure 562">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/589.png" width="800" height="450" alt="Q-Learning · Figure 589">
<p>To summarize:</p>
<ul><li>
With <strong>Monte Carlo</strong>, we update the value function from a complete episode, and so we use the actual accurate discounted return of this episode.
<ul><li>
Since the Monte Carlo method calculates G by summation of many steps. It is not biased but has large variance. This is because the actor and the environment both have randomness
</li></ul>
</li><li>
With <strong>TD Learning</strong>, we update the value function from a step, and we replace Gt which we don’t know, with an estimated return called the TD target.
<ul><li>
Since the TD method use Value function to estimate, it has bias but smaller variance<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/531.png" width="800" height="144" alt="Q-Learning · Figure 531">
</li></ul>
</li></ul>
<p>Now we are able to start our journey for Q Learning!</p>
<p><strong>Q-Learning is the algorithm we use to train our Q-function</strong>, an <strong>action-value</strong> function that determines the value of being at a particular state and taking a specific action at that state.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/138.png" width="800" height="450" alt="Q-Learning · Figure 138"></p>
<p>Internally, our Q-function is encoded by a<strong> Q-table,</strong> a table where each cell corresponds to a state-action pair value. Think of this Q-table as the <strong>memory or cheat sheet of our Q-function. </strong></p>
<p>The Q-table is initialized. That’s why all values are = 0. This table contains, for each state and action, the corresponding state-action values. For this simple example, the state is only defined by the position of the mouse. Therefore, we have 2*3 rows in our Q-table, one row for each possible position of the mouse. In more complex scenarios, the state could contain more information than the position of the actor.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/121.png" width="800" height="340" alt="Q-Learning · Figure 121"></p>
<p><strong>The Q-function uses a Q-table </strong>that has the value of each state-action pair.<strong> Given a state and action, </strong>our Q-function will search inside its Q-table to output the value.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/284.png" width="800" height="206" alt="Q-Learning · Figure 284"></p>
<p>If we recap, <em>Q-Learning</em> is the <strong>RL algorithm that:</strong></p>
<ul><li>
Trains a <em>Q-function</em> (an <strong>action-value function</strong>), which internally is a Q-table that contains all the <strong>state-action pair values.</strong>
</li><li>
Given a state and action, our Q-function will search its<strong> Q-table for the corresponding value.</strong>
</li><li>
When the training is done, <strong>we have an optimal Q-function, which means we have an optimal Q-table.</strong>
</li><li>
And if we have an optimal Q-function, we have an optimal policy since we know the best action to take at each state.<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/548.png" width="800" height="450" alt="Q-Learning · Figure 548">
</li></ul>
<p>In the beginning, <strong>our Q-table is useless since it gives arbitrary values for each state-action pair </strong>(most of the time, we initialize the Q-table to 0). As the agent <strong>explores the environment and we update the Q-table, it will give us a better and better approximation</strong> to the optimal policy.</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/511.png" width="800" height="450" alt="Q-Learning · Figure 511">
<p><strong>Q-Learning Algorithm</strong></p>
<p><strong>Step 1: Initialize Q-table </strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/532.png" width="800" height="450" alt="Q-Learning · Figure 532">
<p><strong>Step 2: Choose an action using the spilon-greedy strategy </strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/452.png" width="800" height="450" alt="Q-Learning · Figure 452">
<p>The epsilon-greedy strategy is a policy that handles the exploration/exploitation trade-off.</p>
<p>The idea is that, with an initial value of ɛ = 1.0:</p>
<ul><li>
With probability 1 - ɛ : we do exploitation (aka our agent selects the action with the highest state-action pair value).
</li><li>
With probability ɛ: we do exploration (trying random action).
</li></ul>
<p>At the beginning of the training, the probability of doing exploration will be huge since ɛ is very high, so most of the time, we’ll explore. But as the training goes on, and consequently our Q-table gets better and better in its estimations, we progressively reduce the epsilon value since we will need less and less exploration and more exploitation.</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/479.png" width="800" height="591" alt="Q-Learning · Figure 479">
<p><strong>Step 3: Perform action At, get reward Rt+1 and next state St+1 </strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/122.png" width="800" height="198" alt="Q-Learning · Figure 122"></p>
<p><strong>Step 4: Update Q(St, At)</strong></p>
<p>Remember that in TD Learning, we update our policy or value function (depending on the RL method we choose) after one step of the interaction.</p>
<p><strong>To produce our TD target, we used the immediate reward </strong>Rt+1(or Rt) plus the discounted value of the next state, computed by finding the action that maximizes the current Q-function at the next state. (We call that bootstrap).</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/554.png" width="800" height="216" alt="Q-Learning · Figure 554">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/461.png" width="800" height="270" alt="Q-Learning · Figure 461">
<p>Notice that the immediate reward for St is denoted as Rt+1. Sometimes, we can also denoted as Rt instead</p>
<nav class="study-links"><a href="#notes/reinforcement-learning/basic_concept/basic_concept.md">← Basic Concept</a><a href="#notes/reinforcement-learning/deep_q_learning/deep_q_learning.md">Deep Q Learning →</a></nav>
</section>
