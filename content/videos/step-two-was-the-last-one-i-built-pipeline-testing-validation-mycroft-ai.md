---
title: "Step Two Was the Last One I Built: Pipeline Testing & Validation | Mycroft AI"
seoTitle: "Step Two Was the Last One I Built: Pipeline Testing & Valida"
description: "What happens when an AI pipeline's second step is implemented last, after the downstream steps have already been built?"
keywords: []
generated: "fallback"
---

What happens when an AI pipeline's second step is implemented last, after the downstream steps have already been built?

In this video, Tanmay Kulkarni presents "Step Two Was the Last One I Built," a technical investigation into out-of-order development within the Mycroft AI project.

The presentation explores how temporary stand-ins can help developers test later pipeline stages before an earlier dependency is finished. It also demonstrates why successful downstream tests do not automatically prove that the complete pipeline works correctly.

What You'll Learn:
- How a six-stage AI pipeline organizes processing and validation
- Why developers sometimes implement pipeline stages out of order
- How temporary stand-ins allow downstream development to continue
- The difference between testing individual stages and validating the complete workflow
- Why identical output files do not always establish correct data provenance
- How manifests and file hashes support input verification
- Why replacing a stand-in requires additional integration testing
- How incomplete dependencies affect software readiness and documentation
- The importance of testing incorrect inputs and failure conditions
Technical Demonstration Highlights:
- Examining a six-stage pipeline: Provenance, Ingest, Data Shape, Quality, Calculate, and Report
- Explaining why the ingest stage was built sixth even though it executes second
- Comparing temporary stand-ins for ingest and quality validation
- Reviewing sample datasets containing clean, defective, duplicate, missing, and modified files
- Comparing files processed by the stand-in and the real ingestion stage
- Demonstrating a provenance failure when a fixture changes after its manifest is created
- Showing a downstream data-shape stage passing while an earlier provenance check stops
- Examining an ingestion example with four accepted files and one rejected file
- Identifying checks skipped by the stand-in, including file identity and manifest verification
- Reviewing an unresolved dependency in the calculation stage's recipe text
- Proposing wrong-input tests to determine whether the stand-in and real implementation behave differently
Topic: Step Two Was the Last One I Built: Testing Pipeline Dependencies and Temporary Stand-Ins

Project Reference:
Mycroft AI GitHub Repository:
https://github.com/nikbearbrown/mycroft

Presented by Tanmay Kulkarni
Humanitarians AI | Brutalist Video Series
