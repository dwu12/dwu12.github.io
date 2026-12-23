<section class="study-note">
<h1>Launch Decision (A/B Test) / Product Improvement</h1>
<p>A product case that involves discussion of data analysis, trade-offs and testing to determine what feature to build and how to test it.</p>
<p>Sample Question: Should you launch this feature / should this feature change / should you build the feature?</p>
<p>Define the business -&gt; Walk through user journey -&gt; Analyze user behavior -&gt; Run an experiments</p>
<ol><li>
Clarification:
<ol type="a"><li>
What is the purpose of this feature?
</li><li>
Impact group
</li><li>
Whether the feature has side effects (potential down effect / side) ?
</li></ol>
</li><li>
Define Goal metrics and Guardrail metric
</li><li>
Experiment Design:
<ol type="a"><li>
Base (control) group / Experiment group
</li><li>
Experiment unit (people, page)
</li><li>
Split the group ( <strong>Network Effect</strong> )
</li><li>
How big is your sample size ( Minimum Detectability )
</li><li>
How long will it take to run this experiment? ( <strong>Novelty Effect, Learning Effect </strong>)
</li><li>
<strong>Phase release </strong>(Should we include all user or fraction of user to join the experiment)
</li><li>
Pre-AA Test , A/B Test , Post-AA test ( Significance come from the change / feature, not group difference)
</li></ol>
</li><li>
Analyze result:
<ol type="a"><li>
Check metrics ( both goal and guardrail metrics) to see if the results are positive, significant and <strong>practically significant</strong>.
</li><li>
If conflict or ambiguous?
<ol type="i"><li>
Segmentation Unit
</li><li>
Link result to business impact and goal (long term vs short term)
</li><li>
<strong>Talk to Product Manager </strong>
</li></ol>
</li></ol>
</li></ol>
<p><strong>Should we double ads on YouTube?</strong></p>
<ol><li>
Clarification:
<ol type="a"><li>
What is the purpose / Goal of the ads on YouTube:
<ol type="i"><li>
Increase ads revenue
</li></ol>
</li><li>
Target audience?
<ol type="i"><li>
Assume Global change with VIP
</li></ol>
</li><li>
What type of ads will be doubled?
<ol type="i"><li>
All ads will be doubled
</li><li>
Banner , Video
</li></ol>
</li><li>
Double (ambiguous) : duration / frequency
</li><li>
Will ads have any downside effect?
<ol type="i"><li>
Decease user engagement / retention
</li></ol>
</li></ol>
</li><li>
Define Metric:
<ol type="a"><li>
Goal:
<ol type="i"><li>
Ads revenue per (1000) user per week
</li><li>
# of ads viewed / clicked per user per week
</li></ol>
</li><li>
Guardrail:
<ol type="i"><li>
DAU
</li><li>
Retention
</li><li>
Ads drop off rate &lt; Account cancellation
</li></ol>
</li></ol>
</li><li>
Experimental Design:
<ol type="a"><li>
Control / Base: Production ads model
</li><li>
Experiment: Double ads model
</li><li>
<strong>Experience Unit</strong>: User level
</li><li>
Network effect ? : Y
</li><li>
Sample size: look at previous similar experiment -&gt;  As large as possible
</li><li>
Sampling method: Random
</li><li>
Novelty effect or learning effect ?: Maybe
</li><li>
How long we conduct this experiment (experiment duration): look at previous similar experiment -&gt; long term
</li><li>
<strong>Phase release</strong>: Releasing the change to a small % of users (to rule out some technical difficulty)
</li></ol>
</li><li>
Conclusion: (goal metric increase, guardrail metric decrease)
<ol type="a"><li>
If the goal metric increases but guardrail metric decreases, what should you do?
<ol type="i"><li>
How much increase and decrease
</li><li>
Look at both statistical significant and practical significant
</li><li>
If both practical significant
<ol><li>
Talk to the PM to decide tradeoff
</li><li>
Segmentation the result by location / age
</li><li>
Share your own opinion (open question)
</li></ol>
</li></ol>
</li></ol>
</li></ol>
<nav class="study-links"><a href="#notes/product-sense/product_success_measurement/product_success_measurement.md">← Product Success Measurement</a><a href="#notes/product-sense/applied_data_framework/applied_data_framework.md">Applied Data Framework →</a></nav>
</section>
