<section class="study-note">
<h1>Project Setup</h1>
<p>Before you even say neural network, you should first figure out as much detail about the problem as possible</p>
<ul><li>
<strong>Goals: </strong>
<ul><li>
What do you want to achieve with this problem?
</li></ul>
</li></ul>
<p>For example, if you’re asked to create a system to rank what activities to show first in one’s newsfeed on Facebook, some of the possible goals are: to minimize the spread of misinformation, to maximize revenue from sponsored content, or to maximize user’s engagement</p>
<ul><li>
<strong>User Experience: </strong>
<ul><li>
Ask your interviewer for a step by step walkthrough of how end users are supposed to use the system.
</li></ul>
</li></ul>
<p>If you are asked to predict what app a phone user wants to use next, you might want to know when and how the predictions are used. Do you only show predictions only when a user unlocks their phone or during the entire time they are on their phone?</p>
<ul><li>
<strong>Performance constraints: </strong>
<ul><li>
How fast/good does the prediction have to be?
</li><li>
What's more important: precision or recall?
</li><li>
What's more costly: false negative or false positive?
</li></ul>
</li></ul>
<p>For example, if you build a system to predict whether someone is vulnerable to certain medical problems, your system must not have false negatives.</p>
<p>However, if you build a system to predict what word a user will type next on their phone, it doesn't need to be perfect to provide value to users.</p>
<ul><li>
<strong>Evaluation</strong>:
<ul><li>
How would you evaluate the performance of your system, during both training and inferencing?
</li></ul>
</li></ul>
<p>During inferencing, a system's performance might be inferred from users' reactions, e.g. how many times they choose the system's suggestions. If this metric isn't differentiable, you need another metric to use during training, e.g. the loss function to optimize. Evaluation can be very difficult for generative models. For example, if you're asked to build a dialogue system, how do you evaluate your system's responses?</p>
<ul><li>
<strong>Personalization</strong>:
<ul><li>
How personalized does your model have to be?
</li><li>
Do you need one model for all the users, for a group of users, or for each user individually? If you need multiple models, is it possible to train a base model on all the data and finetune it for each group or each user?
</li></ul>
</li><li>
<strong>Project constraints</strong>:
<ul><li>
These are the constraints that you have to worry about in the real world but less so during interviews
</li><li>
how much time you have until deployment
</li><li>
how much compute power is available
</li><li>
what kind of talents work on the project
</li><li>
what available systems can be used, etc.
</li></ul>
</li></ul>
<p><a href="#notes/ml-system-design/project_setup/project_setup-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/ml-system-design/ml_system_design_principles/ml_system_design_principles.md">← ML System Design Principles</a><a href="#notes/ml-system-design/data_pipeline/data_pipeline.md">Data Pipeline →</a></nav>
</section>
