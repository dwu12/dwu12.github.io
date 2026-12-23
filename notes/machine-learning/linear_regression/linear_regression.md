<section class="study-note">
<h1><strong>Linear Regression (SL)</strong></h1>
<p><strong>Definition: </strong>Linear Regression is a parametric supervised machine learning algorithm where the model finds the best fit linear line between the independent variables (<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=X#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/312.png" width="12" height="10" alt="Linear Regression (SL) · Figure 312"></a>) and dependent variable <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=y#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/395.png" width="7" height="10" alt="Linear Regression (SL) · Figure 395"></a>. It usually has the form</p>
<p><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/291.png" width="93" height="15" alt="Linear Regression (SL) · Figure 291"></p>
<p><strong>Assumption (Top 4 Assumptions):</strong></p>
<ol><li>
There is linear relationships between independent <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=X#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/370.png" width="12" height="10" alt="Linear Regression (SL) · Figure 370"></a> and dependent <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=Y#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/037.png" width="12" height="11" alt="Linear Regression (SL) · Figure 37"></a>
<ol type="a"><li>
If this not hold, then the residual will not random distributed among 0, instead you probability would see some shape pattern which will increase the bias
</li><li>
How to solve it?
<ol type="i"><li>
Use non-linear transformation on <strong>independent variables</strong>
</li><li>
Add additional independent variables such as <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=X%5E2#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/013.png" width="19" height="14" alt="Linear Regression (SL) · Figure 13"></a>
</li></ol>
</li></ol>
</li><li>
No multicollinearity between features
<ol type="a"><li>
If this does not hold, then there would also be a pattern on consecutive residuals (cone shape). For example, residual would steadily grow larger as time goes on
</li><li>
How to solve it?
<ol type="i"><li>
L1 regularization
</li><li>
L2 regularization (better)
</li></ol>
</li></ol>
</li><li>
Residual are normally distributed, usually form a normal distribution with mean 0 and <strong>constant variance</strong>
<ol type="a"><li>
If this not hold, then the residual would like a cone-shape, not random distributed
</li><li>
How to solve it?
<ol type="i"><li>
Transform <strong>dependent variable</strong>
</li><li>
Use weighted regression
</li></ol>
</li></ol>
</li><li>
No autocorrelation between errors (Independent Errors)
<ol type="a"><li>
If this does not hold, then there would also be a pattern on consecutive residuals.
</li><li>
For positive serial correlation, consider adding lags of the dependent and/or independent variable to the model.
</li><li>
For negative serial correlation, check to make sure that none of your variables are <em>overdifferenced</em>.
</li><li>
For seasonal correlation, consider adding seasonal dummy variables to the model.
</li></ol>
</li><li>
X, Y is normally distributed (not usually need this)
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
Simple model, easy to interpret, understand and implement
</li><li>
Computationally efficient
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
The assumption usually doesn’t hold
</li><li>
Hard to determine which feature is important
</li></ol>
<p>Since Linear Regression has the closed form solution, we don’t provide codes here:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/296.png" width="800" height="130" alt="Linear Regression (SL) · Figure 296"></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/462.png" width="800" height="140" alt="Linear Regression (SL) · Figure 462">
<p>We can solve this problem iteratively by minimize the cost function:</p>
<p><a href="#notes/machine-learning/linear_regression/linear_regression-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/naive_bayes/naive_bayes.md">← Naive Bayes</a><a href="#notes/machine-learning/regularization/regularization.md">Regularization →</a></nav>
</section>
