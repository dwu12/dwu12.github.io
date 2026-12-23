<section class="study-note">
<h1>Data Pipeline</h1>
<p>As machine learning is driven more by data than by algorithms, for every formulation of the problem that you propose, you should also tell your interviewer what kind of data and how much data you need: both for training and for evaluating your systems.</p>
<p>You need to specify the input and output of your system. There are many different ways to frame a problem. Consider the app prediction problem above.</p>
<ul><li>
A naive setup would be to have a
<ul><li>
input :
<ul><li>
user profile (age, gender, ethnicity, occupation, income, technical savviness, etc.)
</li><li>
environment profile (time, location, previous apps used, etc.) and
</li></ul>
</li><li>
Output:
<ul><li>
a probability distribution for every single app available.
</li></ul>
</li><li>
This is a bad approach because there are too many apps and when a new app is added, you have to retrain your model.
</li></ul>
</li><li>
A better approach is to have:
<ul><li>
Input: the user profile, the environment, and the app profile
</li><li>
output: a binary classification whether it's a match or not.
</li></ul>
</li></ul>
<p>Some of the questions you should ask your interviewer:</p>
<ul><li>
<strong>Data availability and collection</strong>:
<ul><li>
What kind of data is available?
</li><li>
How much data do you already have? Is it annotated and if so, how good is the annotation?
</li><li>
How expensive is it to get the data annotated?
</li><li>
How many annotators do you need for each sample?
</li><li>
How to resolve annotators' disagreements?
</li><li>
What's their data budget?
</li><li>
Can you utilize any of the weakly supervised or unsupervised methods to automatically create new annotated data from a small amount of humanly annotated data?
</li></ul>
</li><li>
<strong>User data</strong>:
<ul><li>
What data do you need from users?
</li><li>
How do you collect it?
</li><li>
How do you get users' feedback on the system, and if you want to use that feedback to improve the system online or periodically?
</li></ul>
</li><li>
<strong>Storage</strong>:
<ul><li>
Where is the data currently stored: on the cloud, local, or on the users' devices?
</li><li>
How big is each sample?
</li><li>
Does a sample fit into memory?
</li><li>
What data structures are you planning on using for the data and what are their tradeoffs?
</li><li>
How often does the new data come in?
</li></ul>
</li><li>
<strong>Data preprocessing &amp; representation</strong>:
<ul><li>
How do you process the raw data into a form useful for your models?
</li><li>
Will you have to do any feature engineering or feature extraction?
</li><li>
Does it need normalization?
</li><li>
What to do with missing data?
</li><li>
If there's class imbalance in the data, how do you plan on handling it?
</li><li>
How to evaluate whether your train set and test set come from the same distribution, and what to do if they don't?
</li><li>
If you have data of different types, say both texts, numbers, and images, how are you planning on combining them?
</li></ul>
</li><li>
<strong>Challenges</strong>:
<ul><li>
Handling user data requires extra care, as any of the many companies that have got into trouble for user data mishandling can tell you.
</li></ul>
</li><li>
<strong>Privacy</strong>:
<ul><li>
What privacy concerns do users have about their data?
</li><li>
What anonymizing methods do you want to use on their data?
</li><li>
Can you store users' data back to your servers or can only access their data on their devices?
</li></ul>
</li><li>
<strong>Biases</strong>:
<ul><li>
What biases might represent in the data?
</li><li>
How would you correct the biases?
</li><li>
Are your data and your annotation inclusive?
</li><li>
Will your data reinforce current societal biases?
</li></ul>
</li></ul>
<p><a href="#notes/ml-system-design/data_pipeline/data_pipeline-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/ml-system-design/project_setup/project_setup.md">← Project Setup</a><a href="#notes/ml-system-design/modeling_and_training/modeling_and_training.md">Modeling and Training →</a></nav>
</section>
