---
type: Collected Advice
title: "Colin McDonnell: Database Deslop, 33 rules agents can apply to schemas,
  migrations, and queries"
description: An MIT-licensed rulebook, installable as a SKILL.md, with 33 core
  rules for schema modeling, migration safety, transactions, and query
  performance, plus extension packs that agents load only for the dialect, ORM,
  driver, and host a repo uses.
resource: https://x.com/colinhacks/status/2138983638352187605
tags:
  - skills
  - databases
  - migrations
  - schema-design
  - sql
  - orm
  - rubrics
status: stable
sources:
  - id: x-2138983638352187605
    resource: https://x.com/colinhacks/status/2138983638352187605
    title: Colin McDonnell (@colinhacks) on X
    author: human:colinhacks
    x-ua-post-id: "2138983638352187605"
    x-ua-published-at: 2027-01-01T13:00:14.000Z
    x-ua-author-id: "888220718"
    x-ua-conversation-id: "2138983638352187605"
  - id: x-2139128927067283567
    resource: https://x.com/colinhacks/status/2139128927067283567
    title: "Colin McDonnell (@colinhacks) on X: north-star guidance reply"
    author: human:colinhacks
    x-ua-post-id: "2139128927067283567"
    x-ua-published-at: 2027-01-01T22:37:33.000Z
    x-ua-author-id: "888220718"
    x-ua-conversation-id: "2138983638352187605"
  - id: x-2139214274874720674
    resource: https://x.com/colinhacks/status/2139214274874720674
    title: "Colin McDonnell (@colinhacks) on X: prose vs enforcement reply"
    author: human:colinhacks
    x-ua-post-id: "2139214274874720674"
    x-ua-published-at: 2027-01-02T04:16:42.000Z
    x-ua-author-id: "888220718"
    x-ua-conversation-id: "2138983638352187605"
  - id: dbdeslop-com
    resource: https://dbdeslop.com
    title: Database Deslop
    author: human:colinhacks
x-ua-id: colinhacks-database-deslop-rules
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Colin McDonnell (@colinhacks)
  handle: colinhacks
  x_user_id: "888220718"
  actor: human:colinhacks
x-ua-posted-at: 2027-01-01T13:00:14.000Z
x-ua-posted-at-basis: x-2138983638352187605
x-ua-latest-source-at: 2027-01-02T04:16:42.000Z
x-ua-saved-at: 2027-01-02
x-ua-apply-to:
  - code
  - skills
  - plan-files
x-ua-why:
  summary: Colin argues in replies that it is useful to give agents "north star"
    guidance that current models "only fuzzily encode and are known to regularly
    violate", because so much existing code breaks these practices. He keeps the
    rules prose-y so agents apply them through their own analysis, while his own
    tools enforce them structurally.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/colinhacks-database-deslop-rules.png
  alt: Dithered open card-catalog drawer packed with index cards, a pink binder
    clip on the front cards, and a small key beside it.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2138983638352187605
    posted-at: 2027-01-01T13:00:14.000Z
    recorded-at: 2027-01-02
    author: human:colinhacks
    why: Colin argues in replies that it is useful to give agents "north star"
      guidance that current models "only fuzzily encode and are known to
      regularly violate", because so much existing code breaks these practices.
      He keeps the rules prose-y so agents apply them through their own
      analysis, while his own tools enforce them structurally.
---

# Colin McDonnell: Database Deslop, 33 rules agents can apply to schemas, migrations, and queries

Sources:

- [Colin McDonnell (@colinhacks) on X](https://x.com/colinhacks/status/2138983638352187605) — Jan 1, 2027, introducing the rulebook
- [Database Deslop](https://dbdeslop.com) — the 33 rules, extension packs, and install instructions
- [Reply on north-star guidance](https://x.com/colinhacks/status/2139128927067283567) — Jan 1, 2027
- [Reply on prose vs enforcement](https://x.com/colinhacks/status/2139214274874720674) — Jan 2, 2027

## Why it works

**Models know these rules only loosely.** Replying to someone who doubted the need for it, Colin says it is "useful to have some 'north star' style guidance that modern SOTA models only fuzzily encode and are known to regularly violate (due to the ubiquity of bad code that violates these practices)". He calls it "a rubric".

**Prose for agents, structure for tools.** He likes "keeping this more prose-y and letting agents apply this guidance through their own analysis", while his own tools (Reylo Migrate and `reylo lint`) "enforce all of this structurally". That enforcement work is "a big part of why I had this big list of best practices slowly accumulating."

**Load only what the repo uses.** The site says "Agents load only the packs your repo uses." *Inference, not stated by Colin:* keeping dialect and ORM specifics in separate packs keeps the core rules short and avoids advice for a stack the project doesn't use.

## Core Takeaway

Give agents a short, opinionated database rubric (invariants in SQL, reviewed migration SQL, safe transactions, bounded queries) and let them pull stack-specific packs only when the repo uses that stack.

## Technical Details / Code

Example prompts from the site:

```text
# Review a branch
Audit the schema, migrations, and queries in this branch with database-deslop.

# Full codebase audit
Audit this codebase's database layer with database-deslop.

# Design a schema
Design billing and webhook tables with database-deslop.
```

A sample of the 33 rules:

- **Schema:** enforce invariants in SQL, not in TypeScript or ORM hooks (for example, Drizzle `text({ enum })` only types TS and emits no SQL `CHECK`); keep each fact in one place; choose every `ON DELETE` deliberately; use unambiguous types for time, money, text, JSON, and IDs.
- **Migrations:** read every pending migration's SQL; build indexes, constraints, and column changes without blocking live traffic; change schema only through versioned, immutable migrations; test against production's engine and version.
- **Security:** authorize every id and predicate branch; never let a missing value widen a query; put the tenant in child foreign keys.
- **Transactions:** one transaction per unit of work, chunk bulk writes; serialize set invariants and quotas; keep side effects after the durable write.
- **Queries:** keep indexed columns bare; bound every list and page by keyset; replace N+1 loops.

Extension packs cover dialects (Postgres, MySQL, SQLite/D1/libSQL), ORMs (Prisma, Drizzle, Kysely, Knex, TypeORM, Sequelize, MikroORM, Reylo), drivers, and platforms (Cloudflare, Vercel, Next.js, PgBouncer/Neon).

## Caveats / Gotchas

Colin says he is "not a good person to write" some packs and is open to contributions, so coverage varies by stack. Prose rules guide an agent but don't enforce anything; pair them with linting or migration checks where you can.

## How to Apply

- **Skills:** Install the rulebook as a skill and ask for it by name when reviewing a branch or designing tables.
- **Code:** Move invariants into SQL constraints and check that migrations are versioned and non-blocking.
- **Plan files:** For any schema change, list which rules apply (constraints, `ON DELETE`, migration locking, tenant keys) and how each will be verified.
