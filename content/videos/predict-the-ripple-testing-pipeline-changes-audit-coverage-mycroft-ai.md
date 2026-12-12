---
title: "Predict the Ripple: Testing Pipeline Changes & Audit Coverage | Mycroft AI"
seoTitle: "Predict the Ripple: Testing Pipeline Changes & Audit Coverag"
description: "How can developers tell whether their software tests will catch a change before it causes problems elsewhere in a pipeline?"
keywords: []
generated: "fallback"
---

How can developers tell whether their software tests will catch a change before it causes problems elsewhere in a pipeline?

In this video, Tanmay Kulkarni presents "Predict the Ripple," a technical investigation into audit coverage, change detection, and the limits of software validation within the Mycroft AI project.

The presentation examines how a single audit script compares sample files across six pipeline stages and why a passing result doesn't necessarily mean that every important change has been detected.

What You'll Learn:
- How audit scripts support validation across multi-stage AI pipelines
- The difference between running multiple audits and testing different behaviors
- Why comparing files does not automatically establish complete test coverage
- How changes in one pipeline stage can affect downstream outputs
- Why a missed change can be more important than a passing test
- How temporary sample files can help reproduce validation problems
- The importance of predicting which checks should respond to a modification
- How audit evidence supports software readiness decisions
Technical Demonstration Highlights:
- Examining six pipeline stages and their associated audit outputs
- Reviewing a single script that performs 28 comparisons across six folders of sample files
- Comparing 168 potential checks with the actual 28 comparisons performed
- Creating a scratch copy of pipeline files for controlled testing
- Deleting one price-related file and observing the resulting audit changes
- Modifying a flag in a downstream output and examining which checks detect it
- Comparing expected changes with observed audit results
- Reviewing 18 single-change tests and a reported 11 misses
- Identifying three audit checks that produced different results
- Examining a reporting inconsistency involving Step 2
- Proposing a method for documenting expected and actual audit responses
Topic: Predict the Ripple: Evaluating Audit Coverage and Change Detection in AI Pipelines

Project Reference:
Mycroft AI GitHub Repository:
https://github.com/nikbearbrown/mycroft

Presented by Tanmay Kulkarni
Humanitarians AI | Brutalist Video Series
