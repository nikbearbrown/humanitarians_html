---
title: "Redundant Compute Explained | AI Caching, Embeddings & the Cost of Repeated Work | Onkar Bhujbal"
seoTitle: "Redundant Compute Explained | AI Caching, Embeddings & the C"
description: "How much computing power is wasted when an AI system repeatedly processes information it has already seen?"
keywords: []
generated: "fallback"
---

How much computing power is wasted when an AI system repeatedly processes information it has already seen?

In this video, Onkar Bhujbal presents "Redundant Compute," a technical exploration of repeated computation in AI systems and how caching can reduce unnecessary processing.

The presentation compares recomputing an answer from scratch with retrieving a previously stored result. It also examines why caching is not always safe, especially when the underlying data, model, or execution context changes.

What You'll Learn:
- What redundant computation means in AI systems
- How repeated embedding generation consumes computing resources
- Why vector search and reranking add processing overhead
- The difference between recomputing results and retrieving cached outputs
- How caching trades memory usage for reduced computation time
- Why identical input text does not always imply identical output requirements
- How stale cache entries can produce outdated answers
- Why cache keys must account for relevant processing context
- How model versions, data versions, and tenants affect cache correctness
- The importance of balancing performance optimization with data reliability
Technical Demonstration Highlights:
- Examining a hypothetical AI service that performs 10,000 embedding calls per day
- Investigating how many requests involve previously processed text
- Comparing a recomputation workflow with a cache-lookup workflow
- Demonstrating embedding generation, vector search, reranking, and verification
- Showing how a SHA-256 text hash can be used as a simple cache key
- Illustrating a cache hit that returns a stored result without rerunning the model
- Comparing an old cached price of $2 with an updated source-of-truth price of $4
- Demonstrating how stale cached results can continue being served
- Examining a scenario where identical text appears in different corpora, tenants, or model versions
- Explaining why cache keys should include corpus version, model version, and tenant information
- Highlighting the trade-off between faster responses and context-aware correctness
Topic: Redundant Compute: Understanding AI Caching, Repeated Processing, and Data Freshness

Project Reference:
Humanitarians AI | STEM AI Series

Presented by Onkar Bhujbal
Humanitarians AI | Brutalist Video Series
