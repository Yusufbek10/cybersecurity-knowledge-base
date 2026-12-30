# Compilers, Interpreters, and Languages

## How code runs

- **Compiled languages:** source → machine code ahead of time (C, Go, Rust).
- **Interpreted languages:** runtime executes source/bytecode (Python, JavaScript).
- **Hybrid:** Java/C# compile to bytecode then run on a VM/JIT.

## Compiler pipeline

```text
Source → Lexer → Parser → AST → Optimizer → Code generation → Executable
```

## Lexer and parser

- Lexer splits text into tokens.
- Parser builds a tree using grammar rules.

Security relevance: parser differentials cause vulnerabilities when two components interpret input differently.

## Runtime

Runtimes manage memory, garbage collection, libraries, and system calls.

Security relevance: memory safety, unsafe functions, dependency risk.

## Memory safety

Memory-unsafe languages (C/C++) can have buffer overflows/use-after-free if programmed incorrectly.

Memory-safe languages (Python, Go, Rust, Java) prevent many classes by design, though logic bugs remain.

## Linking and libraries

Programs link libraries statically or dynamically. Vulnerable dependencies affect many applications.

Security relevance: supply-chain security, SBOMs, patching.

## Practice

1. Run `python -m py_compile` on a script.
2. Inspect a file header with `xxd` in a lab.
3. Compare a Python script and a compiled Go binary by size/behavior.
4. Read a stack trace and locate the function/line.
