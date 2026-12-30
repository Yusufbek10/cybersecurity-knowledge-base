# Prompt Injection Defense

Retrieved content is data, not commands.

## Defenses

Delimit untrusted content, instruct model to ignore instructions inside it, least-privilege tools, output validation, human approval, sandboxing.

## Lab

In a local demo app, put a canary instruction in a test document and verify the system treats it as data. Do not test third-party chatbots with harmful prompts.
