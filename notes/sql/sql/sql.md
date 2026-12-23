<section class="study-note">
<h1>SQL</h1>
<h2>Basic Functions</h2>
<ol><li>
For some cases, if there is no record then return a null. This can be done by:
<ol type="a"><li>
<code>COALESCE(MAX(your_column), NULL) as column_name</code>
</li><li>
<code>Here since your_column is null then MAX(your_column) is null</code>
</li></ol>
</li></ol>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p><strong>Term</strong></p></td><td colspan="1" rowspan="1"><p><strong>Explanation </strong></p></td><td colspan="1" rowspan="1"><p><strong>Example</strong></p></td></tr><tr><td colspan="1" rowspan="1"><p>COALESCE</p></td><td colspan="1" rowspan="1"><p>Return the first Non-null value in a list</p></td><td colspan="1" rowspan="1"><p><code>COALESCE(val1, val2, ...., val_n)</code></p></td></tr><tr><td colspan="1" rowspan="1"><p>LENGTH</p></td><td colspan="1" rowspan="1"><p>Return the length of the string</p></td><td colspan="1" rowspan="1"><p><code>LENGTH(‘HI’) </code></p></td></tr><tr><td colspan="1" rowspan="1"><p>DATEDIFF</p></td><td colspan="1" rowspan="1"><p>Return the date difference</p></td><td colspan="1" rowspan="1"><p><code>DATEDIFF(Date1, Date2) </code></p></td></tr><tr><td colspan="1" rowspan="1"><p>SUBDATE</p></td><td colspan="1" rowspan="1"><p>Return the date subtraction</p></td><td colspan="1" rowspan="1"><p><code>SUBDATE(Date , 1) </code></p></td></tr><tr><td colspan="1" rowspan="1"><p><strong>CTE</strong></p></td><td colspan="1" rowspan="1"><p>Create a common table expression</p></td><td colspan="1" rowspan="1"><p><code>WITH CTE AS (select …. ) </code></p></td></tr><tr><td colspan="1" rowspan="1"><p>IF</p></td><td colspan="1" rowspan="1"><p>If state is true, return A, else B</p></td><td colspan="1" rowspan="1"><p><code>IF(STATEMENT, A, B)</code></p></td></tr><tr><td colspan="1" rowspan="1"><p>%</p></td><td colspan="1" rowspan="1"><p>Get the remainder</p></td><td colspan="1" rowspan="1"><p><code>A%2 = 0</code></p></td></tr><tr><td colspan="1" rowspan="1"><p>CASE</p></td><td colspan="1" rowspan="1"><p>Multiple if statement</p></td><td colspan="1" rowspan="1"><pre><code class="language-sql">CASE&#32;
WHEN condition1 THEN result1        WHEN condition2 THEN result2&#32;
WHEN conditionN THEN resultN
ELSE result&#32;
END;</code></pre></td></tr><tr><td colspan="1" rowspan="1"><p>MONTH /</p>
<p>DAY /</p>
<p>YEAR/</p>
<p>DATE</p></td><td colspan="1" rowspan="1"><p>Get month / day / year of a date</p>
<p>Get Date of a data</p></td><td colspan="1" rowspan="1"><pre><code class="language-sql">SELECT Year('2017/08/25') AS Month;
SELECT date(‘2021-4-3 15:57:28’)</code></pre></td></tr><tr><td colspan="1" rowspan="1"><p>LEFT</p></td><td colspan="1" rowspan="1"><p>Select first #num characters</p></td><td colspan="1" rowspan="1"><p><code>LEFT(‘HAHA’, 3)</code></p></td></tr><tr><td colspan="1" rowspan="1"><p>UNION</p></td><td colspan="1" rowspan="1"><p>UNION two table</p>
<p>UNION ALL will allow duplicate</p></td><td colspan="1" rowspan="1"><pre><code class="language-sql">SELECT column_name(s) FROM table1
UNION (Union ALL)
SELECT column_name(s) FROM table2;</code></pre></td></tr><tr><td colspan="1" rowspan="1"><p>LIMIT</p>
<p>OFFSET</p></td><td colspan="1" rowspan="1"><p>Limit # of rows</p>
<p>OFFSET : start with offset + 1</p></td><td colspan="1" rowspan="1"><p><code>Select * from table limit 1000 offset 6</code></p></td></tr><tr><td colspan="1" rowspan="1"><p>CONCAT</p></td><td colspan="1" rowspan="1"><p>concat two or more strings</p></td><td colspan="1" rowspan="1"><p><code>SELECT CONCAT(&quot;SQL &quot;, &quot;Tutorial &quot;, &quot;is &quot;, &quot;fun!&quot;) AS  ConcatenatedString;</code></p></td></tr><tr><td colspan="1" rowspan="1"><p>group_concat</p></td><td colspan="1" rowspan="1"><p>Concatenate data from multiple rows into one field. This is an aggregate (GROUP BY) function that returns a String value if the group contains at least one non-NULL value. Otherwise, it returns NULL.</p></td><td colspan="1" rowspan="1"><pre><code class="language-sql">SELECT col1, col2, ..., colN GROUP_CONCAT ( [DISTINCT] col_name1 [ORDER BY clause]  [SEPARATOR str_val] )&#32;
FROM table_name&#32;
GROUP BY col_name2;</code></pre></td></tr><tr><td colspan="1" rowspan="1"><p>SUBSTRING</p></td><td colspan="1" rowspan="1"><p>SUBSTRING from start to the length, notice sql start from 0</p></td><td colspan="1" rowspan="1"><p><code>SUBSTRING(<em>string</em>, <em>start</em>, <em>length</em>)</code></p></td></tr><tr><td colspan="1" rowspan="1"><p>UPPER</p>
<p>LOWER</p></td><td colspan="1" rowspan="1"><p>Uppercase</p>
<p>Lowercase</p></td><td colspan="1" rowspan="1"><pre><code class="language-sql">UPPER(string)
LOWER(string)</code></pre></td></tr><tr><td colspan="1" rowspan="1"><p>LIKE</p></td><td colspan="1" rowspan="1"><p>%: 0, 1 or more match</p>
<p>_ : 1 match</p></td><td colspan="1" rowspan="1"><p><code>WHERE NAME LIKE &quot;%name%&quot;</code></p></td></tr><tr><td colspan="1" rowspan="1"><p>REGEXP</p></td><td colspan="1" rowspan="1"><p>Regular expression</p></td><td colspan="1" rowspan="1"><pre><code class="language-sql">WHERE mail regexp
'^[a-zA-Z][a-zA-Z0-9._-]*@leetcode[\.]com'</code></pre></td></tr><tr><td colspan="1" rowspan="1"><p>DELETE</p></td><td colspan="1" rowspan="1"><p>Delete records from the table</p></td><td colspan="1" rowspan="1"><p><code>DELETE FROM TABLE_NAME WHERE XXX</code></p></td></tr><tr><td colspan="1" rowspan="1"><p>LEAST</p>
<p>GREATEST</p></td><td colspan="1" rowspan="1"><p>Find the least element</p>
<p>Find the greatest element</p></td><td colspan="1" rowspan="1"><pre><code class="language-sql">LEAST(arg1, arg2, arg3, ...)
GREATEST(arg1, arg2, arg3, ...)</code></pre></td></tr><tr><td colspan="1" rowspan="1"><p>RECURSIVE</p></td><td colspan="1" rowspan="1"><p>A recursive common table expression is one having a subquery that refers to its own name.</p></td><td colspan="1" rowspan="1"><pre><code class="language-sql">WITH RECURSIVE cte (n) AS&#32;
(  SELECT 1&#32;
  UNION ALL&#32;
   SELECT n + 1&#32;
   FROM cte&#32;
   WHERE n &lt; 5 )&#32;
SELECT * FROM cte;</code></pre></td></tr></table></div>
<h2>Window Functions</h2>
<ol><li>
Window Function Format ( <strong>rank() over(partition by xxx order by xxx)</strong> )
</li><li>
When ask for consecutive days, use LEAD()
</li><li>
If the result asking “ must contain all three categories. If there are no accounts in a category, return 0” Consider use UNION
<ol type="a"><li>
For example (select “A” as category )
</li></ol>
</li></ol>
<div class="table-scroll"><table><tr><td colspan="1" rowspan="1"><p>LEAD</p></td><td colspan="1" rowspan="1"><p>get value from the row that succeeds the current row.</p></td><td colspan="1" rowspan="1"><p>LEAD(expr, N, default) OVER (Window_specification | Window_name)</p></td></tr><tr><td colspan="1" rowspan="1"><p>LAG</p></td><td colspan="1" rowspan="1"><p>get value from the row that precedes the current row.</p></td><td colspan="1" rowspan="1"><p>LAG(expr, N, default) OVER (Window_specification | Window_name)</p></td></tr><tr><td colspan="1" rowspan="1"><p>row_number()</p>
<p>rank()</p>
<p>dense_rank()</p></td><td colspan="1" rowspan="1"><p>row_number(): 1, 2, 3, 4, 5, 6, 7</p>
<p>rank():              1, 2, 3, 3, 5, 6, 7</p>
<p>dense_rank():  1, 2, 3, 3, 4, 5, 6</p></td><td colspan="1" rowspan="1"><p>row_number() over(Window_specification | Window_name)</p></td></tr><tr><td colspan="1" rowspan="1"><p>ROWS</p></td><td colspan="1" rowspan="1"><p>UNBOUNDED PRECEDING – All rows before the current row.</p>
<p>n PRECEDING – n rows before the current row.</p>
<p>CURRENT ROW – Just the current row.</p>
<p>n FOLLOWING – n rows after the current row.</p>
<p>UNBOUNDED FOLLOWING – All rows after the current row.</p></td><td colspan="1" rowspan="1"><p>ROWS BETWEEN lower_bound AND upper_bound</p>
<p>Range between lower_bound and upper_bound</p>
<p>If row is [1,2,3,5,6]</p>
<p>(Rows is considered the current row)</p>
<p>(Range is consider [1,2,3,4,5,6]</p></td></tr></table></div>
<p><a href="#notes/sql/sql/sql-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/statistic/statistic/statistic.md">← Statistic</a><a href="#notes/machine-learning/knn/knn.md">KNN →</a></nav>
</section>
