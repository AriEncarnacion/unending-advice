---
type: Collected Advice
title: "poteto (via Bren): Push agent judgment into 7 layers of deterministic codebase governance"
description: Replace vague "software factory" wrappers with seven concrete deterministic layers—from types, static analysis, and behavior/mutation testing to runtime invariants and CI—reserving agent judgment only for the tiny sliver no tool can decide.
resource: https://x.com/BrenBuilds/status/2130299058782609603
tags:
  - determinism
  - testing
  - static-analysis
  - agent-harness
  - evals
  - codebase-shape
status: stable
sources:
  - id: x-2130299058782609603
    resource: https://x.com/BrenBuilds/status/2130299058782609603
    title: Bren (@BrenBuilds) on X — applying poteto's list
    author: human:BrenBuilds
    x-ua-post-id: "2130299058782609603"
    x-ua-published-at: 2026-12-08T13:50:49.000Z
    x-ua-author-id: "1997394557034799105"
    x-ua-conversation-id: "2130299058782609603"
  - id: x-2130046873268334977
    resource: https://x.com/poteto/status/2130046873268334977
    title: lauren (@poteto) on X — 7 concrete layers beyond "software factory"
    author: human:poteto
    x-ua-published-at: 2026-12-07T21:08:43.000Z
    x-ua-post-id: "2130046873268334977"
x-ua-id: poteto-determinism-over-software-factory
x-ua-entry-kind: collected
x-ua-category: agent-evals
x-ua-author:
  display: Bren (@BrenBuilds) & lauren (@poteto)
  handle: BrenBuilds
  x_user_id: "1997394557034799105"
  actor: human:BrenBuilds
x-ua-posted-at: 2026-12-08T13:50:49.000Z
x-ua-posted-at-basis: x-2130299058782609603
x-ua-latest-source-at: 2026-12-08T13:50:49.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - hooks
  - skills
  - plan-files
x-ua-why:
  summary: Pushing agent judgment into deterministic codebase checks produces more predictable outcomes, higher token efficiency, and zero vendor lock-in because the codebase governs itself; only the tiny remaining sliver of rules/skills needs agent judgment and evals.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/poteto-determinism-over-software-factory.png
  alt: Dithered blue ink drawing of a sturdy stacked foundation of seven interlocking precision gears with a pink-highlighted brass plumb bob beside a fragile paper windmill.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2130299058782609603
    posted-at: 2026-12-08T13:50:49.000Z
    recorded-at: 2026-12-30
    author: human:BrenBuilds
    why: Pushing agent judgment into deterministic codebase checks produces more predictable outcomes, higher token efficiency, and zero vendor lock-in because the codebase governs itself; only the tiny remaining sliver of rules/skills needs agent judgment and evals.
x-ua-relations:
  - type: see_also
    id: fin-rewrite-test-suite
    path: /agent-evals/fin-rewrite-test-suite.md
    note: Both push test quality into deterministic harnesses and behavior/mutation checks over brittle unit tests
---

# poteto (via Bren): Push agent judgment into 7 layers of deterministic codebase governance

Sources:

- [Bren (@BrenBuilds) on X](https://x.com/BrenBuilds/status/2130299058782609603) — Dec 8, 2026 (reporting 7,400 dead LOC cut and 1,645 unit tests replaced with behavior and safety checks using poteto's list)
- [lauren (@poteto) on X](https://x.com/poteto/status/2130046873268334977) — Dec 7, 2026 (AIE talk checklist)

## Why it works

**Make the codebase govern itself.** "Software factory" has become a vague buzzword, whereas concrete engineering mechanisms move decisions out of probabilistic agent prompts and into deterministic checks. That yields more predictable runs, much better token efficiency (agents don't spend context re-deriving conventions), and zero vendor lock-in because you own the code.

**Delete dead code and brittle unit tests so agents stop copying bad patterns.** Leaving dead code or legacy APIs in the repo guarantees agents will imitate them. Similarly, shifting from brittle unit tests toward behavior, property, and mutation tests verifies real invariants—as Bren demonstrated by cutting 7,400 dead lines and replacing 1,645 unit tests with behavior and safety checks.

**Eval the tiny sliver that stays probabilistic.** Rules, skills, and prompts should handle only what no deterministic tool can decide, and those must be backed by evals so you know they actually improve outcomes.

## The 7-Layer Checklist

1. **Codebase shape (make the right thing easy):** strong type systems making illegal states unrepresentable, deep modules with clear boundaries, AST codemods instead of find-and-replace, deleting dead code and legacy APIs.
2. **Static analysis (before anything runs):** type checking, custom lint rules, formatters, architecture/import-boundary checks, dead-code and unused-export detection.
3. **Testing (behavior on examples):** integration and E2E tests (fewer unit tests), snapshot/golden tests, property-based testing & fuzzing, model-based/differential/contract tests, mutation testing.
4. **Formal methods (all inputs):** TLA+ model checking, Lean/Coq proof assistants, Z3 SMT solvers, design by contract.
5. **Runtime (in production):** runtime assertions/invariants, deterministic simulation testing (FoundationDB/Antithesis style), record & replay, observability, feature flags, canaries.
6. **Feedback loop (usable by agents):** CI gates, hermetic reproducible builds, sandboxes, fast test loops, evals.
7. **Agent judgment (last resort):** rules, skills, prompts, and code review—only for what layers 1–6 cannot decide.

## How to Apply

- **Plan files:** Use the 7 layers as an audit order before writing a new prompt rule—always ask if a type, lint rule, or behavior test can enforce it instead.
- **Code / Hooks:** Pair with [Fin: Rewrite tests from scratch inside an enforced testing harness](/agent-evals/fin-rewrite-test-suite.md) when consolidating legacy test suites.
