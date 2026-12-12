---
title: "The Smaller Model That Was 80× Slower | RNN vs Transformer Performance Explained | Tanmay Kulkarni"
seoTitle: "The Smaller Model That Was 80× Slower | RNN vs Transformer P"
description: "Why would a smaller AI model run 80 times slower than a larger one?"
keywords: []
generated: "fallback"
---

Why would a smaller AI model run 80 times slower than a larger one?

In this video, Tanmay Kulkarni presents "The Smaller Model That Was Eighty Times Slower," a technical exploration of why model size alone does not determine computational performance.

Through visual demonstrations of recurrent and parallel processing, the presentation explains how sequential dependencies, repeated memory access, and hardware utilization influence the speed of modern AI systems.

The video highlights why the way a model performs its computations can matter just as much as the number of parameters it contains.

**What You'll Learn:**
- Why smaller AI models are not always faster than larger models
- The difference between recurrent and parallel computation
- How sequential dependencies create processing bottlenecks
- Why recurrent models process information one step at a time
- How parallel architectures can process multiple positions simultaneously
- The difference between parameter count and computational operations
- How repeated weight loading influences model performance
- Why hardware utilization and memory access matter in AI inference
- How computational structure influences model latency

**Technical Demonstration Highlights:**
- An examination of a reported 80× performance difference between a smaller and larger model
- Visual comparison of recurrent processing and parallel computation
- A recurrent architecture that processes sequential steps
- A parallel architecture that handles multiple positions simultaneously
- A comparison involving 200,000 parameters and 100 processing steps
- A demonstration showing 20 million operations for both computational approaches
- An explanation of how repeated weight loading can introduce overhead
- A comparison of processing one, four, and eight rows per weight load
- An illustration of how computational overlap and hardware execution affect performance

**Topic:** The Smaller Model That Was Eighty Times Slower: Understanding Sequential Processing, Parallelism, and AI Performance

**Project Reference:**
Claude AI and Computer Science
Repository referenced in the presentation:
https://github.com/anthropics/claude-code/tree/main/plugins/claude-for-computer-science

Presented by Tanmay Kulkarni
Humanitarians AI | Brutalist Video Series
