# Terraform/IaC Scan Lab

Write a tiny lab.tf for a private bucket/VM, scan with Checkov/Trivy conceptually.

## Tasks

1. Write minimal IaC. 2. Run `checkov -d .` or `trivy config .` if installed. 3. Fix findings (encryption, logging, public access). Never apply to public cloud without budget/scope control.
