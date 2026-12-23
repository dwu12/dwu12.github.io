<section class="study-note">
<h1>Terminology</h1>
<p><strong>Online metrics:</strong></p>
<p>Business related (revenue) / System Performance (A/B Test Metrics)</p>
<p><strong>Offline metrics:</strong></p>
<p>Model related (accuracy , f1, precision , recall, MSE, MAE, RMSE, R^2, Dice Score, IoU, mAP)</p>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p><strong>Network Effect</strong></p></td><td colspan="1" rowspan="1"><p>Me in group A and my friend in group B</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Novelty Effect</strong></p></td><td colspan="1" rowspan="1"><p>I like it now, but i actually don’t like it that much (high duration more power)</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Primary Effect</strong></p></td><td colspan="1" rowspan="1"><p>I like it now and future</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Learning Effect</strong></p></td><td colspan="1" rowspan="1"><p>I don’t know the feature exists or how to use it</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Minimum Detectable Effect</strong></p></td><td colspan="1" rowspan="1"><p>Smallest effect size we need to have in order to detect a <strong>significant</strong> change</p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Power</strong></p></td><td colspan="1" rowspan="1"><ul><li>
Strength of your test to detect an actual difference
</li><li>
The power of 80% or higher is usually considered acceptable
</li><li>
The higher the power, the lower probability of making Type II error
</li></ul></td></tr></table></div>
<p><strong>Type I and Type II trade off:</strong></p>
<ul><li>
Setting a lower significance level decreases a Type I error risk, but increases a Type II error risk.
</li><li>
Increasing the power of a test decreases a Type II error risk, but increases a Type I error risk.
</li></ul>
<p><strong>Unit:</strong></p>
<ul><li>
Using more units in an experiment will achieve better statistical confidence, and faster time to get a significant result.
</li><li>
Reserving too many units at once will block the progress of other AB test, so we losing the opportunity to launch effective changes more frequently
</li></ul>
<p>Using <strong>too few clusters </strong>in an experiment can lead to an underpowered experiment, increasing the chance of type II error (recall) : Although there is a real improvement from a proposed change, the experiment result fails to find result significant</p>
<p>Sanity check: make sure both groups are similar for the context of the problem, if not passed:</p>
<ol><li>
Potential technical issues from sampling the units
</li><li>
Check if exist confounding variables
<ol type="a"><li>
Demographic
</li><li>
Device
</li></ol>
</li><li>
Stratified sampling based on confounding variable
</li></ol>
<nav class="study-links"><a href="#notes/product-sense/ab_test/ab_test.md">← A/B Test</a><a href="#notes/product-sense/questions/questions.md">Questions →</a></nav>
</section>
