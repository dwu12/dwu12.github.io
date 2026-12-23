<section class="study-note">
<h1>DL (Concept)</h1>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/429.png" width="800" height="382" alt="DL (Concept) · Figure 429"></p>
<p>Transposed Convolution is not exactly the inverse of convolution.</p>
<p>Convolution: o = (i - k + 2p) / s + 1</p>
<p>Transposed Convolution: o = (i-1) * s + k - 2p</p>
<p>o: output</p>
<p>i : input</p>
<p>k: kernel size</p>
<p>p: padding</p>
<p>s: stride</p>
<p>Since the middle part of the transposed convolution influences from every value in the input but the corner of the convolution influences from only one value, Transposed convolution will always have the checkerboard issues.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/125.png" width="800" height="348" alt="DL (Concept) · Figure 125"></p>
<nav class="study-links"><a href="#notes/machine-learning/ml_questions/ml_questions.md">← ML Questions</a><a href="#notes/deep-learning/general-dl/general-dl.md">General DL →</a></nav>
</section>
