<section class="study-note">
<h1>AI Agent with LangChain and LangGraph</h1>
<p>LangChain Component:</p>
<ol><li>
Model: LangChain supports many model and aws services
</li><li>
Prompts: LangChian supports to store prompt into a prompt template
</li><li>
Parsers: Parse the output string into json files
</li><li>
Memory:
<ol type="a"><li>
ConversationBufferMemory
</li><li>
ConversationBufferWindowMemory
</li><li>
ConversationTokenBufferMemory
</li><li>
ConversationSummaryMemory
</li><li>
VectorDataMemory
</li><li>
EntityMemory
</li><li>
Store the conversation into a conventional database (key-value or SQL)
</li><li>
Can support multiple memory at a time
</li></ol>
</li><li>
Chains
<ol type="a"><li>
LLMChain
</li><li>
SimpleSequentialChain
</li><li>
RouterChain
</li></ol>
</li><li>
Question-Answering:
<ol type="a"><li>
RetrievalQA.from_chain_type
</li></ol>
</li><li>
Evaluation
<ol type="a"><li>
QAGenerateChain
<ol type="i"><li>
import langchain
</li><li>
langchain.debug = True
</li></ol>
</li><li>
QAEvalChain
</li></ol>
</li><li>
RAGs
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/180.png" width="800" height="229" alt="AI Agent with LangChain and LangGraph · Figure 180"></p>
<ol type="a"><li>
<strong>Document Loaders:</strong> return a list of documents in [pdf, html, json, word, etc (80+)]
<ol type="a"><li>
<strong>Document Split:</strong> chunk size, chunk overlap, chunk can be by tokens, characters, meta data, markdown data headers, languages
</li><li>
<strong>Vector Stores and Embeddings</strong>
</li><li>
<strong>Retrieval</strong>
<ol type="i"><li>
<strong>Maximum Marginal Relevance (MMR):</strong> Enforce Diversity in the search results
<ol><li>
Find fetch_k most relevant results -&gt; Find k diverse results
</li></ol>
</li><li>
<strong>Self-Query: </strong>use LLM to convert the user questions into a query, for example: “what are some movies about aliens made in 1980”
<ol><li>
-&gt; Filter metadata (eq 1980)
</li><li>
-&gt; Search term: Alien
</li></ol>
</li><li>
<strong>Compression:</strong> Increase the number of results you can put into the context by shrinking the responses to the only relevant information
</li><li>
<strong>Re-ranking</strong>
</li><li>
<strong>Combination above: </strong>For example, MMR + Compression
</li><li>
Some don’t use embeddings at all: SVM, TF-IDF
</li></ol>
</li><li>
<strong>Q&amp;A</strong>
<ol type="i"><li>
For short context window, we can use:
<ol><li>
Map-Reduce
</li><li>
Refine
</li><li>
Map-Rerank
</li></ol>
</li></ol>
</li><li>
ChatBot: Memory Involves
</li></ol>
</li><li>
Agent
<ol type="a"><li>
Function Calling: For example OpenAI, it has<strong> functions </strong>and <strong>function_call </strong>methods
<ol type="i"><li>
Accept additional arguments through which users can pass in descriptions of functions
</li><li>
If it is relevant, return the name of the function to use, along with a JSON object with the appropriate input parameters
</li><li>
This <strong>functions</strong> parameters and by replaced by bind
</li></ol>
</li><li>
ICEL (LangChain Expression Language): A new runnable protocol
<ol type="i"><li>
Chain = prompt template | LLM | OutputParser
</li><li>
invoke [ainvoke], stream [astream], batch [abatch]
</li><li>
input_shema , output_schema
</li><li>
Async, Batch, Streaming Support
</li><li>
Fallbacks (not only LLM but also entire chain)
</li><li>
Paralleism
<ol><li>
LLM calls can be time consuming
</li><li>
Any components that can be run in parallel are!
</li></ol>
</li><li>
Loggin is built in
</li></ol>
</li><li>
Pydantic: A data validation library for python
<ol type="i"><li>
Works with python type annotations, but rather than static type checking, they are actively used at runtime for data validation and conversion
</li><li>
Provides built-in methods to serialize / deserialize models to / from JSON, dictionaries, etc
</li><li>
LangChain leverages Pydantic to create JSON Scheme describing function
</li></ol>
</li><li>
Tools and routing
<ol type="i"><li>
Functions and services an LLM can utilize to extend its capabilities are named “tools” in LangChain
</li><li>
Search, Math, SQL
</li><li>
Select from multiple possible tools - called<strong> routing </strong>
</li></ol>
</li></ol>
</li></ol>
<pre><code class="language-python">from langchain.schema.agent import AgentFinish
def route(result):
    if isinstance(result, AgentFinish):
        return result.return_values['output']
    else:
        tools = {
            &quot;search_wikipedia&quot;: search_wikipedia,&#32;
            &quot;get_current_temperature&quot;: get_current_temperature,
        }
        return tools[result.tool].run(result.tool_input)</code></pre>
<ol type="a"><li>
Use case:
<ol type="i"><li>
Tagging: generate a structured output forming a function call
<ol><li>
LLM can evaluate the input text and generate structured output
</li><li>
Extraction: find and fill in the parameters of that schema
</li></ol>
</li></ol>
</li></ol>
<p>Agent Basic Flow:</p>
<ul><li>
Agents
<ul><li>
Are a combination of LLMs and Code
</li><li>
LLMs reason about what steps to take and call for actions
</li></ul>
</li><li>
Agent Loop
<ul><li>
Choose a tool to use
</li><li>
Observe the output of the tool
</li><li>
Repeat until a stopping condition is met
</li></ul>
</li><li>
Stopping conditions can be
<ul><li>
LLM determined
</li><li>
Hardcoded rules
</li></ul>
</li><li>
Utilize agent_executor to implements the agent loop, adds error handling, early stopping, tracing, etc
</li></ul>
<p>ReAct</p>
<p><em><strong>Simple ReAct Prompt: </strong></em></p>
<p><em>You run in a loop of Thought, Action, PAUSE, Observation. At the end of the loop you output an Answer; Use Thought to describe your thoughts about the question you have been asked.</em></p>
<p><em>Use Action to run one of the actions available to you - then return PAUSE. Observation will be the result of running those actions.</em></p>
<p><em>Your available actions are:</em></p>
<p><em>calculate:</em></p>
<p><em>e.g. calculate: 4 * 7 / 3</em></p>
<p><em>Runs a calculation and returns the number - uses Python so be sure to use floating point syntax if necessary</em></p>
<p><em>average_dog_weight:</em></p>
<p><em>e.g. average_dog_weight: Collie</em></p>
<p><em>returns average weight of a dog when given the breed</em></p>
<p><em>Example session:</em></p>
<p><em>Question: How much does a Bulldog weigh?</em></p>
<p><em>Thought: I should look the dogs weight using average_dog_weight</em></p>
<p><em>Action: average_dog_weight: Bulldog</em></p>
<p><em>PAUSE</em></p>
<p><em>You will be called again with this:</em></p>
<p><em>Observation: A Bulldog weights 51 lbs</em></p>
<p><em>You then output:</em></p>
<p><em>Answer: A bulldog weights 51 lbs</em></p>
<p>LangGraph:</p>
<ol><li>
An extension of LangChain that supports graphs
</li><li>
Single and Multi-agent flows are described and represented as graphs
</li><li>
Allows for extremely controlled “flows”
</li><li>
Built-in persistence allows for human-in-the-loop workflows
</li></ol>
<p>Nodes: Agents or Functions</p>
<p>Edges: connect nodes</p>
<p>Conditional edges: decisions</p>
<p>State: accessible to all parts of the graph, can be stored in a persistence layer</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/227.png" width="800" height="306" alt="AI Agent with LangChain and LangGraph · Figure 227"></p>
<p>Self-Refine</p>
<p>Code Generation with AlphaCodium</p>
<nav class="study-links"><a href="#notes/ai-agent/ai_agent_paper/agent_square/agent_square.md">← AgentSquare (2024)</a><a href="#notes/ai-agent/crewai/crewai.md">AI Agent with CrewAI →</a></nav>
</section>
