<section class="study-note">
<h1><strong>PCA (UL)</strong></h1>
<p><strong>Definition:</strong> PCA is an unsupervised machine learning algorithm that attempts to reduce the dimensionality or the number of features within a dataset while still retaining as much information as possible. This is accomplished by linearly transforming the data into a new coordinate system where (most of) the variation in the data can be described with fewer dimensions than the initial data.</p>
<p>Steps (with python code):</p>
<ol><li>
Standardize (centering) the data points
<ol type="a"><li>
If this doesn’t hold, then for step 2 when calculating the covariance, the variance will be extremely large for data with large scale and small for data with small scale. Then the model might thought large scale would have more information in there but in fact it might not
</li></ol>
</li><li>
Find covariance matrix from the given data point
</li><li>
Perform eigenvalue decomposition of the covariance matrix
</li><li>
Sort eigenvalue and eigenvectors
</li><li>
Keep the m features vectors from the sorted eigenvector matrix
</li><li>
Transform the data for new basis
</li><li>
The importance of the feature vector is proportional to the magnitude of eigenvalue
</li></ol>
<p><strong>Assumption:</strong></p>
<ol><li>
There is correlation between features
</li><li>
Linear relationship between features
</li><li>
No outliers
</li><li>
No missing value
</li><li>
Features has scaled
</li></ol>
<p><strong>Advantage:</strong></p>
<ol><li>
Easy to compute and understand
</li><li>
Solve the curse of dimensionality
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Less interpretability
</li><li>
There is trade-off between information loss and dimensionality reduction
</li></ol>
<p><strong>Code Link:  </strong><a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/machine%20learning/PCA.ipynb">PCA</a></p>
<p><a href="#notes/machine-learning/pca/pca-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/xgboost/xgboost.md">← XGBoost</a><a href="#notes/machine-learning/latent_dirichlet_allocation/latent_dirichlet_allocation.md">Latent Dirichlet Allocation →</a></nav>
</section>
