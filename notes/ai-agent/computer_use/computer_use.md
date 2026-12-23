<section class="study-note">
<h1>Computer Use</h1>
<p><em>Source: </em><a href="https://learn.deeplearning.ai/courses/building-toward-computer-use-with-anthropic/lesson/gi7jq/overview"><em>Antropic Computer Use</em></a></p>
<p>For the Anthropic model: set temperature = 0 will most likely give you deterministic results, not always.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/002.png" width="800" height="663" alt="Computer Use · Figure 2"></p>
<pre><code class="language-python">import base64
import mimetypes

def create_image_message(image_path):
    # Open the image file in &quot;read binary&quot; mode
    with open(image_path, &quot;rb&quot;) as image_file:
        # Read the contents of the image as a bytes object
        binary_data = image_file.read()
    # Encode the binary data using Base64 encoding
    base64_encoded_data = base64.b64encode(binary_data)
    # Decode base64_encoded_data from bytes to a string
    base64_string = base64_encoded_data.decode('utf-8')
    # Get the MIME type of the image based on its file extension
    mime_type, _ = mimetypes.guess_type(image_path)
    # Create the image block
    image_block = {
        &quot;type&quot;: &quot;image&quot;,
        &quot;source&quot;: {
            &quot;type&quot;: &quot;base64&quot;,
            &quot;media_type&quot;: mime_type,
            &quot;data&quot;: base64_string
        }
    }
&#32;&#32;&#32;&#32;
    return image_block

messages = [
    {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: [
            create_image_message(&quot;./images/invoice.png&quot;),
            {&quot;type&quot;: &quot;text&quot;, &quot;text&quot;: &quot;&quot;&quot;
                Generate a JSON object representing the contents
                of this invoice.  It should include all dates,
                dollar amounts, and addresses.&#32;
                Only respond with the JSON itself.
            &quot;&quot;&quot;
            }
        ]
    }
]

client = Anthropic()
MODEL_NAME=&quot;claude-3-5-sonnet-20241022&quot;


response = client.messages.create(
    model=MODEL_NAME,
    max_tokens=2048,
    messages=messages
)
print(response.content[0].text)</code></pre>
<h2>Prompt Engineering Tips</h2>
<ul><li>
<strong>Let Claude Think (CoT) </strong>
</li><li>
Be clear and direct
</li><li>
<strong>Use Prompt Templates </strong>
</li><li>
Give the model a role
</li><li>
<strong>Structure prompts with XML</strong>
</li><li>
Chain complex prompts
</li><li>
<strong>Use examples </strong>
</li></ul>
<h2>Prompt Caching</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/126.png" width="800" height="482" alt="Prompt Caching · Figure 126"></p>
<pre><code class="language-python">def make_cached_api_call():
    messages = [
        {
            &quot;role&quot;: &quot;user&quot;,
            &quot;content&quot;: [
                {
                    &quot;type&quot;: &quot;text&quot;,
                    &quot;text&quot;: &quot;&lt;book&gt;&quot; + book_content + &quot;&lt;/book&gt;&quot;,
                    &quot;cache_control&quot;: {&quot;type&quot;: &quot;ephemeral&quot;}
                },
                {
                    &quot;type&quot;: &quot;text&quot;,
                    &quot;text&quot;: &quot;What happens in chapter 5?&quot;
                }
            ]
        }
    ]

    start_time = time.time()
    response = client.messages.create(
        model=MODEL_NAME,
        max_tokens=500,
        messages=messages,
    )
    end_time = time.time()

    return response, end_time - start_time</code></pre>
<p><strong>For Multi-Turn, we can set the cache control to multiple conversations. The last one will be the new write point telling the API to write everything up to here and then you continue this pattern, reading everything from you can to the previous cache control point. </strong></p>
<p><strong> </strong></p>
<pre><code class="language-python">messages=[
    # ...long conversation so far
    {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: [
            {
                &quot;type&quot;: &quot;text&quot;,
                &quot;text&quot;: &quot;Hello, can you tell me more about the solar system&quot;,
            }
        ]
    },
    {
        &quot;role&quot;: &quot;assistant&quot;,
        &quot;content&quot;: &quot;Certainly! The solar system is the collection of celestial bodies that orbit our Sun. It consists of eight planets, numerous moons, asteroids, comets, and other objects. The planets, in order from closest to farthest from the Sun, are: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune. Each planet has its own unique characteristics and features. Is there a specific aspect of the solar system you'd like to know more about?&quot;
    },
    {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: [
            {
                &quot;type&quot;: &quot;text&quot;,
                &quot;text&quot;: &quot;Tell me more about Mars.&quot;,
                &quot;cache_control&quot;: {&quot;type&quot;: &quot;ephemeral&quot;}
            }
        ]
    },
    {
        &quot;role&quot;: &quot;assistant&quot;,
        &quot;content&quot;: &quot;I'd love to tell you about Mars.  Mars is....&quot;
    },
    {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: [
            {
                &quot;type&quot;: &quot;text&quot;,
                &quot;text&quot;: &quot;That's really neat.  Tell me about Pluto!&quot;,
                &quot;cache_control&quot;: {&quot;type&quot;: &quot;ephemeral&quot;}
            }
        ]
    },
]</code></pre>
<h2>Tool Use (Function Calling)</h2>
<p>What can you do with tool use?</p>
<ul><li>
Retrieve data
</li><li>
Query Databases
</li><li>
Interact with APIs
</li><li>
Execute Code
</li><li>
Search the web
</li><li>
Control a computer
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/195.png" width="800" height="451" alt="Tool Use (Function Calling) · Figure 195"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/064.png" width="800" height="448" alt="Tool Use (Function Calling) · Figure 64"></p>
<p>Tool Schemas</p>
<pre><code class="language-json">{
    &quot;name&quot;: &quot;get_user&quot;,
    &quot;description&quot;: &quot;Looks up a user by email, phone, or username.&quot;,
    &quot;input_schema&quot;: {
        &quot;type&quot;: &quot;object&quot;,
        &quot;properties&quot;: {
            &quot;key&quot;: {
                &quot;type&quot;: &quot;string&quot;,
                &quot;enum&quot;: [&quot;email&quot;, &quot;phone&quot;, &quot;username&quot;],
                &quot;description&quot;: &quot;The attribute to search for a user by (email, phone, or username).&quot;
            },
            &quot;value&quot;: {
                &quot;type&quot;: &quot;string&quot;,
                &quot;description&quot;: &quot;The value to match for the specified attribute.&quot;
            }
        },
        &quot;required&quot;: [&quot;key&quot;, &quot;value&quot;]
    }
}</code></pre>
<pre><code class="language-python">messages = [
    {
        &quot;role&quot;: &quot;user&quot;,
        &quot;content&quot;: &quot;Show me my orders.  My username is priya123&quot;
    }
]</code></pre>
<pre><code class="language-python">response = client.messages.create(
    model=MODEL_NAME,
    max_tokens=4096,
    tools=tools,
    messages=messages
)

print(response.content[-1])</code></pre>
<p>=&gt; ToolUseBlock(id='toolu_01BPeXycvGJtj6c1r3gaMCvE', input={'key': 'username', 'value': 'priya123'}, name='get_user', type='tool_use')</p>
<pre><code class="language-python">def process_tool_call(tool_name, tool_input):
    if tool_name == &quot;get_user&quot;:
        return db.get_user(tool_input[&quot;key&quot;], tool_input[&quot;value&quot;])
    elif tool_name == &quot;get_order_by_id&quot;:
        return db.get_order_by_id(tool_input[&quot;order_id&quot;])
    elif tool_name == &quot;get_customer_orders&quot;:
        return db.get_customer_orders(tool_input[&quot;customer_id&quot;])
    elif tool_name == &quot;cancel_order&quot;:
        return db.cancel_order(tool_input[&quot;order_id&quot;])

tool_use = response.content[-1]&#32;
tool_name = tool_use.name
tool_input = tool_use.input

tool_result = process_tool_call(tool_name, tool_input)

# This is the message you will send back to the model&#32;
{
    &quot;role&quot;: &quot;user&quot;,
    &quot;content&quot;: [
        {
            &quot;type&quot;: &quot;tool_result&quot;,
            &quot;tool_use_id&quot;: tool_use.id,
            &quot;content&quot;: str(tool_result),
        }
    ],
}</code></pre>
<p>Currently, For Antropic Claude model, Tools are processed one by one</p>
<p>Example:</p>
<ul><li>
<a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/GenAI/AI_Agent/tool_use.ipynb">Tool use Simple Chatbot example </a>
</li></ul>
<h2>Computer Use</h2>
<p>Computer Use is no more than a tool-use use case but give your agent control to a sandbox environment that can manipulate with computer such as clicking and searching information on the internet</p>
<p>Anthropic Example:</p>
<ul><li>
<a href="https://github.com/anthropics/anthropic-quickstarts/tree/main/computer-use-demo">Computer Use </a>
</li><li>
<a href="https://learn.deeplearning.ai/courses/building-toward-computer-use-with-anthropic/lesson/ljun5/computer-use">Computer Use Demo</a>
</li></ul>
<nav class="study-links"><a href="#notes/ai-agent/best-practice/best-practice.md">← Agentic Design Best Practice</a><a href="#notes/ai-agent/mcp/mcp.md">MCP →</a></nav>
</section>
