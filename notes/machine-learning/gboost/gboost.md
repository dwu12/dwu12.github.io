<section class="study-note">
<h1><strong>GBoost (SL)</strong></h1>
<p><strong>Definition: </strong>Gradient Boost is a non-parametric supervised learning algorithm. It is a type of boosting algorithm that combines multiple weak learners into a strong learner using the gradient of the loss function.</p>
<p>Unlike Adaboost, Gradient Boost use larger Stump (usually have max number depth at 8 or 32)</p>
<p>Implement Details:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/021.png" width="800" height="355" alt="GBoost (SL) · Figure 21"></p>
<p><strong>Assumption: </strong></p>
<ol><li>
Loss should be derivative
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
Often provides predictive accuracy that cannot be trumped.
</li><li>
Lots of flexibility can optimize on different loss functions and provides several hyper parameter tuning options that make the function fit very flexible.
</li><li>
No data pre-processing required - often works great with categorical and numerical values as is.
</li><li>
Handles missing data - imputation not required.
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Gradient Boosting Models will continue improving to minimize all errors. This can overemphasize outliers and cause overfitting.
</li><li>
Computationally expensive - often require many trees (&gt;1000) which can be time and memory exhaustive.
</li><li>
The high flexibility results in many parameters that interact and influence heavily the behavior of the approach (number of iterations, tree depth, regularization parameters, etc.). This requires a large grid search during tuning.
</li><li>
Less interpretative in nature, although this is easily addressed with various tools.
</li></ol>
<p><strong>Code Link: </strong><a href="https://scikit-learn.org/stable/modules/ensemble.html#gradient-boosting">Sklearn-GBoost</a></p>
<p>For regression:</p>
<ol><li>
The start with a tree leave that predict the average
</li><li>
Calculate the residual between observed and predicted data
</li><li>
Fit a new tree for the residual
<ol type="a"><li>
If a leave has multiple different values, use average
</li></ol>
</li><li>
The final prediction is the node + learning rate * tree 1 + … + learning rate * tree n
</li></ol>
<p>For classification:</p>
<ol><li>
The start with a tree leave that predict the sigmoid ( log odds ) -&gt; to get the probability
</li><li>
Yes = 1, No = 0, We can then calculate the residual between observed and predicted data
</li><li>
Fit a new tree for the residual
<ol type="a"><li>
If a leave has multiple different value, use
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/129.png" width="800" height="125" alt="GBoost (SL) · Figure 129"></p>
<ol><li>
The final prediction is the node + learning rate * tree 1 + … + learning rate * tree n
</li><li>
Once you calculate the prediction (log odd), make it probability and return to step 2
</li></ol>
<p>Other Useful Reference:</p>
<ol><li>
<a href="https://www.youtube.com/watch?v=3CC4N4z3GJc">GB Video Explanation (Regression Part 1) </a>
</li><li>
<a href="https://www.youtube.com/watch?v=2xudPOBz-vs">GB Video Explanation (Regression Detail Part 2)</a>
</li><li>
<a href="https://www.youtube.com/watch?v=jxuNLH5dXCs">GB Video Explanation (Classification Part 3)</a>
</li><li>
<a href="https://www.youtube.com/watch?v=StWY5QWMXCw">GB Video Explanation (Classification Detail Part 4)</a>
</li></ol>
<p><a href="#notes/machine-learning/gboost/gboost-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/adaboost/adaboost.md">← AdaBoost</a><a href="#notes/machine-learning/xgboost/xgboost.md">XGBoost →</a></nav>
</section>
