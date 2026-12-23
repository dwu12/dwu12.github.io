<section class="study-note">
<h1>MCP</h1>
<p>All information is from <a href="https://huggingface.co/learn/mcp-course/unit0/introduction">HuggingFace Course</a> and <a href="https://learn.deeplearning.ai/courses/mcp-build-rich-context-ai-apps-with-anthropic/lesson/fkbhh/introduction">Deeplearning.ai</a></p>
<p><strong>Why MCP</strong></p>
<p>The AI ecosystem is evolving rapidly, with Large Language Models (LLMs) and other AI systems becoming increasingly capable. However, these models are often limited by their training data and lack access to real-time information or specialized tools. This limitation hinders the potential of AI systems to provide truly relevant, accurate, and helpful responses in many scenarios.</p>
<p>This is where Model Context Protocol (MCP) comes in. MCP enables AI models to connect with external data sources, tools, and environments, allowing for the seamless transfer of information and capabilities between AI systems and the broader digital world. This interoperability is crucial for the growth and adoption of truly useful AI applications.</p>
<p>MCP is often described as the “USB-C for AI applications.” Just as USB-C provides a standardized physical and logical interface for connecting various peripherals to computing devices, MCP offers a consistent protocol for linking AI models to external capabilities. This standardization benefits the entire ecosystem:</p>
<ul><li>
Users enjoy simpler and more consistent experiences across AI applications
</li><li>
AI application developers gain easy integration with a growing ecosystem of tools and data sources
</li><li>
Tool and data providers need only create a single implementation that works with multiple AI applications
</li><li>
The broader ecosystem benefits from increased interoperability, innovation, and reduced fragmentation
</li></ul>
<p><strong>Without a protocol like MCP</strong>, developers would need to create M (# of applications) × N (# of external tools, resources and prompts) custom integrations—one for each possible pairing of an AI application with an external capability.</p>
<p><strong>With MCP</strong>, MCP transforms this into an M+N problem by providing a standard interface: each AI application implements the client side of MCP once, and each tool/data source implements the server side once. This dramatically reduces integration complexity and maintenance burden.</p>
<p>In general, MCP is a unified interface for tools, resources and prompts that can be used in any AI applications and model providers</p>
<h2>MCP Architect</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/417.png" width="800" height="340" alt="MCP Architect · Figure 417"></p>
<p><strong>Host: </strong>The user-facing AI application that end-users interact with directly. Hosts initiate connections to MCP Servers and orchestrate the overall flow between user requests, LLM processing, and external tools.</p>
<p>Examples include:</p>
<ul><li>
AI Chat apps like OpenAI ChatGPT or Anthropic’s Claude Desktop
</li><li>
AI-enhanced IDEs like Cursor, or integrations to tools like Continue.dev
</li><li>
Custom AI agents and applications built in libraries like LangChain or smolagents
</li></ul>
<p>The Host’s responsibilities include:</p>
<ul><li>
Managing user interactions and permissions
</li><li>
Initiating connections to MCP Servers via MCP Clients
</li><li>
Orchestrating the overall flow between user requests, LLM processing, and external tools
</li><li>
Rendering results back to users in a coherent format
</li></ul>
<p>In most cases, users will select their host application based on their needs and preferences. For example, a developer may choose Cursor for its powerful code editing capabilities, while domain experts may use custom applications built in smolagents.</p>
<p><strong>Client: </strong>A component within the host application that manages communication with a specific MCP Server. Key characteristics include:</p>
<ul><li>
Each Client maintains a 1:1 connection with a single Server
</li><li>
Handles the protocol-level details of MCP communication
</li><li>
Acts as the intermediary between the Host’s logic and the external Serve
</li></ul>
<p><strong>Server:</strong> An external program or service that exposes capabilities (Tools, Resources, Prompts) via the MCP protocol. Servers:</p>
<ul><li>
Provide access to specific external tools, data sources, or services
</li><li>
Act as lightweight wrappers around existing functionality
</li><li>
Can run locally (on the same machine as the Host) or remotely (over a network)
</li><li>
Expose their capabilities in a standardized format that Clients can discover and use
</li></ul>
<p><strong>MCP Capabilities:</strong></p>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p><strong>Capability </strong></p></td><td colspan="1" rowspan="1"><p><strong>Description </strong></p></td><td colspan="1" rowspan="1"><p><strong>Example</strong></p></td></tr><tr><td colspan="1" rowspan="1"><p>Tools</p>
<p>(model control)</p></td><td colspan="1" rowspan="1"><p>Executable functions that the AI model can invoke to perform actions or retrieve computed data. Typically relating to the use case of the application.</p></td><td colspan="1" rowspan="1"><p>A tool for a weather application might be a function that returns the weather in a specific location.</p></td></tr><tr><td colspan="1" rowspan="1"><p>Resources</p>
<p>(App control)</p></td><td colspan="1" rowspan="1"><p>Read-only data sources that provide context without significant computation. E.g Files, database records, API Responses</p></td><td colspan="1" rowspan="1"><p>A researcher assistant might have a resource for scientific papers.</p></td></tr><tr><td colspan="1" rowspan="1"><p>Prompts</p>
<p>(User control)</p></td><td colspan="1" rowspan="1"><p>Pre-defined templates or workflows that guide interactions between users, AI models, and the available capabilities.</p></td><td colspan="1" rowspan="1"><p>A summarization prompt.</p></td></tr><tr><td colspan="1" rowspan="1"><p>Sampling</p></td><td colspan="1" rowspan="1"><p>Server-initiated requests for the Client/Host to perform LLM interactions, enabling recursive actions where the LLM can review generated content and make further decisions.</p></td><td colspan="1" rowspan="1"><p>A writing application reviewing its own output and decides to refine it further.</p></td></tr></table></div>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/390.png" width="786" height="283" alt="MCP Architect · Figure 390"></p>
<h2>Communication Flow</h2>
<ul><li>
<strong>User Interaction:</strong> The user interacts with the Host application, expressing an intent or query.
</li><li>
<strong>Host Processing: </strong>The Host processes the user’s input, potentially using an LLM to understand the request and determine which external capabilities might be needed.
</li><li>
<strong>Client Connection: </strong>The Host directs its Client component to connect to the appropriate Server(s).
</li><li>
<strong>Capability Discovery:</strong> The Client queries the Server to discover what capabilities (Tools, Resources, Prompts) it offers.
</li><li>
<strong>Capability Invocation:</strong> Based on the user’s needs or the LLM’s determination, the Host instructs the Client to invoke specific capabilities from the Server.
</li><li>
<strong>Server Execution: </strong>The Server executes the requested functionality and returns results to the Client.
</li><li>
<strong>Result Integration:</strong> The Client relays these results back to the Host, which incorporates them into the context for the LLM or presents them directly to the user.
</li></ul>
<p>A key advantage of this architecture is its <strong>modularity.</strong> A single Host can connect to multiple Servers simultaneously via different Clients. New Servers can be added to the ecosystem without requiring changes to existing Hosts. Capabilities can be easily composed across different Servers.</p>
<h2>JSON-RPC: The foundation communication protocol</h2>
<p>At its core, MCP uses JSON-RPC 2.0 as the message format for all communication between Clients and Servers. JSON-RPC is a lightweight remote procedure call protocol encoded in JSON, which makes it:</p>
<ul><li>
Human-readable and easy to debug
</li><li>
Language-agnostic, supporting implementation in any programming environment
</li><li>
Well-established, with clear specifications and widespread adoption
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/193.png" width="756" height="334" alt="JSON-RPC: The foundation communication protocol · Figure 193"></p>
<p>The protocol defines three types of messages:</p>
<p><strong>1. </strong><strong>Requests</strong></p>
<p>Sent from Client to Server to initiate an operation. A Request message includes:</p>
<ul><li>
A unique identifier (id)
</li><li>
The method name to invoke (e.g., tools/call)
</li><li>
Parameters for the method (if any)
</li></ul>
<p>Example Request:</p>
<pre><code class="language-json">{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;method&quot;: &quot;tools/call&quot;,
  &quot;params&quot;: {
    &quot;name&quot;: &quot;weather&quot;,
    &quot;arguments&quot;: {
      &quot;location&quot;: &quot;San Francisco&quot;
    }
  }
}
2. Responses
Sent from Server to Client in reply to a Request. A Response message includes:
The same id as the corresponding Request
Either a result (for success) or an error (for failure)
Example Success Response:
{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;result&quot;: {
    &quot;temperature&quot;: 62,
    &quot;conditions&quot;: &quot;Partly cloudy&quot;
  }
}
Example Error Response:
{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;id&quot;: 1,
  &quot;error&quot;: {
    &quot;code&quot;: -32602,
    &quot;message&quot;: &quot;Invalid location parameter&quot;
  }
}
3. Notifications
One-way messages that don’t require a response. Typically sent from Server to Client to provide updates or notifications about events.
Example Notification:
{
  &quot;jsonrpc&quot;: &quot;2.0&quot;,
  &quot;method&quot;: &quot;progress&quot;,
  &quot;params&quot;: {
    &quot;message&quot;: &quot;Processing data...&quot;,
    &quot;percent&quot;: 50
  }
}
Transport Mechanisms
JSON-RPC defines the message format, but MCP also specifies how these messages are transported between Clients and Servers. Two primary transport mechanisms are supported:
1. stdio (Standard Input/Output)
The stdio transport is used for local communication, where the Client and Server run on the same machine: The Host application launches the Server as a subprocess and communicates with it by writing to its standard input (stdin) and reading from its standard output (stdout).
Use cases for this transport are local tools like file system access or running local scripts.
The main Advantages of this transport are that it’s simple, no network configuration required, and securely sandboxed by the operating system.
HTTP + SSE (Server-Sent Events) / Streamable HTTP
The HTTP+SSE transport is used for remote communication, where the Client and Server might be on different machines: Communication happens over HTTP, with the Server using Server-Sent Events (SSE) to push updates to the Client over a persistent connection.
Use cases for this transport are connecting to remote APIs, cloud services, or shared resources.
The main Advantages of this transport are that it works across networks, enables integration with web services, and is compatible with serverless environments.
Recent updates to the MCP standard have introduced or refined “Streamable HTTP,” which offers more flexibility by allowing servers to dynamically upgrade to SSE for streaming when needed, while maintaining compatibility with serverless environments.</code></pre>
<h2>MCP Server</h2>
<p>Example:</p>
<ul><li>
<a href="https://huggingface.co/learn/mcp-course/unit1/sdk">HuggingFace MCP Server Code example </a>
</li></ul>
<h2>MCP Client</h2>
<p>Example:</p>
<ul><li>
<a href="https://huggingface.co/learn/mcp-course/unit1/mcp-clients">HuggingFace MCP Client Code example </a>
</li><li>
<a href="https://huggingface.co/learn/mcp-course/unit1/gradio-mcp">Gradio example </a>
</li></ul>
<h2>Additional Resources</h2>
<ul><li>
<a href="https://www.youtube.com/watch?v=kQmXtrmQ5Zg&amp;t=1s&amp;ab_channel=AIEngineer">Building Agents with Model Context Protocol</a> - Full Workshop with Mahesh Murag of Anthropic
</li><li>
<a href="https://github.com/maheshmurag/workshop-mcp-agent-example">Mahesh Workshop Agent Example</a> (this example shows the use of MCP agent: an example of a host or LLM-based application that is MCP compatible).
</li><li>
<a href="https://modelcontextprotocol.io/quickstart/user">Claude Desktop Setup</a> (you may need to download <a href="https://nodejs.org/en">Node.js</a>, and also <a href="https://github.com/astral-sh/uv?tab=readme-ov-file#installation">uv</a>)
</li><li>
<a href="https://modelcontextprotocol.io/quickstart/server#testing-your-server-with-claude-for-desktop">Testing your server with Claude Desktop</a> - If you’re a Windows user and using uv, you may need to put the full path to the uv executable in the command field.
</li><li>
<a href="https://modelcontextprotocol.io/docs/concepts/architecture">MCP core architectures</a>; <a href="https://github.com/modelcontextprotocol/python-sdk">MCP Python SDK</a>.
</li><li>
If you code with Typescript, check this <a href="https://www.aihero.dev/mcp-prerequisites">MCP course</a>.
</li><li>
<a href="https://github.com/daveebbelaar/ai-cookbook/tree/main/mcp/crash-course/6-run-with-docker">MCP server with Docker</a>
</li></ul>
<nav class="study-links"><a href="#notes/ai-agent/computer_use/computer_use.md">← Computer Use</a><a href="#notes/ai-agent/a2a/a2a.md">A2A →</a></nav>
</section>
