# Databases and SQL

Databases store structured data. SQL is the standard language for relational databases.

## Relational model

- Tables with rows and columns.
- Primary keys uniquely identify rows.
- Foreign keys link tables.
- Constraints enforce data rules.

## SQL basics

```sql
SELECT name, price FROM products WHERE price < 100 ORDER BY name;
INSERT INTO products(name, price) VALUES ('Example', 9.99);
UPDATE products SET price = 12.99 WHERE id = 1;
DELETE FROM products WHERE id = 1;
```

## Joins

Combine related tables using keys.

## Indexes

Indexesspeed lookups but add storage/update cost.

## Transactions

ACID: Atomicity, Consistency, Isolation, Durability.

Security relevance: race conditions, double-spending, inconsistent authorization checks.

## Database security

- Parameterized queries.
- Least-privilege accounts.
- Network restrictions.
- Encryption in transit/at rest.
- Auditing.
- Backups.
- Patch management.

Link: [`../web-security/vulnerabilities/sql-injection.md`](../web-security/vulnerabilities/sql-injection.md), [`../tools/sqlmap/defense-and-reporting.md`](../tools/sqlmap/defense-and-reporting.md).

## NoSQL

Document/key-value databases use flexible schemas. Security still requires authentication, authorization, validation, and safe query construction.

## Lab

1. Create a local SQLite database.
2. Create users/products tables.
3. Insert/select/update/delete rows.
4. Write a parameterized query in Python.
5. Compare string-concatenated queries conceptually and explain why parameters are safer.
