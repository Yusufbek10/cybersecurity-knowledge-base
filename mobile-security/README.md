# Mobile Security Starter

Mobile testing requires extra care because apps handle personal accounts, tokens, biometrics, and device data.

## Learning areas

- Android and iOS security models.
- App sandboxing and permissions.
- Secure storage: Keystore/Keychain.
- TLS validation and certificate pinning.
- Authentication tokens and session handling.
- Deep links and exported components.
- Mobile APIs.
- Logging and screenshots.
- Third-party SDKs.

## Safe practice

- Use test accounts and emulators/rooted lab devices only.
- Do not bypass protections on real user devices.
- Do not distribute modified apps.
- Follow mobile bug-bounty rules.

## Tools to learn later

- MobSF for static analysis.
- Frida for authorized dynamic analysis.
- Burp/ZAP for mobile API traffic.
- `adb` for Android lab devices.
- Xcode/simulator tools for iOS in an authorized macOS environment.

## Related

- [API security](../web-security/api-security.md)
- [Authentication checklist](../bug-bounty/checklists/auth-checklist.md)
