<section class="study-note">
<h1>Voice Agent</h1>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/435.png" width="800" height="273" alt="Voice Agent · Figure 435">
<figcaption><em>Source: </em><a href="https://www.deeplearning.ai/short-courses/building-ai-voice-agents-for-production/"><em>Build Voice Agent</em></a></figcaption>
</figure>
<p>Voice Agent Stack Components<br></p>
<ul><li>
Automatic Speech Recognition (ASR), also known as Speech-to-Text (STT): the task of transcribing a given audio signal to text
<ul><li>
Audio -&gt; Text
</li></ul>
</li><li>
LLMs and LLM Agent: generate a response to the transcribed query
<ul><li>
Text -&gt; Text or multimodal response (e.g. text and images)
</li></ul>
</li><li>
Text-to-Speech (TTS), also known as Speech Synthesis: the task of generating natural and intelligible speech from text
<ul><li>
Text -&gt; Audio
</li></ul>
</li><li>
Voice Activity Detection (VAD): detecting presence / absence of human speech in audio
</li><li>
End of Turn / Utterance detection (EOU): detecting whether a speaker has finished their conversation
</li></ul>
<p><strong>Live conversation requires low latency audio streaming </strong></p>
<p>Approach: Real Time Peer-to-Peer Communication</p>
<ul><li>
Web Real-Time Communication (WebRTC) is a free and open-source project providing web browsers and mobile applications with real-time communication via APIs, built on UDP
</li><li>
WebSockets network communication protocol to establish a client-server “handshake”
</li><li>
Core elements: asynchronous processing AND careful management of I/O streams &amp; streaming APIs (i.e SST / TTS / LLM)
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/327.png" width="800" height="276" alt="Voice Agent · Figure 327"></p>
<p><strong>Unique Challenges: </strong></p>
<ul><li>
Speech and text artifacts due to ASR/TTS and VAD/EOU
<ul><li>
VAD / EOU can use Binary Classifier to detect
</li></ul>
</li><li>
Multilingual ASR performance typically lags behind English ASR
</li></ul>
<p><strong>Latency Optimization: </strong></p>
<ul><li>
Non-trivial to estimate in practice (client vs server-side measurements)
<ul><li>
LiveKit provides a low latency network
</li></ul>
</li><li>
In Voice Agents using the SST + LLM + TTS architecture, the LLM is often the primary source of latency
<ul><li>
If self-hosting, use smaller / quantized model
</li><li>
If API access, consider API limits, provider recipes, etc
</li><li>
Shorten the reply (e.g. through LLM prompting) or construct the reply in segments (e.g. interstitial or a short acknowledgement before full reply is given)
</li></ul>
</li></ul>
<p><strong>Network TCP vs UDP: </strong></p>
<ul><li>
TCP prioritize reliability over latency, which means the agent will wait until all packages got received, not fit for real time voice agent
</li><li>
UDP prioritize latency over reliability, which means agent will start to process when packages arrives
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/311.png" width="800" height="393" alt="Voice Agent · Figure 311"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/113.png" width="800" height="461" alt="Voice Agent · Figure 113"></p>
<nav class="study-links"><a href="#notes/ai-agent/a2a/a2a.md">← A2A</a><a href="#notes/ai-agent/llm_agent_memory/llm_agent_memory.md">LLM &amp; Agent Memory →</a></nav>
</section>
