<section class="study-note">
<h1><strong>XGBoost (SL)</strong></h1>
<p><strong>Definition: </strong>XGBoost Stands for extreme gradient boost, is a supervised machine learning algorithm that inherited from GDBoost.</p>
<p><strong>Assumption:</strong></p>
<ol><li>
Encoded integer value for each variable has ordinal relation
</li></ol>
<p><strong>Step 1:</strong> Make an Initial Prediction and Calculate Residuals (0.5 for both classification and regression)</p>
<p><strong>Step 2: </strong>Build an XGBoost Tree by using Gain, the feature and value split is based on the Greatest Gain</p>
<p>For Regression:</p>
<p><strong>Similarity</strong> = (sum of the residual) ^ 2 / (number of residual + lambda)</p>
<p>For Classification:</p>
<p>Exact same as the Regular Gradient Boost with additional lambda</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/059.png" width="800" height="125" alt="XGBoost (SL) · Figure 59"></p>
<p><strong>Gain</strong> = Left_Similarity Score + Right_Similarity Score - Root Similarity_Score</p>
<p><strong>Lambda</strong> is a regularization term to reduce predictions sensitivity</p>
<p><strong>Step 3:</strong> Pure the tree by using Gain - gamma, if positive then keep the split otherwise remove it</p>
<p><em>Setting gamma equal to 0 doesn’t means it to stop pruning, think about when gain is less than 0 </em></p>
<p><strong>Step 4:</strong> Calculate the leave value, if a tree leave have multiple value, then the value is</p>
<p>For regression: calculated as sum(all) / count(all) + lambda</p>
<p>For classification:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/023.png" width="800" height="125" alt="XGBoost (SL) · Figure 23"></p>
<p><strong>Step 5:</strong> The new model is the initial prediction + lr * the tree</p>
<p><strong>Step 6:</strong> Calculate Residuals and repeat until Coverage conditions satisfied</p>
<p><strong>Converge Conditions:</strong></p>
<ol><li>
Reach maximum iteration
</li><li>
Residual threshold (For example if your residual reach to 0.1 then you say this converge ,early stopping)
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
Can work in parallel, the nature of the process cannot be parallel but the data process and calculating similarity score could be in parallel
</li><li>
Can handle missing values
</li><li>
No need for scaling or normalizing data
</li><li>
Fast to interpret
</li><li>
Great execution speed
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Can easily overfit if parameters are not tuned properly
</li><li>
Hard to tune
</li></ol>
<p><strong>Parameters:</strong></p>
<ol><li>
Lambda: L2 regularization term
</li><li>
Alpha: L1 regularization term
</li><li>
Eta: Learning Rate
</li></ol>
<p><strong>Code Link: </strong><a href="https://xgboost.readthedocs.io/en/stable/python/python_intro.html">XGBoost Reference</a></p>
<p><a href="#notes/machine-learning/xgboost/xgboost-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/gboost/gboost.md">← GBoost</a><a href="#notes/machine-learning/pca/pca.md">PCA →</a></nav>
</section>
