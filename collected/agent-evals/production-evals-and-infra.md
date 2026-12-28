---
entry_kind: collected
id: production-evals-and-infra
title: "Production agent evals and infrastructure"
category: agent-evals
tags: [evals, agents, pass-k, sandboxes, playwright, graders]
author: "Synthesis (Anthropic, Legora/Modal, OpenAI)"
source_url: "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents"
date_saved: "2026-12-25"
summary: "Production agent eval patterns: outcome grading over transcripts, pass^k consistency tracking, thousand-scale full-app sandboxed evals, and separated Playwright graders."
apply_to: [code, skills, hooks, plan-files]
---

# Production agent evals and infrastructure

Primary source: [Anthropic, Demystifying evals for AI agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)

## Core Takeaway

Grade the final environment state, not the transcript. Track consistency with `pass^k`. Run full-app sandboxed trials at thousand scale. Keep the UI generator separate from a calibrated Playwright evaluator.

## Technical Details / Code

**Anthropic — Demystifying evals for AI agents** ([link](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)):

- Grade final environment state (outcomes) rather than traces.
- Layer code, model, and human graders.
- Split capability suites from regression suites.
- Track `pass^k`: a 75% per-trial success rate drops to about 42% across 3 trials (`0.75³ ≈ 0.42`).
- Prefer grading what the agent produced over requiring a specific tool-call path.
- Isolate trials from shared state.

**Legora & Modal:**

- [Building scalable evals infrastructure for legal agents](https://legora.com/engineering/building-scalable-evals-infrastructure-for-legal-agents)
- [How Legora runs thousand-scale parallel agent evals on Modal sandboxes](https://modal.com/blog/how-legora-runs-thousand-scale-parallel-agent-evals-on-modal-sandboxes)
- About 2,000 parallel trials per experiment (100 cases × 4 harness variants × 5 trials).
- Boot the full app at a pinned commit in Modal VM sandboxes restored from an “Eval World” snapshot.
- Orchestrate with Temporal.
- Wrap the platform in a CLI/skill so agents hill-climb the harness themselves.

**Anthropic long-running app harness:**

- [Harness design for long-running apps](https://www.anthropic.com/research/harness-design-long-running-apps)
- [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)
- Split the UI generator from a few-shot calibrated Playwright evaluator grading design quality, craft, and functionality.

**Infra note:** OpenAI’s trace-grading docs ([link](https://developers.openai.com/api/docs/guides/trace-grading)) note the Evals dashboard grading workflow shut down Nov 30, 2026.

## Caveats / Gotchas

`pass@k` and `pass^k` answer different product questions: one success vs every trial succeeding. Transcript grading is useful for debugging and should not be the primary score. Shared sandbox state inflates or correlates failures. A generator grading its own UI is lenient; keep the evaluator separate and skeptical. Dashboard shutdowns mean eval records need to live in your own store.

## How to Apply

- **Code:** Write graders against outcomes (DB rows, files, DOM state). Record `pass^k` across repeated trials.
- **Skills:** Give agents a CLI that can launch evals, read results, and hill-climb a metric under a budget.
- **Hooks:** Fail CI when a regression suite drops, not only when a capability suite is flat.
- **Plan files:** Specify outcome graders, trial counts, sandbox fidelity, and a separate Playwright evaluator before building the agent harness.
