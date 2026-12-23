<section class="study-note">
<h1><strong>SVM (SL)</strong></h1>
<p><strong>Definition:</strong> SVM is a parametric supervised machine learning algorithm that tries to find a <strong>linear decision boundary (hyperplane)</strong> that best separates the data <strong>through a linear model</strong>. The best hyperplane is the one that yields <strong>the largest separation (margin)</strong> between both classes. We choose the hyperplane so that the distance from it to the nearest data point on each side is maximized</p>
<p><strong>Margin:</strong> Shortest distance between the observations and the threshold</p>
<p><strong>Support Vector:</strong> Data points that are close to the hyperplane, only support vector influence the hyperplane</p>
<p><strong>Maximum Margin Classifier: </strong>max distance and equidistant from both classes or space</p>
<ol><li>
This is sensitive to outlier, <strong>only support vectors matters</strong>
<ol type="a"><li>
Allow misclassification, which is a bias-variance trade off
<ol type="i"><li>
Without misclassification (hard margin: low bias, high variance)
</li><li>
With misclassification (soft margin: high bias, low variance)
<ol><li>
How many misclassification and observations to allow inside of soft margin could be determined by cross-validation
</li></ol>
</li></ol>
</li></ol>
</li></ol>
<p><strong>What if the data is not separable? (Kernel Trick)</strong></p>
<ol><li>
Start with data in low-dimension
</li><li>
Move it to higher dimension
<ol type="a"><li>
Kernel Function:
<ol type="i"><li>
Polynomial Kernel
</li><li>
Gaussian Radial Basis Function (RBF)
</li><li>
Gaussian Kernel
</li></ol>
</li></ol>
</li><li>
Find a hyperplane to separate it
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/506.png" width="800" height="86" alt="SVM (SL) · Figure 506">
<p>The cost function can be measured in two ways -&gt; use hinge loss:</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/238.png" width="800" height="76" alt="SVM (SL) · Figure 238">
<figcaption>Formula source: <a href="https://www.codecogs.com/eqnedit.php?latex=J(w)%20%3D%20%5Cfrac%7B1%7D%7B2%7D%7C%7Cw%7C%7C%5E2%20%2B%20C%5B%20%5Cfrac%7B1%7D%7BN%7D%20%5Csum%20max(0%2C%201-y_i(wx_i%2Bb)%5D#0">CodeCogs</a></figcaption>
</figure>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/039.png" width="800" height="81" alt="SVM (SL) · Figure 39">
<figcaption>Formula source: <a href="https://www.codecogs.com/eqnedit.php?latex=J(w)%20%3D%20%5Cfrac%7B%5Clambda%7D%7B2%7D%7C%7Cw%7C%7C%5E2%20%2B%20%5Cfrac%7B1%7D%7BN%7D%20%5Csum%20max(0%2C%201%20-%20y_i%20(wx_i%20%2B%20b)%5D#0">CodeCogs</a></figcaption>
</figure>
<p>Where a <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Clambda#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/109.png" width="8" height="12" alt="SVM (SL) · Figure 109"></a> = <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=1%2FC#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/385.png" width="27" height="17" alt="SVM (SL) · Figure 385"></a> large <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Clambda#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/149.png" width="8" height="12" alt="SVM (SL) · Figure 149"></a> give the large margin and vice versa</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/431.png" width="800" height="534" alt="SVM (SL) · Figure 431"></p>
<p><strong>Assumption:</strong></p>
<ol><li>
Assume data is independently and identically distributed
</li><li>
<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=wx%20%2B%20b%20%5Cgeq%201#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/120.png" width="76" height="14" alt="SVM (SL) · Figure 120"></a> if <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=y%20%3D%201#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/329.png" width="36" height="14" alt="SVM (SL) · Figure 329"></a>
</li><li>
<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=wx%20%2B%20b%20%5Cleq%20-1#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/095.png" width="88" height="14" alt="SVM (SL) · Figure 95"></a> if <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=y%20%3D%20-1#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/241.png" width="48" height="14" alt="SVM (SL) · Figure 241"></a>
<ol type="a"><li>
Why 1 and -1 ?
<ol type="i"><li>
Since the distance is between H1 and H2 is <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Cfrac%7B2%7D%7B%7C%7Cw%7C%7C%7D#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/415.png" width="29" height="36" alt="SVM (SL) · Figure 415"></a>, only depends on <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=w#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/386.png" width="11" height="8" alt="SVM (SL) · Figure 386"></a>, so use 1 and -1 and unit for convenient
</li></ol>
</li></ol>
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
Works well on high dimensional data
</li><li>
Efficient when # of dimensions greater than # of samples
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Not Suitable for large dataset
</li><li>
Doesn’t work well when the dataset has noise
</li><li>
Slow to train
</li><li>
No probabilistic explanation for classification
</li></ol>
<p><strong>Code Link: </strong><a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/machine%20learning/SVM.ipynb">SVM</a></p>
<p><a href="#notes/machine-learning/svm/svm-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/logistic_regression/logistic_regression.md">← Logistic Regression</a><a href="#notes/machine-learning/decision_tree/decision_tree.md">Decision Tree →</a></nav>
</section>
