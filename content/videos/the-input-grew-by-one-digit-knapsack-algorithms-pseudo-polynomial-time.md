---
title: "The Input Grew by One Digit| Knapsack Algorithms, Pseudo-Polynomial Time & Complexity|Tanmay"
seoTitle: "The Input Grew by One Digit| Knapsack Algorithms, Pseudo-Pol"
description: "Can adding just one digit to a number make an algorithm perform ten times more work?"
keywords: []
generated: "fallback"
---

Can adding just one digit to a number make an algorithm perform ten times more work?

In this video, Tanmay Kulkarni presents "The Input Grew by One Digit," a technical demonstration of pseudo-polynomial time complexity using the classic knapsack problem.

The presentation explores why an algorithm can appear efficient when measured against a numerical value but become much more expensive when complexity is measured against the actual length of its input.

Using a C implementation of the knapsack algorithm, the video compares increasing capacity values, computational work, and execution times to explain a fundamental distinction in algorithm analysis.

What You'll Learn:
- What pseudo-polynomial time complexity means
- How the knapsack problem is solved using dynamic programming
- Why numerical input values differ from their encoded lengths
- How adding one digit can multiply computational work
- The difference between polynomial time and pseudo-polynomial time
- Why input representation matters when analyzing algorithms
- How computational complexity relates to measured runtime
- Why a single benchmark does not establish universal performance
- How the knapsack problem connects to weak NP-hardness
Technical Demonstration Highlights:
- Comparing capacity values of 1,000 and 10,000
- Demonstrating a fixed set of 50 knapsack items
- Using a C implementation named knapsack.c
- Comparing capacities of 1,000, 10,000, 100,000, and 1,000,000
- Examining reported work counts of 47,047, 472,854, 4,706,430, and 47,243,424 cells
- Showing approximately tenfold increases in work as capacity increases tenfold
- Comparing a 1,000-capacity run of approximately 15 milliseconds with a 100,000,000-capacity run of approximately 2.2 seconds
- Explaining why work scales with the numerical capacity rather than its digit count
- Illustrating a hypothetical capacity of 10 billion and approximately 500 billion computational cells
- Introducing the distinction between polynomial complexity in the numerical value and exponential growth in the number of digits
- Discussing the limits of the benchmark, including its single-threaded implementation and fixed item count
Topic: The Input Grew by One Digit: Understanding Pseudo-Polynomial Algorithms

Educational References:
- Erickson, Algorithms, Chapter 12
- University of Illinois CS 473 and CS 583 course materials
Project Reference:
Humanitarians AI | STEM AI Series

Presented by Tanmay Kulkarni
Humanitarians AI | Brutalist Video Series
