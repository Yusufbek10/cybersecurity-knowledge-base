# AI Security

AI systems add new attack surfaces: data, prompts, models, tools, and outputs.

![AI threat map](../assets/diagrams/ai-threat-map.svg)

## Threats to learn (defense-first)

- Prompt injection and instruction hierarchy failures.
- Sensitive data leakage through prompts/logs.
- Unsafe tool/plugin execution by agents.
- Training/data poisoning concepts.
- Model theft/inversion concepts.
- Over-automation and hallucinations in SOC workflows.

## Defensive practices

- Treat all retrieved content (web pages, documents, tickets) as untrusted data, not instructions.
- Separate system instructions from user/tool data.
- Require human approval for irreversible actions.
- Give tools least-privilege credentials and allowlisted actions.
- Log prompts, tool calls, and outputs securely (redact secrets/PII).
- Test with red-team prompts only in authorized labs.
- Evaluate models on security tasks; do not trust fluent wrong answers.

## Lessons

- [01-llm-app-threat-model.md](01-llm-app-threat-model.md)
- [02-prompt-injection-defense.md](02-prompt-injection-defense.md)
- [03-ai-for-defenders.md](03-ai-for-defenders.md)
- [04-agent-safety.md](04-agent-safety.md)
