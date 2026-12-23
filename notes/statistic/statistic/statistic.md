<section class="study-note">
<h1>Statistic</h1>
<ol><li>
<strong>Central Limit Theorem:</strong> If we sample from a population using a sufficiently large sample size, the mean of the samples (also known as the sample population) will be normally distributed (assuming true random sampling).
<ol type="a"><li>
The mean tends to the mean of the population
</li><li>
The variance equal to the variance of the population divided by the size of the sampling.
</li><li>
Regardless of the distribution of the original population
</li></ol>
</li><li>
<strong>Probability Sampling:</strong>
<ol type="a"><li>
<strong>Simple Random Sampling:</strong> Software is used to randomly select subjects from the whole population.
</li><li>
<strong>Stratified Sampling: </strong>Subsets of the data sets or population are created based on a common factor, and samples are randomly collected from each subgroup. A sample is drawn from each strata (using a random sampling method like simple random sampling or systematic sampling).
</li><li>
<strong>Cluster Sampling:</strong> The larger data set is divided into subsets (clusters) based on a defined factor, then a random sampling of clusters is analyzed. The sampling unit is the whole cluster; Instead of sampling individuals from within each group, a researcher will study whole clusters.
</li><li>
<strong>Multistage Sampling:</strong> A more complicated form of cluster sampling, this method also involves dividing the larger population into a number of clusters. Second-stage clusters are then broken out based on a secondary factor, and those clusters are then sampled and analyzed. This staging could continue as multiple subsets are identified, clustered and analyzed.
</li><li>
<strong>Systematic Sampling:</strong> A sample is created by setting an interval at which to extract data from the larger population – for example, selecting every 10th row in a spreadsheet of 200 items to create a sample size of 20 rows to analyze.
</li></ol>
</li><li>
<strong>Non-probability Sampling:</strong>
<ol type="a"><li>
<strong>Convenience Sampling:</strong> Data is collected from an easily accessible and available group.
</li><li>
<strong>Consecutive Sampling:</strong> Data is collected from every subject that meets the criteria until the predetermined sample size is met.
</li><li>
<strong>Purposive or Judgmental Sampling: </strong>The researcher selects the data to sample based on predefined criteria.
</li><li>
<strong>Quota Sampling: </strong>The researcher ensures equal representation within the sample for all subgroups in the data set or population (random sampling is not used).
</li></ol>
</li><li>
<strong>Type I and Type II error</strong>
</li></ol>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p>Null Hypothesis is</p></td><td colspan="1" rowspan="1"><p>True</p></td><td colspan="1" rowspan="1"><p>False</p></td></tr><tr><td colspan="1" rowspan="1"><p>Reject</p></td><td colspan="1" rowspan="1"><ul><li>
Type I error
</li><li>
False Positive
</li><li>
Probability = alpha
</li></ul></td><td colspan="1" rowspan="1"><ul><li>
Correct Decision
</li><li>
True Positive
</li><li>
Probability = 1 - beta
</li></ul></td></tr><tr><td colspan="1" rowspan="1"><p>Not Reject</p></td><td colspan="1" rowspan="1"><ul><li>
Correct Decision
</li><li>
True Negative
</li><li>
Probability = 1 - alpha
</li></ul></td><td colspan="1" rowspan="1"><ul><li>
Type II error
</li><li>
False Negative
</li><li>
Probability = beta
</li></ul></td></tr></table></div>
<ol><li>
<strong>Selection Bias:</strong> Selection (or ‘sampling’) bias occurs when the sample data that is gathered and prepared for modeling has characteristics that are not representative of the true, future population of cases the model will see. That is, active selection bias occurs when a subset of the data is systematically (i.e., non-randomly) excluded from analysis.
</li><li>
<strong>Non-Gaussian Distribution</strong>
<ol type="a"><li>
<strong>Binomial Distribution:</strong> The probabilities of each of the possible numbers of successes in <strong>n trials</strong> for independent events that <strong>each have a probability of p</strong> of occurring
</li><li>
<strong>Bernoulli Distribution:</strong> Single trial version Binomial Distribution
</li><li>
<strong>Poisson Distribution:</strong> The probability of a given number of events occurring in a <strong>fixed interval of time or space </strong>if these events occur with a known <strong>constant mean rate</strong> and independently of the time since the last event.
</li></ol>
</li><li>
<strong>P-value:</strong> When you perform a hypothesis test in statistics, a p-value can help you determine the strength of your results. p-value is the minimum significance level at which you can reject the null hypothesis. The lower the p-value, the more likely you reject the null hypothesis.
</li><li>
<strong>Law of Large Numbers:</strong> According to the law, the average of the results obtained from <strong>a large number of trials</strong> should be close to the expected value and will tend to become closer to the expected value as more trials are performed.
</li><li>
<strong>Confounding Variables: </strong>a confounder is a variable that influences both the dependent variable and independent variable.
</li><li>
<strong>Variance Inflation Factor (VIF):</strong> A variance inflation factor (VIF) is a measure of the amount of multicollinearity in regression analysis. Multicollinearity exists when there is a correlation between multiple independent variables in a multiple regression model.
<ol type="a"><li>
VIF equal to 1 = variables are not correlated
</li><li>
VIF between 1 and 5 = variables are moderately correlated
</li><li>
VIF greater than 5 = variables are highly correlated
</li><li>
VIF is higher than 10, there is significant multicollinearity that needs to be corrected
</li></ol>
</li></ol>
<p>In particular, the variance inflation factor for the <em>j</em><sup><em>th</em></sup> predictor is:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/187.png" width="264" height="116" alt="Statistic · Figure 187"></p>
<p>where  <em>R</em><sup>2</sup>-value obtained by regressing the <em>j</em><sup><em>th</em></sup> predictor on the remaining predictors.</p>
<p><a href="#notes/statistic/statistic/statistic-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/python/data-structure/data-structure.md">← Data Structure</a><a href="#notes/sql/sql/sql.md">SQL →</a></nav>
</section>
