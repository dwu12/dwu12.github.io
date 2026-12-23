<section class="study-note">
<h1><strong>K-means (UL)</strong></h1>
<p><strong>Definition:</strong> K-means is an unsupervised <strong>machine learning algorithm</strong> that separates data into K different clusters. The way K-means works is:</p>
<ol><li>
Randomly initialized k cluster centers
</li><li>
Repeat until converge or reach the maximum iteration:
<ol type="a"><li>
Update cluster labels: Assign points to the nearest cluster center ( centroid )
</li><li>
Update cluster centers: Set center to the mean of each cluster
</li></ol>
</li></ol>
<p>How to find K:</p>
<ol><li>
Elbow method (which use SSD (Inertia) or MSD (Distortion), sum of squared distance within the cluster as criterion)
</li><li>
Bayesian Information Criterion (computation cost high)
</li></ol>
<p><strong>Assumption:</strong></p>
<ol><li>
Limited to spherical shaped clusters
</li><li>
Clusters are similar size
</li><li>
Similar Density
</li></ol>
<p>Size :</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/403.png" width="800" height="419" alt="K-means (UL) · Figure 403"></p>
<p>Density:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/346.png" width="800" height="401" alt="K-means (UL) · Figure 346"></p>
<p>Non-Globular shape:</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/197.png" width="800" height="408" alt="K-means (UL) · Figure 197"></p>
<p><strong>Advantage:</strong></p>
<ol><li>
Easy to interpret, understand and implement (same for KNN)
</li><li>
Guarantee converges
</li><li>
Comparative efficient than hierarchical clustering when k is small
</li></ol>
<p><strong>Disadvantage:</strong></p>
<ol><li>
Local optimal (Depend on the centroid initialization)
</li><li>
Cannot learn which K to choose
</li><li>
As size increase the algorithm would be slow (like KNN)
</li><li>
Even if there is no logical cluster in the dataset, the algorithm can still cluster as well
</li><li>
Centroids can be dragged by outliers, or outliers might get their own cluster instead of being ignored
</li></ol>
<p><strong>Code Link:</strong> <a href="https://github.com/dwu12/Machine-Learning-Project/blob/main/machine%20learning/k-means.ipynb">K-Means</a></p>
<p><strong>Fuzzy-C (UL): </strong>Instead of placing the samples to the shortest distance cluster, Fuzzy-C uses the probability to indicate all the clusters. For example, sample A may have probability (97%, 1%, 2%) with respect to cluster A, B and C.</p>
<p><a href="#notes/machine-learning/kmeans/kmeans-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/knn/knn.md">← KNN</a><a href="#notes/machine-learning/dbscan/dbscan.md">DBSCAN →</a></nav>
</section>
