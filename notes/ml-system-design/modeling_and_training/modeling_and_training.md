<section class="study-note">
<h1>Modeling and Training</h1>
<p>Modeling, including model selection, training, debugging and hyper-parameter tuning, is what's often covered in most machine learning courses. However, it's only a small component of the entire process. Some might even argue that it's the easiest component.</p>
<h2>Model Selection</h2>
<p>Most problems can be framed as one of the common machine learning tasks, so familiarity with common machine learning tasks and the typical approaches to solve them will be very useful. You should first figure out the category of the problem:</p>
<ul><li>
Is it supervised or unsupervised?
</li><li>
Is it regression or classification?
</li><li>
Does it require generation or only prediction?
</li><li>
If generation, your models will have to learn the latent space of your data, which is a much harder task than just prediction
</li></ul>
<p>Note that these &quot;or&quot; aren't mutually exclusive. An income prediction task can be regression if we output raw numbers, but if we quantize the income into different brackets and predict the bracket, it becomes a classification problem. Similarly, you can use unsupervised learning to learn labels for your data, then use those labels for supervised learning.</p>
<p>Then you can frame the question as a specific task:</p>
<ul><li>
object recognition
</li><li>
text classification
</li><li>
time series analysis
</li><li>
recommender systems
</li><li>
dimensionality reduction,
</li></ul>
<p>Keep in mind that there are many ways to frame a problem, and you might not know which way works better until you've tried to train some models.</p>
<p>When searching for a solution, your goal isn't to show off your knowledge of the latest buzzwords but to use the simplest solution that can do the job. Simplicity serves two purposes. First, gradually adding more complex components makes it easier to debug step by step. Second, the simplest model serves as a baseline to which you can compare your more complex models.</p>
<p>Setting up an appropriate baseline is an important step that many candidates forget. There are three different baselines that you should think about:</p>
<ul><li>
<em>Random baseline</em>: if your model just predicts everything at random, what's the expected performance?
</li><li>
<em>Human baseline</em>: how well would humans perform on this task?
</li><li>
<em>Simple heuristic</em>: for example, for the task of recommending the app to use next on your phone, the simplest model would be to recommend your most frequently used app. If this simple heuristic can predict the next app accurately 70% of the time, any model you build has to outperform it significantly to justify the added complexity.
</li></ul>
<p>Your first step to approaching any problem is to find its effective heuristics. Martin Zinkevich, a research scientist at Google, explained in his handbook <a href="http://martin.zinkevich.org/rules_of_ml/rules_of_ml.pdf"><em>Rules of Machine Learning: Best Practices for ML Engineering</em></a> that &quot;<em>if you think that machine learning will give you a 100% boost, then a heuristic will get you 50% of the way there.</em>&quot; However, resist the trap of increasingly complex heuristics. If your system has more than 100 nested if-else, it's time to switch to machine learning.</p>
<p>When considering machine learning models, don't forget that non-deep learning models exist. Deep learning models are often expensive to train and hard to explain. Most of the time, in production, they are only useful if their performance is unquestionably superior. For example, for the task of classification, before using a transformer-based model with 300 million parameters, see if a decision tree works. For fraud detection, before wielding complex neural networks, try one of the many popular non-neural network approaches such as k-nearest neighbor classifier.</p>
<p>Most real world problems might not even need deep learning. Deep learning needs data, and to gather data, you might first need users. To avoid the catch, you might want to launch your product without deep learning to gather user data to train your system.</p>
<h2>Training</h2>
<p>You should be able to anticipate what problems might arise during training and address them. Some of the common problems include:</p>
<ol><li>
the training loss doesn't decrease
</li><li>
Overfitting
</li><li>
Underfitting
</li><li>
fluctuating weight values
</li><li>
dead neurons
</li></ol>
<p>These problems are covered in the Regularization and training techniques, Optimization, and Activations.</p>
<h2>Debugging</h2>
<p>There are many reasons that can cause a model to perform poorly:</p>
<ul><li>
<strong>Theoretical constraints</strong>: e.g. wrong assumptions, poor model/data fit.
</li><li>
<strong>Poor model implementation</strong>: the more components a model has, the more things that can go wrong, and the harder it is to figure out which goes wrong.
</li><li>
<strong>Snobby training techniques</strong>: e.g. call <code>model.train()</code> instead of <code>model.eval()</code> during evaluation.
</li><li>
<strong>Poor choice of hyperparameters</strong>: with the same implementation, a set of hyperparameters can give you the state-of-the-art result but another set of hyperparameters might never converge.
</li><li>
<strong>Data problems</strong>: mismatched inputs/labels, over-preprocessed data, noisy data, etc.
</li></ul>
<p>Most of the bugs in deep learning are invisible. Your code compiles, the loss decreases, but your model doesn't learn anything or might never reach the performance it's supposed to. Having a procedure for debugging and having the discipline to follow that principle are crucial in developing, implementing, and deploying machine learning models.</p>
<p>During interviews, the interviewer might test your debugging skills by either giving you a piece of buggy code and ask you to fix it, or ask you about steps you'd take to minimize the opportunities for bugs to proliferate. There is, unfortunately, still no scientific approach to debugging in machine learning. However, there have been a number of tried-and-true debugging techniques published by experienced machine learning engineers and researchers. Here are some of the steps you can take to ensure the correctness of your model.</p>
<ul><li>
<strong>Start simple and gradually add more components</strong>
</li></ul>
<p><br>Start with the simplest model and then slowly add more components to see if it helps or hurts the performance. For example, if you want to build a recurrent neural network (RNN), start with just one level of RNN cell before stacking multiple together, or adding more regularization. If you want to use a BERT-like model (<a href="https://arxiv.org/pdf/1810.04805.pdf">Devlin et al., 2018</a>) which uses both masked language model (MLM) and next sentence prediction loss (NSP), you might want to use only the MLM loss before adding NSP loss.</p>
<p><br>Currently, many people start out by cloning an open-source implementation of a state-of-the-art model and plugging in their own data. On the off-chance that it works, it's great. But if it doesn't, it's very hard to debug the system because the problem could have been caused by any of the many components in the model.</p>
<ul><li>
<strong>Overfit a single batch</strong>
</li></ul>
<p><br>After you have a simple implementation of your model, try to overfit a small amount of training data and run evaluation on the same data to make sure that it gets to the smallest possible loss. If it's for image recognition, overfit on 10 images and see if you can get the accuracy to be 100%, or if it's for machine translation, overfit on 100 sentence pairs and see if you can get to the BLEU score of near 100. If it can't overfit a small amount of data, there's something wrong with your implementation.</p>
<ul><li>
<strong>Set a random seed</strong>
</li></ul>
<p><br>There are so many factors that contribute to the randomness of your model: weight initialization, dropout, data shuffling, etc. Randomness makes it hard to compare results across different experiments -- you have no idea if the change in performance is due to a change in the model or a different random seed. Setting a random seed ensures consistency between different runs. It also allows you to reproduce errors and other people to reproduce your results.</p>
<h2>Hyper-parameter Tuning</h2>
<p>With different sets of hyperparameters, the same model can give drastically different performance on the same dataset. Melis et al. showed in their 2018 paper <a href="https://arxiv.org/pdf/1707.05589.pdf"><em>On the State of the Art of Evaluation in Neural Language Models</em></a> that weaker models with well-tuned hyperparameters can outperform stronger, more recent models.</p>
<p>Despite knowing its importance, people without real-world experience often ignore systematic approaches to hyperparameter tuning in favor of manual, gut-feeling approaches. The most popular method is arguably Graduate Student Descent (GSD), a technique in which a graduate student plays around with the hyperparameters until the model works (GSD is a well-documented technique, see <a href="https://www.reddit.com/r/MachineLearning/comments/6hso7g/d_how_do_people_come_up_with_all_these_crazy_deep/dj0tz1c/">here</a>, <a href="https://www.reddit.com/r/MachineLearning/duplicates/8yvlzy/d_debate_about_science_at_organizations_like/">here</a>, <a href="https://sciencedryad.wordpress.com/2014/01/25/grad-student-descent/">here</a>, and <a href="https://twitter.com/guyzys/status/592847074170896384?lang=en">here</a>).</p>
<p>There has been a lot of research done on hyperparameter search algorithms, as well as tools to help you automatically search for a good set of hyperparameters. You might want to check out some of the popular methods for hyperparameter tuning including:</p>
<ol><li>
random search
</li><li>
grid search
</li><li>
Bayesian optimization
</li><li>
The book <em>AutoML: Methods, Systems, Challenges</em> by the AutoML group at the University of Freiburg dedicates its first chapter to hyperparameter optimization, which you can read online for free <a href="https://www.automl.org/wp-content/uploads/2018/09/chapter1-hpo.pdf">here</a>.
</li></ol>
<p>The performance of each set of hyperparameters is evaluated on the validation set. Keep in mind that not all hyperparameters are created equal. A model's performance might be more sensitive to the change in one hyperparameter, and there has also been research done on accessing the importance of different hyperparameters.</p>
<p><a href="#notes/ml-system-design/modeling_and_training/modeling_and_training-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/ml-system-design/data_pipeline/data_pipeline.md">← Data Pipeline</a><a href="#notes/ml-system-design/scaling/scaling.md">Scaling →</a></nav>
</section>
