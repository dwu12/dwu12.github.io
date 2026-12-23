<section class="study-note">
<h1>Data Centric AI</h1>
<p>Reference Course <a href="https://dcai.csail.mit.edu/">MIT Data Centric AI</a></p>
<p>Tip 1: Make the labels y consistent</p>
<p>Tip 2: Use multiple labelers to spot inconsistencies</p>
<p>Tip 3: Clarify labeling instructions by tracking down ambiguous examples</p>
<p>Tip 4: Toss out noisy examples. More data is not always better!</p>
<p>Tip 5: Use error analysis to focus on subset of data to improve</p>
<p>Improve the quality of the data:</p>
<ol><li>
Coreset selection
</li><li>
Data Augmentation
</li></ol>
<p>Some topics need to be addressed clearly:</p>
<ol><li>
Outlier detection and removal
</li><li>
Error detection and correction
</li><li>
Data Augmentation
</li><li>
Feature Selection and Feature Engineering
</li><li>
Establishing consensus labels
</li><li>
Active Learning: selection the most information data to label next
</li><li>
Curriculum learning: ordering the examples in dataset from easiest to hardest
</li></ol>
<p>Confident Learning (could be done with cleanlab):</p>
<ol><li>
Find the probability of each class [n_classes, 1]
</li><li>
Find the confident join matrix based on threshold
<ol type="a"><li>
C = [n_classes, n_classes]
</li></ol>
</li><li>
# label issues = C.sum() - C.trace()
</li></ol>
<p>Cleanlab code:</p>
<pre><code class="language-python">import cleanlab&#32;
Cl_issues_idx = cleanlab.filter.find_label_issues(train_labels, predict_probs, return_indices_ranked_by = “self_confidence”)
df.iloc[Cl_issues_idx]</code></pre>
<h2>Class Imbalance</h2>
<ol><li>
Sample Weights: optimize weighted-average loss
<ol type="a"><li>
Doesn’t work well in practice. When training with mini-batch, this will cause learning unstable
</li></ol>
</li><li>
Oversampling: simply replicate data points from minority
<ol type="a"><li>
For simple settings (least-squares regression), this might be equivalent to sample weights
</li><li>
For complex settings (Neural Nets), better than sample_weight but still unstable and can result in overfitting
</li></ol>
</li><li>
Undersampling: Remove data points from majority
<ol type="a"><li>
Works well in practice
</li><li>
Might throw away a lot of data, resulting in poor performance
</li></ol>
</li><li>
SMOTE (Synthetic Minority Oversampling Technique)
<ol type="a"><li>
Sometimes interpolation in feature space might not make sense, for example: average pixel values from one dog with another dog might not produce a dog
</li></ol>
</li><li>
For model trains with mini-batches, when assembling the random subset of data for each mini-batches, you can include data points from minority classes with higher probability
</li><li>
Combination (SMOTE + Undersampling)
</li></ol>
<h2>Outlier</h2>
<p>If outlier in training data set you don't want to blindly discard them, you could have a domain expert to decide whether they have rare or bad data</p>
<p><strong>Outlier detection: </strong>get a single unlabeled dataset, detect data points that are unlike the others</p>
<p><strong>Anomaly detection:</strong> given an unlabeled data of only in-distribution examples, given a new data point not in the dataset, identify whether it belongs to the same distribution</p>
<p>Identify outliers:</p>
<ol><li>
Turkey’s fences: 1.5 IQR
</li><li>
Z-score
</li><li>
Isolation Forest: Create a random decision tree and score data points according to how many node are required to isolate them
<ol type="a"><li>
Idea: outlier data points will require fewer splits to become isolated
</li></ol>
</li><li>
KNN: In-distribution data is likely to be closer to its neighbors. For high-dimensional data, embedding form pre-trained network and then KNN
</li><li>
Reconstruction-based method: autoencoder, can use reconstruction loss as a score to detect outliers
</li></ol>
<h2>Distribution Shift</h2>
<ul><li>
<strong>Covariate shift:</strong> The distribution input change between train and test but the relationship between input and output not change
<ul><li>
Self-driving car trained on sunny day, but deployed at snow day at boston
</li><li>
Speech recognition model trained on native English speakers and deployed to all English speakers
</li><li>
Diabetes prediction model training Hospital data from Boston and deployed in India
</li></ul>
</li><li>
<strong>Concept shift:</strong> X, Y no longer has the relationship
<ul><li>
Usually related to time difference
</li></ul>
</li><li>
<strong>Prior shift:</strong> For example, for spam detection if the model is trained on balance the data (50% 50%) then it deploy in the real world settings where a 90% of emails are spam
</li></ul>
<p>Solution:</p>
<ul><li>
How to detect?
<ul><li>
Monitor performance: accuracy, precision, recall. If these change over time, it may due to distribution shift
</li><li>
Monitor data: you can detect data shift by comparing statistical property of training data and data seen in deployment
</li></ul>
</li><li>
Fixed the data / Retraining the model
</li></ul>
<p>Approaches to improve model performance for a particular slice:</p>
<ol><li>
Try a more flexible ml model that has higher fitting capacity
</li><li>
Over sampling or upweight the example from a minority subgroup that is currently receiving poor prediction
</li><li>
Collect additional data from the subgroup of Interest
</li><li>
Measure or engineer additional features that allow your model to perform better for particular subgroup
</li></ol>
<p>how to identify subgroup that our model underperformed:</p>
<ol><li>
Sort example in validation data by their loss value look at examples with high loss
</li><li>
Apply clustering in this examples with high loss to uncover clusters
</li></ol>
<p>Why did my model get a particular prediction wrong?</p>
<ol><li>
Given label is incorrect (model may make correction prediction)
</li><li>
Example doesn't belong to any of the K clusters
</li><li>
Outlier (not similar to the training data)
</li><li>
The type of model is suboptimal (imbalanced dataset)
</li><li>
The dataset contains other examples with nearly identical feature that have a different label (hard case there's no such you can do for this, need more calibration)
</li></ol>
<nav class="study-links"><a href="#notes/llm-inference/llm-inference/llm-inference.md">← LLM Inference</a><a href="#notes/cloud/cloud/cloud.md">Cloud →</a></nav>
</section>
