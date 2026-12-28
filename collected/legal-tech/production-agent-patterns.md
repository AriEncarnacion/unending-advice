---
entry_kind: collected
id: production-agent-patterns
title: "Production legal agent verification and eval patterns"
category: legal-tech
tags: [legal, agents, citations, evals, verification, research]
author: "Synthesis (Harvey, Thomson Reuters CoCounsel, Legora, Hebbia, Vals Legal Index)"
source_url: "https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0"
date_saved: "2026-12-25"
summary: "How leading legal tech production agent systems handle verification, citation grounding, long-horizon evals, and context distillation."
apply_to: [code, skills, plan-files]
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
