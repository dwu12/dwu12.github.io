<section class="study-note">
<h1>A/B Test</h1>
<h2>Business Problem</h2>
<ol><li>
Goals: Business and product goals
<ol type="a"><li>
Business Goal (Mission Statement) -&gt; Product Goals -&gt; Experiment ideas
<ol type="i"><li>
Think about Engagement, Success, Health
</li><li>
Product Breakdown:
<ol><li>
Problem
</li><li>
Users
</li><li>
Onboarding
</li><li>
Journey
</li><li>
Reward
</li><li>
Retention
</li><li>
Growth
</li></ol>
</li></ol>
</li></ol>
</li><li>
Key Members: Who are the stakeholders that will sponsor a new product idea and team that execute the idea
<ol type="a"><li>
Business Lead: Sponsor the product experiment (maybe the boss)
</li><li>
Product Manager
</li><li>
UI/UX designer
</li><li>
Data Scientist
</li><li>
Software Engineer
</li></ol>
</li><li>
KPI: What is the key performance indicator that needs to be move in the experiments
<ol type="a"><li>
Metric:
<ol type="i"><li>
Action: click, view, post
</li><li>
Unit of analyst: User, session, month
</li><li>
Statistic: Total, Average, Count
</li></ol>
</li><li>
AARRR:
<ol type="i"><li>
Acquisition: how do customers find you?
<ol><li>
New users (sign-up rate)
</li></ol>
</li><li>
Activation: How quick do customer signup
<ol><li>
Conversion rate ( # click / # of visit)
</li></ol>
</li><li>
Retention: How long do customer stay active
<ol><li>
DAU / MAU
</li></ol>
</li><li>
Referral : How do customers let others know about your product?
<ol><li>
# number of shares
</li></ol>
</li><li>
Revenue: How do you increase revenue?
</li></ol>
</li><li>
HEART:
<ol type="i"><li>
Happiness: how happy / satisfied with your customer  (Survey)
</li><li>
Engagement: click per month
</li><li>
Acquisition: sign up rate
</li><li>
Retention: DAU / MAU
</li><li>
Task success: how long does it take for a user to complete a task (complete time)
</li></ol>
</li></ol>
</li></ol>
<p>Metric Hierarchy:</p>
<ol><li>
The North Star Metric ( related to mission statement, usually long-term goal )
<ol type="a"><li>
Provide Value to Users
</li><li>
Contributes to Profit
</li><li>
Gauge long term growth
</li></ol>
</li></ol>
<p>Google : Search query per year</p>
<p>Meta: Total Minutes consumed across meta ecosystem</p>
<p>Netflix: # of subscribers per year</p>
<ol><li>
Driver Metric (Primary KPI at product / feature level, Usually for AB test)
<ol type="a"><li>
Google -&gt; Average daily search queries per user
</li><li>
Meta -&gt; Average daily minutes consumed per user (Not a ecosystem, could be a specific feature / product)
</li><li>
Netflix -&gt; Average daily minutes consumed per user
</li></ol>
</li><li>
Guardrail Metric ( a set of business and validity against a faulty experiment )
<ol type="a"><li>
Business Metric:
<ol type="i"><li>
Business KPI related to the goal metric of an experiment
</li></ol>
</li><li>
Validity Metrics:
<ol type="i"><li>
Sample Ratio Mismatch
</li><li>
AA test
</li><li>
Novelty effect
</li></ol>
</li></ol>
</li><li>
Secondary Metric ( help better explain the driver metric )
<ol type="a"><li>
Average search / browse time per user
</li></ol>
</li><li>
Segmentation
<ol type="a"><li>
Location
</li><li>
Browser (chrome, safari)
</li><li>
Device
</li><li>
Income
</li><li>
Age
</li><li>
Gender
</li></ol>
</li></ol>
<p>Be careful about the simpson paradox: The overall trend is in one direction however the segmentation group is in an other direction</p>
<ol><li>
Launch criteria: How do you determine whether an experiment is successful (Metric)
<ol type="a"><li>
Lift （effect size）
</li><li>
Statistical Significant , practical significant
</li><li>
Confidence interval
</li></ol>
</li><li>
Data: What’s the data required to run the experiment
<ol type="a"><li>
Data Pipeline
</li><li>
Baseline performance
</li><li>
Inference (how will the data be analyze to launch the change)
</li></ol>
</li></ol>
<h2>Experiment Hypothesis</h2>
<p>Hypothesis statement: what are the null and alternative hypothesis</p>
<ul><li>
Business problem -&gt; business hypothesis -&gt; statistical hypothesis
</li><li>
Business hypothesis: A business claim that a feature change improves the KPI (eg sign-up rate) with justification : A &lt;feature&gt; will increase the &lt;KPI&gt; given that a reason
</li><li>
Statistical hypothesis: Ho, Ha
</li></ul>
<p>Significant level (alpha) : what is the probability threshold to reject the null hypothesis</p>
<ul><li>
P value: the probability of observing the effect or more extreme under the assumption that null hypothesis is true
</li><li>
If P value is less than significant level (usually 0.05), then you can decide to reject the null hypothesis
</li><li>
Type I error: reject the null hypothesis when it is true (usually set to significant level = 0.05)
</li></ul>
<p>Statistical power (1 - beta) : what is the probability of detecting an effect if the alternative hypothesis is correct. (higher the better, usually between 0.7 - 0.9)</p>
<ul><li>
If sample size is limit: 0.7
</li><li>
Common: 0.8
</li><li>
Usually when 0.8 fails and researchers are very confident about the effect, then we can re-run the experiment and set it to 0.9
</li><li>
Type II error: failed to reject the null hypothesis when it is false
</li></ul>
<p>Minimum Detectable Effect: what is the minimum lift (effect size) you want to detect with statistical significant</p>
<ul><li>
Usually corresponding to practical significant
</li><li>
Effect size: the difference between the parameter estimation of two groups
<ul><li>
Absolute different : d1 - d2
</li><li>
Relative difference : (d2 - d1) / d1
</li><li>
Cohen’s D : mu_2 - mu_1 / SE (standard error)
</li><li>
If less: No practical and statistical significant / if more: practical but no guarantee statistical significant
</li><li>
For large online platform with millions user (1%) should be enough
</li><li>
For small / startup, we need (10%) to be enough
</li></ul>
</li></ul>
<h2>Design the Experiment</h2>
<ol><li>
Randomization Unit: An entity that is randomly assigned to a group in a experiment
<ol type="a"><li>
Ensure that both baseline condition should be the same before the AB test
</li><li>
If not, think about causal inference
</li></ol>
</li><li>
Sample Size Calculation
<ol type="a"><li>
Based on the statistical model, significant level, statistical power and minimum detectable effect
</li></ol>
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/231.png" width="800" height="320" alt="Design the Experiment · Figure 231"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/448.png" width="800" height="187" alt="Design the Experiment · Figure 448"></p>
<ol><li>
Duration: total duration of days or weeks to collect the predetermined sample size in an experiment
<ol type="a"><li>
Duration days = N / (traffic_day * allocation%)
<ol type="i"><li>
N = Total sample size, n x count
</li><li>
Traffic_day: Number of unique visitor per day
</li><li>
Allocation%: % of daily traffic allocated to the experiment
</li></ol>
</li><li>
The duration days are not when you observe the result after duration days. Instead, for example if your duration is 7. Then you obverse the results each day on a different cohort for 7 days
</li><li>
&lt; than 7 days: may have day of the week effect
</li><li>
1-2 weeks: normal
</li><li>
&gt; 2 weeks: unless the traffic is low
</li></ol>
</li></ol>
<h2>Run the Experiment</h2>
<ol><li>
Experiment platform
<ol type="a"><li>
Write and execute experiments
</li><li>
Randomize user based based on the user request and attributes ( country , language )
</li><li>
Manage production code
</li><li>
Apply the treatment to the assigned group
</li><li>
Track metrics ( goal and guardrail metric )
</li><li>
Provide statistical results ( p-value , CI )
</li><li>
Alerts for possible error
</li></ol>
</li><li>
Peeking at P-value:
<ol type="a"><li>
Stopping an experiment early given that statistical significance was observed. This can inflate type I error
</li></ol>
</li></ol>
<h2>Access Validity threats</h2>
<ol><li>
Stable Unit Treatment Value Assumption
<ol type="a"><li>
One group will not affect other groups
</li><li>
Usually happens when shared resources (FB, TikTok), market place (Uber), documents app (Google Docs, Figma)
</li><li>
Network Effect
</li><li>
Group based randomization (Geo, community), causal inference
</li></ol>
</li><li>
Survivorship bias
<ol type="a"><li>
Drawing the conclusions from an incomplete set of data given that only a fraction of the data “survived”
</li><li>
Usually happens to longitudinal study
</li><li>
Survive analysis , intention-to-treat (ITT), causal inference
</li></ol>
</li><li>
Sample Ratio Mismatch
<ol type="a"><li>
40-60 split (use chi-square test)
</li><li>
A faulty randomization algorithm (ramping up, incorrect assignment)
</li><li>
The results might be skewed
</li></ol>
</li><li>
Primary Effect
<ol type="a"><li>
Don’t know the change happens
</li><li>
Increase the type II error
</li><li>
Solution:
<ol type="i"><li>
Segment it based on new user and current user
</li><li>
Run the experiment longer
</li></ol>
</li></ol>
</li><li>
Novelty Effect
<ol type="a"><li>
User losses the interest (I like it now but maybe not like it in the future)
</li><li>
Increase the Type I error
</li><li>
Solution:
<ol type="i"><li>
Segment it based on new user and current user
</li><li>
Run the experiment longer
</li></ol>
</li></ol>
</li><li>
Holiday Effect
<ol type="a"><li>
A temporary increase in the KPI due to holiday that more users engaged
</li><li>
Increase the Type I error
</li><li>
Avoid to run experiments during holidays
</li></ol>
</li><li>
Other effects to consider
<ol type="a"><li>
Instrumentation Effect
<ol type="i"><li>
When there is a bug that causes latency that affect user experiments
</li></ol>
</li><li>
Competition
</li></ol>
</li><li>
AA Test
<ol type="a"><li>
Ensure the control and treatment group are starting in the same condition before AB test
</li><li>
If this shows significant different, then possible validity threats such as instrumentation effect
</li><li>
Can test it with Chi-square or two sample mean / proportion test
</li></ol>
</li></ol>
<h2>Conduct Statistical Inference</h2>
<ol><li>
Chi-square test of independent: test whether two nominal data come from the same distribution
</li><li>
Z - Test
</li></ol>
<h2>Decide whether to Launch</h2>
<ol><li>
Interpret test result (relative difference)
<ol type="a"><li>
Absolute different : d2 - d1
</li><li>
Relative different: (d2 - d1) / d1 * 100%  (lift)
</li></ol>
</li><li>
Launch Decision
<ol type="a"><li>
Do not launch
</li><li>
Re-run the experiment
</li><li>
Ramp up : roll out to a large fraction of user base
</li><li>
Launch
</li></ol>
</li><li>
Holdout Set
<ol type="a"><li>
After launching the change, use a holdout set to measure the long-term effect of the change to test the long-term effect
<ol type="i"><li>
(5% - 10% of user that never receive the change)
</li></ol>
</li></ol>
</li><li>
Experiment Design:
<ol type="a"><li>
Metric
</li><li>
Control / Experiment
</li><li>
Network Effect / interaction effect ?
</li><li>
Unit
</li><li>
Sampling Method
</li><li>
Novelty Effect ? Learning Effect ?
</li><li>
Size
</li><li>
Duration
</li></ol>
</li><li>
Metric: Aligned to the goal
<ol type="a"><li>
Sensitive enough to react the change
</li><li>
Robustness enough so it’s not too noisy
</li><li>
Can be different on different target audience (multiple experiments)
<ol type="i"><li>
Too many metrics:
<ol><li>
Hard to analyst at once
</li><li>
False positive
</li><li>
If not mutually exclusive, combined with a weighted metric
<ol type="a"><li>
<a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Clambda_1#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/102.png" width="12" height="12" alt="Decide whether to Launch · Figure 102"></a>Metric1 + <a class="formula-source" title="Open formula source in CodeCogs" href="https://www.codecogs.com/eqnedit.php?latex=%5Clambda_2#0"><img loading="lazy" decoding="async" class="inline-figure" src="/images/learning/302.png" width="13" height="13" alt="Decide whether to Launch · Figure 302"></a>Metric2
</li><li>
Ask PM which metric is more important
</li></ol>
</li></ol>
</li></ol>
</li><li>
Can be one Metric on 2+ target audience (base1, base2, exp1, exp2, exp3)
</li><li>
How to analyze?
<ol type="i"><li>
Previous experiments
</li><li>
A/A Test
</li><li>
A/B Test
</li></ol>
</li></ol>
</li><li>
Assumption:
<ol type="a"><li>
Similarity Assumption: control group and base group should be similar
</li><li>
Independent Assumption: Network Effect
</li></ol>
</li><li>
Sanity check:
<ol type="a"><li>
Compare user distribution (similarity assumption)
</li><li>
See whether there is <strong>confounding variable</strong>
</li></ol>
</li><li>
Time Effects:
<ol type="a"><li>
Novelty Effect
</li><li>
Primary Effect
</li><li>
Learning Effect
</li><li>
What can we do?
<ol type="i"><li>
Run experiment long time, how long:
<ol><li>
Look at historical experiment
</li><li>
Time Series (observe the trends to see the metric stable)
</li></ol>
</li></ol>
</li></ol>
</li><li>
Network effects:
<ol type="a"><li>
How to deal with it ?
<ol type="i"><li>
Network clustering by look at social graph
<ol><li>
First-degree connection
</li><li>
Second-degree connection
</li><li>
Location
</li><li>
Age
</li><li>
Etc
</li></ol>
</li></ol>
</li></ol>
</li></ol>
<p><strong>Size and duration: </strong></p>
<p>Increase size, Increase power, decrease type II error, decrease minimum detectable effect</p>
<nav class="study-links"><a href="#notes/product-sense/applied_data_framework/applied_data_framework.md">← Applied Data Framework</a><a href="#notes/product-sense/terminology/terminology.md">Terminology →</a></nav>
</section>
