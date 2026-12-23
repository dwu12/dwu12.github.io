<section class="study-note">
<h1>τ -bench (2024)</h1>
<p><a href="https://arxiv.org/pdf/2406.12045">Paper Link</a></p>
<p><strong>Core Idea</strong></p>
<p>Under real-world system settings, Agents must:</p>
<ol><li>
<strong>Interact seamlessly with both humans and programmatic APIs</strong> over long horizons to incrementally gather information and resolve intents
</li><li>
Accurately <strong>adhere to complex policies and rules</strong> specific to a task or domain
</li><li>
Maintain <strong>consistency and reliability</strong> at scale, across millions of interactions
</li></ol>
<p><strong>Current Benchmark and Limitation</strong></p>
<p>Most existing benchmarks for agents and task-oriented dialogue systems focus on evaluating either <strong>conversational</strong> or <strong>tool-use capabilities.</strong></p>
<ul><li>
Tool Use: Ability to generate the right function calls from a set of functions in an API.
<ul><li>
Berkeley Function Calling Leaderboard (BFCL)
</li><li>
ToolBench
</li><li>
MetaTool
</li></ul>
</li></ul>
<p><strong>Limitation:</strong> only contain a single-step user interaction, where the human interacting with the agent provides an initial instruction containing all the required information,without any human-in-the-loop interaction and without the need to consult any domain-specific guidelines.</p>
<ul><li>
Conversation / Task-oriented dialogue: Build domain-specific offline datasets or user simulator
</li></ul>
<p><strong>Limitation: </strong>1) short conversation 2) only focus on showcasing the ability of LLMs to enable realistic simulations</p>
<p><strong>τ -bench</strong></p>
<p>τ -bench strands for <strong>T</strong>ool-<strong>A</strong>gent-<strong>U</strong>ser Interaction <strong>Bench</strong>mark, is to measure an agent’s ability to interact with (simulated) human users and programmatic APIs while following domain-specific policies in a consistent manner.</p>
<p><strong>Advantages: </strong></p>
<ol><li>
Focuses on a more realistic setting where the agent has to interact with human users to gather information and authorization.
</li><li>
Leverages the powerful text generation capabilities of state-of-the-art LMs to simulate realistic user utterances and long-context conversations using textual scenario descriptions, with the goal of evaluating agents.
<ol type="a"><li>
The stochastic sampling from LMs allows for diverse yet faithful variations in the dialogue when re-run with the exact scenario – this is extremely useful for testing agent consistency
</li></ol>
</li><li>
Use realistic user simulation to provide an accurate assessment of the reliability and robustness of AI agents for deployment in systems that undertake millions of real-world interactions with humans.
</li></ol>
<p><strong>Modular framework: </strong></p>
<ol><li>
Realistic databases and APIs
</li><li>
Domain-specific policy documents
</li><li>
Instructions for diverse user scenarios and corresponding ground truth annotations.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/184.png" width="800" height="607" alt="τ -bench (2024) · Figure 184"></p>
<p><strong>τ -Bench Breakdown: </strong></p>
<ol><li>
Databases and APIs
<ol type="a"><li>
Json database
</li><li>
Python functions as APIs
</li></ol>
</li><li>
Domain policy.
<ol type="a"><li>
Markdown domain policies
</li></ol>
</li><li>
User simulation:  Use a language model (gpt-4-0613) to simulate a human user interacting with the agent.
</li><li>
Task instances (Json format)
<ol type="a"><li>
An instruction for the user simulation (hidden from agents)
</li><li>
An annotation of the ground truth database write actions (and optionally, ground truth outputs for user questions)
</li></ol>
</li><li>
Reward
<ol type="a"><li>
Reward: 0 / 1
</li><li>
Whether the final database is identical to the unique ground truth outcome database
</li><li>
Whether the agent’s response to the user contain all necessary information
</li></ol>
</li><li>
Pass^k &amp; Pass@k
<ol type="a"><li>
Pass@k: The chance that at least one out of k i.i.d. task trials is successful, which captures the trend of agents enabling discovery of solutions with scaling of inference-time compute
</li><li>
Pass^k: The chance that all k i.i.d. task trials are successful, averaged across tasks.
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/360.png" width="800" height="88" alt="τ -bench (2024) · Figure 360"></p>
<p><strong>How to construct τ -bench: </strong></p>
<ul><li>
Stage 1: Manual schema and API design
<ul><li>
Manually design simplest possible database schemas, APIs, and policies with inspiration (and simplification) from their real-world counterparts.
</li></ul>
</li><li>
Stage 2: LM-assisted generation of data entries
<ul><li>
Once the data schema is set up, create an example entry and use gpt-4 to generate a systematic code snippet to sample scalable entries, and manually polish minor bugs in the code.
</li></ul>
</li><li>
Stage 3: Manual scenario generation and verification for the user simulator.
<ul><li>
To ensure the user instruction leads to a unique database outcome, write an initial user instruction, run a trial with gpt-4-turbo function calling agent, polish the user instruction by examining the trajectory, and do this iteratively until we are certain no ambiguities exist
</li><li>
Copy and edit agent actions and outputs for ground truth annotation, which is easier than annotating from scratch
</li></ul>
</li></ul>
<p><strong>Observations: </strong></p>
<ol><li>
The fragile nature of such agents in handling stochasticity and partial information, which is common in human-agent interaction
</li><li>
Current agents struggle with complex reasoning over databases, understanding and following ad-hoc policies, and handling compound (more than one) requests
</li><li>
Need improved common sense and numerical reasoning  over complex databases and user intents for future models.
</li><li>
Even SOTA LMs are far from being reliable for use in real-world settings.
</li><li>
Agents built on top of LM function calling lack sufficient consistency and rule-following ability to reliably build real-world applications.
</li></ol>
<p><strong>Challenges:</strong></p>
<ol><li>
Wrong argument or information provided: the challenge of complex database reasoning
<ol type="a"><li>
Weaker models and methods struggle with even more basic failures such as hallucinating argument
</li></ol>
</li><li>
Incorrect decision-making: the challenge of domain understanding and rule following
</li><li>
Partial resolution of compound requests
</li></ol>
<p><strong>Improvement: </strong></p>
<ol><li>
The user instruction might contain typos or ambiguities, which annotators can examine and fix
</li><li>
The user instruction may not contain all domain knowledge
</li><li>
The user simulation LM might have limited capacity at reasoning, calculation, longcontext memorization, or alignment with the instruction prompt
</li><li>
The domain policies can also be made more complex to match real-world scenarios
</li><li>
More evaluation metrics can be add
</li></ol>
<nav class="study-links"><a href="#notes/ai-agent/ai_agent_paper/hugginggpt/hugginggpt.md">← HuggingGPT (2023)</a><a href="#notes/ai-agent/ai_agent_paper/planning/planning.md">Understanding the planning of LLM agents: A survey (2024) →</a></nav>
</section>
