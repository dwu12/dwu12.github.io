<section class="study-note">
<h1>A2A</h1>
<p>Source <a href="https://a2a-protocol.org/latest/topics/what-is-a2a/">here</a></p>
<p><strong>A2A Definition</strong></p>
<p>The A2A protocol is an open standard that enables seamless communication and collaboration between AI agents. It provides a common language for agents built using diverse frameworks and by different vendors, fostering interoperability and breaking down silos. Agents are autonomous problem-solvers that act independently within their environment. A2A allows agents from different developers, built on different frameworks, and owned by different organizations to unite and work together.</p>
<p><strong>Why Use A2A</strong></p>
<p>A2A addresses key challenges in AI agent collaboration. It provides a standardized approach for agents to interact. This section explains the problems A2A solves and the benefits it offers.</p>
<p><strong>Problems that A2A Solves </strong></p>
<p>Consider a user request for an AI assistant to plan an international trip. This task involves orchestrating multiple specialized agents, such as:</p>
<ul><li>
A flight booking agent
</li><li>
A hotel reservation agent
</li><li>
An agent for local tour recommendations
</li><li>
A currency conversion agent
</li></ul>
<p>Without A2A, integrating these diverse agents presents several challenges:</p>
<ol><li>
<strong>Agent Exposure:</strong> Developers often wrap agents as tools to expose them to other agents, similar to how tools are exposed in a Multi-agent Control Platform (Model Context Protocol). However, this approach is inefficient because agents are designed to negotiate directly. Wrapping agents as tools limits their capabilities. A2A allows agents to be exposed as they are, without requiring this wrapping.
</li><li>
<strong>Custom Integrations:</strong> Each interaction requires custom, point-to-point solutions, creating significant engineering overhead.
</li><li>
<strong>Slow Innovation:</strong> Bespoke development for each new integration slows innovation.
</li><li>
<strong>Scalability Issues: </strong>Systems become difficult to scale and maintain as the number of agents and interactions grows.
</li><li>
<strong>Interoperability: </strong>This approach limits interoperability, preventing the organic formation of complex AI ecosystems.
</li><li>
<strong>Security Gaps: </strong>Ad hoc communication often lacks consistent security measures. The A2A protocol addresses these challenges by establishing interoperability for AI agents to interact reliably and securely.
</li></ol>
<p><strong>Understanding the Agent Stack: A2A, MCP, Agent Frameworks and Models</strong></p>
<p>A2A is situated within a broader agent stack, which includes:</p>
<ul><li>
<strong>A2A:</strong> Standardizes communication among agents deployed in different organizations and developed using diverse frameworks.
</li><li>
<strong>MCP: </strong>Connects models to data and external resources.
</li><li>
<strong>Frameworks (like ADK): </strong>Provide toolkits for constructing agents.
</li><li>
<strong>Models:</strong> Fundamental to an agent's reasoning, these can be any Large Language Model (LLM).
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/214.png" width="800" height="597" alt="A2A · Figure 214"></p>
<nav class="study-links"><a href="#notes/ai-agent/mcp/mcp.md">← MCP</a><a href="#notes/ai-agent/voice_agent/voice_agent.md">Voice Agent →</a></nav>
</section>
