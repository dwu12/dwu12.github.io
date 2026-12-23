<section class="study-note">
<h1><strong>Linear Discriminant Analysis (SL)</strong></h1>
<p><strong>Definition: </strong>Linear Discriminant Analysis is a parametric supervised machine learning algorithm for dimensionality reduction. It is used for modeling differences in groups i.e. separating two or more classes. It is used to project the features in higher dimension space into a lower dimension space.</p>
<p>LDA is like PCA, but it focuses on maximizing the seperatibility among known categories. Also, LDA creates LD1 accounts for the most variation between classes and LD2 for second most variation and so on.</p>
<p>The way LDA works is to create a new axis and project the data onto this new axis in a way to maximize the separation of the two categories. The new axis is created according to the two criteria (simultaneously):</p>
<ol><li>
Maximize the distance between the means (<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Cmu_1%2C%20%5Cmu_2#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/267.png" width="37" height="11" alt="Linear Discriminant Analysis (SL) · Figure 267"></a>)
</li><li>
Minimize the variance (which LDA called scatter) within each category (<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=s_1%5E2%2C%20s_2%5E2#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/413.png" width="32" height="17" alt="Linear Discriminant Analysis (SL) · Figure 413"></a>)
</li></ol>
<img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/485.png" width="71" height="39" alt="Linear Discriminant Analysis (SL) · Figure 485">
<ol><li>
For binary classification:
</li><li>
What if we have more than 2 classes?
<ol type="a"><li>
Instead of measure the distance between two means, we need compute the center mean for all clusters
</li><li>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/254.png" width="800" height="136" alt="Linear Discriminant Analysis (SL) · Figure 254">
<figcaption>Formula source: <a href="https://www.codecogs.com/eqnedit.php?latex=%5Cfrac%7B(%5Cmu_1%20-%20%5Cmu)%5E2%20%2B(%5Cmu_2%20-%20%5Cmu)%5E2%20%20%2B%20(%5Cmu_3%20-%20%5Cmu)%5E2%7D%7Bs_1%5E2%20%2B%20s_2%5E2%20%2B%20s_3%5E2%7D#0">CodeCogs</a></figcaption>
</figure>
</li><li>
Instead of drawing 1 axis, we will draw 2 axis for 3 classes
</li></ol>
</li></ol>
<p><strong>Assumption:</strong></p>
<ol><li>
<strong>Multivariate normality:</strong> Independent variables are normal for each level of the grouping variable.
</li><li>
<strong>Homogeneity of variance/covariance (homoscedasticity):</strong> Variances among group variables are the same across levels of predictors. Can be tested with Box's M statistic. It has been suggested, however, that linear discriminant analysis be used when covariances are equal, and that quadratic discriminant analysis may be used when covariances are not equal.
</li><li>
<strong>Multicollinearity:</strong> Predictive power can decrease with an increased correlation between predictor variables.
</li><li>
<strong>Independence:</strong> Participants are assumed to be randomly sampled, and a participant's score on one variable is assumed to be independent of scores on that variable for all other participants
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
It is a simple, fast and portable algorithm. It still beats some algorithms (logistic regression) when its assumptions are met.
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Sensitive to Outlier
</li><li>
Need # of observation &gt; # of features
</li><li>
Use QDA if assumption doesn’t hold
</li></ol>
<p><strong>Reference:</strong></p>
<ol><li>
<a href="https://www.youtube.com/watch?v=azXCzI57Yfc">LDA Video Explanation</a>
</li></ol>
<p><a href="#notes/machine-learning/linear_discriminant_analysis/linear_discriminant_analysis-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/latent_dirichlet_allocation/latent_dirichlet_allocation.md">← Latent Dirichlet Allocation</a><a href="#notes/machine-learning/bayesian_optimization/bayesian_optimization.md">Bayesian Optimization →</a></nav>
</section>
