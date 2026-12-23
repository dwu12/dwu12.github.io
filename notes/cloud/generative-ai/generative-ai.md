<section class="study-note">
<h1>AWS - Generative AI</h1>
<p>The following notes are from <em><strong>AWS Skill Builder: Building Language Models on AWS</strong></em></p>
<h3>Common LLM Challenges</h3>
<ol><li>
<strong>Training data curation:</strong> An LLM’s eventual quality significantly depends on the selection and curation of the training data. LLM training data preparation is an active area of research and innovation in the LLM industry. Collecting, processing, and cleansing this text is resource intensive but essential to ensure the quality of model outputs.
</li><li>
<strong>Large-scale, high-end infrastructure needs: </strong>The training can last from several days to weeks, and typically requires large-scale accelerated compute resources, high-speed networking, and high-end compute instances.  These compute instances typically exist in proximity to each other and are sometimes grouped into a single network spine. GPU quality management software is also essential to detect and handle failures, and to configure distributed storage and multi-node data I/O for datasets and model checkpoints
</li><li>
<strong>High training cost</strong>
</li><li>
<strong>Need machine learning expertise </strong>
</li><li>
<strong>Responsible AI: </strong>Understanding the reasoning of complex models is a difficult task. Active research goes into ensuring that language models are<strong> fair, transparent, and unbiased</strong>. Creating suitable benchmarks to evaluate and compare models’ performance across a range of tasks is also an active area of research.
</li></ol>
<h3>Distributed Training</h3>
<ol><li>
In order to maximize resource utilization and reduce cost, LLM practitioners often employ distributed computing techniques for multi-GPU or multi-machine training. Such techniques include <strong>distributed data parallelism </strong>and <strong>distributed model parallelism</strong>. These methods help with horizontal scaling, parallel processing, fault tolerance, and efficient resource consumption.
</li></ol>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/203.png" width="800" height="351" alt="Distributed Training · Figure 203"></p>
<ol><li>
<strong>Data Parallelism </strong>
</li></ol>
<p>Data parallelism is typically used when the data does not fit in a single device (one GPU, for example). With this technique, the dataset is sharded across multiple devices that contain a copy of the model. At the beginning of a training step, a mini-batch is distributed equally in a non-overlapping manner across all the model replicas. The replicas are then trained in parallel, and model parameters are continuously synchronized across devices. Collective communication algorithms and specialized high-performance computing (HPC) networking infrastructures are commonly used to implement parameter synchronization and efficient inter-device communication.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/104.png" width="800" height="242" alt="Distributed Training · Figure 104"></p>
<p>Approach 1: <strong>All Reduce</strong></p>
<p>The AllReduce approach relies on direct communication between the devices to mutually exchange model gradients and parameters by using communication primitives. It involves aggregating data from devices and redistributing the aggregated results back to them. With this synchronization, the nodes collaboratively update the model parameters in a consistent manner. The approach became popular after Horovod demonstrated that the so-called ring all-reduce variant of this algorithm was able to reach nearly 90 percent scaling efficiency when training large CNN models on 128 GPUs.</p>
<p>Approach 2: <strong>Parameter Server on AWS</strong></p>
<p>In this approach, the local model replicas are synchronized by using push-and-pull semantics between a set of dedicated parameter servers. The servers either explicitly hold the most up-to-date global copy of the model parameters, or otherwise participate in the weight averaging step. This process can either be performed synchronously across all model replicas, for example, at the end of each training step, or asynchronously, where the replicas pull parameters and push gradients independently from each other.</p>
<p>Introducing HPC infrastructure components, such as Elastic Fabric Adapter (EFA), and algorithmic optimizations improved the performance of parameter-server approaches. The parameter-server-based Herring library by Amazon significantly outperformed the all-reduce-based approaches and achieved state-of-the-art scaling efficiency of 85 percent for large BERT-model training across 2048 GPUs.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/224.png" width="800" height="569" alt="Distributed Training · Figure 224"></p>
<ol><li>
<strong>Model Parallelism </strong>
</li></ol>
<p>Model parallelism is ideal for situations when the neural network is too big to fit in a single device (such as one GPU), or to make the training process less memory intensive. In model parallelism, the deep learning model is partitioned across multiple devices, within or across instances, to effectively utilize the combined GPU memory of the training cluster and store the entire model in a memory-efficient fashion.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/083.png" width="800" height="231" alt="Distributed Training · Figure 83"></p>
<p>Approach 1: <strong>Pipeline parallelism</strong></p>
<p><strong>	</strong></p>
<p>Pipeline parallelism partitions the set of model layers or operations across multiple devices and splits the training mini-batch into micro-batches. This creates an artificial pipeline where micro-batches are scheduled for forward and backward computations in an overlapped manner that minimizes device idling times.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/441.png" width="800" height="977" alt="Distributed Training · Figure 441"></p>
<p>Approach 2: <strong>Tensor parallelism</strong></p>
<p>In this type of model, parallelism model weights, gradients, and optimizer states are split across devices. In contrast to pipeline parallelism, which keeps individual weights intact but partitions the set of weights, tensor parallelism splits individual weights. This typically involves distributed computation of specific operations, modules, or layers of the model. Tensor parallelism is required in cases in which a single parameter consumes most of the GPU memory, or extremely large models such as GPT-3 that require partitioning over tens of instances.</p>
<p><img loading="lazy" decoding="async" class="note-figure" src="/images/learning/050.png" width="800" height="570" alt="Distributed Training · Figure 50"></p>
<h3>Performance Optimization Techniques</h3>
<ol><li>
<strong>Mixed Precision Training:</strong> This technique reduces resource utilization by using lower-precision arithmetic, which reduces the CPU workload and minimizes storage usage. As a result, you can deploy larger networks with the same amount of memory, or reduce memory usage compared to your single or double precision network to increase performance.
</li><li>
<strong>Gradient Checkpointing:</strong> This is a technique to reduce memory consumption by storing only a subset of the intermediate activations and recomputing them during the backwards pass.
</li><li>
<strong>Operator fusion:</strong> This technique helps LLM practitioners combine multiple operations into a single one to reduce the memory allocation and number of intermediate results.
</li></ol>
<h3>Using Purpose-Built Infrastructure</h3>
<p>On the infrastructure side, GPU manufacturers and cloud providers are releasing purpose-built hardware. NVIDIA released the H100 GPUs with a built-in Transformer Engine that is optimized for LLM training. GPUDirect is another technology developed by NVIDIA that turns on high-performance and low-latency communication between GPUs and other devices in the system. GPUDirect Remote Direct Memory Access (RDMA) allows direct communication between GPUs in remote systems. GPUDirect RDMA eliminates the system CPUs and the required buffer copies of data via the system memory and resulting in better performance.</p>
<p>AWS offers the latest GPUs available in the cloud with additional infrastructure improvements. For example, Elastic Fabric Adapter (EFA) is a network device that you can attach to an Amazon Elastic Compute Cloud (Amazon EC2) instance on AWS to accelerate high performance computing (HPC) and machine-learning applications. GPUDirect RDMA over EFA refers to the combination of these technologies, and allows for direct, high-performance communication between GPUs and EFA-enabled instances in the AWS Cloud. Additionally, with EC2 UltraClusters you can have petabit-scale non-blocking networking. UltraClusters consist of thousands of accelerated EC2 instances that are co-located in a given AWS Availability Zone and interconnected using EFA networking.</p>
<p><strong>Trainium</strong> is the second-generation machine-learning accelerator that AWS purpose-built for deep-learning training. It powers the EC2 Trn1 instances.</p>
<p><strong>Inferentia</strong> accelerators deliver high performance at the lowest cost for your deep learning (DL) inference applications. Inf2 instances powered by Inferentia2 are optimized specifically for large-scale generative AI applications with models containing hundreds of billions of parameters.</p>
<h3>SageMaker Basics</h3>
<p>Amazon SageMaker is a fully managed machine learning (ML) service  from Amazon Web Services (AWS). SageMaker makes it straightforward for developers and data scientists to <strong>build </strong>and<strong> train</strong> ML models and <strong>deploy</strong> them to production-ready hosted environments.</p>
<p>SageMaker is a fully managed service, which means that it manages the infrastructure so you can focus on core ML tasks. SageMaker offers tools and capabilities to support you throughout the model development process. From data preparation and model building to model deployment, monitoring, and ML operations (MLOps), using SageMaker eliminates the complexities involved in each step.</p>
<p>SageMaker also gives you access to Amazon SageMaker Studio. This is a fully integrated development environment (IDE) in the cloud, where you can use purpose-built tools for all ML development steps.</p>
<p><strong>SageMaker Job API </strong></p>
<ol><li>
<strong>SageMaker Processing</strong> – This API launches an ephemeral compute cluster and runs steps for data preprocessing or post-processing, feature engineering, data validation, or model evaluation workloads.
</li><li>
<strong>SageMaker Training </strong>– This API launches a fully functional, ephemeral compute cluster without the need to manage the infrastructure. It also reduces the time and cost to train and tune models at scale. With SageMaker Training, you can run any type of script. It is also suitable for running data transformations at scale.
</li></ol>
<p>SageMaker Provide Three Modes:</p>
<ol><li>
<strong>File Mode: </strong> is the default option in SageMaker Training and the typical choice for smaller datasets less than 50 GB. The download speed depends on dataset size, average file size, and number of files. The larger the dataset is (or the more files it has), the longer the downloading stage is, during which the compute resource of the instance remains effectively idle. Typically, data downloading takes place at approximately 200 MB/s for large files (for example, 5 minutes per 50 GB). Whether this startup overhead is acceptable primarily depends on the overall duration of your training job because a longer training phase means a proportionally smaller download phase. You configure the dataset for File Mode by providing either an Amazon S3 prefix, manifest file, or augmented manifest file.
</li><li>
<strong>Fast File</strong> Mode is the first option for larger datasets greater than 100GB, and it is widely used in LLM training and fine-tuning. Unlike FSx for Lustre, it doesn’t require creating a file system or connecting to a VPC. It is agnostic to file formats and can reach a throughput of more than 1 GB/s when reading large files greater than 50 MB sequentially using multiple workers. You can use Fast File Mode to read small files or retrieve random byte ranges too, but you should expect a lower throughput for such access patterns. You can optimize your read access pattern by serializing many small files into larger file containers and reading them sequentially. Fast File Mode currently supports Amazon S3 prefixes only (there is no support for manifest and augmented manifest).
</li><li>
<strong>FSx</strong> for Lustre can scale to hundreds of GB/s of throughput and millions of IOPS with low-latency file retrieval. If you require high speed access to your data during your LLM training or plan to run repeated trials using the same training data, consider Amazon FSx for Lustre. With your FSx for Lustre file system constantly running, you can start new training jobs without waiting for a file system to be created. You don’t have to worry about the cold start during the very first epoch. The downside in this scenario is the extra cost associated with keeping the file system running. Alternatively, you can create and delete the file system before and after each training job (probably with scripted automation to help). However, it takes time to initialize an FSx for Lustre file system, which is proportional to the number of files it holds.
</li></ol>
<p>SageMaker provides four options for ML model deployment. They are broadly classified into two categories: <strong>online inference</strong> and <strong>batch inference</strong>.</p>
<p>With online inference, requests are processed as they arrive. The consuming application expects a response after each request is processed. The response can be either synchronous or asynchronous. The response is synchronous if the consuming application is blocked and can’t proceed until it receives a response. In the asynchronous case, the application experience is not blocked.</p>
<p>In the online inference category, SageMaker offers the following three inference options:</p>
<ol><li>
Real-time inference
</li><li>
Serverless inference
</li><li>
Asynchronous inference
</li></ol>
<p>Real-time applications, such as online credit card fraud detection, are an example of synchronous communication. These applications require a response time of the order of milliseconds to seconds, and the request size is of the order of a few megabytes. Applications such as submitting an insurance claim with photographs via a mobile app is an example of asynchronous communication. In this case, the response time can be longer than a few seconds, and the request size is of the order of a few hundred megabytes.</p>
<p>In <strong>batch inference</strong>, inference is performed on an aggregated set of inference requests. Responses are provided only after the entire batch is processed. SageMaker offers <strong>batch transform </strong>in the batch inference category.</p>
<p>In batch inference, the application experience is available. The pattern usually requires larger payload sizes (often multiple gigabytes) and longer processing times. These workloads are often scheduled on a regular cadence and have no latency sensitivity.</p>
<p>Example use cases include running daily object detection on camera footage, predictive maintenance on machinery, or end-of-month payroll processing.</p>
<nav class="study-links"><a href="#notes/cloud/solutions-architect/solutions-architect.md">← AWS - Associate Solution Architect</a><a href="#notes/mlops/mlops/mlops.md">MLops →</a></nav>
</section>
