<section class="study-note">
<h1>ML System Design Template</h1>
<ol><li>
Ask Questions as detail as possible
<ol type="a"><li>
What do you want to achieve with this problem? (Business Goals)
<ol type="i"><li>
Success (Monetization, Engagement, Growth)
</li><li>
Health
</li><li>
Growth
</li></ol>
</li><li>
Users Experience (Use cases)
</li><li>
Performance constraints
<ol type="i"><li>
How fast (Latency requirement)
</li><li>
Scale of the data (How many requests per second)
</li><li>
How good
</li></ol>
</li><li>
How to evaluate both during the training and inference
<ol type="i"><li>
Training: some loss function
</li><li>
Inference: might from users’ reactions
</li></ol>
</li><li>
How personalized does your model need to be?
</li><li>
Project constraints:
<ol type="i"><li>
How much time we have until deployment
</li><li>
How much computer power is available
</li><li>
What available system to be used
</li></ol>
</li><li>
Translate the abstract problem into ML problems:
<ol type="i"><li>
ML Objective
</li><li>
ML I/O
</li><li>
ML Categories ( supervised learning / unsupervised learning)
</li></ol>
</li></ol>
</li><li>
Define the Metric
<ol type="a"><li>
Offline metrics (e.g. classification, relevance metrics)
<ol type="i"><li>
Classification metrics
<ol><li>
Precision, Recall, F1, ROC AUC, P/R AUC, mAP, log-loss, etc
<ol type="a"><li>
Imbalanced data
</li></ol>
</li></ol>
</li><li>
Retrieval and ranking metrics
<ol><li>
Precision@k, Recall@k (do not consider ranking quality)
</li><li>
mAP, MRR, nDCG
</li></ol>
</li><li>
Regression metrics: MSE, MAE,
</li><li>
Problem specific metrics
<ol><li>
Language: BLEU, BERT, GLUE, ROUGE, etc
</li><li>
ads: CPE, etc
</li></ol>
</li><li>
Latency
</li><li>
Computational cost (in particular for on-device)
</li></ol>
</li><li>
Online metrics
<ol type="i"><li>
CTR
</li><li>
Task/session success/failure rate,
</li><li>
Task/session total (e.g. watch) times,
</li><li>
Engagement rate (like rate, comment rate)
</li><li>
Conversion rate
</li><li>
Revenue lift
</li><li>
Reciprocal rank of first click, etc,
</li><li>
Counter metrics: direct negative feedback (hide, report)
</li></ol>
</li><li>
Trade-offs b/w metrics
</li></ol>
</li><li>
Architecture Discussion
<ol type="a"><li>
Non-ML components:
<ol type="i"><li>
user, app server, DBs, KGs, etc and their interactions
</li></ol>
</li><li>
ML components:
<ol type="i"><li>
Modeling modules (e.g. candidate generator, ranker, ect)
</li><li>
Train data generator
</li></ol>
</li><li>
Model Selection
<ol type="i"><li>
Random Baseline
</li><li>
Human Baseline
</li><li>
Simple Heuristic
</li><li>
Previous work
</li></ol>
</li><li>
Start with simple model and gradual add more complex component or change to complex model
<ol type="i"><li>
We can use linear model at the high level 100,000 raw data
</li><li>
Use more complex model at the concise level 1000 curate data
</li></ol>
</li></ol>
</li><li>
Data Pipeline
<ol type="a"><li>
Input / output
</li><li>
Data availability and collection
<ol type="i"><li>
User’s interaction with pre-existing system
<ol><li>
Netflix can use user watched / ignored as the interaction
</li></ol>
</li><li>
Human labelers (super costly, bias issues)
<ol><li>
Crowdsourcing
<ol type="a"><li>
Amazon Mechanical Turk
</li><li>
Need specific labeler
</li><li>
Privacy issues
</li></ol>
</li><li>
Targeted data gathering
<ol type="a"><li>
Focusing on those cannot perform well on your model
</li></ol>
</li><li>
Open source dataset
</li><li>
GANs
</li></ol>
</li></ol>
</li><li>
User data
</li><li>
Data Storage
</li><li>
Data preparation and representation
</li><li>
Challenges
</li><li>
Privacy
</li><li>
Bias
</li></ol>
</li><li>
Feature Engineering
</li><li>
Model Development and Model training and Metric Evaluation
</li><li>
Prediction Service
<ol type="a"><li>
Data processing and verification
</li><li>
Web app and serving system
</li><li>
Prediction service
</li><li>
Batch vs Online prediction
<ol type="i"><li>
Batch: periodic, pre-computed and stored, retrieved as needed - high throughput
</li><li>
Online: predict as request arrives - low latency
</li><li>
Hybrid: e.g. Netflix: batch for titles, online for rows
</li></ol>
</li><li>
Nearest Neighbor Service
<ol type="i"><li>
Approximate NN
<ol><li>
Tree based, LSH, Clustering based
</li></ol>
</li></ol>
</li><li>
ML on the Edge (on-device AI)
<ol type="i"><li>
Network connection/latency, privacy, cheap
</li><li>
Memory, compute power, energy constraints
</li><li>
Model Compression
<ol><li>
Quantization
</li><li>
Pruning
</li><li>
Knowledge distillation
</li><li>
Factorization
</li></ol>
</li></ol>
</li></ol>
</li><li>
Online model execution and evaluation
<ol type="a"><li>
A/B testing
</li><li>
Bandits
</li><li>
Canary Release
</li><li>
Shadow deployment
</li></ol>
</li><li>
Iterative model Performance
<ol type="a"><li>
Debugging
</li><li>
Feature Distribution Changes
</li><li>
Scaling (SW and ML systems)
</li><li>
Monitoring
</li><li>
Updates
</li></ol>
</li></ol>
<p><a href="#notes/ml-system-design/ml_system_design_template/ml_system_design_template-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/ml-system-design/serving/serving.md">← Serving</a><a href="#notes/system-design/system-design/system-design.md">System Design →</a></nav>
</section>
