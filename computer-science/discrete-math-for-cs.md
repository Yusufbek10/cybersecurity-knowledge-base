# Discrete Math for Computer Science

Discrete math provides the language of logic, sets, graphs, trees, and discrete structures.

## Logic

- Propositions: true/false statements.
- AND, OR, NOT, implication.
- Quantifiers: for all, there exists.

Security relevance: access policies, authentication rules, program correctness.

Example policy:

```text
Access = Authenticated AND (Owner OR Admin)
```

## Sets

Collections of distinct elements. Operations: union, intersection, difference.

Security relevance: ACLs, allowlists, vulnerability sets, asset inventories.

## Relations and functions

Mappings between sets. Functions map each input to one output.

Security relevance: encoding, hashing, encryption functions, APIs.

## Graphs and trees

- Nodes and edges.
- Paths, cycles, connectivity.
- Trees: filesystems, DOM, certificate chains.

Security relevance: network maps, attack paths, dependency graphs.

## Counting and combinatorics

Permutations and combinations help estimate password/search spaces.

Example: a 4-digit PIN has 10,000 possibilities; rate limiting matters.

## Probability

Estimate likelihood and risk. Base rates matter in detection: rare true attacks can be overwhelmed by false positives if alerts are poorly tuned.

## Number theory basics

Modular arithmetic underlies RSA and elliptic-curve cryptography concepts.

You do not need to be a mathematician to use crypto libraries safely, but understanding keys, primes, and modular inverses builds intuition.

## Practice

1. Write access rules in logic.
2. Model a small network as a graph.
3. Calculate password search spaces.
4. Explain why rate limiting changes attack economics.
