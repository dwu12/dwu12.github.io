<section class="study-note">
<h1>MLops</h1>
<p><em>This section is derived from </em><a href="https://www.coursera.org/specializations/jhu-data-science?utm_medium=sem&amp;utm_source=gg&amp;utm_campaign=B2C_NAMER_jhu-data-science_jhu_FTCOF_specializations_country-US-country-CA&amp;campaignid=313639147&amp;adgroupid=22127879347&amp;device=c&amp;keyword=data%20scientist%20course%20online&amp;matchtype=b&amp;network=g&amp;devicemodel=&amp;adposition=&amp;creativeid=346201870739&amp;hide_mobile_promo&amp;gclid=CjwKCAiAxreqBhAxEiwAfGfndC0T_0MgQ8PVBjvZTuXiAxDVZghH5bC2AoTVN_uNpUrtx9J_GPSx2xoCzlMQAvD_BwE"><em>AWS &amp; Coursera </em></a></p>
<h2>Machine Learning Workflow</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/244.png" width="800" height="442" alt="Machine Learning Workflow · Figure 244"></p>
<p>Goals for Operation in Machine Learning</p>
<p><strong>Accelerate the path to production:</strong></p>
<p>❏ Reduce manual hand-offs between steps</p>
<p>❏ Increase automation within steps</p>
<p>❏ Orchestrate the workflow</p>
<p><strong>Improve the quality of deployed models:</strong></p>
<p>❏ Implement automated workflows with quality gates</p>
<p><strong>Build resilient, secure, performant, operationally efficient and cost optimized ML solutions:</strong></p>
<p>❏ Consider aspects unique to ML solutions + Traditional systems engineering considerations</p>
<h2>MLOPs Workflow</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/382.png" width="800" height="385" alt="MLOPs Workflow · Figure 382"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/378.png" width="800" height="388" alt="MLOPs Workflow · Figure 378"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/406.png" width="800" height="371" alt="MLOPs Workflow · Figure 406"></p>
<h2><strong>Model Lineage</strong></h2>
<p>For each version of a trained model:</p>
<p>❏ Version(s) of data used</p>
<p>❏ Version(s) of code/hyperparameters used</p>
<p>❏ Version(s) of algorithm/framework</p>
<p>❏ Version(s) of training docker image</p>
<p>❏ Version(s) of packages/libraries</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/426.png" width="800" height="386" alt="Model Lineage · Figure 426"></p>
<h2>Artifact</h2>
<p>An <strong>Artifact </strong>is the output of a step or task can be consumed by the next step in a pipeline or deployed directly for consumption</p>
<h2>Sagemaker Pipeline</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/206.png" width="800" height="372" alt="Sagemaker Pipeline · Figure 206"></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/034.png" width="800" height="390" alt="Sagemaker Pipeline · Figure 34"></p>
<h2>Hyperparameter Tuning Method</h2>
<h3>Grid Search</h3>
<p>● Define sets of hyperparameters</p>
<p>● Test every combination</p>
<p>● Select the best performing hyperparameters</p>
<p>Pros:</p>
<ol><li>
Explores all combinations
</li><li>
Works for small number of parameters
</li></ol>
<p>Cons:</p>
<ol><li>
Time-consuming
</li><li>
Doesn't scale to large numbers of parameters
</li></ol>
<h3>Random Search</h3>
<p>● Define sets of hyperparameters</p>
<p>● Define search space &amp; stop criteria</p>
<p>● Test random combinations within search space</p>
<p>● Select the best performing hyperparameters</p>
<p>Pros:</p>
<ol><li>
Faster compared to grid search
</li></ol>
<p>Cons:</p>
<ol><li>
Might miss better performing hyperparameters
</li></ol>
<h3>Bayesian Optimization</h3>
<p>● Treat HPT like a regression problem (surrogate model)</p>
<p>● Start from random hyperparameters</p>
<p>● Narrow down search space around better performing hyperparameters</p>
<p>Pros:</p>
<ol><li>
More efficient in finding best hyperparameters
</li></ol>
<p>Cons:</p>
<ol><li>
Requires sequential execution
</li><li>
Might get stuck in local minima
</li></ol>
<h3>Hyperband</h3>
<p>● Bandit-based approach</p>
<p>● Start from random hyperparameters</p>
<p>● Explore sets of hyperparameters for few iterations</p>
<p>● Choose best and explore longer</p>
<p>● Repeat until max_iterations reached or one candidate left</p>
<p>Pros:</p>
<ol><li>
Spends time efficiently (explore-exploit theory)
</li></ol>
<p>Cons:</p>
<ol><li>
Might discard good candidates early that converge slowly
</li></ol>
<h2>Deployment Strategy</h2>
<h3>Blue / Green</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/299.png" width="800" height="394" alt="Blue / Green · Figure 299"></p>
<h3>Shadow / Challenger</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/355.png" width="800" height="385" alt="Shadow / Challenger · Figure 355"></p>
<h3>Canary</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/363.png" width="800" height="405" alt="Canary · Figure 363"></p>
<h3>A/B</h3>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/117.png" width="800" height="401" alt="A/B · Figure 117"></p>
<h3>Multi-Arm Bandits</h3>
<p>● Dynamic testing method for model version using <strong>Reinforcement Learning </strong></p>
<p>● <strong>Exploit &amp; Explore </strong></p>
<p>○ Exploit: Reward the winning model with more traffic</p>
<p>○ Explore: Continue to send traffic to the non- winning model(s) in case behavior changes</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/043.png" width="800" height="384" alt="Multi-Arm Bandits · Figure 43"></p>
<h2>Data Drift &amp; Concept Drift</h2>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/228.png" width="800" height="282" alt="Data Drift &amp; Concept Drift · Figure 228"></p>
<h2>AWS Toolkits</h2>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p><strong>Explore the use case and data analysis</strong></p></td></tr><tr><td colspan="1" rowspan="1"><ul><li>
<a href="https://github.com/awslabs/aws-data-wrangler"><strong>AWS Data Wrangler</strong></a>
</li><li>
<a href="https://aws.amazon.com/athena/"><strong>Amazon Athena</strong></a>
</li><li>
<a href="https://matplotlib.org/"><strong>Matplotlib</strong></a>
</li><li>
<a href="https://seaborn.pydata.org/"><strong>Seaborn</strong></a>
</li><li>
<a href="https://pandas.pydata.org/"><strong>Pandas</strong></a>
</li><li>
<a href="https://numpy.org/"><strong>Numpy</strong></a>
</li></ul></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Data Bias and Feature Importance</strong></p></td></tr><tr><td colspan="1" rowspan="1"><ul><li>
<a href="https://docs.aws.amazon.com/sagemaker/latest/dg/clarify-measure-data-bias.html"><strong>Measure Pretraining Bias - Amazon SageMaker</strong></a>
</li><li>
<a href="https://shap.readthedocs.io/en/latest/"><strong>SHAP</strong></a>
</li></ul></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Automated Machine Learning</strong></p></td></tr><tr><td colspan="1" rowspan="1"><ul><li>
<a href="https://aws.amazon.com/sagemaker/autopilot/"><strong>Amazon SageMaker Autopilot</strong></a>
</li></ul></td></tr><tr><td colspan="1" rowspan="1"><p><strong>Build-in Algorithms</strong></p></td></tr><tr><td colspan="1" rowspan="1"><ul><li>
<a href="https://www.amazon.science/publications/elastic-machine-learning-algorithms-in-amazon-sagemaker"><strong>Elastic Machine Learning Algorithms in Amazon SageMaker</strong></a>
</li><li>
<a href="https://arxiv.org/pdf/1301.3781.pdf"><strong>Word2Vec algorithm</strong></a>
</li><li>
<a href="https://www.aclweb.org/anthology/D14-1162.pdf"><strong>GloVe algorithm</strong></a>
</li><li>
<a href="https://arxiv.org/pdf/1607.04606v2.pdf"><strong>FastText algorithm</strong></a>
</li><li>
<a href="https://arxiv.org/abs/1706.03762"><strong>Transformer architecture, &quot;Attention Is All You Need&quot;</strong></a>
</li><li>
<a href="https://dl.acm.org/doi/pdf/10.1145/3146347.3146354"><strong>BlazingText algorithm</strong></a>
</li><li>
<a href="https://arxiv.org/pdf/1802.05365v2.pdf"><strong>ELMo algorithm</strong></a>
</li><li>
<a href="https://cdn.openai.com/research-covers/language-unsupervised/language_understanding_paper.pdf"><strong>GPT model architecture</strong></a>
</li><li>
<a href="https://arxiv.org/abs/1810.04805"><strong>BERT model architecture</strong></a>
</li><li>
<a href="https://docs.aws.amazon.com/sagemaker/latest/dg/algos.html"><strong>Built-in algorithms</strong></a>
</li><li>
<a href="https://docs.aws.amazon.com/sagemaker/latest/dg/blazingtext.html"><strong>Amazon SageMaker BlazingText</strong></a>
</li></ul></td></tr></table></div>
<nav class="study-links"><a href="#notes/cloud/generative-ai/generative-ai.md">← AWS - Generative AI</a><a href="#notes/ml-system-design/ml_system_design_principles/ml_system_design_principles.md">ML System Design Principles →</a></nav>
</section>
