<section class="study-note">
<h1>AI Agent</h1>
<p>System Prompt:</p>
<ul><li>
<a href="http://SOUL.md">SOUL.md</a>: life goal details
</li><li>
<a href="http://IDENTITY.md">IDENTITY.md</a>: who am I (Agent Identity)
</li><li>
<a href="http://USER.md">USER.md</a>: who is the user
</li><li>
<a href="http://MEMORY.md">MEMORY.md</a>: Long term memory stores most important information such as preference
</li><li>
<a href="http://AGENTS.md">AGENTS.md</a>: Agent behavior
</li><li>
Which tools to use and how to use them
</li><li>
Where to find memory
</li><li>
Where to find skills
</li><li>
Previous N “chathistory”
</li><li>
Etc
</li></ul>
<p>Skills: serve as the SOP for certain behavior contains name, description and details</p>
<ul><li>
Skills / skill_a.md
</li></ul>
<p>Guardrail:</p>
<ul><li>
Prompt Level: when you see that prompt, do not proceed
</li><li>
System Level: always ask for human approval before proceeding
</li><li>
Input / Output Level: Certain LLM &amp; Rule-based Guardrail before sending to the LLM and before output to human
</li></ul>
<p>Memory:</p>
<ol><li>
Short-term memory: memory/<a href="http://yyyy-mm-dd.md">yyyy-mm-dd.md</a>*
</li><li>
Long-term memory: <a href="http://MEMORY.MD">MEMORY.MD</a>
</li><li>
Both short term and long term memory will be parsed and chunked for RAG use (semantic search + keyword search)
</li><li>
Memory_Search &amp; Memory_Get function: RAG
</li></ol>
<p>HeartBeat:</p>
<ul><li>
HEARTBEAT.md : every “m” minutes, read the markdown file to enhance certain behavior
</li></ul>
<p>When LLM calls, it will load system prompt, if context has too many information:</p>
<ol><li>
Summary the Previous N “chathistory” (This can be done iteratively)
</li><li>
Pruning:
<ol type="a"><li>
Soft Trim: for all Tool Output: trim the middle and only return the first and last part
</li><li>
Hard Clear: replace Tool output as: there is a tool output: xxx
</li></ol>
</li></ol>
<p>Context Engineering:</p>
<ol><li>
Background
</li><li>
One / few shot example (In context learning)
</li><li>
System prompt (Claude Opus 4.1 example) -&gt; Now those information will be loaded from markdown file
<ol type="a"><li>
The assistant is Claude, created by Anthropic
</li><li>
If asked about the Anthropic API, point to <a href="https://docs/anthropic.com">https://docs/anthropic.com</a>
</li><li>
If user is unhappy, suggest pressing the thumbs down button
</li><li>
Claude doesn’t provide info to make chemical or nuclear weapons
</li><li>
Claude never starts its response with ‘good question’
</li><li>
Claude’s knowledge cutoff is Jan 2025
</li><li>
Claude does not claim to be human or conscious
</li><li>
If corrected, Claude first thinks carefully before acknowledging
</li></ol>
</li><li>
Dialogue History (short term memory). Now stored in memory/yyyy-mm-dd.md *
</li><li>
Long term memory: Now stored in <a href="http://MEMORY.md">MEMORY.md</a>
<ol type="a"><li>
User preference
</li></ol>
</li><li>
Task specific
</li><li>
Additional information from RAG / Web Search
</li><li>
Tool Use example: &lt;tool&gt; &lt;/tool&gt;
</li><li>
Browser Use / Computer User
</li><li>
Output format &lt;output&gt;&lt;/output&gt;
</li><li>
Reasoning ( may or may not visible to human )
</li></ol>
<p>Long context will cause Lost in the Middle part / Lost in the conversation / Context Rot:</p>
<ul><li>
Duplicate memory
</li></ul>
<p>Context Engineering:</p>
<ul><li>
Select: Only select useful information (RAG) to the context + Reranking
<ul><li>
Tool selection RAG
</li><li>
Skills related RAG
</li><li>
Memory RAG
</li></ul>
</li><li>
Compress:
<ul><li>
Keep k previous conversion history and compress the rest of them (summary). However, all conversation will put into database for RAG to retrieve
</li><li>
Recursive compression / summary
</li><li>
Especially useful for computer use / browser user or long tool-output
</li><li>
Note: Long term memory will add to system prompt, so no compress
</li></ul>
</li><li>
Multi-Agent:
<ul><li>
Most context only in sub-agent’s context
</li><li>
However orchestrator agent only need to know the input and output to the sub-agent
</li></ul>
</li></ul>
<p>Self-evolving:</p>
<ol><li>
RAG on the most relevant previous conversation -&gt; use that as the prior experience in the context (StreamBench)
<ol type="a"><li>
Given incorrect sample may harm the model performance
</li></ol>
</li></ol>
<nav class="study-links"><a href="#notes/deep-learning/questions/questions.md">← Questions</a><a href="#notes/ai-agent/ai_agent_paper/ai_agent_paper.md">AI Agent Papers →</a></nav>
</section>
