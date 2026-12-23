<section class="study-note">
<h1>AI Agent with CrewAI</h1>
<p>Simple LangChain Agent Example:</p>
<pre><code class="language-python">from langchain.agents.agent_toolkits import create_python_agent
from langchain.agents import load_tools, initialize_agent
from langchain.agents import AgentType
from langchain.tools.python.tool import PythonREPLTool
from langchain.python import PythonREPL
from langchain.chat_models import ChatOpenAI
from langchain.agents import tool
from datetime import date

@tool
def time(text: str) -&gt; str:
    &quot;&quot;&quot;Returns todays date, use this for any \
    questions related to knowing todays date. \
    The input should always be an empty string, \
    and this function will always return todays \
    date - any date mathmatics should occur \
    outside this function.&quot;&quot;&quot;
    return str(date.today())

agent= initialize_agent(
    tools + [time],&#32;
    llm,&#32;
    agent=AgentType.CHAT_ZERO_SHOT_REACT_DESCRIPTION,
    handle_parsing_errors=True,
    verbose = True)</code></pre>
<p>Approach when context length is not enough, Map Reduce is fast but will not always give you better results</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/191.png" width="800" height="734" alt="AI Agent with CrewAI · Figure 191"></p>
<nav class="study-links"><a href="#notes/ai-agent/langchain/langchain.md">← AI Agent with LangChain and LangGraph</a><a href="#notes/ai-agent/design-examples/design-examples.md">Agentic Design Examples →</a></nav>
</section>
