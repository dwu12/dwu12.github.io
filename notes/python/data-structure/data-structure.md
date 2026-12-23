<section class="study-note">
<h1>Data Structure</h1>
<figure class="sourced-figure">
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/374.png" width="800" height="958" alt="Data Structure · Figure 374">
<figcaption>Image source: <a href="https://leetcode.com/explore/interview/card/leetcodes-interview-crash-course-data-structures-and-algorithms/?vacRef=problembanner">LeetCode’s Interview Crash Course — Data Structures and Algorithms</a></figcaption>
</figure>
<p>Big O is a notation used to describe the computational complexity of an algorithm. The computational complexity of an algorithm is split into two parts: time complexity and space complexity.</p>
<ul><li>
The <strong>time complexity </strong>of an algorithm is the amount of time the algorithm needs to run relative to the input size.
</li><li>
The <strong>space complexity</strong> of an algorithm is the amount of memory allocated by the algorithm when run relative to the input size.
</li></ul>
<ol><li>
Array and Strings
<ol type="a"><li>
<strong>Two Pointers:</strong> LC ( 557, 917, 283, 2000)
</li></ol>
</li></ol>
<pre><code class="language-python">### Two pointers: one input, opposite ends

def fn(arr):
    left = ans = 0
    right = len(arr) - 1

    while left &lt; right:
        # do some logic here with left and right
        if CONDITION:
            left += 1
        else:
            right -= 1
&#32;&#32;&#32;&#32;
    return ans</code></pre>
<pre><code class="language-python">### Two pointers: two inputs, exhaust both
def fn(arr1, arr2):
    i = j = ans = 0

    while i &lt; len(arr1) and j &lt; len(arr2):
        # do some logic here
        if CONDITION:
            i += 1
        else:
            j += 1
&#32;&#32;&#32;&#32;
    while i &lt; len(arr1):
        # do logic
        i += 1
&#32;&#32;&#32;&#32;
    while j &lt; len(arr2):
        # do logic
        j += 1
&#32;&#32;&#32;&#32;
    return ans</code></pre>
<ol type="a"><li>
<strong>Sliding Window:</strong>  LC ( 209, 1456, 1208)
</li></ol>
<pre><code class="language-python">def fn(arr):
    left = ans = curr = 0

    for right in range(len(arr)):
        # do logic here to add arr[right] to curr

        while WINDOW_CONDITION_BROKEN:
            # remove arr[left] from curr
            left += 1

        # update ans
&#32;&#32;&#32;&#32;
    return ans</code></pre>
<ol type="a"><li>
<strong>Prefix Sum: </strong>LC (1732, 724, 303)
</li></ol>
<pre><code class="language-python">def fn(arr):
    prefix = [arr[0]]
    for i in range(1, len(arr)):
        prefix.append(prefix[-1] + arr[i])
&#32;&#32;&#32;&#32;
    return prefix</code></pre>
<ol><li>
Hashing
<ol type="a"><li>
<em>Only thing we should know ( Use dict and set )</em>
</li><li>
<strong>Checking for exist:</strong> LC ( 217, 1436, 1496)
</li><li>
<strong>Counting:</strong> LC (1748, 1394, 1207, 451, 1512, 930, 1685, 567)
</li><li>
<strong>General:</strong> LC (205, 290, 791, 1657)
</li></ol>
</li></ol>
<pre><code class="language-python">from collections import defaultdict</code></pre>
<ol><li>
LinkedList
<ol type="a"><li>
<strong>Fast and Slow Pointer</strong>
</li></ol>
</li></ol>
<pre><code class="language-python">def fn(head):
    slow = head
    fast = head
    ans = 0

    while fast and fast.next:
        # do logic
        slow = slow.next
        fast = fast.next.next
&#32;&#32;&#32;&#32;
    return ans</code></pre>
<ol type="a"><li>
<strong>Reverse a LinkedList</strong>
</li></ol>
<pre><code class="language-python">def fn(head):
    curr = head
    prev = None
    while curr:
        next_node = curr.next
        curr.next = prev
        prev = curr
        curr = next_node&#32;
&#32;&#32;&#32;&#32;&#32;&#32;&#32;&#32;
    return prev</code></pre>
<ol><li>
Stacks and Queues
</li><li>
<strong>from collections import deque</strong>
<ol type="i"><li>
deque.append(xxx)
</li><li>
deque.popleft()
</li></ol>
</li><li>
<strong>Find number of subarrays that fit an exact criteria </strong>
</li></ol>
<pre><code class="language-python">from collections import defaultdict

def fn(arr, k):
    counts = defaultdict(int)
    counts[0] = 1
    ans = curr = 0

    for num in arr:
        # do logic to change curr
        ans += counts[curr - k]
        counts[curr] += 1
&#32;&#32;&#32;&#32;
    return ans</code></pre>
<ol type="a"><li>
<strong>Monotonic Increasing Stack</strong>
</li></ol>
<pre><code class="language-python">def fn(arr):
    stack = []
    ans = 0

    for num in arr:
        # for monotonic decreasing, just flip the &gt; to &lt;
        while stack and stack[-1] &gt; num:
            # do logic
            stack.pop()
        stack.append(num)
&#32;&#32;&#32;&#32;
    return ans</code></pre>
<ol><li>
Trees and Graph
<ol type="a"><li>
<strong>Binary Tree (DFS, recursive)</strong>
</li></ol>
</li></ol>
<pre><code class="language-python">def dfs(root):
    if not root:
        return
&#32;&#32;&#32;&#32;
    ans = 0

    # do logic
    dfs(root.left)
    dfs(root.right)
    return ans</code></pre>
<ol type="a"><li>
<strong>Binary Tree (DFS, Iterative)</strong>
</li></ol>
<pre><code class="language-python">def dfs(root):
    stack = [root]
    ans = 0

    while stack:
        node = stack.pop()
        # do logic
        if node.left:
            stack.append(node.left)
        if node.right:
            stack.append(node.right)

    return ans</code></pre>
<ol type="a"><li>
<strong>Binary Tree (BFS, Recursive)</strong>
</li></ol>
<p><strong>		</strong></p>
<pre><code class="language-python">from collections import deque

def fn(root):
    queue = deque([root])
    ans = 0

    while queue:
        current_length = len(queue)
        # do logic for current level

        for _ in range(current_length):
            node = queue.popleft()
            # do logic
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

    return ans</code></pre>
<ol type="a"><li>
<strong>Binary Search Tree (example)</strong>
</li></ol>
<p><strong>Trick:</strong> For binary search tree, a depth first search with inorder will give you the sorted list</p>
<pre><code class="language-python">def rangeSumBST(self, root: Optional[TreeNode], low: int, high: int) -&gt; int:
        if not root:
            return 0

        ans = 0
        if low &lt;= root.val &lt;= high:
            ans += root.val
        if low &lt; root.val:
            ans += self.rangeSumBST(root.left, low, high)
        if root.val &lt; high:
            ans += self.rangeSumBST(root.right, low, high)

        return ans</code></pre>
<ol type="a"><li>
<strong>Graph: DFS (recursive)</strong>
</li></ol>
<p><strong>	</strong></p>
<pre><code class="language-python">def fn(graph):
    def dfs(node):
        ans = 0
        # do some logic
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                ans += dfs(neighbor)
&#32;&#32;&#32;&#32;&#32;&#32;&#32;&#32;
        return ans

    seen = {START_NODE}
    return dfs(START_NODE)</code></pre>
<ol type="a"><li>
<strong>Graph: DFS (iterative)</strong>
</li></ol>
<p><strong>		</strong></p>
<pre><code class="language-python">def fn(graph):
    stack = [START_NODE]
    seen = {START_NODE}
    ans = 0

    while stack:
        node = stack.pop()
        # do some logic
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                stack.append(neighbor)
&#32;&#32;&#32;&#32;

    return ans</code></pre>
<ol type="a"><li>
<strong>Graph: BFS</strong>
</li></ol>
<p><strong>		</strong></p>
<pre><code class="language-python">from collections import deque

def fn(graph):
    queue = deque([START_NODE])
    seen = {START_NODE}
    ans = 0

    while queue:
        node = queue.popleft()
        # do some logic
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                queue.append(neighbor)
&#32;&#32;&#32;&#32;
    return ans</code></pre>
<ol><li>
Heaps
<ol type="a"><li>
<strong>Find top k elements with heap</strong>
</li></ol>
</li></ol>
<pre><code class="language-python">import heapq

def fn(arr, k):
    heap = []
    for num in arr:
        # do some logic to push onto heap according to problem's criteria
        heapq.heappush(heap, (CRITERIA, num))
        if len(heap) &gt; k:
            heapq.heappop(heap)
&#32;&#32;&#32;&#32;
    return [num for num in heap]</code></pre>
<ol><li>
Binary Search
<ol type="a"><li>
<strong>Binary search</strong>
</li></ol>
</li></ol>
<p><strong>		</strong></p>
<pre><code class="language-python">def fn(arr, target):
    left = 0
    right = len(arr) - 1
    while left &lt;= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            # do something
            return
        if arr[mid] &gt; target:
            right = mid - 1
        else:
            left = mid + 1
&#32;&#32;&#32;&#32;
    # left is the insertion point
    return left</code></pre>
<ol type="a"><li>
<strong>Binary search: duplicate elements, left-most insertion point</strong>
</li></ol>
<p><strong>		</strong></p>
<pre><code class="language-python">def fn(arr, target):
    left = 0
    right = len(arr)
    while left &lt; right:
        mid = (left + right) // 2
        if arr[mid] &gt;= target:
            right = mid
        else:
            left = mid + 1

    return left</code></pre>
<ol type="a"><li>
<strong>Binary search: duplicate elements, right-most insertion point</strong>
</li></ol>
<p><strong>		</strong></p>
<pre><code class="language-python">def fn(arr, target):
    left = 0
    right = len(arr)
    while left &lt; right:
        mid = (left + right) // 2
        if arr[mid] &gt; target:
            right = mid
        else:
            left = mid + 1

    return left</code></pre>
<ol><li>
Greedy
<ol type="a"><li>
<strong>Binary search: for greedy problems (Minimum)</strong>
</li></ol>
</li></ol>
<pre><code class="language-python">def fn(arr):
    def check(x):
        # this function is implemented depending on the problem
        return BOOLEAN

    left = MINIMUM_POSSIBLE_ANSWER
    right = MAXIMUM_POSSIBLE_ANSWER
    while left &lt;= right:
        mid = (left + right) // 2
        if check(mid):
            right = mid - 1
        else:
            left = mid + 1
&#32;&#32;&#32;&#32;
    return left</code></pre>
<ol type="a"><li>
<strong>Binary search: for greedy problems (Maximum)</strong>
</li></ol>
<pre><code class="language-python">def fn(arr):
    def check(x):
        # this function is implemented depending on the problem
        return BOOLEAN

    left = MINIMUM_POSSIBLE_ANSWER
    right = MAXIMUM_POSSIBLE_ANSWER
    while left &lt;= right:
        mid = (left + right) // 2
        if check(mid):
            left = mid + 1
        else:
            right = mid - 1
&#32;&#32;&#32;&#32;
    return right</code></pre>
<ol><li>
Backtracking
<ol type="a"><li>
<strong>Backtracking </strong>
</li></ol>
</li></ol>
<pre><code class="language-python">def backtrack(curr, OTHER_ARGUMENTS...):
    if (BASE_CASE):
        # modify the answer
        return
&#32;&#32;&#32;&#32;
    ans = 0
    for (ITERATE_OVER_INPUT):
        # modify the current state
        ans += backtrack(curr, OTHER_ARGUMENTS...)
        # undo the modification of the current state
&#32;&#32;&#32;&#32;
    return ans</code></pre>
<ol><li>
Dynamic Programming
<ol type="a"><li>
<strong>Dynamic programming: top-down memoization</strong>
</li></ol>
</li></ol>
<pre><code class="language-python">def fn(arr):
    def dp(STATE):
        if BASE_CASE:
            return 0
&#32;&#32;&#32;&#32;&#32;&#32;&#32;&#32;
        if STATE in memo:
            return memo[STATE]
&#32;&#32;&#32;&#32;&#32;&#32;&#32;&#32;
        ans = RECURRENCE_RELATION(STATE)
        memo[STATE] = ans
        return ans

    memo = {}
    return dp(STATE_FOR_WHOLE_INPUT)</code></pre>
<ol><li>
Other
<ol type="a"><li>
<strong>Build a trie</strong>
</li></ol>
</li></ol>
<pre><code class="language-python"># note: using a class is only necessary if you want to store data at each node.
# Otherwise, you can implement a trie using only hash maps.

class TrieNode:
    def __init__(self):
        # you can store data at nodes if you wish
        self.data = None
        self.children = {}

def fn(words):
    root = TrieNode()
    for word in words:
        curr = root
        for c in word:
            if c not in curr.children:
                curr.children[c] = TrieNode()
            curr = curr.children[c]
        # at this point, you have a full word at curr
        # you can perform more logic here to give curr an attribute if you want
&#32;&#32;&#32;&#32;
    return root</code></pre>
<p><a href="#notes/python/data-structure/data-structure-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/python/python-questions/python-questions.md">← Python Questions</a><a href="#notes/statistic/statistic/statistic.md">Statistic →</a></nav>
</section>
