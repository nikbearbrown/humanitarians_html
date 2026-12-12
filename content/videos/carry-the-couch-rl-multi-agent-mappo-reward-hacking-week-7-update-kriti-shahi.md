---
title: "Carry the Couch RL: Multi-Agent MAPPO & Reward Hacking (Week 7 Update) | Kriti Shahi"
seoTitle: "Carry the Couch RL: Multi-Agent MAPPO & Reward Hacking (Week"
description: "In this video, Liam (filling in for Kriti Shahi) presents the Week 7 milestone update on the \"Carry the Couch\" multi-agent reinforcement learning project.…"
keywords: []
generated: "fallback"
---

In this video, Liam (filling in for Kriti Shahi) presents the Week 7 milestone update on the "Carry the Couch" multi-agent reinforcement learning project. We walk through Kriti Shahi's theoretical foundations, the implementation of a 5-level obstacle layout ladder, MAPPO architecture details, and an intriguing case of reward hacking where agents learned to hug the couch instead of moving it.

Key Highlights:
- Reinforcement Learning Theory: Studied core RL concepts including returns, value functions, Bellman equations, Gaussian policies, policy gradients with baselines/advantages, and MAPPO (centralized training with decentralized execution, PPO clipping, and non-stationarity handling).
- 5-Level Layout Ladder: Designed an environment progression ranging from an open floor to an L-shaped turn, featuring narrow gates requiring couch rotation and solid walls with collision penalties.
- Baseline Controllers: Implemented a heuristic baseline pushing from behind and a scripted controller achieving an 88% to 98% success rate on Level 1.
- MAPPO Architecture: Developed a shared Deep Sets policy acting on local views paired with a centralized global team critic, supported by a full training pipeline (rollout buffer, collector, evaluator, curriculum) verified by 46 passing tests.
- The Reward Hacking Loophole: The initial training run discovered agents exploitively hugging the couch to farm contact bonuses without actually moving it.
- 70M Step Training Run & Next Steps: Executed an 8.7-hour training run across 70 million agent steps (1,900 iterations). While the pipeline ran end-to-end, the policy pushed sideways (0–4% Level 1 success), setting up upcoming reward function redesigns.

Timestamps:
0:00 Introduction & Overview (Kriti Shahi Project)
0:15 Reinforcement Learning Theory & MAPPO Foundations
0:45 The 5-Level Environment Layout Ladder
1:15 Scripted Baseline & MAPPO Architecture
1:45 Discovering the Reward Hacking Loophole
2:15 70M Step Training Run & Results 2:45 Conclusion & Reward Redesign Discussion

Hashtags: #HumanitariansAI #Fellows #KritiShahi #ReinforcementLearning #MultiAgentRL #MAPPO #RewardHacking #MachineLearning #Python #Robotics #NickBearBrown
