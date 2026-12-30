# Threat Intelligence Resources

Threat intelligence turns data about adversaries, malware, infrastructure, and tactics into defensive decisions.

## Frameworks

- [MITRE ATT&CK](https://attack.mitre.org/) — tactics, techniques, and procedures.
- [MITRE D3FEND](https://d3fend.mitre.org/) — defensive countermeasures.
- [Diamond Model](https://www.threat-intelligence.eu/models/diamond-model) — adversary/capability/infrastructure/victim relationships.
- [Cyber Kill Chain](https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html) — intrusion stages.

## Feeds and portals

- [CISA Advisories](https://www.cisa.gov/news-events/cybersecurity-advisories)
- [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog)
- [SANS Internet Storm Center](https://isc.sans.edu/)
- [GreyNoise](https://www.greynoise.io/)
- [Abuse.ch](https://abuse.ch/) — malware/botnet indicators.
- [MISP Project](https://www.misp-project.org/)
- [ThreatFox](https://threatfox.abuse.ch/)
- [URLhaus](https://urlhaus.abuse.ch/)

## Intelligence types

- **Strategic:** trends, geopolitics, risk to the business.
- **Operational:** campaigns, TTPs, threat groups.
- **Tactical:** IOCs such as hashes, IPs, domains.
- **Technical:** malware behavior and detection logic.

## Using intelligence safely

- Do not block every IOC without context; false positives happen.
- Correlate IOCs with your logs.
- Map detections to ATT&CK.
- Share indicators through trusted communities.
- Keep intelligence actionable: patch, block, detect, or monitor.

## Related

- [Detection engineering](../blue-team/detection-engineering.md)
- [Log sources](../blue-team/log-sources.md)
