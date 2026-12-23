<section class="study-note">
<h1>LLM Inference</h1>
<h2>Flash Attention</h2>
<p>Source:</p>
<ul><li>
Paper: <a href="https://arxiv.org/pdf/2205.14135">https://arxiv.org/pdf/2205.14135</a>
</li><li>
<a href="https://www.youtube.com/watch?v=vXb2QYOUzl4">YouTube</a>
</li></ul>
<p>Advantage:</p>
<ul><li>
Flash Attention Does Not change the attention calculation result
</li><li>
Plug and Play: can use in any attention model
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/092.png" width="800" height="325" alt="Flash Attention · Figure 92"></p>
<p>GPU SRAM (Like a workstation): Super Fast with low memory</p>
<p>GPU HBM (Like a storage): Slow but with high memory</p>
<p>Let’s Recall QKV in attention:</p>
<ol><li>
We can group k into certain chunks that fit for GPU SRAM and calculate dot product between K and Q
</li><li>
For each chunk, calculate the maximum of the dot product and pass this for the next chunk to keep searching maximum
</li><li>
Calulate softmax but
</li></ol>
<h2>KV Cache</h2>
<h2>Multi-query attention</h2>
<h2>Grouped-query attention</h2>
<h2>Multi-head latent attention</h2>
<h2>Sliding Window Attention</h2>
<h2>Streaming LLM</h2>
<h2>Pruning KV Cache</h2>
<h2>Speculative Decoding</h2>
<nav class="study-links"><a href="#notes/continual-life-long-learning/continual-life-long-learning/continual-life-long-learning.md">← Continual / Life-long Learning</a><a href="#notes/data-centric-ai/data-centric-ai/data-centric-ai.md">Data Centric AI →</a></nav>
</section>
