# Purple Team Exercises

Purple team = red + blue learning together in a lab. The goal is detection and response improvement, not damage.

## Exercise format

1. Choose a technique at a conceptual level (e.g., “new scheduled task persistence”).
2. Blue team predicts logs/detections.
3. Red/lab operator performs the benign lab equivalent (create a test scheduled task with a canary name).
4. Blue team hunts and timelines.
5. Compare detections, tune rules, repeat.

## Scenarios

| Scenario | Lab-safe action | Blue hunt |
|---|---|---|
| New service | Create test service in VM | 7045 + service inventory diff |
| New admin user | Create lab user in VM | 4720/4732 |
| Suspicious PowerShell | Run harmless encoded echo in lab | 4104 + process tree |
| SSH brute force | Synthetic logs | Failed→success correlation |
| Web upload abuse | Upload canary text file in DVWA | Web logs + new file artifacts |

## Rules

- Written lab scope, snapshots, canary names.
- No real persistence, no external callbacks.
- Debrief and document detections.

## Detection scorecard template

| Technique | Logs available? | Detected? | Time to detect | False positives | Tuning action |
|---|---|---|---|---|---|
