---
title: "Provenance Gatekeeper: Redis Caching, Verification & Cache Invalidation | Mycroft AI"
seoTitle: "Provenance Gatekeeper: Redis Caching, Verification & Cache I"
description: "What happens when an AI system repeatedly verifies the same claim, and how can caching reduce unnecessary work without compromising correctness?"
keywords: []
generated: "fallback"
---

What happens when an AI system repeatedly verifies the same claim, and how can caching reduce unnecessary work without compromising correctness?

In this video, Onkar Bhujbal presents "The Same Math Twice," a technical exploration of Redis caching in a provenance verification workflow within the Mycroft AI project.

The presentation demonstrates how repeated verification requests can reuse previously computed results, reducing unnecessary embedding generation, vector searches, and verdict assembly. It also explores the risks of stale cached decisions when the underlying evidence changes.

What You'll Learn:
- An introduction to provenance verification in Mycroft AI
- How Redis caching can reduce repeated AI verification work
- The difference between a cache hit and a cache miss
- How embeddings and vector searches contribute to verification latency
- Why caching a verification decision differs from caching a simple numerical result
- How stale cached verdicts can create reliability problems
- Why cache keys should reflect the evidence and context used for verification
- How cache invalidation and time-to-live settings help maintain correctness
- Why faster responses must still preserve accurate provenance decisions
Technical Demonstration Highlights:
- Examining a scenario where an identical variance claim is submitted 10 times
- Demonstrating a Redis cache key based on a verdict, corpus version, and claim hash
- Comparing a cache miss involving embedding generation, vector search, and verdict assembly
- Reviewing example cache-miss timings of approximately 450 ms
- Comparing Redis retrieval and deserialization with a reported 12 ms cache-hit path
- Illustrating how cached verification results bypass repeated computation
- Examining a case where a cached verdict remains unchanged after the evidence ledger is corrected
- Demonstrating why an outdated cached verdict can continue blocking a corrected claim
- Exploring three safeguards: versioned cache keys, invalidation on write, and shorter cache TTLs
- Distinguishing a local latency demonstration from a production-scale load test
Topic: The Same Math Twice: Redis Caching and Provenance Verification

Project Reference:
Mycroft AI GitHub Repository:
https://github.com/nikbearbrown/mycroft

Presented by Onkar Bhujbal
Humanitarians AI | Brutalist Video Series
