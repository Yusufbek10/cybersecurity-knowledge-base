# Data Structures

Data structures organize data so programs can store and access it efficiently and correctly.

## Arrays and lists

Ordered collections. Lists are flexible; arrays are fixed in many languages.

Use for: logs, queues of tasks, ordered results.

## Sets

Unique elements, fast membership tests.

Use for: seen hosts, unique IOCs, allowlists.

## Dictionaries/maps

Key-value lookup.

Use for: configuration, inventories, parsed JSON objects.

## Stacks

Last-in, first-out. Used in parsing, undo, call stacks.

Security relevance: parser errors, stack overflow concepts.

## Queues

First-in, first-out. Used in job systems and network buffers.

Security relevance: rate limiting, async processing, race conditions.

## Trees

Hierarchical data.

Examples:

- Filesystem directories.
- DOM trees.
- Certificate chains.
- Decision trees.

## Graphs

Nodes and edges.

Examples:

- Networks.
- Identity relationships in Active Directory.
- Website link graphs.
- Dependency graphs.

Security relevance: attack-path mapping, blast radius, reachability.

## Hash tables

Fast key lookup by hashing keys to buckets.

Security relevance: password storage uses cryptographic hashing differently; do not confuse hash tables with password hashes.

## Choosing a structure

| Need | Structure |
|---|---|
| Ordered sequence | List/array |
| Unique membership | Set |
| Key lookup | Dict/map |
| LIFO | Stack |
| FIFO tasks | Queue |
| Hierarchy | Tree |
| Relationships | Graph |

## Lab

Implement a host inventory in Python using a dict for hosts and a set for open ports per host.
