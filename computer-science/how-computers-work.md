# How Computers Work

## From bits to programs

Computers store information as bits. Bits form bytes, numbers, text, images, and instructions.

- **Bit:** 0 or 1.
- **Byte:** 8 bits.
- **Encoding:** Rules for representing data, such as UTF-8 for text.

## CPU

The CPU executes instructions. Key concepts:

- **Fetch:** get an instruction.
- **Decode:** interpret it.
- **Execute:** perform the operation.
- **Registers:** tiny fast storage inside CPU.
- **Cache:** fast memory near CPU.

Security relevance: performance, side channels, malware execution, and why resource exhaustion matters.

## Memory

- **RAM:** fast volatile working memory.
- **Cache:** smaller/faster memory hierarchy.
- **Virtual memory:** OS maps process memory to physical memory/swap.

Security relevance: memory safety bugs, process isolation, dumping credentials, sandboxing.

## Storage

- HDD/SSD store persistent data.
- Filesystems organize files, permissions, metadata.
- RAID/backup are not the same: RAID protects availability, backups protect recovery.

Security relevance: encryption, deletion, forensic artifacts, ransomware recovery.

## Input/output and buses

Devices communicate through buses, drivers, files, sockets, and APIs.

Security relevance: drivers are privileged code; device interfaces expand attack surface.

## Binary and hex

Hex is a compact way to read bytes:

- `0x00` = 00000000.
- `0xFF` = 11111111.
- `0x41` = ASCII `A`.

Security relevance: packet dumps, encoded payloads, file headers, memory inspection.

## Boolean logic

Computers use AND/OR/NOT gates. Programming uses boolean expressions for decisions and security checks.

Lab: convert small numbers between binary, decimal, and hex.

## Practice projects

1. Inspect file sizes and types with `file`/`xxd` on Linux.
2. Check CPU/RAM/storage in Task Manager/System Monitor.
3. Explain what happens when a program starts.
