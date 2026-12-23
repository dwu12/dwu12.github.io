<section class="study-note">
<h1><strong>Naive Bayes (SL)</strong></h1>
<p><strong>Definition: </strong>Naive Bayes is a<strong> probabilistic supervised model</strong> based on Bayes theorem with <strong>strong independent (naive) assumption</strong> between features. Based on Bayes Theorem:</p>
<p><var>P(y|X) = P(x|y)  P(y) / P(x)</var>  where:</p>
<ul><li>
<var>P(y|X) </var>: posterior probability
</li><li>
<var>P(x|y)</var> : likelihood probability
</li><li>
<var>P(y) </var>: prior probability
</li><li>
<var>P(x)</var>:  evidence probability
</li></ul>
<p>Given a class variable <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=y#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/134.png" width="7" height="10" alt="Naive Bayes (SL) · Figure 134"></a> and a dependent feature vector <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=x_1#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/011.png" width="13" height="9" alt="Naive Bayes (SL) · Figure 11"></a> to <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=x_n#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/168.png" width="15" height="10" alt="Naive Bayes (SL) · Figure 168"></a>, we have the following equation:</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/119.png" width="800" height="108" alt="Naive Bayes (SL) · Figure 119">
<figcaption>Formula source: <a href="https://www.codecogs.com/eqnedit.php?latex=P(y%20%5Cmid%20x_1%2C%20%5Cdots%2C%20x_n)%20%3D%20%5Cfrac%7BP(y)%20P(x_1%2C%20%5Cdots%2C%20x_n%20%5Cmid%20y)%7D%20%7BP(x_1%2C%20%5Cdots%2C%20x_n)%7D#0">CodeCogs</a></figcaption>
</figure>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/468.png" width="800" height="44" alt="Naive Bayes (SL) · Figure 468">
<p>With the naive independent assumption:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/557.png" width="800" height="116" alt="Naive Bayes (SL) · Figure 557">
<p>The equation could be wrote as:</p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/509.png" width="800" height="126" alt="Naive Bayes (SL) · Figure 509">
<p>Where:</p>
<p><strong>Assumption: </strong>Conditional Assumption, assume all the features X are mutually independent, <var>P(x|y)</var> could be bernoulli, binomial or Guassian distribution</p>
<p><strong>Advantage: </strong></p>
<ol><li>
Easy and fast to understand, interpret and implement (like KNN, Kmeans)
</li><li>
Perform better when assumption holds and when you need less data
</li><li>
Perform better in categorical input than numerical input. Usually assume normal distributed for numerical input
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
The assumption usually doesn’t hold
</li><li>
Need large dataset
</li><li>
If a class has 0 frequency, the whole multiplication will be 0
</li></ol>
<p><strong>Code Link: </strong><a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/machine%20learning/Naive%20Bayes.ipynb">Naive Bayes</a></p>
<p><a href="#notes/machine-learning/naive_bayes/naive_bayes-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/dbscan/dbscan.md">← DBSCAN</a><a href="#notes/machine-learning/linear_regression/linear_regression.md">Linear Regression →</a></nav>
</section>
