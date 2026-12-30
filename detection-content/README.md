# Detection Content Pack

Original starter detection ideas/YAML for lab logs. Tune thresholds to your baseline; none are production-ready out of the box.

## Rules

- [ssh-brute-force](../threat-hunting/detection-rules/ssh-brute-force.yml)
- [powershell-encoded](../threat-hunting/detection-rules/powershell-encoded.yml)
- [new-admin-user](../threat-hunting/detection-rules/new-admin-user.yml)
- [web-upload-executable](../threat-hunting/detection-rules/web-upload-executable.yml)
- [dns-tunneling-high-entropy](dns-tunneling-high-entropy.yml)
- [new-service](new-service.yml)
- [cron-outbound](cron-outbound.yml)
- [impossible-travel](impossible-travel.yml)

## Tuning workflow

1. Run in lab with synthetic events.
2. Measure false positives on normal admin activity.
3. Add context fields (user, host, parent process, change ticket).
4. Document response steps.
