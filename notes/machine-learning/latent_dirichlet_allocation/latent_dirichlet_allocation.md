<section class="study-note">
<h1><strong>Latent Dirichlet Allocation (UL)</strong></h1>
<p><strong>Definition: </strong>Latent Dirichlet Allocation is a parametric unsupervised learning to classify documents into different topics. A document can be part of multiple topics with multiple words. Use for Topic Modeling</p>
<p><strong>Assumption:</strong></p>
<ol><li>
Each document is just a collection of words, the order and the grammatical role of the words are not considered
</li><li>
Stop words will be eliminated
</li><li>
We have to predefined how many topic (k) we want
</li></ol>
<p>The way LDA works:</p>
<ol><li>
For each document, randomly initialize each word to a topic amongst the K topics where K is the number of predefined topics.
</li><li>
For each document d:
<ol type="a"><li>
For each word w in the document, compute:
<ol type="i"><li>
P(topic t| document d): Proportion of words in document d that are assigned to topic t
</li><li>
P(word w| topic t): Proportion of assignments to topic t across all documents from words that come from w
</li></ol>
</li></ol>
</li><li>
Reassign topic T’ to word w with probability p(t’|d)*p(w|t’) considering all other words and their topic assignments
</li><li>
The last step is repeated multiple times till we reach a steady state where the topic assignments do not change further. The proportion of topics for each document is then determined from these topic assignments.
</li></ol>
<p><strong>Reference:</strong></p>
<ol><li>
<a href="https://towardsdatascience.com/latent-dirichlet-allocation-lda-9d1cd064ffa2">LDA Explanation </a>
</li><li>
<a href="https://towardsdatascience.com/topic-modeling-and-latent-dirichlet-allocation-in-python-9bf156893c24">LDA with Python Code</a>
</li><li>
<a href="https://www.askpython.com/python/examples/latent-dirichlet-allocation-lda">LDA with Python Code V2</a>
</li></ol>
<p><a href="#notes/machine-learning/latent_dirichlet_allocation/latent_dirichlet_allocation-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/pca/pca.md">← PCA</a><a href="#notes/machine-learning/linear_discriminant_analysis/linear_discriminant_analysis.md">Linear Discriminant Analysis →</a></nav>
</section>
