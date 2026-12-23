<section class="study-note">
<h1>Applied Data framework</h1>
<p>Given an open-ended question, how do you use relevant data to uncover some insights?</p>
<p>Example Question: Do teenagers use facebook less because of their parents?</p>
<ol><li>
Clarification:
<ol type="a"><li>
Ask any question if uncertainties
</li><li>
Why is this important?
</li></ol>
</li><li>
<strong>If possible, breakdown a big problem into small problems:</strong>
<ol type="a"><li>
How do you define xxx?
</li><li>
How do you measure xxx?
</li><li>
How do you know xxx is related to business goals (xxx)?<br>
</li></ol>
</li><li>
Dive into one of the subproblems:
<ol type="a"><li>
What data do we have ?
</li><li>
What features do we have?
</li><li>
How do we analyze the data ?
<ol type="i"><li>
Segmentation
</li><li>
Statistic analysis ( how does the distribution like )
</li><li>
Visualization
</li><li>
ML
</li></ol>
</li></ol>
</li><li>
Make Recommendation / Conclusion
</li><li>
Follow Up
</li></ol>
<p>Do teenagers use Facebook less because of their parents?</p>
<ol><li>
Clarification:
<ol type="a"><li>
Why do we need to know this problem / why this is important?
<ol type="i"><li>
Understand the concern of teenages
</li><li>
Provide privacy solution and improve teenagers engagement
</li></ol>
</li></ol>
</li><li>
Breakdown problem?
<ol type="a"><li>
Do we know the relationship?
<ol type="i"><li>
Do you have access to the data
</li><li>
Who are teenagers, who are parents ?
<ol><li>
Age &lt; 16, parent &gt; 30
</li><li>
Post
</li><li>
Photo-tagging
</li><li>
Last name
</li></ol>
</li></ol>
</li><li>
How do we evaluate the impact?
<ol type="i"><li>
What type of data do you plan to use?
<ol><li>
# post per teenage per week (target)
</li><li>
WAU (teenager) ( target)
</li><li>
% teenagers whose parent also use Facebook (Independent variable)
</li><li>
# post during the time interval (business work time) (Independent variable)
</li><li>
% of teenagers who connect their parents at FB (independent variable)
</li><li>
Sentiment Analysis (rank 0 - 5)
</li><li>
Photo-tag
</li><li>
Last name
</li><li>
Hometown
</li><li>
Time spent at same place with GPS
</li><li>
<strong>Guardrail: age difference </strong>
</li></ol>
</li><li>
How was your model related to your metric ?
<ol><li>
Model with parent involved : WAU_1
</li><li>
Model without parent involve: WAU_2
</li><li>
A/B Test ?
</li></ol>
</li></ol>
</li><li>
Follow Up
</li></ol>
</li></ol>
<p><strong>DID (Difference in Difference): </strong></p>
<ol><li>
A/B testing is not quite possible because some assumption for A/B test doesn’t hold. (<strong>Similarity</strong>) It’s impossible to assign the effect from our end.
</li><li>
Compare the difference in engagement after parents join in
</li></ol>
<nav class="study-links"><a href="#notes/product-sense/launch_decision/launch_decision.md">← Launch Decision</a><a href="#notes/product-sense/ab_test/ab_test.md">A/B Test →</a></nav>
</section>
