# Digital Forensics and Incident Response (DFIR)

Defensive investigation of labs and authorized incidents. Preserve evidence, work from copies, and document timelines.

## Lessons

- [01-linux-artifacts.md](01-linux-artifacts.md)
- [02-windows-artifacts.md](02-windows-artifacts.md)
- [03-timeline-and-chain.md](03-timeline-and-chain.md)
- [04-pcap-analysis.md](04-pcap-analysis.md)
- [05-memory-and-disk-concepts.md](05-memory-and-disk-concepts.md)
- [06-ir-playbooks.md](06-ir-playbooks.md)

## Principles

- Work on images/copies, never originals.
- Hash evidence (SHA-256) and record chain of custody.
- Note timezone for every timestamp.
- Separate facts from hypotheses.
- Coordinate with legal/privacy when real incidents involve people.

## Tools to learn (official/lab)

- Wireshark/tcpdump, Sysinternals (Autoruns, Process Explorer), Volatility (memory concepts), Autopsy/Sleuth Kit (disk concepts), Velociraptor/Wazuh for endpoint visibility in labs.
