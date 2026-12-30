# Home Lab Guide

## Hardware options

- One computer with 16 GB RAM and virtualization enabled can run a lightweight lab.
- 32 GB RAM improves Windows AD + multiple VMs.
- An old laptop or mini PC can run a separate lab host.
- Cloud VMs are useful but cost money and require careful firewall rules.

## Hypervisors

- [VirtualBox](https://www.virtualbox.org/) — free and beginner-friendly.
- [VMware Workstation Player/Fusion](https://www.vmware.com/products/desktop-hypervisor/workstation-and-fusion).
- [Hyper-V](https://learn.microsoft.com/virtualization/hyper-v-on-windows/).
- Proxmox for a dedicated server.

## Suggested first lab

1. Kali or Ubuntu attacker VM.
2. Ubuntu server running a vulnerable web app in Docker.
3. Optional Windows client.
4. Host-only network.
5. Snapshot before experiments.

## Network modes

- **NAT:** VM accesses internet through host; not directly reachable from LAN.
- **Host-only:** VMs communicate with host and each other; good for isolated labs.
- **Bridged:** VM appears on your physical LAN; avoid for vulnerable apps.

## Good lab habits

- Document IP addresses and credentials in a local encrypted note.
- Use unique lab passwords.
- Keep management services bound to the lab interface.
- Snapshot before risky changes.
- Keep one clean “golden” snapshot.

## Blue-team extension

Add a second VM running Wazuh, Sigma, or simple log collection to practice detection.
