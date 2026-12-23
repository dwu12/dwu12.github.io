<section class="study-note">
<h1>Serving</h1>
<p>Before serving your trained models to users, you need to think of experiments you need to run to make sure that your models meet all the constraints outlined in the problem setup. You need to think of what feedback you'd like to get from your users, whether to allow users to suggest better predictions, and from user reactions, how to defer whether your model does a good job.</p>
<p>Training and serving aren't two isolated processes. Your model will continuously improve as you get more user feedback. Do you want to train your model online with each new data point? Do you need to personalize your model to each user? How often should you update your machine learning model?</p>
<p>Some changes to your model require more effort than others. If you want to add more training samples, you can continue training your existing model on the new samples. However, if you want to add a new label class to a neural classification model, you'll likely need to retrain the entire system.</p>
<p>If it's a prediction model, you might want to measure your <strong>model's confidence</strong> with each prediction so that you can show only predictions that your model is confident about. You might also want to think about what to do in case of low confidence -- e.g. would you refer your user to a human specialist or collect more data from them?</p>
<p>You should also think about how to run <strong>inferencing:</strong> on the user device or on the server and the tradeoffs between them. Inferencing on the user phone consumes the phone's memory and battery, and makes it harder for you to collect user feedback. Inferencing on the cloud increases the product latency, requires you to set up a server to process all user requests, and might scare away privacy-conscious users.</p>
<p>And there's the question of <strong>interpretability</strong>. If your model predicts that someone shouldn't get a loan, that person deserves to know the reason why. You need to consider the performance/interpretability tradeoffs. Making a model more complex might increase its performance but make the results harder to interpret.</p>
<p>For complex models with many different components, it's especially important to conduct <strong>ablation studies</strong> -- removing each component while keeping the rest -- to determine the efficiency of each component. You might find components whose removals don't significantly reduce the model's performance but significantly reduce its complexity.</p>
<p>You also need to think about the <strong>potential biases</strong> and <strong>misuses</strong> of your model. Does it propagate any gender and racial biases from the data, and if so, how will you fix it? What happens if someone with malicious intent has access to your system?</p>
<p>On the engineering side, there are many challenges involved in deploying a machine learning model. However, most companies likely have their own deployment teams who know a lot about deployment and less about machine learning.</p>
<hr>
<p><em><strong>Note</strong></em>: The assumptions your model is making</p>
<p>The statistician George Box said in 1976 that &quot;<em>all models are wrong, but some are useful.</em>&quot; The real world is intractably complex, and models can only approximate using assumptions. Every single model comes with its own assumptions. It's important to think about what assumptions your model makes and whether our data satisfies those assumptions.</p>
<p>Below are some of the common assumptions. It's not meant to be an exhaustive list, but just a demonstration.</p>
<ul><li>
Prediction assumption: every model that aims to predict an output Y from an input X makes the assumption that it's possible to predict Y based on X.
</li><li>
IID: Neural networks assume that the data points are independent and identically distributed.
</li><li>
Smoothness: Every supervised machine learning method assumes that there's a set of functions that can transform inputs into outputs such that similar inputs are transformed into similar outputs. If an input X produces an output Y, then an input close to X would produce an output proportionally close to Y.
</li><li>
Tractability: Let X be the input and Z be the latent representation of X. Every generative model makes the assumption that it's tractable to compute the probability P(Z | X).
</li><li>
Boundaries: A linear classifier assumes that decision boundaries are linear.
</li><li>
Conditional independence: A Naive Bayes classifier assumes that the attribute values are independent of each other given the class. Normally distributed: many statistical methods assume that data is normally distributed.
</li></ul>
<hr>
<hr>
<p><em><strong>Note</strong></em>: Tips on preparing</p>
<p>The list of steps above is long and intimidating. Think of a project you did in the past and try to answer the following questions.</p>
<ul><li>
How did you collect the data? How did you process your data?
</li><li>
How did you decide what models to use? What models did eventually try? What models did better? Why? Any surprises?
</li><li>
How did you evaluate your models?
</li><li>
If you did the project again, what would you do differently?
</li></ul>
<p><em>Resources</em></p>
<ul><li>
<a href="http://martin.zinkevich.org/rules_of_ml/rules_of_ml.pdf">Rules of Machine Learning: Best Practices for ML Engineering</a>. Martin Zinkevich, 2017.
</li><li>
<a href="https://towardsdatascience.com/architecting-a-machine-learning-pipeline-a847f094d1c7">How to build scalable Machine Learning systems - Part II: Architecting a Machine Learning Pipeline</a>. Semi Koen, Towards Data Science, 2017.
</li><li>
<a href="https://medium.com/@Zelros/a-brief-history-of-machine-learning-models-explainability-f1c3301be9dc">A Brief History of Machine Learning Models Explainability</a>. Zelros AI, 2018.
</li><li>
<a href="https://img1.wsimg.com/blobby/go/3d82daa4-97fe-4096-9c6b-376b92c619de/downloads/MaliciousUseofAI.pdf">The Malicious Use of Artificial Intelligence: Forecasting, Prevention, and Mitigation</a>. Miles Brundage et al., 2018.
</li><li>
<a href="https://developers.google.com/machine-learning/crash-course/fairness/video-lecture">Fairness in Machine Learning Engineering crash course</a>. Google.
</li></ul>
<p><a href="https://huyenchip.com/machine-learning-systems-design/research-vs-production.html">Previous: Introduction</a> <a href="https://huyenchip.com/machine-learning-systems-design/case-studies.html">Next: Case studies</a></p>
<p><a href="#notes/ml-system-design/serving/serving-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/ml-system-design/scaling/scaling.md">← Scaling</a><a href="#notes/ml-system-design/ml_system_design_template/ml_system_design_template.md">ML System Design Template →</a></nav>
</section>
