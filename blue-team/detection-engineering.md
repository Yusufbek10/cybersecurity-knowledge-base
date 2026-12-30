# Detection Engineering

Detection engineering turns attacker behavior into reliable, maintainable detections.

## Process

1. Choose a behavior or ATT&CK technique.
2. Identify required logs.
3. Write a hypothesis.
4. Create a detection rule.
5. Test with benign and malicious activity.
6. Reduce false positives.
7. Document response steps.
8. Tune over time.

## Rule content

A good rule includes:

- Name and description.
- Data source.
- Detection logic.
- False-positive notes.
- Severity.
- ATT&CK mapping.
- Investigation steps.
- Response actions.

## Sigma

[Sigma](https://github.com/SigmaHQ/sigma) provides a vendor-neutral rule format. Rules can be converted to SIEM queries.

Example concept: detect repeated failed SSH logins followed by acceptance, rather than alerting on every failure.

## Testing

- Use attack simulations only in authorized labs.
- Replay logs or generate safe events.
- Validate that benign admin activity does not create excessive alerts.
- Keep version history for rule changes.

## Metrics

- True positives.
- False positives.
- Mean time to detect.
- Mean time to respond.
- Alert volume per analyst.
- Detection coverage by ATT&CK technique.

## Related

- [Log sources](log-sources.md)
- [MITRE ATT&CK](https://attack.mitre.org/)
