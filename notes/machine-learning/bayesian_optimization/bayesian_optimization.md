<section class="study-note">
<h1>Bayesian Optimization</h1>
<p>Bayesian optimization is a technique used for the global (optimum) optimization of black-box functions.</p>
<p>Steps for BO:</p>
<ol><li>
Begin by selecting a limited set of sample points randomly.
</li><li>
Utilize these points to calculate a <strong>surrogate function</strong> (proxy for the true objective function).
</li><li>
Iterate:
<ol type="a"><li>
Use the <strong>acquisition function</strong> and get the next point.
<ol type="i"><li>
Acquisition functions determine the next point or set of points to evaluate in the search space. It quantifies the potential utility or desirability of sampling a particular point based on the current state of the optimization process
</li><li>
<strong>Expected Improvement (EI)</strong> selects points that have the potential to improve upon the best-observed value. It quantifies the expected improvement over the current best value and considers both the mean prediction of the surrogate model and its uncertainty.
</li></ol>
</li><li>
Re-evaluate the surrogate function.
</li><li>
Verify whether the surrogate function remains stable or if the variance falls below a predetermined threshold, or if f is exhausted, depending on your specific design objective.
</li></ol>
</li></ol>
<p><a href="#notes/machine-learning/bayesian_optimization/bayesian_optimization-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/machine-learning/linear_discriminant_analysis/linear_discriminant_analysis.md">← Linear Discriminant Analysis</a><a href="#notes/machine-learning/genetic_algorithm/genetic_algorithm.md">Genetic Algorithm →</a></nav>
</section>
