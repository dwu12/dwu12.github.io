<section class="study-note">
<h1><strong>Logistic Regression (SL)</strong></h1>
<p><strong>Definition: </strong>Logistic Regression is also a parametric supervised machine learning algorithm like linear regression but with discrete target variables, usually used for binary classification. It maps all the independent variables linearly to the log odds of certain events happening.  Unlike linear regression, the <strong>logit /</strong> <strong>log odds</strong> (success / failure)  will form a linear regression line, where y is the probability that is,</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/252.png" width="800" height="174" alt="Logistic Regression (SL) · Figure 252">
<figcaption>Formula source: <a href="https://www.codecogs.com/eqnedit.php?latex=log(%5Cfrac%7By%7D%7B1-y%7D)%20%3D%20w%5ETx%20%2B%20b#0">CodeCogs</a></figcaption>
</figure>
<p>By transformation, we have:</p>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/089.png" width="800" height="118" alt="Logistic Regression (SL) · Figure 89">
<figcaption>Formula source: <a href="https://www.codecogs.com/eqnedit.php?latex=y%20%3D%20%5Cfrac%7Be%5E%7Bwx%2Bb%7D%7D%7B1%20%2B%20e%5E%7B-(wx%2Bb)%7D%7D%20%3D%20sigmoid(wx%2Bb)#0">CodeCogs</a></figcaption>
</figure>
<p>Unlike linear regression that has closed form, logistic regression doesn’t have a closed form solution. Instead, cross-entropy loss will be used:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/279.png" width="764" height="172" alt="Logistic Regression (SL) · Figure 279"></p>
<p><strong>Assumption:</strong></p>
<ol><li>
Everything in Linear Regression
</li><li>
Discrete target variable
</li><li>
Usually require large dataset
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
Easy to interpret, understand and implement
</li><li>
Can easy to extend to multiple class
</li><li>
Provides the direction of association ( positive / negative )
</li><li>
Perform well when data is linearly separable
</li><li>
Coefficient can be treat as feature importance
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
When # of observation &lt; # of features, easy to overfit
</li><li>
The assumption above usually doesn’t hold
</li></ol>
<p>For Multi-class Logistic Regression: Use weighted sum of the one-vs-all model</p>
<p><strong>Code Link:</strong> <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/machine%20learning/Logistic%20Regression.ipynb">Logistic Regression </a></p>
<p><a href="#notes/machine-learning/logistic_regression/logistic_regression-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/regularization/regularization.md">← Regularization</a><a href="#notes/machine-learning/svm/svm.md">SVM →</a></nav>
</section>
