<section class="study-note">
<h1><strong>Regularization</strong></h1>
<ol><li>
<strong>L1: </strong>Lasso Regression
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/451.png" width="547" height="88" alt="Regularization · Figure 451"></p>
<ol><li>
<strong>L2</strong>: Ridge Regression
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/533.png" width="553" height="93" alt="Regularization · Figure 533">
<ol><li>
<strong>Elastic Net:</strong> Combination of L1 and L2
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/576.png" width="800" height="79" alt="Regularization · Figure 576">
<p><a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Clambda#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/444.png" width="8" height="12" alt="Regularization · Figure 444"></a><strong> </strong>is a tuning<strong> </strong>parameter that decide how much we want to penalize the flexibility of the model</p>
<p><strong>The main difference between L1 and L2 and Elastic Net:</strong></p>
<ol><li>
L1 can force the coefficient to be 0, which could use as a feature selection method
</li><li>
L2 and Elastic Net can <strong>only let coefficient as small as possible</strong>, hence better when dealing with multicollinearity
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/100.png" width="800" height="388" alt="Regularization · Figure 100"></p>
<p>What Does the Square, circle and contour means?</p>
<ol><li>
<strong>Square: </strong>|beta1| + |beta2| &lt; C
</li><li>
<strong>Circle: </strong>(beta1)^2 + (beta2)^2 &lt; C
</li><li>
<strong>Contour:</strong> each of the contour line is the least square coefficients of SSE, the middle is just the bias, when you add more features then the contour become bigger
</li></ol>
<p><a href="#notes/machine-learning/regularization/regularization-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/linear_regression/linear_regression.md">← Linear Regression</a><a href="#notes/machine-learning/logistic_regression/logistic_regression.md">Logistic Regression →</a></nav>
</section>
