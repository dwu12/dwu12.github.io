<section class="study-note">
<h1>Reinforcement Learning</h1>
<h2>Basic Concept</h2>
<p>Sources from <a href="https://huggingface.co/learn/deep-rl-course/unit1/what-is-rl">HuggingFace Course</a></p>
<p>Reinforcement learning is a framework for solving control tasks (also called decision problems) by building <strong>agents</strong> that learn from the <strong>environment</strong> by interacting with it through <strong>trial and error </strong>and <strong>receiving rewards</strong> (positive or negative) as unique feedback.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/025.png" width="800" height="353" alt="Basic Concept · Figure 25"></p>
<ol><li>
Agent receives state S0 from the Environment: Receive the first frame of the game (Env)
</li><li>
Based on the state S0, the Agent takes Action A0:  Agent move to the right
</li><li>
The environment goes to a new state S1:  new frame
</li><li>
The environment gives some reward R1 to the Agent:  +1 / -1
</li></ol>
<p>The Agent’s goal is to <strong>Maximize</strong> its cumulative reward, called the <strong>expected return </strong></p>
<p>The<strong> </strong><strong>RL process is called a </strong>Markov Decision Process<strong> (MDP).</strong></p>
<p><strong>Why is the goal of the agent to maximize the expected return? </strong></p>
<ul><li>
Because RL is based on the reward hypothesis, which is that all goals can be described as the maximization of the expected return (expected cumulative reward).
</li><li>
That’s why in Reinforcement Learning, to have the best behavior, we aim to learn to take actions that maximize the expected cumulative reward.
</li><li>
The Markov Property implies that our agent needs <strong>only the current state</strong> to decide what action to take and <strong>not the history of all the states and actions</strong> they took before.
</li></ul>
<p><strong>Observation / State Space </strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/260.png" width="800" height="450" alt="Basic Concept · Figure 260"></p>
<p><strong>Action Space</strong></p>
<p>The Action space is the set of all possible actions in an environment. The actions can come from a <em>discrete</em> or <em>continuous space</em>:</p>
<ul><li>
Discrete Space: the number of possible action is finite (Super Mario Bros)
</li><li>
Continuous Space: the number of possible action is infinite (Self Driving Car)
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/183.png" width="800" height="450" alt="Basic Concept · Figure 183"></p>
<p><strong>Rewards and the discounting </strong></p>
<p>The reward is fundamental in RL because it’s the only feedback for the agent. Thanks to it, our agent knows if the action taken was good or not. The cumulative reward at each time step<strong> t </strong>can be written as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/480.png" width="800" height="341" alt="Basic Concept · Figure 480"><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/573.png" width="800" height="191" alt="Basic Concept · Figure 573">
<p>However, in reality, we can’t just add them like that. The rewards that come sooner (at the beginning of the game) are more likely to happen since they are more predictable than the long-term future reward.</p>
<p>To discount the rewards, we proceed like this:</p>
<ul><li>
We define a discount rate called <var>γ</var>. It must be between 0 and 1. Most of the time between 0.95 and 0.99.
</li><li>
The larger the <var>γ</var>, the smaller the discount. <strong>This means our agent cares more about the long-term reward.</strong>
</li><li>
On the other hand, the smaller the <var>γ</var>, the bigger the discount. <strong>This means our agent cares more about the short term reward (the nearest cheese).</strong>
</li></ul>
<p>Then, each reward will be discounted by gamma to the exponent of the time step. As the time step increases, the cat gets closer to us, so the future reward is less and less likely to happen.</p>
<p>Our discounted expected cumulative reward is:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/459.png" width="800" height="370" alt="Basic Concept · Figure 459">
<p><strong>Type of Tasks</strong></p>
<ul><li>
<strong>Episodic: </strong>Starting point and an ending point (a terminal state)
</li><li>
<strong>Continuing: </strong>task that continue forever (no terminal state)
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/286.png" width="800" height="450" alt="Basic Concept · Figure 286"></p>
<p><strong>The Exploration / Exploitation Trade-off</strong></p>
<ul><li>
<strong>Exploration</strong> is exploring the environment by trying random actions in order to find more information about the environment.
</li><li>
<strong>Exploitation</strong> is exploiting known information to maximize the reward.
</li></ul>
<p>Remember, the goal of our RL agent is to maximize the expected cumulative reward. However, we can fall into a common trap. We need to balance how much we explore the environment and how much we exploit what we know about the environment. Therefore, we must define a rule that helps to handle this trade-off.</p>
<ul><li>
<strong>Exploitation</strong>: You go to the same one that you know is good every day and take the risk to miss another better restaurant.
</li><li>
<strong>Exploration</strong>: Try restaurants you never went to before, with the risk of having a bad experience but the probable opportunity of a fantastic experience.
</li></ul>
<p><strong>How do we build an RL Agent that can select the actions that maximize its expected cumulative reward? </strong></p>
<ul><li>
<strong>The Policy </strong><var>π</var><strong>: </strong>the agent’s brain, The Policy <var>π</var> is the brain of our Agent, it’s the function that tells us what action to take given the state we are in. So it defines the agent’s behavior at a given time.<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/587.png" width="800" height="334" alt="Basic Concept · Figure 587">
</li></ul>
<p>This Policy is the function we want to learn, our goal is to find the optimal policy<strong> </strong><var>π</var><strong>*</strong>, the policy that maximizes expected return when the agent acts according to it. We find this <var>π</var><strong>*</strong> through training.</p>
<p>There are two approaches to train our agent to find this optimal policy <var>π</var><strong>*</strong>:</p>
<ul><li>
Directly, by teaching the agent to learn which action to take, given the current state: <strong>Policy-Based Methods.</strong>
</li><li>
Indirectly, teach the agent to learn which state is more valuable and then take the action that leads to the more valuable states: <strong>Value-Based Methods.</strong>
</li></ul>
<p><strong>Policy-Based Methods: </strong></p>
<p><strong>In Policy-Based methods, </strong>we learn a policy function directly. This function will define a mapping from each state to the best corresponding action. Alternatively, it could define a probability distribution over the set of possible actions at that state.</p>
<p><strong>Deterministic:</strong> A policy at a given state will always return the same action</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/211.png" width="800" height="450" alt="Basic Concept · Figure 211"></p>
<p><strong>Stochastic:</strong> Outputs a probability distribution over actions</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/173.png" width="800" height="450" alt="Basic Concept · Figure 173"></p>
<p><strong>Value-based Methods</strong></p>
<p>In value-based methods, instead of learning a policy function,<strong> we learn a value function</strong> that maps a state to the expected value of being at that state. The value of a state is the expected discounted return the agent can get if it starts in that state, and then acts according to our policy.</p>
<p>“Act according to our policy” just means that our policy is “going to the state with the highest value”.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/440.png" width="800" height="450" alt="Basic Concept · Figure 440"><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/073.png" width="800" height="450" alt="Basic Concept · Figure 73"></p>
<p>Whatever method you use to solve your problem, you will have a policy <var>π</var>. In the case of value-based methods, you don’t train the policy: your policy is just a simple pre-specified function (for instance, the Greedy Policy) that uses the values given by the value-function to select its actions.</p>
<p>So the difference is:</p>
<ul><li>
In policy-based training, the optimal policy (denoted <var>π</var>*) is found by training the policy directly.
</li><li>
In value-based training, finding an optimal value function (denoted Q* or V*, we’ll study the difference below) leads to having an optimal policy.<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/529.png" width="800" height="450" alt="Basic Concept · Figure 529">
</li></ul>
<p><strong>What is “Deep” in Deep Reinforcement Learning</strong></p>
<ul><li>
<strong>Use Neural Network to approximate </strong>
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/280.png" width="800" height="450" alt="Basic Concept · Figure 280"></p>
<p><strong>On Policy: </strong>The agent learned and the agent interacted with the environment is the same</p>
<p><strong>Off Policy: </strong>The agent learned and the agent interacted with the environment is the different</p>
<nav class="study-links"><a href="#notes/ai-agent/llm_agent_memory/llm_agent_memory.md">← LLM &amp; Agent Memory</a><a href="#notes/reinforcement-learning/q_learning/q_learning.md">Q-Learning →</a></nav>
</section>
