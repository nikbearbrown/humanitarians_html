---
title: "Trusted Checkers: Cheap vs. Sound Verifiers & Sneaky Mistakes | Devanshu Chicholikar"
seoTitle: "Trusted Checkers: Cheap vs. Sound Verifiers & Sneaky Mistake"
description: "In this video, Liam (filling in for Devanshu Chicholikar) walks through Devanshu Chicholikar's project on building checkers you can trust. Using a…"
keywords: []
generated: "fallback"
---

In this video, Liam (filling in for Devanshu Chicholikar) walks through Devanshu Chicholikar's project on building checkers you can trust. Using a 20-number sorting task, we compare full, end-only, and random-pair checkers to show why cheap verification routines can pass easy tests while failing completely on sneaky errors.

Key Highlights:
- Cheap vs. Sound Checkers: Defined "cheap" as low computational steps and "sound" as never accepting an incorrect answer.
- Sorting Verification Benchmark: Evaluated three checkers on 100,000 shuffled lists of 20 numbers:
Full Checker (19 comparisons): 100% detection rate on all wrong inputs.
End Checker (1 comparison): Fooled ~50% of the time on shuffled lists and 100% of the time on lists with swapped neighbors.
Three-Pair Checker (3 comparisons): Fooled ~11% of the time on shuffled lists and 84% on sneaky neighbor-swap errors.
- The Danger of Weak Verification: Showed that weak checkers pass easy random tests but hide critical failures when faced with subtle, targeted errors.
- Verifier Frontier Alignment: Explored how scoring checker cheapness and soundness forms the core testing framework of the Verifier Frontier hypothesis.

Timestamps:
0:00 Introduction & Checker Definitions (Devanshu Chicholikar Project)
0:15 Sorting Task Setup: 20 Numbers & 3 Checker Types
0:45 Random Shuffles vs. Sneaky Neighbor Swaps
1:15 Comparing Cost & Soundness Across Checkers
1:45 Summary & Interactive Exercise

Hashtags: #HumanitariansAI #Fellows #DevanshuChicholikar #TrustedCheckers #Verification #Soundness #VerifierFrontier #DataScience #MachineLearning #NickBearBrown
