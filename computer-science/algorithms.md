# Algorithms and Complexity

An algorithm is a step-by-step procedure to solve a problem.

## Describing algorithms

- Input.
- Output.
- Steps.
- Correctness.
- Efficiency.

## Big O intuition

Big O describes how work grows as input grows.

| Notation | Meaning | Example |
|---|---|---|
| O(1) | Constant | Dict lookup average |
| O(log n) | Logarithmic | Binary search |
| O(n) | Linear | Scanning a list |
| O(n log n) | Efficient sorting | Merge sort |
| O(n²) | Quadratic | Nested loops over same list |
| O(2ⁿ) | Exponential | Brute force subsets |

Security relevance: algorithm complexity attacks, expensive regex, unbounded pagination.

## Searching

- Linear search: check each item.
- Binary search: sorted data, halve each step.

## Sorting

Common algorithms: bubble, insertion, merge, quick, heap, built-in timsort.

Security relevance: ordering logs, ranking findings, deterministic reports.

## Recursion

A function that calls itself. Useful for trees, crawling, parsing.

Risks: infinite recursion, stack overflow, cycles.

## Dynamic programming

Solve overlapping subproblems and reuse results. Useful in optimization and sequence problems.

## Greedy algorithms

Choose locally best option. Fast but not always optimal.

## Algorithmic security concerns

- Catastrophic backtracking in regex.
- Hash flooding.
- Exhaustive work from user-controlled input.
- Unbounded loops/retries.
- Pagination without limits.

## Practice

1. Implement linear and binary search.
2. Count operations informally.
3. Sort log lines by timestamp.
4. Find duplicates with a set.
5. Measure runtime on small vs large inputs.
