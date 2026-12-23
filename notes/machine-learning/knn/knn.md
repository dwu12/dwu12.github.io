<section class="study-note">
<h1>ML (Concept)</h1>
<h2>KNN (SL)</h2>
<p><strong>Definition: </strong> KNN (K-Nearest Neighbor) is a <strong>non-parametric supervised learning algorithm</strong>. It is also considered a lazy learner because KNN doesn’t have a fit() method. KNN can be used for both classification and regression. The way it works is the new outcome values are assigned by <strong>majority vote or average value</strong> around the K nearest neighbors with respect to classification and regression, and the hyperparameter K is defined by us. Normally the closest neighbors are defined by the Euclidean Distance.</p>
<p><strong>Assumption:</strong> Doesn’t have assumptions related to the data. However, KNN assumes data that are close to each other would share similarities.</p>
<p><strong>Advantage:</strong></p>
<ol><li>
Easy to interpret, understand and implement
</li><li>
Non-parametric means that this is a distribution-free model (doesn't assume anything from the data unlike linear regression) This can be used for variety problems
</li><li>
Few parameters (only K and Distance: Euclidean Distance, Manhattan Distance, Hamming Distance)
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Does Not work efficiently in Large Dataset since distance computation and memory save is expensive.
</li><li>
Doesn’t not do well on high dimensional data especially when sample size is small, suffer curse of dimensionality
</li><li>
Easy to overfit:
<ol type="a"><li>
Small k -&gt; overfit
</li><li>
Large k -&gt; underfit
</li></ol>
</li><li>
Feature Scaling (standardization / normalization) is required
</li></ol>
<p><strong>Code Link: </strong><a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/machine%20learning/KNN.ipynb">KNN</a></p>
<p>Hamming Distance:</p>
<ul><li>
11011001 ⊕ 10011101 = 01000100
</li><li>
Since, this contains two 1s, the Hamming distance, d(11011001, 10011101) = 2.
</li></ul>
<p><strong>SMOTE (Synthetic Minority Oversampling Technique)</strong>  - KNN related Topic</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/185.png" width="785" height="381" alt="KNN (SL) · Figure 185"></p>
<p>Smote violate multicollinearity assumption for linear regression because the new generated points lies on the line of the exist points</p>
<p>How SMOTE works:</p>
<ol><li>
Randomly selected minority class sample xi
</li><li>
Find the K-nearest neighbors (xj) of xi
</li><li>
Draw a line between xj and xi
</li><li>
Generated synthetic minority instance from the line
</li></ol>
<p><a href="#notes/machine-learning/knn/knn-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/sql/sql/sql.md">← SQL</a><a href="#notes/machine-learning/kmeans/kmeans.md">K-Means →</a></nav>
</section>
