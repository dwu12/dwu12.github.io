<section class="study-note">
<h1>Questions</h1>
<ol><li>
Bias and Variance trade-off
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/158.png" width="800" height="222" alt="Questions · Figure 158"></p>
<ul><li>
<strong>High Variance:</strong> Your model not only learn for the internal pattern but also learn from the noise
<ul><li>
Variance: The amount of target model will change when trained with different data
</li></ul>
</li><li>
<strong>High Bais:</strong> Your model is not complex enough to follow the trend of the data
<ul><li>
Bias: How different your predicted value from the true value
</li></ul>
</li><li>
<strong>Overfitting:</strong> Low Bias but High Variance
<ul><li>
Try simple model
</li><li>
Feature Selection (interpretable)
</li><li>
PCA (less interpretable, may loss some information)
</li><li>
Regularization (interpretable)
</li></ul>
</li><li>
<strong>Underfitting:</strong> High Bias but low Variance
<ul><li>
Try more data
</li><li>
Change to complex model
</li><li>
Add more features
</li></ul>
</li></ul>
<ol><li>
How to make your machine learning model more reliable?
<ol type="a"><li>
Check data quality:
<ol type="i"><li>
Clean, diverse, consistence, balance
</li><li>
Distribution, missing value, outliers, correlation
</li><li>
Normalization, standardization, encoding
</li><li>
Data augmentation
<ol><li>
Cropping
</li><li>
Add noise
</li><li>
Flipping
</li></ol>
</li><li>
Data sampling:
<ol><li>
Stratified K-fold
</li><li>
K-fold
</li></ol>
</li></ol>
</li><li>
Model Selection
<ol type="i"><li>
Complexity , Flexibility, Scalability, Ease of Training and Deployment
</li><li>
Base on task type (regression , classification)
</li><li>
Base on data type (tabular, image, text, audio, video)
</li><li>
Balanced between performance and efficient
</li></ol>
</li><li>
Model Evaluation:
<ol type="i"><li>
Precision, Recall, AUC, Acc, etc
</li><li>
MSE, RMSE, R2
</li><li>
Regularization
<ol><li>
Dropout
</li><li>
Batch normalization
</li><li>
Ensemble
</li></ol>
</li></ol>
</li><li>
Model Optimization
<ol type="i"><li>
Gradient descent, SGD, Adam, RMSprop
</li><li>
Grid search, random search
</li><li>
Data compression: pruning, quantization, distillation
</li></ol>
</li><li>
Model Monitoring
<ol type="i"><li>
Dashboard, Log
</li><li>
Online learning or active learning
</li></ol>
</li><li>
Model validation
<ol type="i"><li>
A/B Test
</li><li>
Usability Test
</li><li>
User feedback
</li></ol>
</li></ol>
</li></ol>
<p><a href="#notes/machine-learning/ml_questions/ml_questions-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/ml_metrics/ml_metrics.md">← ML Metrics</a><a href="#notes/deep-learning/overview/overview.md">Deep Learning Overview →</a></nav>
</section>
