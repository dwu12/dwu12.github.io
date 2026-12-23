<section class="study-note">
<h1>ReFT(2024)</h1>
<p><strong>Current Solution:</strong> One way to enhance the reasoning capability of Large Language Models (LLMs) is to conduct Supervised Fine-Tuning (SFT) using Chain-ofThought (CoT) annotations.</p>
<p><strong>Current Limitation:</strong> This approach does not show sufficiently strong generalization ability, however, because the training only relies on the given CoT data. In math problem solving, for example, there is usually only one annotated reasoning path for each question in the training data. Intuitively, it would be better for the algorithm to learn from multiple annotated reasoning paths given a question</p>
<p><strong>Proposed Solution:</strong>  ReFT first warmups the model with SFT, and then employs on-line reinforcement learning, specifically the PPO algorithm in this paper, to further fine-tune the model, where an abundance of reasoning paths are automatically sampled given the question and the rewards are naturally derived from the ground-truth answers.</p>
<p><strong>Architecture</strong></p>
<img loading="lazy" decoding="async" class="note-figure" src="/images/learning/594.png" width="800" height="717" alt="ReFT(2024) · Figure 594">
<ol><li>
ReFT commences with a warm-up stage involving Supervised Fine-Tuning (SFT) in one or two epochs (Figure 1, shaded box). This initial stage equips the model with the ability to generate correct responses to mathematical problems to some extent
</li><li>
ReFT proceeds to further refine the model through the utilization of an online Reinforcement Learning (RL) algorithm, specifically Proximal Policy Optimization (PPO) in this paper. In this way, ReFT is able to sample multiple correct reasoning paths or CoT annotations and learn from them (Figure 2, right).
</li><li>
Since the training data include ground-truth answers, the golden rewards can be naturally derived from them when training PPO. Consequently, there is no requirement for a separately trained reward model. In contrast, RLHF has to utilize a reward model that is learned from human-labeled data.
</li></ol>
<p><strong>Main Contribution</strong></p>
<ol><li>
Introduced a novel fine-tuning approach, reinforced fine-tuning (ReFT), which utilizes reinforcement learning to solve math problems. ReFT exhibits enhanced generalization capabilities compared to conventional supervised fine-tuning when trained on the same dataset.
</li><li>
Demonstrated that ReFT benefits from both majority voting (Wang et al., 2023b) and reward model reranking (Uesato et al., 2022) at inference-time, further improving its performance.
</li></ol>
<nav class="study-links"><a href="#notes/reinforcement-learning/dpo/dpo.md">← DPO</a><a href="#notes/reinforcement-learning/grpo/grpo.md">GRPO →</a></nav>
</section>
