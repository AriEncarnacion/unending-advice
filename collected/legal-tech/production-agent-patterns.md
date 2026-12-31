---
type: Collected Advice
title: Production legal agent verification and eval patterns
description: How leading legal tech production agent systems handle
  verification, citation grounding, long-horizon evals, and context
  distillation.
resource: https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0
tags:
  - legal
  - agents
  - citations
  - evals
  - verification
  - research
status: stable
sources:
  - id: www-harvey-ai-blog-introducing-legal-agent-benchmark-2-0
    resource: https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0
    title: Introducing Legal Agent Benchmark 2.0
    author: team:harvey
    x-ua-published-at: 2026-12-17T17:00:00.000Z
  - id: www-harvey-ai-blog-how-harvey-is-building-reviews-and-verification
    resource: https://www.harvey.ai/blog/how-harvey-is-building-reviews-and-verification
    title: How Harvey is building reviews and verification
    author: team:harvey
    x-ua-published-at: 2026-11-19T18:00:00.000Z
  - id: harvey-biglaw-bench
    resource: https://www.harvey.ai/blog/introducing-biglaw-bench
    title: Introducing BigLaw Bench
    author: team:harvey
    x-ua-published-at: 2024-08-29T18:48:00.000Z
  - id: www-thomsonreuters-com-en-us-posts-innovation-rebuilding-for-the-agent-era-the-n
    resource: https://www.thomsonreuters.com/en-us/posts/innovation/rebuilding-for-the-agent-era-the-next-generation-of-cocounsel-legal/
    title: "Rebuilding for the agent era: the next generation of CoCounsel Legal"
    author: team:thomson-reuters
    x-ua-published-at: 2026-03-10T11:59:26+00:00
  - id: www-thomsonreuters-com-en-us-posts-innovation-why-legal-ai-needs-a-new-standard-
    resource: https://www.thomsonreuters.com/en-us/posts/innovation/why-legal-ai-needs-a-new-standard-inside-thomson-reuters-cocobench/
    title: "Why legal AI needs a new standard: inside Thomson Reuters CoCoBench"
    author: team:thomson-reuters
    x-ua-published-at: 2026-05-04T19:42:38+00:00
  - id: www-thomsonreuters-com-en-us-posts-innovation-when-legal-ai-is-evaluated-like-le
    resource: https://www.thomsonreuters.com/en-us/posts/innovation/when-legal-ai-is-evaluated-like-legal-work-the-results-change/
    title: When legal AI is evaluated like legal work, the results change
    author: team:thomson-reuters
    x-ua-published-at: 2026-08-13T16:07:06+00:00
  - id: legora-com-engineering-building-scalable-evals-infrastructure-for-legal-agents
    resource: https://legora.com/engineering/building-scalable-evals-infrastructure-for-legal-agents
    title: Building scalable evals infrastructure for legal agents
    author: team:legora
    x-ua-published-at: 2026-09-11
  - id: www-hebbia-com-blog-inside-hebbias-deeper-research-agent
    resource: https://www.hebbia.com/blog/inside-hebbias-deeper-research-agent
    title: Inside Hebbia's deeper research agent
    author: team:hebbia
    x-ua-published-at: 2025-07-30
  - id: www-vals-ai-benchmarks-legal-index
    resource: https://www.vals.ai/benchmarks/legal_index
    title: Vals Legal Index
    author: team:vals
x-ua-id: production-agent-patterns
x-ua-entry-kind: collected
x-ua-category: legal-tech
x-ua-author:
  display: Synthesis (Harvey, Thomson Reuters CoCounsel, Legora, Hebbia, Vals
    Legal Index)
x-ua-posted-at: 2024-08-29T18:48:00.000Z
x-ua-posted-at-basis: harvey-biglaw-bench
x-ua-latest-source-at: 2026-12-17T17:00:00.000Z
x-ua-saved-at: 2026-12-25
x-ua-apply-to:
  - code
  - skills
  - plan-files
x-ua-why:
  summary: How leading legal tech production agent systems handle verification,
    citation grounding, long-horizon evals, and context distillation.
  section: Core Takeaway
x-ua-thumbnail:
  resource: /assets/thumbnails/production-agent-patterns.png
  alt: Dithered law books, a pink sealed document with a magnifying glass, a pen,
    and scales of justice.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: harvey-biglaw-bench
    posted-at: 2024-08-29T18:48:00.000Z
    recorded-at: 2026-12-25
    author: Synthesis (Harvey, Thomson Reuters CoCounsel, Legora, Hebbia, Vals Legal
      Index)
    why: How leading legal tech production agent systems handle verification,
      citation grounding, long-horizon evals, and context distillation.
x-ua-synthesis: true
---

# Production legal agent verification and eval patterns

Primary source: [Harvey LAB 2.0](https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0)

## Core Takeaway

Legal agents earn trust by proving the work: verify citations and quotes, show what was read and skipped, grade long-horizon deliverables with lawyer preference, and distill context without dropping the source trail.

## Technical Details / Code

**Harvey**

- *Proof, Not Just Trust* ([link](https://www.harvey.ai/blog/how-harvey-is-building-reviews-and-verification)): automated citation/quote/pin-cite verification via Cite Check; scope transparency such as “Read 212 contracts… couldn't open 3 password-protected files”; stored lawyer-review records.
- LAB 2.0 ([link](https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0)): 100 long-horizon tasks in 4× larger synthetic file systems; generative reward model trained on pairwise preferences from 100+ lawyers; top models produce complete work less than 25% of the time.
- Earlier rubric baseline: [BigLaw Bench](https://www.harvey.ai/blog/introducing-biglaw-bench).

**Thomson Reuters CoCounsel**

- [Rebuilding for the agent era](https://www.thomsonreuters.com/en-us/posts/innovation/rebuilding-for-the-agent-era-the-next-generation-of-cocounsel-legal/): moved from routed skills to a planner over structured Westlaw / Practical Law / KeyCite tools; 76% end-to-end completion on SME-reviewed unconstrained tasks.
- [CoCoBench](https://www.thomsonreuters.com/en-us/posts/innovation/why-legal-ai-needs-a-new-standard-inside-thomson-reuters-cocobench/) grades the deliverable and the citation record together.
- [Eval write-up](https://www.thomsonreuters.com/en-us/posts/innovation/when-legal-ai-is-evaluated-like-legal-work-the-results-change/) separates misattribution from fabrication.

**Legora**

- Full-fidelity sandboxed Eval Worlds driving model/harness selection against the internal long-horizon BAR benchmark. See also the [evals infrastructure write-up](https://legora.com/engineering/building-scalable-evals-infrastructure-for-legal-agents).

**Hebbia** ([Deeper Research Agent](https://www.hebbia.com/blog/inside-hebbias-deeper-research-agent))

- Splits orchestrator, planning, retrieval, distillation, and output agents.
- Custom per-source indexing rather than relying on MCP alone.
- Iterative Source Decomposition ties claims to exact quotes.
- Context distillation reduces context by more than 90%.

**External benchmark**

- [Vals Legal Index](https://www.vals.ai/benchmarks/legal_index), updated Dec 22, 2026: weights practice areas by law-office revenue across Legal Research Bench v2, HLAB-Vals-1.1, and Tax Agent Bench.

## Caveats / Gotchas

A real citation can still be misattributed. Scope notes matter because a clean memo can hide unread files. Rubric scores only partly predict lawyer preference. MCP coverage varies by source; high-stakes retrieval may still need custom indexing. Public leaderboards move; pin the benchmark date when citing a score.

## How to Apply

- **Code:** Verify citations, quotes, and pin cites before a lawyer sees the draft. Persist a review record with sources. Emit a scope note of files read, searched, and skipped.
- **Skills:** Teach research agents to attach every claim to an exact quote and to distinguish fabrication from misattribution.
- **Plan files:** Specify long-horizon evals, citation-record grading, Eval World fidelity, and context-distillation limits before building a legal agent harness.
