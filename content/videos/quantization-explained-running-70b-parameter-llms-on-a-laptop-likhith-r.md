---
title: "Quantization Explained: Running 70B Parameter LLMs on a Laptop | Likhith R"
seoTitle: "Quantization Explained: Running 70B Parameter LLMs on a Lapt"
description: "A 70 billion parameter AI model normally requires 140 gigabytes of VRAM. How do laptops run these massive models locally? In this technical overview…"
keywords: []
generated: "fallback"
---

A 70 billion parameter AI model normally requires 140 gigabytes of VRAM. How do laptops run these massive models locally? In this technical overview, Likhith R explains weight quantization, scaling 16-bit floating point numbers down to 8-bit and 4-bit integer grids, and the role of memory bandwidth in local inference. Learn how post-training techniques like GPTQ and AWQ protect key weights, where quality degrades, and how tools like Ollama and Llama.cpp made local LLMs accessible.

Timestamps:
00:00 Introduction: Shrinking AI Models by Weight Rounding
00:30 Precision Mechanics: 16-Bit Floats vs 8-Bit and 4-Bit Integer Grids 00:55 Memory Bandwidth Bottlenecks and Local Speedups
01:25 Error Correction: GPTQ and AWQ Outlier Weight Protection
01:50 Quantization Limits: Code, Math, and Small Model Degradation 02:15 Local Inference Tools: Llama.cpp and Ollama Setup
