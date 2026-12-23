<section class="study-note">
<h1>Deep Q-Learning</h1>
<p>Limitation: Producing and updating a Q-table can become ineffective in large state space environments. The problem is that Q-Learning is a <em>tabular method</em>. This becomes a problem if the states and actions spaces are not small enough to be represented efficiently by arrays and tables. <strong>In other words: it is not scalable.</strong></p>
<p>Deep Q-Learning. Instead of using a Q-table, Deep Q-Learning uses a Neural Network that takes a state and approximates Q-values for each action based on that state. The best idea is to approximate the Q-values using a <strong>parametrized Q-function </strong><strong>Q_θ(s,a)</strong> This neural network will approximate, given a state, the different Q-values for each possible action at that state. And that’s exactly what Deep Q-Learning does.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/341.png" width="800" height="450" alt="Deep Q-Learning · Figure 341"></p>
<p>For example, as input, we take a <strong>stack of 4 frames</strong> passed through the network as a state and output <strong>a vector of Q-values for each possible action at that state</strong>. Then, like with Q-Learning, we just need to use our epsilon-greedy policy to select which action to take.</p>
<p>Why do we stack four frames together? We stack frames together because it helps us handle the problem of temporal limitation</p>
<p>In both Deep Q-Learning &amp; Q-Learning, the value function is a critic to evaluate how good the actor <var>π</var> is.</p>
<p>Remember in Q learning:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/546.png" width="480" height="98" alt="Deep Q-Learning · Figure 546">
<p>By following TD Method, we want to learn Q function such that</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/565.png" width="616" height="66" alt="Deep Q-Learning · Figure 565">
<p>Here the left side of the equation Q is the model output, where the right side of the equation is our training target. Since both side has the same training Q. During back propagation, both parameter updates will be added together which cause training unstable. Therefore, we normally fix the right Q network, and only update the Q network on the left side of the equation. The right Q network will mainly focus on generating targets, we call it <strong>target network.</strong>  Since the target network is fixed, the entire right side equation will also be fixed. In this way we turn the solution into a regression problem where we can measure it through mean square error. This trick is called <strong>fix target network</strong> trick</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/523.png" width="626" height="66" alt="Deep Q-Learning · Figure 523">
<p>After updating multiple times, we will replace target network Q to our trained network Q for further training</p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/583.png" width="93" height="27" alt="Deep Q-Learning · Figure 583">
<p><strong>Boltzmann exploration trick</strong></p>
<p>Previously in Q learning, we introduce <var>ϵ</var>-greedy method to balance between exploration and exploitation. There is another method we can use</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/595.png" width="546" height="140" alt="Deep Q-Learning · Figure 595">
<p>If it satisfied the following condition:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/598.png" width="386" height="66" alt="Deep Q-Learning · Figure 598">
<p>Here the T is the temperature:</p>
<ul><li>
If T is large, then all actions will have same probability
</li><li>
If T is small, action with large Q value will have large probability
</li></ul>
<p><strong>Experience replay Trick</strong></p>
<p>Remember the (<strong>fix the target network)</strong> trick, we need to update the target network when the Q function is trained several times, then we will need to resample the data again. How can we use the data more effectively?</p>
<p>We can use the current policy / actor <var>π</var> to interact with the environment and collect data, we put all the data into a buffer, we call this replay buffer or replay memory. This buffer could be very large. For example, the buffer can store 10,000 data in the following format</p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/475.png" width="118" height="27" alt="Deep Q-Learning · Figure 475">
<p>Every 1000 interactions, we will update the Q function. Therefore the buffer will contains data from different <var>π</var>. When we train and iterate the Q function, we sample a batch from the buffer. Of course this batch will have data from different policy <var>π</var>. This will introduce two benefit:</p>
<ol><li>
Spend less time to interact with environment frequently to collect the data
</li><li>
Data collected from different policy <var>π</var> introduce diversity, which could potentially boost the performance of training
</li></ol>
<p>Here is the typical <strong>Deep Q-learning</strong> algorithm:</p>
<ol><li>
Initialize Q-function (Q) and target Q-function <var>Q<sup>t</sup></var>
</li><li>
For each episode:
<ol type="a"><li>
For each time step t
<ol type="i"><li>
Give state s_t, take action a_t based on <var>ϵ</var>-greedy or Boltzmann exploration
</li><li>
Obtain reward r_t and reach to a new state s_t+1
</li><li>
Store (s_t, a_t, r_t and s_t+1) into buffer, if full, old data will be replaced
</li><li>
Sample a batch from the buffer
</li><li>
Update the parameters
</li></ol>
</li></ol>
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/500.png" width="626" height="66" alt="Deep Q-Learning · Figure 500">
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/561.png" width="80" height="24" alt="Deep Q-Learning · Figure 561">
<ol type="i"><li>
For every C (e.g C=100) step, reset
</li></ol>
<p><strong>Other Tricks: </strong></p>
<ol><li>
Double DQN
</li><li>
Dueling DQN
</li><li>
Prioritized Replay
</li><li>
Multi-Step
</li><li>
Nosiy Net
</li><li>
Distributional Q-function
</li><li>
A3C
</li><li>
Rainbow (Add 1-7)
</li></ol>
<nav class="study-links"><a href="#notes/reinforcement-learning/q_learning/q_learning.md">← Q-Learning</a><a href="#notes/reinforcement-learning/policy_gradient/policy_gradient.md">Policy Gradient →</a></nav>
</section>
