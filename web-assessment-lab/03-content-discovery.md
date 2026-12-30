# Phase 3 — Content Discovery Safely

Low-rate ffuf on localhost with small wordlist; filters; stop on errors/429.

## Commands / actions

```bash
ffuf -u 'http://127.0.0.1:3000/FUZZ' -w quickhits.txt -fc 404 -t 10 (lab only)
```

## Deliverable

Notes with timestamps, redacted evidence, and cleanup steps.

## Next

Continue to the next phase in [index](README.md).
