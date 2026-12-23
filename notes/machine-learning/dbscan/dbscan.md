<section class="study-note">
<h1>DBSCAN (UL)</h1>
<p><strong>DBSCAN (UL): </strong>DBSCAN (Density-Based Spatial Clustering of Applications with Noise) algorithms is a density-based clustering technique. It groups data points based on their density and proximity to each other. It forms clusters by identifying <strong>core</strong> points (has at least a specified number of points (MinPts) within Eps ) and expanding them to reach neighboring points. Points not part of any cluster are classified as <strong>noise</strong> or outliers.</p>
<ul><li>
Epsilon: The radius of the circle to be created around each data point to check the density
</li><li>
minPoints: The minimum number of data points required inside that circle for that data point to be classified as <strong>Core</strong> point
</li></ul>
<p>DBSCAN creates a circle of epsilon radius around every data point and classifies them into Core point, Border point, and Noise.</p>
<ul><li>
A data point is a <strong>Core</strong> point if the circle around it contains at least ‘minPoints’ number of points.
</li><li>
If the number of points is less than minPoints, then it is classified as<strong> Border Point</strong>,
</li><li>
If there are no other data points around any data point within epsilon radius, then it is treated as<strong> Noise</strong>.
</li></ul>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/442.png" width="469" height="385" alt="DBSCAN (UL) · Figure 442"></p>
<p>DBSCAN is very sensitive to the values of epsilon and minPoints. The value of minPoints should be at least one greater than the number of dimensions of the dataset</p>
<p>(minPoints &gt;= Dimensions + 1)</p>
<p>Steps for DBSCAN:</p>
<ol><li>
Find all the neighbor points within eps and identify the core points or visited with more than MinPts neighbors.
</li><li>
For each core point if it is not already assigned to a cluster, create a new cluster.
</li><li>
Find recursively all its density-connected points and assign them to the same cluster as the core point. A point a and b are said to be density connected if there exists a point c which has a sufficient number of points in its neighbors and both points a and b are within the eps distance. This is a chaining process. So, if b is a neighbor of c, c is a neighbor of d, and d is a neighbor of e, which in turn is neighbor of a, implying that b is a neighbor of a.
</li><li>
Iterate through the remaining unvisited points in the dataset. Those points that do not belong to any cluster are noise.
</li></ol>
<p><code>Pseudo-Code: </code></p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/271.png" width="800" height="429" alt="DBSCAN (UL) · Figure 271"></p>
<p>Assumption:</p>
<ol><li>
When data is not spherical in shape or the number of classes is not known beforehand
</li></ol>
<p>Advantage:</p>
<ol><li>
No need to specify the number of clusters
</li><li>
Clusters formed in DBSCAN can be of any arbitrary shape
</li><li>
Works well with datasets having noise and outliers
</li></ol>
<p>Disadvantage:</p>
<ol><li>
Not quite good like convex data
</li><li>
Need hyperparameter tuning for Epsilon and minPoints
</li></ol>
<p><a href="#notes/machine-learning/dbscan/dbscan-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/kmeans/kmeans.md">← K-Means</a><a href="#notes/machine-learning/naive_bayes/naive_bayes.md">Naive Bayes →</a></nav>
</section>
