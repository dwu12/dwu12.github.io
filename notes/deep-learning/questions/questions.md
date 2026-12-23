<section class="study-note">
<h1>Questions</h1>
<ol><li>
CNN Inductive Bias:
<ol type="a"><li>
Shift invariance: CNNs can recognize patterns regardless of their spatial location
<ol type="i"><li>
This is due to the kernel of the CNN
</li></ol>
</li><li>
locality: allows efficiently learning hierarchical representations by focusing on local features before integrating them into more global, complex structures.
<ol type="i"><li>
This is due to early layer learns the edges / color and texture
</li><li>
When networks become deeper and deeper, the receptive field will be larger. (Receptive field refers to the pixels on the feature map that map back to the original images)
</li></ol>
</li></ol>
</li><li>
What is the definition of LSTM:
<ol type="a"><li>
<strong>LSTM</strong> introduces a memory cell and several gates that control the flow of information into and out of the cell. The memory cell stores information over time, while the gates decide what information to keep or discard at each time step. These gates, namely the forget gate, input gate, and output gate, respectively control the amount of old information to forget, the amount of new information to store, and the amount of information to output. By selectively remembering or forgetting information over long periods of time, LSTM is highly suited for tasks like speech recognition, language translation, and image captioning
</li></ol>
</li></ol>
<nav class="study-links"><a href="#notes/deep-learning/ssm/ssm.md">← SSM</a><a href="#notes/ai-agent/general_concept/general_concept.md">AI Agent General Concept →</a></nav>
</section>
