<section class="study-note">
<h1>Cloud</h1>
<ul><li>
<strong>Notice:</strong> There are many Cloud techniques that you can learn such as: AWS, GCP, Azure. I believe learning ANY of those cloud services will definitely boost the career.  There are a lot of online materials can help you get start with the cloud and prepare for the CLOUD CERTIFICATE EXAM, such as:
<ul><li>
AWS Skill Builder ( Video course created by AWS )
</li><li>
Udemy ( Online courses to help familiar with AWS )
</li><li>
Whizlabs ( A great place for you to try some practice questions )
</li></ul>
</li></ul>
<p><strong>But Remember</strong>, the best way to learn this is to actually <strong>TRY THOSE SERVICES !!</strong></p>
<ul><li>
<strong>Suggested path for DA / DS / ML / AI: </strong>
<ul><li>
AWS Certified Cloud Practitioner (One week)
<ul><li>
Focus on memorization
</li></ul>
</li><li>
AWS Certified ML - Specialty (Two week)
<ul><li>
Focus on understanding and how to apply those service
</li></ul>
</li></ul>
</li></ul>
<h2>AWS Certified ML Specialty</h2>
<h3>Data Engineering</h3>
<h4>AWS Lake Formation</h4>
<ul><li>
AWS Lake Formation is a fully managed service that makes it easy to build, secure, and manage data lakes. Lake Formation simplifies and automates many of the complex manual steps that are usually required to create data lakes. These steps include collecting, cleansing, moving, and cataloging data, and securely making that data available for analytics and machine learning.
</li></ul>
<h4>AWS S3</h4>
<ul><li>
Amazon S3 is an object storage service that offers industry-leading scalability, data availability, security, and performance.
</li><li>
Store and protect any amount of data for a range of use cases, such as data lakes, websites, cloud-native applications, backups, archive, machine learning, and analytics.
</li><li>
Amazon S3 is designed for 99.999999999% (11 9's) of durability, and stores data for millions of customers all around the world.
</li><li>
Types:
<ul><li>
S3 Standard
<ul><li>
For active Frequently accessed data
</li><li>
Millisecond access
</li><li>
&gt;= 3 AZ (Availability Zone)
</li></ul>
</li><li>
S3 Intelligent - Tiering
<ul><li>
For data with change access pattern (change from Standard to Standard - IA)
</li><li>
Millisecond access
</li><li>
&gt;= 3 AZ
</li></ul>
</li><li>
S3 Standard - IA
<ul><li>
Infrequent access data
</li><li>
Millisecond access
</li><li>
&gt;= 3 AZ
</li></ul>
</li><li>
S3 One Zone - IA
<ul><li>
For recreatable. Less accessed data
</li><li>
Millisecond access
</li><li>
1 AZ
</li></ul>
</li><li>
S3 Glacier
<ul><li>
For archived data
</li><li>
Select Minutes or hours
</li><li>
&gt;= 3 AZ
</li></ul>
</li></ul>
</li></ul>
<h4>Amazon FSx for Lustre</h4>
<ul><li>
When your training data is already in Amazon S3 and you plan to run training jobs several times using different algorithms and parameters, consider using Amazon FSx for Lustre, a file system service. FSx for Lustre speeds up your training jobs by serving your Amazon S3 data to Amazon SageMaker at high speeds. The first time you run a training job, FSx for Lustre automatically copies data from Amazon S3 and makes it available to Amazon SageMaker. You can use the same Amazon FSx file system for subsequent iterations of training jobs, preventing repeated downloads of common Amazon S3 objects.
</li></ul>
<h4>Amazon EFS</h4>
<ul><li>
Alternatively, if your training data is already in Amazon Elastic File System (Amazon EFS), we recommend using that as your training data source. Amazon EFS has the benefit of directly launching your training jobs from the service without the need for data movement, resulting in faster training start times. This is often the case in environments where data scientists have home directories in Amazon EFS and are quickly iterating on their models by bringing in new data, sharing data with colleagues, and experimenting with including different fields or labels in their dataset. For example, a data scientist can use a Jupyter notebook to do initial cleansing on a training set, launch a training job from Amazon SageMaker, then use their notebook to drop a column and re-launch the training job, comparing the resulting models to see which works better.
</li></ul>
<h4>Amazon EBS Volumes</h4>
<ul><li>
An Amazon EBS volume is a durable, block-level storage device that you can attach to your instances. After you attach a volume to an instance, you can use it as you would use a physical hard drive. EBS volumes are flexible. For current-generation volumes attached to current-generation instance types, you can dynamically increase size, modify the provisioned IOPS capacity, and change volume type on live production volumes.
</li><li>
You can use EBS volumes as primary storage for data that requires frequent updates, such as the system drive for an instance or storage for a database application. You can also use them for throughput-intensive applications that perform continuous disk scans. EBS volumes persist independently from the running life of an EC2 instance.
</li></ul>
<h4>Amazon S3 lifecycle configuration</h4>
<p>To manage your objects so that they are stored cost effectively throughout their lifecycle, configure their <em>Amazon S3 Lifecycle</em>. An <em>S3 Lifecycle configuration</em> is a set of rules that define actions that Amazon S3 applies to a group of objects. There are two types of actions:</p>
<ul><li>
Transition actions – These actions define when objects transition to another storage class. For example, you might choose to transition objects to the S3 Standard-IA storage class 30 days after creating them, or archive objects to the S3 Glacier Flexible Retrieval storage class one year after creating them. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html">Using Amazon S3 storage classes</a>.<br>There are costs associated with lifecycle transition requests. For pricing information, see <a href="https://aws.amazon.com/s3/pricing/">Amazon S3 pricing</a>.
</li><li>
Expiration actions – These actions define when objects expire. Amazon S3 deletes expired objects on your behalf.<br>Lifecycle expiration costs depend on when you choose to expire objects. For more information
</li></ul>
<h4>Batch Processing</h4>
<ul><li>
With batch processing, the ingestion layer periodically collects and groups source data and sends it to a destination like Amazon S3. You can process groups based on any logical ordering, the activation of certain conditions, or a simple schedule. Batch processing is typically used when there is no real need for real-time or near-real-time data, because it is generally easier and more affordably implemented than other ingestion options.
</li><li>
For batch ingestions to the AWS Cloud, you can use services like:
<ul><li>
<strong>AWS Glue</strong>: an ETL (extract, transform, and load) service that you can use to categorize your data, clean it, enrich it, and move it between various data stores.
</li><li>
<strong>AWS Database Migration Service (AWS DMS)</strong> is another service to help with batch ingestions. This service reads from historical data from source systems, such as relational database management systems, data warehouses, and NoSQL databases, at any desired interval.
</li><li>
You can also automate various ETL tasks that involve complex workflows by using AWS Step Functions.
</li></ul>
</li></ul>
<h4>Stream Processing</h4>
<ul><li>
Stream processing, which includes real-time processing, involves no grouping at all. Data is sourced, manipulated, and loaded <strong>as soon as it is created or recognized by the data ingestion layer</strong>. This kind of ingestion is less cost-effective, since it requires systems to constantly monitor sources and accept new information. But you might want to use it for real-time predictions using an Amazon SageMaker endpoint that you want to show your customers on your website or some real-time analytics that require continually refreshed data, like real-time dashboards.
</li></ul>
<h4>Amazon Kinesis</h4>
<ul><li>
Amazon Kinesis, a platform for streaming data on AWS. Amazon Kinesis gives you the opportunity to build custom streaming data applications for specialized needs, and it offers several services focused on making it easier to load and analyze your streaming data.
</li><li>
<strong>Amazon Kinesis Video Streams</strong>
<ul><li>
Amazon Kinesis Video Streams makes it easy to securely stream video from connected devices to AWS for analytics, machine learning (ML), and other processing.
</li></ul>
</li><li>
<strong>Amazon Kinesis Data Streams</strong>
<ul><li>
Amazon Kinesis Data Streams is a scalable and durable real-time data streaming service that can continuously capture gigabytes of data per second from hundreds of thousands of sources.
</li></ul>
</li><li>
<strong>Amazon Kinesis Data Firehose</strong>
<ul><li>
Amazon Kinesis Data Firehose is the easiest way to capture, transform, and load data streams into AWS data stores for near real-time analytics with existing business intelligence tools.
</li></ul>
</li><li>
<strong>Amazon Kinesis Data Analytics </strong>
<ul><li>
Amazon Kinesis Data Analytics is the easiest way to process data streams in real time with SQL or Apache Flink without having to learn new programming languages or processing frameworks.
</li></ul>
</li></ul>
<h4>Amazon Redshift</h4>
<ul><li>
Amazon Redshift uses SQL to analyze structured and semi-structured data across data warehouses, operational databases, and data lakes, using AWS-designed hardware and machine learning to deliver the best price performance at any scale.
</li><li>
Break through data silos and gain real time and predictive insights on all your data in a few clicks, with no data movement or data transformation.
</li><li>
Gain up to 3x better price performance than any other cloud data warehouse, with performance innovation out of the box at no additional cost to you.
</li><li>
Get data to insights in seconds without worrying about infrastructure management, with a secure and reliable analytics service.
</li></ul>
<h4>Amazon Athena</h4>
<ul><li>
Amazon Athena is an interactive query service that makes it easy to analyze data directly in Amazon Simple Storage Service (Amazon S3) using standard SQL. With a few actions in the AWS Management Console, you can point Athena at your data stored in Amazon S3 and begin using standard SQL to run ad-hoc queries and get results in seconds.
</li></ul>
<h4>Amazon EMR</h4>
<ul><li>
Amazon EMR is the industry-leading cloud big data solution for petabyte-scale data processing, interactive analytics, and machine learning using open-source frameworks such as Apache Spark, Apache Hive, and Presto.
</li></ul>
<h4>Hovord Distributed Framework</h4>
<ul><li>
Hovord distribution will allow the Machine Learning Specialist to take advantage of Amazon SageMaker's built-in support for Horovod, which is a popular, open-source distributed deep learning framework.
</li><li>
Implementing Horovod in TensorFlow will allow the Specialist to parallelize the training across multiple GPUs or instances, which can significantly reduce the time it takes to train the model.
</li></ul>
<h3>Exploratory Data Analysis</h3>
<h4>Data Generation</h4>
<ul><li>
<strong>Amazon Sagemaker Ground Truth / Plus</strong>
<ul><li>
Amazon SageMaker enables you to identify raw data, such as images, text files, and videos; add informative labels; and generate labeled synthetic data to create high-quality training datasets for your machine learning (ML) models. SageMaker offers two options, Amazon SageMaker Ground Truth Plus and Amazon SageMaker Ground Truth, which provide you with the flexibility to use an expert workforce to create and manage data labeling workflows on your behalf or manage your own data labeling workflows.
</li><li>
<strong>With SageMaker Ground Truth Plus,</strong> you can create high-quality training datasets without having to build labeling applications or manage labeling workforces on your own. SageMaker Ground Truth Plus helps reduce data labeling costs by up to 40%. SageMaker Ground Truth Plus provides an expert workforce that is trained on ML tasks and can help meet your data security, privacy, and compliance requirements. You upload your data, and then SageMaker Ground Truth Plus creates and manages data labeling workflows and the workforce on your behalf.
</li><li>
If you want the flexibility to build and manage your own data labeling workflows and workforce, you can use <strong>SageMaker Ground Truth</strong>. SageMaker Ground Truth is a data labeling service that makes it easy to label data and gives you the option to use human annotators through Amazon Mechanical Turk, third-party vendors, or your own private workforce.
</li></ul>
</li><li>
<strong>Amazon Mechanical Turk</strong>
<ul><li>
Amazon Mechanical Turk (MTurk) is a crowdsourcing marketplace that makes it easier for individuals and businesses to outsource their processes and jobs to a distributed workforce who can perform these tasks virtually. This could include anything from conducting simple data validation and research to more subjective tasks like survey participation, content moderation, and more. MTurk enables companies to harness the collective intelligence, skills, and insights from a global workforce to streamline business processes, augment data collection and analysis, and accelerate machine learning development.
</li></ul>
</li><li>
<strong>Amazon Kinesis Data Analytics </strong>
</li><li>
<strong>Amazon Kinesis Video Streams </strong>
</li></ul>
<h4>Data Augmentation</h4>
<ol><li>
SMOTE
</li><li>
Upsampling
</li><li>
Downsampling
</li><li>
GAN
</li></ol>
<h4>Descriptive and Informative Statistic</h4>
<ul><li>
See Statistic Section
</li></ul>
<h4>Handling Missing Values and Outliers</h4>
<ol><li>
Box Plot
</li><li>
Use Normal Distribution Standard Deviation
</li></ol>
<h3>Modeling</h3>
<h4>BlazingText</h4>
<ul><li>
An algorithm provides highly optimized implementations of the Word2vec and text classification algorithms.
</li></ul>
<h4>Sequence2Sequence</h4>
<ul><li>
A supervised learning algorithm where the input is a sequence of tokens (for example, text, audio) and the output generated is another sequence of tokens.
</li></ul>
<h4>Object2Vec</h4>
<ul><li>
generalizes the well-known Word2Vec embedding technique for words that are optimized in the Amazon SageMaker BlazingText algorithm.
</li></ul>
<h3>Other Concepts</h3>
<ol><li>
The Specialist should transform the dataset into the RecordIO protobuf format. This format is optimized for use with SageMaker and has been shown to improve the speed and efficiency of training algorithms. Using the RecordIO protobuf format is a best practice for preparing data for use with Amazon SageMaker, and it is specifically recommended for use with the built-in algorithms.
</li><li>
<strong>SageMakerVariantInvocationsPerInstance</strong> = (MAX_RPS * SAFETY_FACTOR) * 60
<ol type="a"><li>
One shard can Ingest 1 MB/second or 1,000 records/second.
</li></ol>
</li><li>
<strong>Amazon S3:</strong> Object Storage for your data
</li><li>
<strong>VPC Endpoint Gateway:</strong> Privately access your S3 bucket without going through the public internet
</li><li>
<strong>Kinesis Data Streams:</strong> real-time data streams, need capacity planning, real-time applications
</li><li>
<strong>Kinesis Data Firehose:</strong> near real-time data ingestion to S3, Redshift, ElasticSearch, Splunk
</li><li>
<strong>Kinesis Data Analytics:</strong> SQL transformations on streaming data
</li><li>
<strong>Kinesis Video Streams:</strong> real-time video feeds
</li><li>
<strong>Glue Data Catalog &amp; Crawlers:</strong> Metadata repositories for schemas and datasets in your account
</li><li>
<strong>Glue ETL:</strong> ETL Jobs as Spark programs, run on a serverless Spark Cluster
</li><li>
<strong>DynamoDB: </strong>NoSQL store
</li><li>
<strong>Redshift: </strong>Data Warehousing for OLAP, SQL language
</li><li>
<strong>Redshift Spectrum: </strong>Redshift on data in S3 (without the need to load it first in Redshift)
</li><li>
<strong>RDS / Aurora:</strong> Relational Data Store for OLTP, SQL language
</li><li>
<strong>ElasticSearch:</strong> index for your data, search capability, clickstream analytics
</li><li>
<strong>ElastiCache:</strong> data cache technology
</li><li>
<strong>Data Pipelines:</strong> Orchestration of ETL jobs between RDS, DynamoDB, S3. Runs on EC2 instances
</li><li>
<strong>Batch:</strong> batch jobs run as Docker containers - not just for data, manages EC2 instances for you
</li><li>
<strong>DMS:</strong> Database Migration Service, 1-to-1 CDC replication, no ETL
</li><li>
<strong>Step Functions:</strong> Orchestration of workflows, audit, retry mechanisms
</li><li>
<strong>Amazon Bedrock(Sep 2023):</strong> is a fully managed service that makes foundation models (FMs) from Amazon and leading artificial intelligence (AI) companies available through an API. Amazon Bedrock has a broad set of capabilities to build generative artificial intelligence (generative AI) applications with security, privacy, and responsible AI.
</li></ol>
<nav class="study-links"><a href="#notes/data-centric-ai/data-centric-ai/data-centric-ai.md">← Data Centric AI</a><a href="#notes/cloud/solutions-architect/solutions-architect.md">AWS - Associate Solution Architect →</a></nav>
</section>
