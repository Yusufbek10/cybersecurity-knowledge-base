# Artificial Intelligence and Machine Learning Basics

AI/ML helps security teams automate analysis but also creates new risks.

## Core concepts

- **Data:** examples used for training/testing.
- **Model:** mathematical function learned from data.
- **Training:** fitting parameters to data.
- **Inference:** using the model to predict.
- **Feature:** measurable input property.
- **Label:** target output in supervised learning.

## Common tasks

- Classification: spam/not spam, malicious/benign.
- Regression: predict a number.
- Clustering: group similar events.
- Anomaly detection: unusual behavior.

## Data quality matters

Bad data produces bad models. Watch for:

- Label errors.
- Data leakage.
- Distribution shift.
- Biased samples.
- Poisoned training data.

## Security uses

- Phishing detection.
- Malware classification.
- Log anomaly detection.
- Alert triage assistance.
- Code vulnerability suggestions.

Humans must validate outputs, especially for incident response.

## AI security risks

- Prompt injection in LLM apps.
- Sensitive data leakage.
- Unsafe tool/plugin execution.
- Model theft and inversion.
- Data poisoning.
- Overreliance on generated code.

## Privacy

- Minimize personal data.
- Redact secrets before sending to external models.
- Understand retention policies.
- Prefer local models for sensitive security data.

## Practice

1. Train a tiny classifier on a public dataset.
2. Evaluate precision/recall.
3. Discuss false positives/negatives.
4. Write how a SOC might use and audit the model.
