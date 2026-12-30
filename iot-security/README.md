# IoT and Embedded Security Starter

IoT devices combine firmware, network services, mobile apps, cloud APIs, and physical safety concerns.

## Common attack surface

- Default credentials.
- Unencrypted services.
- Exposed Telnet/SSH/UPnP.
- Weak web interfaces.
- Insecure APIs.
- Hard-coded keys.
- Unsafe firmware updates.
- Open ports on local networks.
- Cloud account takeover.

## Defensive questions

- Can the device be segmented on a guest/IoT VLAN?
- Are default passwords changed?
- Is firmware updated?
- Are unnecessary cloud features disabled?
- Does the app use MFA?
- Are logs available?

## Lab approach

- Use cheap, supported devices or firmware emulation.
- Isolate the device network.
- Capture traffic with permission.
- Avoid physical modification unless it is your device and legal.
- Do not test medical, automotive, safety-critical, or third-party devices without explicit authorization.

## Related

- [Network enumeration](../enumeration/network-enumeration.md)
- [Hardening baselines](../blue-team/hardening-baselines.md)
