<section class="study-note">
<h1>A/B Testing</h1>
<p><em>This A/B Testing Section is derived from </em><a href="https://www.udemy.com/course/product-experimentation-ab-testing-in-r-with-real-examples/"><em>here</em></a></p>
<ul><li>
Product Experimentation: the process of <strong>learning what product enhancements should be made based on experiments</strong>
</li><li>
Observe data generated from test and perform <strong>statistical analysis </strong>
</li><li>
Experimentation takes guesswork out of website or app optimization
</li><li>
From <strong>we think</strong> to <strong>we know</strong> with a good degree of confidence
</li></ul>
<p><strong>Examples: </strong></p>
<ol><li>
Amazon: Personalized Recommendations
</li><li>
Airbnb: Incentivised Reviews
</li><li>
Wall Monkeys (wall decoration): Landing Page Optimization
</li><li>
earnest(fintech): Application form Optimization
</li><li>
Humana (health insurance) : Banner Test
</li></ol>
<p><strong>What should you test on your site or app?</strong></p>
<ol><li>
New features
</li><li>
Changes to existing features
</li><li>
Changes to user interface (UI)
</li></ol>
<p>For example:</p>
<ol><li>
Titles &amp; Headers
</li><li>
Forms
</li><li>
Call to Action
</li><li>
Navigation
</li><li>
Landing Page
</li><li>
Page Structure
</li><li>
Images
</li><li>
Business Model
</li><li>
Pricing
</li><li>
Algorithms
</li></ol>
<h2>A/B Testing</h2>
<ul><li>
An <strong>experiment</strong> where <strong>two or more variants</strong> of a page are shown to users <strong>at random</strong>
</li><li>
<strong>Statistical analysis</strong> is used to determine which variation performs better for a given <strong>conversion goal</strong> and whether the improvement is<strong> statistically significant </strong>
</li><li>
Conversion Goals can be around <strong>clicks, subscriptions, purchases, etc</strong>
</li><li>
The original page or the business as usual scenario is also referred to as the<strong> Control</strong>
</li></ul>
<p><strong>When to use A/B testing? </strong></p>
<ol><li>
Test the differing impacts of alternate campaign / web designs or approaches
<ol type="a"><li>
Example: send in-app messages that are different in design to groups users, to see which design sparks better response
</li><li>
Example: A test in which a test group will receive your push notifications, but a control group of users will get no push messages at all
</li></ol>
</li><li>
Test just one element on the page
<ol type="a"><li>
Example: Differ your CTA message from original (A) to variant (B)
</li><li>
A call to action (<strong>CTA</strong>) is a prompt on a website that tells the user to take some specified action.
</li><li>
A / B / … / n Test
</li></ol>
</li></ol>
<h2>Multivariate Testing</h2>
<ol><li>
Compares a <strong>higher number of variables </strong>
</li><li>
Reveals more information on<strong> how variables interact </strong>with one another
</li><li>
Measures <strong>effectiveness of each design combination </strong>on the ultimate goal
</li><li>
<strong>Which elements have greatest positive or negative</strong> impact on a visitor’s interaction
</li></ol>
<p><strong>When to use Multivariate Testing? </strong></p>
<ol><li>
Test combinations of variables within a single campaign or messages
<ol type="a"><li>
Example: Test the <strong>tile or heade</strong>r of our landing page, plus the <strong>image </strong>that accompanies your text, pulse the color of the <strong>CTA button</strong>
</li><li>
Title (2) * Images(2) * CTA (2) = 8 combinations (Full Factorial testing!)
</li></ol>
</li></ol>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p><strong>A/B Testing</strong></p></td><td colspan="1" rowspan="1"><p><strong>Multivariate Testing</strong></p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Pros:</strong></p>
<ul><li>
Simple to design and execute
</li><li>
Statistically robust with smaller traffic
</li><li>
Easier for non-quantitative business teams to interpret and implement
</li></ul></td><td colspan="1" rowspan="1"><p><strong>Pros:</strong></p>
<ul><li>
Insight into interactions between multiple variables
</li><li>
Which campaign elements impact Performance
</li><li>
Compare many different versions
</li></ul></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Cons: </strong></p>
<ul><li>
Limited to a single variable and a few variants of that variable
</li><li>
Not possible to see the interaction between multiple variables
</li></ul></td><td colspan="1" rowspan="1"><p><strong>Cons:</strong></p>
<ul><li>
More traffic than A/B testing
</li><li>
Can be unfeasible with many combinations
</li><li>
More time to get up and running
</li></ul></td></tr></table></div>
<h2>Multi-armed Bandit (MAB) Testing</h2>
<ul><li>
MAB is a type of A/B that uses <strong>machine learning</strong> to learn from data gathered during the test to <strong>dynamically increase visitor allocation </strong>in favor of better-performing variation
</li><li>
What MAB guarantees is that, unlike A/B test, during the course of the test, the <strong>total number of conversions will be maximized </strong>
</li></ul>
<p><strong>Dynamic Traffic Allocation</strong></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/277.png" width="800" height="370" alt="Multi-armed Bandit (MAB) Testing · Figure 277"></p>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p><strong>A/B Testing</strong></p></td><td colspan="1" rowspan="1"><p><strong>Multi-Armed Bandit Testing</strong></p></td></tr><tr><td colspan="1" rowspan="1"><ul><li>
<strong>Objective is to collect data </strong>in order to make a critical business decision
</li><li>
<strong>Objective is to learn impact of all variations with</strong> statistical confidence
</li></ul></td><td colspan="1" rowspan="1"><ul><li>
No need for interpretation of performance of variations<strong> - all you care about is maximizing conversions </strong>
</li><li>
The <strong>Window of opportunity for optimization </strong>is short-lived
</li></ul></td></tr><tr><td colspan="1" rowspan="1"><ul><li>
Aiming for statistical significant<strong> </strong>
</li><li>
Optimizing for multiple metrics
</li><li>
Post experiment analysis
</li><li>
Incorporating learning from all variations into business decisions
</li></ul></td><td colspan="1" rowspan="1"><ul><li>
Opportunity cost of lost conversions is too high
</li><li>
Optimizing Click-Through Rates
</li><li>
Continuous Optimization
</li><li>
Optimize Revenue with low traffic
</li></ul></td></tr></table></div>
<h2>Process of Testing</h2>
<p>Define -&gt; Design -&gt; Implement -&gt; Analyze</p>
<ol><li>
Monitor Trends
<ol type="a"><li>
High traffic areas
</li><li>
Pages with low conversion rate or high drop-off rates
</li></ol>
</li><li>
Identify Goals
<ol type="a"><li>
Anything like clicking a button
</li><li>
Not just a single metric, but a holistic picture of impact on contribution margin
</li><li>
Ensure they are getting instrumented
</li></ol>
</li><li>
Generate Hypothesis
<ol type="a"><li>
Because we saw … , if we do this ….., then we expect this to happen …
</li><li>
Expect impact
</li><li>
Ease of implementation
</li></ol>
</li><li>
Create Variations
<ol type="a"><li>
Make desire change, for example: changing the color of a button
</li></ol>
</li><li>
Run Experiment
<ol type="a"><li>
Randomly assign people to different group
</li></ol>
</li><li>
Analyze Results
<ol type="a"><li>
See if there is statistically significant
</li></ol>
</li></ol>
<h2>Statistics of A/B Testing</h2>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p><strong>Terminology </strong></p></td><td colspan="1" rowspan="1"><p><strong>Definition </strong></p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Population </strong></p></td><td colspan="1" rowspan="1"><p>In statistics, a population is a set of similar items or events which is of interest for some question or experiment. It's the group we want information about.</p>
<p>When AB testing a web page or app, the true population is every future individual who will visit that page/app</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Sample </strong></p></td><td colspan="1" rowspan="1"><p>A data sample is a set of data collected and/or selected from a statistical population by a defined procedure. It's a small portion of the larger population.</p>
<p>In product AB testing, the sample is the number of visitors we display our new page variation to in order to collect data and draw inference about the overall population.</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Mean</strong></p></td><td colspan="1" rowspan="1"><p>The mean is the central tendency of a probability distribution.</p>
<p>In product AB testing, the mean is our page's conversion rate with the sample visitors.</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Sampling variability</strong></p></td><td colspan="1" rowspan="1"><p>This is a measure of error in our population estimate due to differences in samples. Sampling variability will decrease as the sample size increases.</p>
<p>In product AB testing, the sampling variability affects the sample size we need in order to have a chance of deriving statistically significant results.</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Null Hypothesis </strong></p></td><td colspan="1" rowspan="1"><p>Inferential statistics is based on the premise that you cannot prove something to be true but you can disprove something by finding an exception. You decide what you are trying to provide evidence for - which is the alternate hypothesis, then you set up the opposite as the null hypothesis and find evidence to disprove that</p>
<p>In product AB testing, the null hypothesis is that the population conversion rate on the original page and the new page are not different.</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Confidence Level</strong></p></td><td colspan="1" rowspan="1"><p>Confidence level refers to the percentage or probability, or certainty, that the confidence interval would contain the true population parameter when you draw a random sample many times.</p>
<p>In product AB Testing, a 95% confidence level is typically chosen. A 95% confidence level means that the confidence interval around sample mean is expected to include the true mean value 95% of the time.</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Margin of error</strong></p></td><td colspan="1" rowspan="1"><p>A margin of error tells you how many percentage points your results will differ from the real population value. For example, a 95% confidence interval with a 4 percent margin of error means that your statistic will be within 4 percentage points of the real population value 95% of the time.</p>
<p>The margin of error is added to and subtracted from the mean to determine the confidence interval.</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Confidence Interval </strong></p></td><td colspan="1" rowspan="1"><p>In statistical inference, we aim to estimate population parameters using observed sample data.A confidence interval gives an estimated range of values which is likely to include an unknown population parameter, the estimated range being calculated from a given set of sample data. The width of the confidence interval depends on 3 things.</p>
<p>The variation within the population of interest, the size of the sample and the level of confidence we are seeking.</p>
<p>[mean - Margin of Error , mean + Margin of Error]</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/285.png" width="377" height="134" alt="Statistics of A/B Testing · Figure 285"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/326.png" width="324" height="152" alt="Statistics of A/B Testing · Figure 326"></p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Type I error</strong></p></td><td colspan="1" rowspan="1"><p>A type I error occurs when we incorrectly reject the null hypothesis.</p>
<p>In product AB testing, a type I error would occur if we concluded that population mean of Variation B is different from population mean of Variation A when in reality they were the same, Type I error is avoided by achieving statistically significant results.</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Type II error</strong></p></td><td colspan="1" rowspan="1"><p>A type II error occurs when the null hypothesis is false, but we incorrectly fail to reject it.</p>
<p>To put this in product AB testing terms, a type II error would occur if we concluded that the population mean of Variation B is not different from the mean of Variation A when it actually was different. These errors are avoided by running tests with a high statistical power.</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>P-value</strong></p></td><td colspan="1" rowspan="1"><p>p-value is the probability of obtaining at least as extreme results as we are seeing, given that the null hypothesis is true.</p>
<p>p-value basically tells you whether your evidence makes your null hypothesis look ridiculous.</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Statistical Significant</strong></p></td><td colspan="1" rowspan="1"><p>Statistical significance is attained when the p-value is less than the significance level. The significance level (𝛂),is the probability of rejecting the null hypothesis given that it is true.</p>
<p>In AB testing, statistical significance is how we verify that a new page outperforms the original</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Statistical Power</strong></p></td><td colspan="1" rowspan="1"><p>Statistical Power, which as we know is the probability that a test correctly rejects the null hypothesis</p>
<p>i.e. the percentage of time the minimal effect will be detected, if it exists</p>
<p>Large sample size leads to more accurate parameter estimates, which leads to greater decision and higher power</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Effect Size</strong></p></td><td colspan="1" rowspan="1"><p>Large effects are easier to detect than small effects. The smaller the effect size we want to detect, the larger our study size needs to be for a given power value</p></td></tr></table></div>
<h2>Sample Size &amp; Duration</h2>
<p>Input:</p>
<ol><li>
<strong>Baseline Conversion</strong> is the existing conversion of your control or variation A before changes are made
</li><li>
<strong>Minimum Detectable Effect (MDE)</strong> is the smallest change in conversion rate you are interested in detecting
</li><li>
<strong>Statistical Power </strong>is the percentage of time the minimal effect will be detected, it it exists
</li><li>
<strong>Statistical Significant</strong> is the percentage of the time a difference will be detected, assuming one doesn’t exist; the probability of rejecting a null hypothesis when it's true
</li></ol>
<h2>General Questions</h2>
<ol><li>
When is A/B testing a good idea? When is it a bad idea?
</li><li>
What should I test?
</li><li>
Can you run A/B tests on things other than web pages?
</li><li>
How many variations should I have in A/B testing?
</li><li>
What is a null hypothesis?
</li><li>
How many visits to a page do I need to get good results with A/B testing?
</li><li>
What's multivariate testing, and how does it compare to A/B testing?
</li><li>
How and when do I interpret my A/B test results?
</li><li>
How many variables should I test?
</li><li>
How should I calculate Sample size and duration?
</li></ol>
<p>Your team suggests a new way to boost revenue by adding atheltic product category on your site but management is worried that might actually hurt sales and turn away existing vendors. What do you do? <em><strong>(asked by Amazon)<br></strong></em></p>
<p>You have been given a $150,000 budget to spend on promoting a new product. How would you choose between the following channels - email, display ads, earned media, regular mail? <em><strong>(asked by Google)<br></strong></em></p>
<p>How would you test people you may know' feature? How would you initially think about it when you don't have any data on which to base the decision? <em><strong>(asked by LinkedIn)<br></strong></em></p>
<p>The company developed a new feature and performed an A/B test. Here is the results - Comments +5% Likes -10% Time Spent +1% All else neutral how would you decide to whether putting into product based on the A/B test result? <em><strong>(asked by Facebook)</strong></em></p>
<p><em><strong><br></strong></em>Your team suggests that cultural preferences may influence what thumbnails appear interesting to a user. For example, the US audience may love looking at images that are relatively simple whereas the German audience may prefer looking at abstract images. How would you test this hypothesis? <em><strong>(asked by Netflix)</strong></em></p>
<h2>Mock Interview - RobinHood</h2>
<p>Here is a mock interview with guidance on how to approach the interview and what the interview is looking for. The question was asked at Robinhood, a fintech company, known for offering commission-free trades of stocks and exchange-traded funds via a mobile app introduced in March 2015.</p>
<p><strong>INTERVIEWER</strong> - Robinhood falls under FINRA regulations and one of the regulations that FINRA has in place are around pattern day trading restrictions. If a user is considered a pattern day trader, there are trading restrictions that do not allow them to trade for a certain time.</p>
<p>This is inconvenient for the user and also impacts our revenue that comes from trade commissions. So we want to send notifications reminding customers when they are close to being flagged as pattern day traders.</p>
<p>How will you design and analyze this experiment?</p>
<p><em>What is the interviewer looking for?</em></p>
<p><em>In general, the interview is looking for your ability to structure the process from hypothesis generation to implementation and analysis. Depending on what role you are interviewing for, the interview may weigh the idea more than the analysis (for e.g. in Product Manager Interviews) or vice-versa (for Product Analytics or Product Data Science Interviews).</em></p>
<h4>Part 1 - Clarifying questions</h4>
<p><strong>Ask Clarifying question to understand business goals and product feature details well</strong></p>
<p><em>What Interviewer is looking for -</em></p>
<ul><li>
<em>Did you begin by stating the product/business goal before diving into the experiment details? Talking about the experiment without knowing the product goal is a red flag.</em>
</li></ul>
<p><strong>INTERVIEWEE</strong> - Before we begin with the experiment details, I would like to make sure my understanding of the background is clear. Two questions - 1) How is a pattern day trader defined - i.e. what specific set of actions make someone a pattern day trader. 2) It sounds like the goal here is to reduce the chance of someone becoming a pattern day trader. Can you confirm if I am right and in case there are other goals as well?</p>
<p><strong>INTERVIEWER</strong> - Those are fair questions.</p>
<p>For the purpose of this interview - let’s say a user is considered a pattern day trader if they execute 4 or more day trades within 5 trading days. And Yes, you are right, our goal is to primarily reduce the chance of a user becoming a pattern day trader..</p>
<p><strong>INTERVIEWEE </strong>- Ok, that’s helpful. Now I would like to also understand more about the notification - there are two aspects that we can test. One is the timing of the notification (for e.g. we could send notification after 2nd trade or 3rd trade) and the second is the content/message on the notification. Which one of these are we interested in testing?</p>
<p><strong>INTERVIEWER</strong> - The messaging is simply going to be to let them know that they are going to become a pattern day trader and reminding them of the resulting trading restrictions. Let’s also assume that we are going to send the notification after the 3rd trade that happens within 4 or less days.</p>
<p><strong>INTERVIEWEE</strong> - Ok. Thanks for that background. I am now ready to dive into the experiment details.</p>
<h4>Part 2 - Hypothesis and define metric</h4>
<p><strong>State Business Hypothesis, Null Hypothesis &amp; define metrics to be evaluated</strong></p>
<p><em>What Interviewer is looking for -</em></p>
<ul><li>
<em>That you think through secondary metrics and guardrail metrics in addition to the primary metrics</em>
</li></ul>
<p><strong>INTERVIEWEE</strong> - So to state the <strong>business hypothesis </strong>- we expect that if we send in-app notification, then the rate of pattern day traders will reduce.</p>
<p>Now let me state the different metrics that we will want to include for the experiment - Since the goal of the notification is to reduce the rate of pattern day trading, that will be our <strong>primary metric</strong>.</p>
<p>We should also consider <strong>guardrail metrics</strong> - these are metrics that are critical to the business that we do not want to impact through the experiment such as time spent on app or app uninstalls for example. Are there any such metrics that we should include in this case?</p>
<p><strong>INTERVIEWER</strong> - I agree with your choice of primary metric. And you are spot on in terms of guardrail metrics - we know that time spent on the app is a driver of trading activity and also customer retention and hence we want to make sure it is not negatively impacted.</p>
<p><strong>INTERVIEWEE</strong> - Ok - that’s good to know. So we will include time spent on the app as our guardrail metric.</p>
<h4>Part 3 - Choose Statistical metrics</h4>
<p>Choose significance level, power, MDE and calculate the required sample size and duration for the test</p>
<p><em>What Interviewer is looking for -</em></p>
<ul><li>
<em>Your knowledge of the statistical concepts and the calculation for sample size and duration</em>
</li><li>
<em>Whether you consider factors such as network effect (common in two sided marketplaces such as Doordash, Uber, Lyft, Airbnb or social networks such as FB, LinkedIn), day of week effect, seasonality or novelty effect that may affect the validity of the test and need to be considered while arriving at the experiment design</em>
</li></ul>
<p><strong>INTERVIEWEE</strong> - Now I would like to get into the design of the experiment.</p>
<p>Let’s first see if we need to consider <strong>network effects (sometimes called spillover effect)</strong>- these occur when the behavior of the control is influenced by the treatment given to the test group. In the case of Robinhood, we need to specifically watch out for network effects because their customer behavior is also influenced a lot by the PR around Robinhood's actions that may or may not be directly impacting them - e.g. the infamous GME trading restrictions placed by Robinhood in Q1,2020.</p>
<p>For the purpose of this experiment, I don’t see this being the case. Do you agree?</p>
<p><strong>INTERVIEWER</strong> - Yes, that is correct.</p>
<p><strong>INTERVIEWEE</strong> - So if there are no network effects to be accounted for, the <strong>randomization unit</strong> for the experiment is any user that has made 3 trades within 4 days - i.e. we will randomly select such users and assign them to treatment and control. Treatment will receive notifications while control will not receive any notifications. Next, I would like to calculate the sample size and duration. For this I need a few inputs.</p>
<ul><li>
<strong>Baseline conversion </strong>- which is the existing conversion of the control before changes are made
</li><li>
<strong>Minimum detectable difference or MDE</strong> - which is the smallest change in conversion rate we are interested in detecting. A smaller change than this will not be practically significant to the business - it is typically chosen such that the improvement in the desired outcome will justify the cost of implementing and maintaining the feature
</li><li>
<strong>Statistical Power</strong> - which is the probability that a test correctly rejects the null hypothesis i.e. finding an effect when it exists.
</li><li>
<strong>Significance Level</strong> - which is the probability of rejecting a null hypothesis when it is true
</li></ul>
<p>A 5% significance level and power of 80% are usually chosen and I will assume these unless you say otherwise. Also I will assume a 50-50 split between the control and treatment. Once I have these inputs finalized, I will use power analysis to calculate the sample size. I would use a programming language for this. For e.g. In R, there is a package called ‘pwr’ that can be used for this.</p>
<p><strong>INTERVIEWER</strong> - Yes, let’s say based on the analysis we get a sample size of 10,000 users per variation needed. How will you calculate the duration for the test?</p>
<p><strong>INTERVIEWEE</strong> - Sure, for this we will need the historical avg. daily number of new users that qualify for the notification (i.e. have made 3 trades within 4 days).</p>
<p><strong>INTERVIEWER</strong> - Lets say that we have roughly 4000 such users daily.</p>
<p><strong>INTERVIEWEE</strong> - Ok, in that case, we would need at a minimum of 5 days ((10,000 + 10,000)/4000) to run the experiment - I arrived at this by taking the total sample size of Control &amp; Treatment and dividing by daily user count. However, there are other factors we should consider when finalizing the duration -</p>
<ul><li>
<strong>Day of week effect</strong> - You may have a different population of users on weekends than weekdays - hence it is important to run long enough to capture weekly cycles.
</li><li>
<strong>Seasonality</strong> - There can be times when users behave differently that are important to consider, such as holidays.
</li><li>
<strong>Novelty effect</strong> - When you introduce a new feature, especially one that's easily noticed, initially it attracts users to try it. A test group may appear to perform well at first, but the effect will quickly decline over time.
</li><li>
<strong>External effects</strong> - for e.g. let’s say the market is doing really well and more people are likely to ignore the notification with the expectation of making high returns. This will lead us to draw spurious conclusions from the experiment.
</li></ul>
<p>Due to the above, I would recommend running the experiment for at least two weeks - and if possible for an even longer duration such that we account for these factors.</p>
<p><strong>INTERVIEWER</strong> - Ok, that’s fair. How would you analyze the test results?</p>
<h4>Part 4 - Analyze the results and draw valid conclusions</h4>
<p><em>What interviewer is looking for -</em></p>
<ul><li>
<em>Your knowledge of the appropriate statistical tests to be used in different scenarios (for e.g. t-test for sample mean and z-test for sample proportions)</em>
</li><li>
<em>You check for randomization - this will get you some brownie points</em>
</li><li>
<em>You provide a final recommendation (or a framework to get there)</em>
</li></ul>
<p><strong>INTERVIEWEE</strong> - Sure. There are two key parts to the analysis -</p>
<ul><li>
<strong>Check for randomization</strong> - As best practice, we should check that the randomization was done correctly when assigning test and control. For this, we can look at some baseline metrics that we do not expect to be influenced by the test and compare them for the two groups. We can do this comparison by comparing the histograms or density curves for these metrics between the two groups. If there is no difference, we can conclude that randomisation was done correctly. In this case, the rate of pattern day trading may be different by age group, or by new versus old customers of Robinhood and we would want to make sure that those distributions look similar across the two groups.
</li><li>
<strong>Significance test for all metrics</strong> (including primary and guardrail metrics) - Our primary metric (rate of pattern day traders - i.e. % of users that were flagged as pattern day traders) is a proportion and hence we can use the z-test to test for statistical significance. For our guardrail metric of time spent on app is a sample mean type calculation, so we will use the t-test to test for statistical significance. We can do this using a programming language such as R or Python.
</li></ul>
<p>If there is a statistically significant decrease in the rate of pattern day traders, and time spent on apps is not impacted negatively, I would recommend implementing the test.</p>
<p>If there is a statistically significant decrease in the rate of pattern day traders, and time spent on apps is impacted negatively, I would recommend not implementing the test.</p>
<p>And lastly, if there is no statistically significant decrease in rate of pattern day traders - I would recommend not implementing the test.</p>
<p><strong>INTERVIEWER</strong> - That all sounds good. Thanks for your response.</p>
<h2>Mock Interview - Doordash</h2>
<p>Here is the second mock interview. We will use an example from Doordash, a food delivery company, whose mobile app ranks #1 on the iPhone App Store. They are constantly improving their app through experimentation and look for strong experimentation skills during their data science interviews.</p>
<p><strong>INTERVIEWER</strong> - Doordash is expanding into other categories such as convenience store delivery. Their notifications have had good success in the past and they are considering sending an in app notification to promote this newly launched category.</p>
<p>How would you design and analyse an experiment to decide if they should roll out the notification?</p>
<h4>Part 1 - Clarifying questions</h4>
<p><strong>Ask Clarifying questions to understand business goals and product feature details well</strong></p>
<p><em>What Interviewer is looking for -</em></p>
<ul><li>
<em>Did you begin by stating the product/business goal before diving into the experiment details? Talking about the experiment without knowing the product goal is a red flag.</em>
</li></ul>
<p><strong>INTERVIEWEE</strong> - Before we begin with the experiment details, I would like to make sure my understanding of the background is clear. There could be multiple goals with a feature like this one - such as increasing new user acquisition, increase conversion for this category, increasing # of orders in the category or increasing total order value. Can you help me understand what the <strong>goal</strong> is here?</p>
<p><strong>INTERVIEWER</strong> - That’s a fair question. With the in-app notification, we are primarily trying to increase the conversion rate for the new category - i.e. % of users that place an order in the new category out of all users that login to the app.</p>
<p><strong>INTERVIEWEE</strong> - Ok, that’s helpful. Now I would like to also understand more about the notification - what is the messaging and who is the intended audience?</p>
<p><strong>INTERVIEWER</strong> - We are not offering any discount at this point. The messaging is simply going to be to let them know we have a new category that they can start ordering from. If the experiment is successful, we intend to roll out the notification to all users.</p>
<p><strong>INTERVIEWEE</strong> - Ok. Thanks for that background. I am now ready to dive into the experiment details.</p>
<h4>Part 2 - Hypothesis Test and define metrics</h4>
<p><strong>State Business Hypothesis, Null Hypothesis &amp; define metrics to be evaluated</strong></p>
<p><em>What Interviewer is looking for -</em></p>
<ul><li>
<em>That you think through secondary metrics and guardrail metrics in addition to the primary metrics</em>
</li></ul>
<p>INTERVIEWEE - So to state the <strong>business hypothesis </strong>-we expect that if we send in-app notification, then the daily number of orders in the new category will increase. That means our <strong>Null Hypothesis (Ho) </strong>is that there is no change in the conversion rate due to the notification.</p>
<p>Now let me state the different metrics that we will want to include for the experiment - Since the goal of the notifications is to increase the conversion rate in the new category. That will be our <strong>primary metric</strong>. In terms of <strong>Secondary metrics, </strong>we should also watch the average order value to see what the impact is. It is possible that the conversion rate increases but the average order value decreases such that the resulting impact is lower overall revenue. That is something we may want to watch out for.</p>
<p>We should also consider <strong>guardrail metrics</strong> - these are metrics that are critical to the business that we do not want to impact through the experiment such as time spent on app or app uninstalls for example. Are there any such metrics that we should include in this case?</p>
<p><strong>INTERVIEWER</strong> - I agree with your choice of primary metric but you can ignore the secondary metrics for this exercise. And you are spot on in terms of guardrail metrics - Doordash wants to be judicious about any features or releases when it comes to their app because we know that the LTV of a customer who has installed the app is much higher. We want to be careful so as not to drive users to uninstall the app.</p>
<p><strong>INTERVIEWEE</strong> - Ok - that’s good to know. So we will include % of uninstalls as our guardrail metric.</p>
<h4>Part 3 - Choose Statistical Metrics</h4>
<p><strong>Choose significance level, power, MDE and calculate the required sample size and duration for the test</strong></p>
<p><em>What Interviewer is looking for -</em></p>
<ul><li>
<em>Your knowledge of the statistical concepts and the calculation for sample size and duration</em>
</li><li>
<em>Whether you consider factors such as network effect (common in two sided marketplaces such as Doordash, Uber, Lyft, Airbnb or social networks such as FB, LinkedIn), day of week effect, seasonality or novelty effect that may affect the validity of the test and need to be considered while arriving at the experiment design</em>
</li></ul>
<p><strong>INTERVIEWEE</strong> - Now I would like to get into the design of the experiment.</p>
<p>Let’s first see if we need to consider <strong>network effects </strong>- these occur when the behavior of the control is influenced by the treatment given to the test group. Since Doordash is a double sided marketplace, it is more prone to seeing network effects. In this specific case, it is possible that if the treatment given to the test increases the demand from the test group, that may result in a deficit of supply (i.e. dashers) which could in-turn affect the performance of the control group.</p>
<p>To account for network effects, we will need to choose the <strong>randomization unit</strong> differently than we would normally do. There are many ways to do this - we could do<strong> geo-based randomization or time-based randomization or network-cluster randomization or network ego-centric randomization. </strong>Would you like me to go into the details for these?</p>
<p><strong>INTERVIEWER</strong> - I am glad you brought up network effects as it is in fact something we carefully look for for our experiments in Doordash. In the interest of time, let’s assume there are no network effects in play here and move on.</p>
<p><strong>INTERVIEWEE</strong> - So if we are assuming there are no network effects to be accounted for, the <strong>randomization unit</strong> for the experiment is simply the user - i.e. we will randomly select users and assign them to treatment and control. Treatment will receive notifications while control will not receive any notifications. Next, I would like to calculate the sample size and duration. For this I need a few inputs.</p>
<ul><li>
<strong>Baseline conversion </strong>- which is the existing conversion of the control before changes are made
</li><li>
<strong>Minimum detectable difference or MDE</strong> - which is the smallest change in conversion rate we are interested in detecting. A smaller change than this will not be practically significant to the business - it is typically chosen such that the improvement in the desired outcome will justify the cost of implementing and maintaining the feature
</li><li>
<strong>Statistical Power</strong> - which is the probability that a test correctly rejects the null hypothesis
</li><li>
<strong>Significance Level</strong> - which is the probability of rejecting a null hypothesis when it is true
</li></ul>
<p>A 5% significance level and power of 80% are usually chosen and I will assume these unless you say otherwise. Also I will assume a 50-50 split between the control and treatment. Once I have these inputs finalised, I will use power analysis to calculate the sample size. I would use a programming language for this. For e.g. In R, there is a package called ‘pwr’ that can be used for this.</p>
<p><strong>INTERVIEWER</strong> - Yes, let’s say based on the analysis we get a sample size of 10,000 users per variation needed. How will you calculate the duration for the test?</p>
<p><strong>INTERVIEWEE</strong> - Sure, for this we will need the daily number of users that login to the app.</p>
<p><strong>INTERVIEWER</strong> - Assume we have 10,000 users that login to the app daily.</p>
<p><strong>INTERVIEWEE</strong> - Ok, in that case, we would need at a minimum 2 days to run the experiment - I arrived at this by taking the total sample size of Control &amp; Treatment and dividing by daily user count. However, there are other factors we should consider when finalising the duration -</p>
<ul><li>
<strong>Day of week effect - </strong>You may have a different population of users on weekend than weekdays - hence it is important to run long enough to capture weekly cycles.
</li><li>
<strong>Seasonality - </strong>There can be times when users behave differently that are important to consider, such as holidays.
</li><li>
<strong>Novelty effect -</strong> When you introduce a new feature, especially one that's easily noticed, initially it attracts users to try it. A test group may appear to perform well at first, but the effect will quickly decline over time.
</li><li>
<strong>External effects - </strong>for e.g. let’s say the market is doing really well and more people are likely to ignore the notification with the expectation of making high returns. This will lead us to draw spurious conclusions from the experiment
</li></ul>
<p>Due to the above, I would recommend running the experiment for at least one week.</p>
<p><strong>INTERVIEWER</strong> - Ok, that’s fair. How would you analyze the test results?</p>
<h4>Part 4 - Analyze the results and draw valid conclusions</h4>
<p><em>What interviewer is looking for -</em></p>
<ul><li>
<em>Your knowledge of the appropriate statistical tests to be used in different scenarios (for e.g. t-test for sample mean and z-test for sample proportions)</em>
</li><li>
<em>You check for randomization - this will get you some brownie points</em>
</li><li>
<em>You provide a final recommendation (or a framework to get there)</em>
</li></ul>
<p><strong>INTERVIEWEE</strong> - Sure. There are two key parts to the analysis -</p>
<ul><li>
<strong>Check for randomization</strong> - As best practice, we should check that the randomization was done correctly when assigning test and control. For this, we can look at some baseline metrics that we do not expect to be influenced by the test and compare them for the two groups. We can do this comparison by comparing the histograms or density curves for these metrics between the two groups. If there is no difference, we can conclude that randomisation was done correctly.
</li><li>
<strong>Significance test for all metrics</strong> (including primary and guardrail metrics) - Both our primary metric (conversion rate) and guardrail metric (uninstall rate) are proportions. We can use the z-test to test for statistical significance. We can do this using a programming language such as R or Python.
</li></ul>
<p>If there is a statistically significant increase in conversion rate, and uninstall rate is not impacted negatively, I would recommend implementing the test.</p>
<p>If there is a statistically significant increase in conversion rate, and uninstall rate is impacted negatively, I would recommend not implementing the test.</p>
<p>And lastly, if there is no statistically significant increase in conversion rate - I would recommend not implementing the test.</p>
<p><strong>INTERVIEWER</strong> - That all sounds good. Thanks for your response.</p>
<nav class="study-links"><a href="#notes/product-sense/questions/questions.md">← Questions</a><a href="#notes/linux-shell/linux-shell/linux-shell.md">Linux and Shell →</a></nav>
</section>
