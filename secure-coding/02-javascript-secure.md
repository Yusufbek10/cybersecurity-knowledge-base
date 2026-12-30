# JavaScript Secure Coding Pairs

innerHTML vs textContent, JSON parsing, prototype pollution awareness.

## Unsafe

`el.innerHTML = userInput` in a lab demo.

## Fixed

`el.textContent = userInput`.

## Prototype pollution concept

Validate keys when merging untrusted JSON into objects in lab code; use null-prototype objects/maps where appropriate.

## Test

Add a regression test: malicious lab input must fail safely; normal input still works.
