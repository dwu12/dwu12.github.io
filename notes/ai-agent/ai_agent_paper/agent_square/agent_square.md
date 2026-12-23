<section class="study-note">
<h1>AgentSquare (2024)</h1>
<p><strong>Core Idea</strong></p>
<p>Automatically optimize LLM agent designs by leveraging the experience of published or evaluated modules. The goal is not to propose the most comprehensive, one-size-fits-all LLM agent design space, but rather to demonstrate that our modular design space enables researchers and intelligent search algorithms to fully exploit the potential of prior successful designs.</p>
<p><strong>Current Agentic System Limitation </strong></p>
<ol><li>
Need manually design tailored for specific tasks
</li><li>
Depend heavily on expert insight and intensive human labor
</li><li>
Struggling to adapt to novel tasks
</li><li>
LangChain and AutoGPT only provide operation-level components (cannot support module-level search that best exploits the potential of prior successful designs)
</li></ol>
<p><strong>Previous Solution</strong></p>
<ol><li>
Using LLMs to rewrite and optimize the prompts of existing agents
</li></ol>
<p>Limitation: limited in their ability to recombine the strengths of agentic modules discovered by different researchers and located in separate codebases. (Only focus on single architect)</p>
<ol><li>
Optimizing the configuration of multi-agent systems
</li></ol>
<p>Limitation: focus more on the role-playing and interaction patterns among multiple agents, rather than the design of agentic modules.</p>
<p><strong>Proposed Solution (MoLAS)</strong></p>
<p>MoLAS stands for <u><strong>Mo</strong></u>dularized <u><strong>L</strong></u>LM <u><strong>A</strong></u>gent <u><strong>S</strong></u>earch. It abstracts the modular design into 4 standardized IO categories: <strong>Planning, Reasoning, Tool Use and Memory</strong>. The idea for standardized IO is to:</p>
<ol><li>
Facilitating easy recombination of modules from different agentic systems and hence enabling efficient search for novel agents.
</li><li>
Make it highly extensible, allowing new agentic systems to be integrated as plug-in modules.
</li></ol>
<p><strong>Proposed Agent Search Framework (AgentSquare) </strong></p>
<ol><li>
<strong>Module evolution:</strong> leverages an evolutionary meta prompt to explore new modules through prompt-level optimization, which jointly models task descriptions, existing modules, and the performance of evaluated modules <strong>(trying to replace a module with a new novel one) </strong>
</li><li>
<strong>Module recombination:</strong> performs module-level optimization by leveraging the reasoning power of LLMs to strategically search for promising module combinations <strong>(trying to replace a module with an exist one) </strong>
</li><li>
<strong>Performance Predictor:</strong> implements an in-context surrogate model for newly proposed LLM agents, enabling us to skip unpromising candidates and significantly accelerate the search process.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/251.png" width="800" height="371" alt="AgentSquare (2024) · Figure 251"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/111.png" width="800" height="458" alt="AgentSquare (2024) · Figure 111"></p>
<p>Three main problem for simple recombination:</p>
<ol><li>
Large search space for cartesian product
</li><li>
Open-ended problem due to standardized IO interface
</li><li>
High cost of agent evaluation (Performance Predictor)
</li></ol>
<p><strong>Algorithm</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/424.png" width="800" height="428" alt="AgentSquare (2024) · Figure 424"></p>
<p><strong>Results (Task success rate) </strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/042.png" width="800" height="396" alt="AgentSquare (2024) · Figure 42"></p>
<nav class="study-links"><a href="#notes/ai-agent/ai_agent_paper/planbench/planbench.md">← PlanBench (2024)</a><a href="#notes/ai-agent/langchain/langchain.md">AI Agent with LangChain and LangGraph →</a></nav>
</section>
