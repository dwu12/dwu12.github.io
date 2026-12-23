<section class="study-note">
<h1>Python Questions</h1>
<ol><li>
<strong>Generate an array of ‘100’ random numbers sampled from a standard normal distribution using Numpy</strong>
</li></ol>
<p>np.random.rand(100) will create 100 random numbers generated from standard normal distribution with mean 0 and standard deviation 1.</p>
<ol><li>
<strong>How to count the occurrence of each value in a numpy array?</strong>
</li></ol>
<p>Use numpy.bincount()</p>
<p>&gt;&gt;&gt; arr = numpy.array([0, 5, 5, 0, 2, 4, 3, 0, 0, 5, 4, 1, 9, 9])</p>
<p>&gt;&gt;&gt; numpy.bincount(arr)</p>
<p>The argument to bincount() must consist of booleans or positive integers. Negative integers are invalid.</p>
<ol><li>
<strong>What does ravel() function in numpy do?</strong>
</li></ol>
<p><strong>	</strong></p>
<p><strong>	</strong>It combines multiple arrays into a single array</p>
<ol><li>
<strong>What is the meaning of axis=0 and axis=1? </strong>
</li></ol>
<p>Axis = 0 is meant for reading rows, Axis = 1 is meant for reading columns</p>
<ol><li>
<strong>Feature Engineering: </strong>
<ol type="a"><li>
Selection
<ol type="i"><li>
Feature Importance Report (AWS Sagemaker Wranglering)
</li></ol>
</li><li>
Creation (Existing data points into new features, new attributes)
<ol type="i"><li>
Combine multiple columns to one column
</li></ol>
</li><li>
Transformation
<ol type="i"><li>
Missing Feature Values (Imputation)
</li><li>
Scaling Numerical features (standardization / normalization)
</li><li>
Converting Non-numerical features into numerical features (One-hot, label encoder, word2vec, etc)
</li></ol>
</li><li>
<a href="https://towardsdatascience.com/feature-engineering-for-machine-learning-3a5e293a5114">Feature Engineering</a>
</li></ol>
</li><li>
<strong>Shuffle the data: </strong>df = df.sample(frac = 1)
</li></ol>
<p><a href="#notes/python/python-questions/python-questions-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/python/python-data-science-skills/python-data-science-skills.md">← Python Data Science Skills</a><a href="#notes/python/data-structure/data-structure.md">Data Structure →</a></nav>
</section>
