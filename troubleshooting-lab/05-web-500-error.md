# Web 500 Error

Lab app returns 500 after config change.

## Tasks

1. Read app/web logs, diff config backup, reproduce, rollback/fix.

## Method

Layer by layer: link → IP/route → DNS → port → TLS → app → logs.
