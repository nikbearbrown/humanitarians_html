---
title: "Speculative Decoding Explained: Fast AI Inference Without Quality Loss | Simba"
seoTitle: "Speculative Decoding Explained: Fast AI Inference Without Qu"
description: "Why evaluate LLM tokens one by one when a small draft model can guess sequences ahead? In this deep dive, Simba explains speculative decoding, pairing a…"
keywords: []
generated: "fallback"
---

Why evaluate LLM tokens one by one when a small draft model can guess sequences ahead? In this deep dive, Simba explains speculative decoding, pairing a fast draft model with a heavy target model to verify multiple tokens in a single forward pass. Discover how rejection sampling maintains target probability distributions, examine the arithmetic of time per committed token, and learn when speculative decoding delivers real speedups on your hardware.

 TIMESTAMPS:
00:00 - Introduction: Token-by-Token Decoding Bottlenecks
00:35 - Draft Model Proposals And Target Model Verification
01:10 - Step-by-Step Walkthrough: Accepted Tokens And Bonus Tokens 01:45 - Rejection Sampling Rules And Preserving Exact Distributions 02:20 - The Math of Speculative Speedups: Time Per Committed Token 02:55 - Hardware Constraints, Batching, And Draft Model Overhead 03:30 - Key Takeaway: Target Model Retains Final Authority

Speaker: Simba
## What this video covers

- **0:00** — Introduction: Token-by-Token Decoding Bottlenecks
- **0:35** — Draft Model Proposals And Target Model Verification
- **1:10** — Step-by-Step Walkthrough: Accepted Tokens And Bonus Tokens 01:45 - Rejection Sampling Rules And Preserving Exact Distributions 02:20 - The Math of Speculative Speedups: Time Per Committed Token 02:55 - Hardware Constraints, Batching, And Draft Model Overhead 03:30 - Key Takeaway: Target Model Retains Final Authority
