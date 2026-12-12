---
title: "LLM Fine-Tuning Explained | Continued Pretraining, LoRA & QLoRA | Anjana"
seoTitle: "LLM Fine-Tuning Explained | Continued Pretraining, LoRA & QL"
description: "What actually changes inside a large language model when you fine-tune it, and do you need to retrain the entire model to make it useful for a specific…"
keywords: []
generated: "fallback"
---

What actually changes inside a large language model when you fine-tune it, and do you need to retrain the entire model to make it useful for a specific task?

In this video, Anjana explores how large language models adapt to new domains and tasks through continued pretraining, task-specific fine-tuning, and parameter-efficient training methods.

The presentation uses visual demonstrations of model layers and parameter updates to explain why different training approaches change different parts of a model and how techniques such as LoRA and QLoRA reduce the resources needed for adaptation.

What You'll Learn:
- What fine-tuning means for large language models
- How pretraining develops general language capabilities
- The difference between continued pretraining and task-specific fine-tuning
- How training updates model parameters
- Why domain-specific data can change model behavior
- How supervised examples help models learn specialized tasks
- What parameter-efficient fine-tuning means
- How LoRA and QLoRA reduce the number of trainable parameters
- Why a smaller domain-adapted model may outperform a larger general model on a specialized task
- How model size, training cost, and task performance relate
Technical Demonstration Highlights:
- Visualizing a 12-layer language model and its existing capabilities
- Comparing continued pretraining with task-specific fine-tuning
- Demonstrating how model representations change after domain adaptation
- Showing supervised training examples with positive, negative, and neutral labels
- Comparing parameter movement across model layers
- Illustrating how LoRA freezes original weights and trains smaller adapters
- Introducing QLoRA and reduced-precision base-model weights
- Demonstrating a 7-billion-parameter model with approximately 10 million trainable adapter parameters
- Comparing a general 70-billion-parameter model with a domain-tuned 7-billion-parameter model
- Explaining why specialized performance must be evaluated on the target task rather than inferred from model size alone
Topic: What Fine-Tuning Actually Changes: LLM Adaptation and Parameter-Efficient Training

Project Reference:
Humanitarians AI | STEM AI Series

Presented by Anjana
Humanitarians AI | Brutalist Video Series
