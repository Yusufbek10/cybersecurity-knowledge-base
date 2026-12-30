# Operating Systems

An operating system (OS) manages hardware, processes, users, files, networking, and security boundaries.

## Core responsibilities

- Process scheduling.
- Memory management.
- Filesystem access.
- Device drivers.
- User/account management.
- Networking stack.
- Security enforcement.

## Processes and threads

- **Process:** running program with its own memory space.
- **Thread:** execution unit inside a process; threads share process memory.
- **Daemon/service:** background process.

Security relevance: malware as processes, privilege escalation, service accounts, process injection concepts for defenders.

Inspect processes:

```bash
ps aux
top
```

Windows:

```powershell
Get-Process
taskmgr
```

## Users, groups, and privileges

- Linux: UID/GID, permissions, `sudo`.
- Windows: SIDs, groups, UAC, ACLs.

Security relevance: least privilege, privilege escalation, service account hardening.

Links: [`../linux/users-groups.md`](../linux/users-groups.md), [`../windows/active-directory.md`](../windows/active-directory.md).

## Filesystems

Concepts:

- Paths, inodes/metadata, symlinks, permissions.
- Journaling.
- Mounts.

Security relevance: path traversal, safe file handling, backup/encryption.

## Virtual memory and isolation

Each process gets a virtual address space. The OS/kernel enforces isolation between processes and kernel.

Security relevance: sandboxing, containers, memory safety, kernel vulnerabilities.

## System calls and APIs

Programs ask the OS to open files, create sockets, fork processes, etc. through system calls/APIs.

Security relevance: malware/API monitoring, EDR telemetry, sandbox behavior analysis.

## Boot process

High level:

```text
Firmware (UEFI/BIOS) → Bootloader → Kernel → Init/Systemd → Services → Login
```

Security relevance: secure boot, disk encryption, persistence locations.

## Containers vs VMs

- **VM:** virtual hardware with separate guest OS.
- **Container:** isolated user space sharing host kernel.

Security relevance: container escape risk, kernel sharing, namespace/cgroup isolation.

## Logs

Linux: `journalctl`, `/var/log`.
Windows: Event Viewer.

Security relevance: incident detection and forensics.

Link: [`../blue-team/log-sources.md`](../blue-team/log-sources.md).
