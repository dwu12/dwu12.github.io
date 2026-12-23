<section class="study-note">
<h1><strong>AdaBoost (SL)</strong></h1>
<p><strong>Definition: </strong>Adaboost is a nonparametric supervised learning algorithm. It is a type of boosting algorithm that combines multiple weak learners into a strong learner. In adaboost, the weak learner is a decision stump ( a decision tree with only one node and two leaf with depth = 1) which primary reduce bias</p>
<p>The way boosting works:</p>
<p>Learn n weak learners sequentially, at step i:</p>
<ol><li>
Train a weak learner <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=h_i#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/331.png" width="12" height="14" alt="AdaBoost (SL) · Figure 331"></a>. Evaluate its error <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Cepsilon_t#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/097.png" width="9" height="9" alt="AdaBoost (SL) · Figure 97"></a>
</li><li>
Resample data according to <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Cepsilon_t#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/157.png" width="9" height="9" alt="AdaBoost (SL) · Figure 157"></a> to focus on wrongly predicted samples
</li></ol>
<p>Detail for AdaBoost:</p>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/463.png" width="20" height="45" alt="AdaBoost (SL) · Figure 463">
<ol><li>
Initialize weight for each sample
</li><li>
For <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=t#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/398.png" width="4" height="8" alt="AdaBoost (SL) · Figure 398"></a> in <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=T#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/287.png" width="11" height="11" alt="AdaBoost (SL) · Figure 287"></a>:
<ol type="a"><li>
Train weak classifier (greedy search to best feature and threshold)
</li></ol>
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/457.png" width="800" height="165" alt="AdaBoost (SL) · Figure 457">
<ol type="a"><li>
Calculate error
<ol type="i"><li>
Flip error is error  &gt; 0.5
</li></ol>
</li></ol>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/572.png" width="108" height="33" alt="AdaBoost (SL) · Figure 572">
<ol type="a"><li>
Calculate
<ol type="a"><li>
Update weights:<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/578.png" width="800" height="85" alt="AdaBoost (SL) · Figure 578">
</li></ol>
</li></ol>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/499.png" width="96" height="23" alt="AdaBoost (SL) · Figure 499">
<p>When prediction:</p>
<p><strong>Assumption:</strong></p>
<ol><li>
We assume that our Weak Learning Algorithm (Weak Learner) can consistently find weak classifiers (rules of thumb which classify the data correctly at better than 50%)  Given this assumption, we can use boosting to generate a single weighted classifier which correctly classifies our training data at 99%-100%
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
Not Prone to overfit (reduce bias)
</li><li>
Easy to use because we don’t have much hyperparameter to tuning
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Boosting technique learns progressively
</li><li>
Sensitive to Noisy data and outliers
</li></ol>
<p><strong>Code Link: </strong><a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/machine%20learning/AdaBoost.ipynb">AdaBoost</a></p>
<p><a href="#notes/machine-learning/adaboost/adaboost-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/random_forest/random_forest.md">← Random Forest</a><a href="#notes/machine-learning/gboost/gboost.md">GBoost →</a></nav>
</section>
