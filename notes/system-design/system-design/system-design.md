<section class="study-note">
<h1>System Design</h1>
<p>Let’s start with some concepts:</p>
<ul><li>
<strong>Vertical Scaling </strong>(Use a bigger servers with bigger capacity, however, you still have a single points of failure)
</li><li>
<strong>Horizontal scaling</strong> (This is easier if your web servers are “stateless”)
</li></ul>
<p>The key difference between <strong>stateful</strong> and <strong>stateless</strong> is whether an application retains information about the current state of a user's interactions or if it treats each request as an independent, isolated transaction. However there are also specific differences including:</p>
<ol><li>
Scalability: Stateless applications are generally more scalable, as each request is independent and can be handled by any available server. Stateful applications may require more complex mechanisms for load balancing and session management.
</li><li>
Fault tolerance: Stateless applications can be more fault-tolerant, as the loss of a server doesn't impact user sessions. In stateful applications, the loss of a server can result in the loss of session data unless additional measures, such as session replication or clustering, are in place.
</li><li>
Resource utilization: Stateless applications often have lower resource utilization because there is no need to store and manage session data. Stateful applications may require more memory and processing power to handle and maintain session information.
</li><li>
Development complexity: Stateless applications can be simpler to develop and maintain, as there is no need to manage state across multiple requests. Stateful applications, on the other hand, require careful handling of session data and state management.
</li></ol>
<ul><li>
<strong>Cold Standby</strong>: Periodic backup
</li><li>
<strong>Warm standby</strong>: have a replication
</li><li>
<strong>Hot Standby</strong>: duplicate
</li><li>
<strong>Caching: </strong>A cache's primary purpose is to increase data retrieval performance by reducing the need to access the underlying slower storage layer. Trading off capacity for speed, a cache typically stores a subset of data transiently, in contrast to databases whose data is usually complete and durable.
</li><li>
<strong>Content Delivery Networks (CDNs)</strong>: Geographic distributed, mainly useful for static content
</li></ul>
<p>Interview Strategy:</p>
<ol><li>
Start by clarifying requirements (Think out loud)
</li><li>
Start from the customer experience to define your requirements
<ol type="a"><li>
Use “build youtube” as an example, how will users discover videos? Do we need to think about building a search engine? A recommender engine? An advertising engine?
</li><li>
Use this to limit the scope of what you’re being asked to do
</li><li>
Understand the customer experience you are being asked to deliver
</li></ol>
</li><li>
Walking backwards
<ol type="a"><li>
Identify who are the customers
</li><li>
What are their use cases
</li><li>
Which use cases do you need to concern yourself with
</li></ol>
</li><li>
Define scaling requirements:
<ol type="a"><li>
Nail down the scale of the system. Is it hundreds of users? Millions?
<ol type="i"><li>
Horizontal Partitioning?
</li><li>
How often are users coming? What transaction rate do you need to support?
</li></ol>
</li><li>
Also define the scale of the data
<ol type="i"><li>
Hundreds of videos? Millions
</li></ol>
</li><li>
YouTube example: millions of users, millions of videos
<ol type="i"><li>
Horizontally scaled servers and data storage
</li></ol>
</li><li>
Some internal might not need this level of complexity
<ol type="i"><li>
Vertical scaling still has its place
</li></ol>
</li></ol>
</li><li>
Define Latency:
<ol type="a"><li>
How fast is fast enough?
<ol type="i"><li>
This informs the need for caching and CDN usage
</li><li>
(Caching is also a tool for scaling, however, it reduces load on services &amp; data stores)
</li></ol>
</li><li>
YouTube example:
<ol type="i"><li>
Caching video recommendations
</li><li>
Caching video metadata, descriptions
</li></ol>
</li></ol>
</li><li>
Define availability requirements
<ol type="a"><li>
How much downtime can you tolerate?
<ol type="i"><li>
Is being down a threat to the business? Or just an inconvenience?
</li><li>
If the former, you need to design for high availability
<ol><li>
Opt for redundancy across many regions / racks / data centers rather for simplicity or frugality
</li></ol>
</li></ol>
</li></ol>
</li></ol>
<p>Sketching out your design:</p>
<ol><li>
Start with high-level components
</li><li>
Work backwards if you can
</li><li>
Then flesh out each component as time permits
</li><li>
Identify bottlenecks, maintenance, costs concerns as you go
</li></ol>
<p><a href="#notes/system-design/system-design/system-design-previous.md">Previous version</a></p>
<nav class="study-links"><a href="#notes/ml-system-design/ml_system_design_template/ml_system_design_template.md">← ML System Design Template</a><a href="#notes/product-sense/overview/overview.md">Overview →</a></nav>
</section>
