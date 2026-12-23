<section class="study-note">
<h1><strong>Decision Tree (SL)</strong></h1>
<p><strong>Definition: </strong>Decision Tree is a non-parametric, greedy supervised learning model. It has a flowchart like tree structure, where each internal node denotes a test on an attribute, each branch represents an outcome of the test, and each leaf holds a class label.</p>
<p>The way decision tree works is:</p>
<p>Given the whole dataset (Decision Tree is a greedy algorithm):</p>
<ol><li>
Calculate information gain with each possible split
</li><li>
Divided set with that feature and value that gives the most Information Gain / smallest Gini Impurity
</li><li>
Divided tree and do the same for all created branches until a stopping criteria is reached
</li></ol>
<p><strong>Information Gain:</strong> <em><strong>IG = Entropy(parent) - [weighted average] Entropy(childrens)</strong></em></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/377.png" width="800" height="109" alt="Decision Tree (SL) · Figure 377"></p>
<p><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/342.gif" width="63" height="30" alt="Decision Tree (SL) · Figure 342"></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/588.png" width="800" height="255" alt="Decision Tree (SL) · Figure 588">
<p><strong>Gini Impurity:</strong>  <em><strong>weight sum of the Gini Index, where</strong></em></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/189.png" width="800" height="498" alt="Decision Tree (SL) · Figure 189"></p>
<p>Stopping Criteria:</p>
<ol><li>
Max depth
</li><li>
Min number of sample
</li><li>
Min impurity decrease
</li></ol>
<p><strong>Assumption:</strong></p>
<ol><li>
In the beginning, the whole training set is considered as the root.
</li><li>
Feature values are preferred to be categorical. If the values are continuous then they are discretized prior to building the model.
</li><li>
Records are distributed recursively on the basis of attribute values.
</li><li>
Order to place attributes as root or internal node of the tree is done by using some statistical approach.
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
Flexibility since this is not a parametric model
</li><li>
No need data preparation
</li><li>
Easy to interpret, understanding and implement (white box)
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Can create complex trees (overfitting badly)
<ol type="a"><li>
Need pruning:
<ol type="i"><li>
Set min number of samples at leaf node
</li><li>
Set maximum depth of the tree
</li></ol>
</li></ol>
</li><li>
Data Hungry
<ol type="a"><li>
Need a lot of data
</li></ol>
</li><li>
Computation cost is high
</li><li>
Unstable, small variation could create completely different tree
<ol type="a"><li>
Can be solved by ensemble
</li></ol>
</li><li>
Hard to find optimal solution since practical decision-tree is based on greedy algorithm
<ol type="a"><li>
Can be solved with ensemble
</li></ol>
</li><li>
Decision tree might be hard to learn under some cases:
<ol type="a"><li>
XOR, Multiplex
</li></ol>
</li><li>
If the dataset is not balanced. Easy to create biased tree
</li></ol>
<p><strong>Code Link: </strong><a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/machine%20learning/Decision%20Tree.ipynb">Decision Tree</a></p>
<p><a href="#notes/machine-learning/decision_tree/decision_tree-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/svm/svm.md">← SVM</a><a href="#notes/machine-learning/random_forest/random_forest.md">Random Forest →</a></nav>
</section>
