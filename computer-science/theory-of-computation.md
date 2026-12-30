# Theory of Computation (Intro)

Theory asks what problems computers can solve and how efficiently.

## Automata

Finite automata recognize patterns. Regular expressions and simple parsers relate to finite automata.

Security relevance: input validation, log parsing, protocol state machines.

## Grammars and parsing

Programming languages have grammars. Parsers turn text into structures.

Security relevance: injection occurs when data is parsed as code in another language (SQL, HTML, shell, template).

## Turing machines and computability

A Turing machine is an abstract model of computation. Some problems are undecidable: no algorithm can solve every instance.

Security relevance: perfect malware detection and perfect vulnerability detection for arbitrary programs are impossible in general.

## Complexity classes

- P: problems solvable efficiently.
- NP: solutions can be verified efficiently.
- NP-complete: hardest in NP under reductions.

Security relevance: cryptography relies on problems that are hard for attackers but feasible for legitimate users with keys.

## Practical takeaway

Theory teaches humility: use defense in depth, testing, monitoring, and layered controls because no single perfect detector exists.
