<section class="study-note">
<h1>ML System Design</h1>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/491.png" width="800" height="834" alt="ML System Design · Figure 491">
<p>Original Post from: <a href="https://huyenchip.com/machine-learning-systems-design/design-a-machine-learning-system.html">Chip Huyen </a></p>
<p>Designing a machine learning system is an iterative process that contains:</p>
<ol><li>
Project Setup
</li><li>
Data pipeline
</li><li>
Modeling (selecting, training and debugging your model)
</li><li>
Serving (testing, deploying and maintaining)
</li></ol>
<p>The output from one step might be used to update the previous steps, for example:</p>
<ol><li>
After examining the available data, you realize it’s impossible to get the data needed to solve the problem you previously defined, so you have to frame the problem differently
<ol type="a"><li>
(From data pipeline to project setup)
</li></ol>
</li><li>
After training, you realized that you need more data or need to re-label your data
<ol type="a"><li>
(From modeling &amp; training to data pipeline)
</li></ol>
</li><li>
After serving your model to the initial users, you realize that the way they use your product is very different from the assumptions you make when training the model, so you have to update the model
<ol type="a"><li>
(Serving to modeling &amp; training)
</li></ol>
</li></ol>
<p><a href="#notes/ml-system-design/ml_system_design_principles/ml_system_design_principles-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/mlops/mlops/mlops.md">← MLops</a><a href="#notes/ml-system-design/project_setup/project_setup.md">Project Setup →</a></nav>
</section>
