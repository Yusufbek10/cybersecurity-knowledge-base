# Programming Fundamentals

Programming lets you automate safe lab tasks, understand vulnerable code, and build defensive tools.

## Core concepts

### Variables and types

- Strings, integers, floats, booleans, lists, dictionaries/objects.
- Type matters for parsing and validation.

### Input and output

Programs read files, network requests, arguments, environment variables, and user input.

Security relevance: **all input is untrusted until validated**.

### Conditionals and loops

Used for decisions and repetition. Security logic often depends on branches and state machines.

### Functions

Functions organize code and reduce duplication. Security checks should be centralized and tested.

### Error handling

Unhandled errors leak information or crash services. Handle errors explicitly and log safely.

### Data structures

Choose structures for speed and clarity. See [`data-structures.md`](data-structures.md).

### Abstraction

Hide implementation details behind interfaces. Good APIs simplify secure use.

## Paradigms

- Procedural: step-by-step functions.
- Object-oriented: classes/objects.
- Functional: immutable data and functions.
- Event-driven: web servers, GUIs, queues.

## Debugging

- Read errors literally.
- Print/inspect state.
- Bisect changes.
- Write small reproductions.
- Use debugger breakpoints.

## Git and version control

Learn:

```bash
git status
git add .
git commit -m "message"
git diff
git log --oneline
```

Security relevance: patch review, code history, collaboration.

## Secure programming habits

- Validate input.
- Parameterize queries.
- Encode output by context.
- Use least-privilege credentials.
- Do not hard-code secrets.
- Handle errors safely.
- Log without secrets.

Link: [`secure-coding-and-cs-security.md`](secure-coding-and-cs-security.md).

## Mini projects

1. Log analyzer for failed SSH attempts.
2. Password strength checker that does not send data anywhere.
3. File hash inventory tool.
4. HTTP header checker for your local lab.
5. URL parser that lists components.
