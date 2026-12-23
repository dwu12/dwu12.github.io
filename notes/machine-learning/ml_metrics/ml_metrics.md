<section class="study-note">
<h1><strong>ML Metrics </strong></h1>
<h2>Regression Metric</h2>
<ol><li>
<strong>MSE</strong><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/580.png" width="100" height="46" alt="Regression Metric · Figure 580">
<ol type="a"><li>
It measures the variance of the of the residuals
</li><li>
Think about what happens when the error are bigger or smaller
<ol type="i"><li>
It will shrink the error that are smaller
</li><li>
It will expand the error that are bigger
</li></ol>
</li><li>
More sensitive to outliers
</li><li>
Use MSE when you want to penalize larger errors more heavily than smaller errors. It amplifies the effect of outliers due to the squared term, making it more sensitive to large errors.
</li><li>
MSE is differentiable, making it suitable for optimization using gradient-based methods.
</li></ol>
</li><li>
<strong>MAE</strong><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/483.png" width="93" height="47" alt="Regression Metric · Figure 483">
<ol type="a"><li>
It measures the average residual of the dataset
</li><li>
Use MAE when you want to treat all errors equally regardless of their magnitude. It is less sensitive to outliers compared to MSE since it uses the absolute difference instead of squaring the errors.
</li><li>
MAE is also commonly used in regression problems and can be easier to interpret than MSE since it represents the average absolute deviation.
</li></ol>
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/539.png" width="800" height="394" alt="Regression Metric · Figure 539">
<ol><li>
<strong>RMSE</strong>
<ol type="a"><li>
It means the standard deviation of the residuals
</li><li>
Use RMSE when you want to evaluate the performance in the original scale of the problem. RMSE is the square root of MSE and shares similar characteristics to MSE.
</li><li>
It provides a measure of the average magnitude of the errors in the original unit of the target variable. RMSE is often used as an evaluation metric to compare models and to communicate the overall prediction error in a more interpretable way.
</li></ol>
</li><li>
<strong>R Square:</strong>
<ol type="a"><li>
1 - SSR / SST
</li></ol>
</li></ol>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/515.png" width="81" height="47" alt="Regression Metric · Figure 515">
<ol type="a"><li>
SSR:
</li></ol>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/482.png" width="81" height="47" alt="Regression Metric · Figure 482">
<ol type="a"><li>
SST:
<ol type="a"><li>
<strong>Means:</strong> How many variance of the dependent variable that are now explained by the independent variables. Think about SST as the model that you simply predict the average. SSR is the model that should get better than just predict the average. Therefore, SSR / SST measures the performance of your model compared to the average.
</li><li>
Think of SSR as the amount of error / variance cannot be explained. SST as the total amount of the error / variance cannot be explained. So SSR / SST is the percentage of variance that cannot be explained. And 1 - SSR / SST is the percentage of variance that can be explained
</li><li>
R Square = 0.6 means 60% of the variance could be explained by the model
</li><li>
R Square <strong>could be negative</strong> when SSR &gt; SST that is your model is worse than the average
</li></ol>
</li><li>
<strong>Adjusted R Square</strong>
</li></ol>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/478.png" width="800" height="244" alt="Regression Metric · Figure 478">
<ol type="a"><li>
K is the number of parameters, it will always less than or equal to R square
</li></ol>
<p><strong>Conclusion:</strong></p>
<ol><li>
MSE and RMSE penalize larger prediction errors than MAE. However, RMSE is more widely used than MSE to evaluate the performance of the regression model with other random models as it has the same units as the dependent variable (Y-axis).
</li><li>
It is easy to interpret MAE because it directly takes the average of offsets whereas RMSE penalizes the higher difference more than MAE (RMSE will usually higher than MAE only when the all the difference are equal or 0)
</li><li>
MSE is a differentiable function that makes it easy to perform mathematical operations in comparison to a non-differentiable function like MAE. Therefore, in many models, RMSE is used as a default metric for calculating Loss Function despite being harder to interpret than MAE.
</li><li>
R Squared &amp; Adjusted R Squared are used for explaining how well the independent variables in the linear regression model explains the variability in the dependent variable. R Squared value always increases with the addition of the independent variables which might lead to the addition of the redundant variables in our model. However, the adjusted R-squared solves this problem.
</li><li>
Adjusted R squared takes into account the number of predictor variables, and it is used to determine the number of independent variables in our model. The value of Adjusted R squared decreases if the increase in the R square by the additional variable isn’t significant enough.
</li></ol>
<h2>Classification Metric</h2>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"></td><td colspan="1" rowspan="1"><p><strong>Pred Positive </strong></p></td><td colspan="1" rowspan="1"><p><strong>Pred Negative</strong></p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Real Positive</strong></p></td><td colspan="1" rowspan="1"><p>TP</p></td><td colspan="1" rowspan="1"><p>FN</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Real Negative</strong></p></td><td colspan="1" rowspan="1"><p>FP</p></td><td colspan="1" rowspan="1"><p>TN</p></td></tr></table></div>
<ol><li>
<strong>Confusion Matrix</strong>
<ol type="a"><li>
TP
</li><li>
FP (Type 1 Error, reject null hypothesis when it is true)
</li><li>
TN
</li><li>
FN (Type 2 Error, failed to reject null hypothesis when it is not true)
</li></ol>
</li><li>
<strong>Accuracy:</strong>
<ol type="a"><li>
<strong>How accurate is your model:</strong> ratio of correct predictions to the total number of predictions
</li><li>
(TP + TN) / (TP + TN + FP + FN)
</li></ol>
</li><li>
<strong>Precision</strong>:
<ol type="a"><li>
The proportion of positive predictions that they are actually correct
</li><li>
<strong>How precise can you model predict all the positive in the dataset (model perspective) </strong>
</li><li>
TP / (TP + FP)
</li></ol>
</li><li>
<strong>Recall / Sensitivity / True Positive Rate (TPR)</strong>:
<ol type="a"><li>
The proportion of correct sets that are identified as positive
</li><li>
<strong>How good can the model recall all the positive in the dataset (dataset perspective)</strong>
</li><li>
TP / (TP + FN)
</li></ol>
</li><li>
<strong>F-1</strong>:
<ol type="a"><li>
2 * Precision * Recall / (Precision + Recall)
</li></ol>
</li><li>
<strong>Specificity / True Negative Rate(TNR)</strong>:
<ol type="a"><li>
TN / (TN + FP)
</li><li>
<strong>How good can the model recall all the negative in the dataset (dataset perspective)</strong>
</li></ol>
</li><li>
<strong>Balanced Accuracy</strong>:
<ol type="a"><li>
(Sensitivity + Specificity) / 2
</li></ol>
</li><li>
<strong>Roc-AUC (</strong>:
<ol type="a"><li>
A plot of true positive rate and false positive rate, try to understand how good the model when the threshold changes
</li><li>
ROC (Receiver operating characteristic) tells you which threshold is better
</li><li>
AUC (Area under the curve) tells you which model is better
</li><li>
TPR: TP / TP + FN
</li><li>
FPR: FP / FP + TN
</li></ol>
</li><li>
Question: what will happen when we increase the threshold?
<ol type="a"><li>
When we increase the threshold, the TP and FP will decrease because there are less data are classified as positive
</li><li>
The TN and FN will increase since there are more data are classified as negative
</li><li>
Recall = TP / TP + FN will decrease
</li><li>
Precision = TP / TP + FP will depends
</li><li>
FPR  = FP / FP + TN will depends
</li></ol>
</li></ol>
<p><a href="#notes/machine-learning/ml_metrics/ml_metrics-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/genetic_algorithm/genetic_algorithm.md">← Genetic Algorithm</a><a href="#notes/machine-learning/ml_questions/ml_questions.md">ML Questions →</a></nav>
</section>
