# OT/ICS Security Basics (Defensive)

Operational technology (OT) controls physical processes. Safety dominates security decisions. Never test production control systems without specialized authorization and safety review.

## Purdue-inspired layers (simplified)

| Level | Assets | Security focus |
|---|---|---|
| 0 | Sensors/actuators | Physical safety, device integrity |
| 1 | PLCs/controllers | Deterministic control, restricted access |
| 2 | SCADA/HMI | Operator workstations, least privilege |
| 3 | Operations DMZ/jump hosts | Brokered access, logging |
| 4/5 | IT/enterprise | Segmentation from OT |

## Core defenses

- Network segmentation and conduits.
- Allowlisted remote access via jump host + MFA.
- Offline backups of PLC/HMI configs.
- Asset inventory and firmware patching windows.
- Passive network monitoring (active scanning can disrupt fragile devices).
- Safety instrumented systems independent of IT networks.

## Lab-safe learning

- Tabletop exercises and network diagrams.
- Simulator/concepts only; no production interaction.
- Read NIST SP 800-82 and ISA/IEC 62443 overviews.
