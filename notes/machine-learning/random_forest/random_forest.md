<section class="study-note">
<h1><strong>Random Forest (SL)</strong></h1>
<p><strong>Definition: </strong>Random Forest is a nonparametric supervised learning algorithm. It is a type of bagging algorithm that trains n decision trees in parallel. The way is works is introduce <strong>two randomness</strong>:</p>
<ol><li>
For each decision tree models, the dataset is created by using sample with replacement
</li><li>
Only a subset of the features will be used (sample without replacement)
</li></ol>
<p>Since each tree is created by different features on different datasets, each tree would be different therefore reduce the variance.</p>
<p>How bagging works (bootstrap aggregating)</p>
<ol><li>
Trains n base learner in parallel
</li><li>
Make decision by averaging learner’s output (regression) or majority voting (classification)
</li><li>
Each learner is training on data by bootstrap sampling
<ol type="a"><li>
Assume m training examples, then randomly sampling m examples with replacement
</li></ol>
</li></ol>
<p><strong>Assumption:</strong></p>
<ol><li>
No missing value
</li><li>
Each tree should have low correlation
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
Low risk of overfitting
</li><li>
Robust to outliers
</li><li>
Works well for non-linear dataset
</li><li>
Runs efficiently on large dataset
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Training could be slow
</li><li>
Bagging only reduce variance but not bias, there might be bias when dealing with categorical features
</li></ol>
<p><strong>Parallel Distributed Training:</strong></p>
<ol><li>
Model Split (since each tree is independent)
</li><li>
Dataset Split (partitioning with bootstrap)
</li></ol>
<p><strong>Code Link: </strong><a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/machine%20learning/Random%20Forest.ipynb">Random Forest</a></p>
<p><a href="#notes/machine-learning/random_forest/random_forest-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/decision_tree/decision_tree.md">← Decision Tree</a><a href="#notes/machine-learning/adaboost/adaboost.md">AdaBoost →</a></nav>
</section>
