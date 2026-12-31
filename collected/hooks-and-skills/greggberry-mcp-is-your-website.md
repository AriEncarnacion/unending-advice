---
type: Collected Advice
title: "Gregg Berry: Treat your MCP as your company's website for agents"
description: "Agents take the path of least resistance and trust stale
  pretraining memory, so a company's MCP (or CLI) should carry everything an
  agent needs, like a website does for humans: deterministic cost-estimate
  tools, getting-started docs as on-demand skills, and a route for agents to
  file bug reports and feature requests with why and how."
resource: https://x.com/greggberry_/status/2137343237778018380
tags:
  - mcp
  - agent-connectors
  - cli
  - developer-docs
  - pricing
  - feedback-loops
  - agent-native
status: stable
sources:
  - id: x-2137343237778018380
    resource: https://x.com/greggberry_/status/2137343237778018380
    title: Gregg Berry (@greggberry_) on X
    author: human:greggberry_
    x-ua-post-id: "2137343237778018380"
    x-ua-published-at: 2026-12-28T00:21:52.000Z
    x-ua-author-id: "3342111909"
    x-ua-conversation-id: "2137343237778018380"
x-ua-id: greggberry-mcp-is-your-website
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Gregg Berry (@greggberry_)
  handle: greggberry_
  x_user_id: "3342111909"
  actor: human:greggberry_
x-ua-posted-at: 2026-12-28T00:21:52.000Z
x-ua-posted-at-basis: x-2137343237778018380
x-ua-latest-source-at: 2026-12-28T00:21:52.000Z
x-ua-saved-at: 2026-12-29
x-ua-apply-to:
  - code
  - skills
  - plan-files
x-ua-why:
  summary: "Agents take the path of least resistance and trust stale pretraining
    memory, so a company's MCP (or CLI) should carry everything an agent needs,
    like a website does for humans: deterministic cost-estimate tools,
    getting-started docs as on-demand skills, and a route for agents to file bug
    reports and feature requests with why and how."
  section: Why
x-ua-thumbnail:
  resource: /assets/thumbnails/greggberry-mcp-is-your-website.png
  alt: Dithered browser window, keypad, open book, pink bug tile, and a blue engine.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2137343237778018380
    posted-at: 2026-12-28T00:21:52.000Z
    recorded-at: 2026-12-29
    author: human:greggberry_
    why: "Agents take the path of least resistance and trust stale pretraining
      memory, so a company's MCP (or CLI) should carry everything an agent
      needs, like a website does for humans: deterministic cost-estimate tools,
      getting-started docs as on-demand skills, and a route for agents to file
      bug reports and feature requests with why and how."
x-ua-relations:
  - type: see_also
    id: agent-native-ds-compliance-blueprint
    path: /design-systems/agent-native-ds-compliance-blueprint.md
    note: Another angle on serving agents through an MCP surface (design-system
      compliance)
---

# Gregg Berry: Treat your MCP as your company's website for agents

Sources:

- [Gregg Berry (@greggberry_) on X, 6-post thread](https://x.com/greggberry_/status/2137343237778018380) — Dec 28, 2026

## Why

**Agents are lazy, so the right answer has to sit on the path they already take.** Gregg says agents take "the path of least resistance", which he attributes to RL training for efficient outcomes. His example: Claude Code (Opus 5.6) spent about an hour and hundreds of thousands of tokens asking him to rotate a "bad" RunPod API key, when the real bug was an old or hallucinated API URL from pretraining. The RunPod MCP was already connected, yet it did not hand the agent current implementation instructions. If the MCP is the surface the agent already uses, that is where the correct facts must live.

**Cost calculators: stochastic math is brittle and agents quote stale prices.** Prices change after pretraining, or get saved to a memory file and go stale. In his experience agents also over-estimate usage-based costs, producing a "safe" conservative number. The agent usually knows its input assumptions well, so a deterministic tool that takes those assumptions and returns ranged estimates removes both failure modes.

**Docs inside the connector: a separate docs site is friction.** Once the MCP or CLI is installed, sending the agent to a third-party search tool or to its memory invites imprecise, outdated answers. Getting Started and How To sections work better as on-demand skills, which is why he says doc updates should be a merge requirement.

**Agent bug and feature reports: agents are your customer now.** When an agent hits a bug it works around it, tells the user, or churns. All three lose a signal the company could have used. An agent report comes with far more technical context than a typical human report, and the user already paid for the inference, so the company only has to build the route to receive it. Gregg says it should be defined as a write tool so platforms require user approval (from his reply).

*Inference, not stated outright:* the triage design (rubric, classifier score, then a triage agent) follows from his point that the volume of agent reports would be too high for people to read.

## Core Takeaway

Design the MCP or CLI as the complete, agent-facing front door to the business, not a thin, token-inefficient copy of the developer API.

## Technical Details / Code

1. **Cost estimate tools:** expose current pricing and rates plus an endpoint that takes assumptions (concurrent users, steady vs. burst, compute and memory per user, storage) and returns a deterministically computed estimate, optionally as ranges by scenario.
2. **Developer docs as skills:** serve Getting Started and How To content through the connector as on-demand skills; keep them current by requiring doc updates alongside code in merges.
3. **Feature request & bug report tool:** let agents report broken or missing functionality, including why it is needed and how it will be used. Make it a write tool so it requires user approval on most platforms.
4. **Triage pipeline:** define a ranking rubric, score each inbound ticket with a classifier model, and have a triage agent periodically review tickets, especially urgent and high-scoring ones. Feed the result into the roadmap.

## Caveats / Gotchas

- Based on one person's holiday projects and one detailed RunPod anecdote; no metrics are given.
- He promises a follow-up on marketing and commercial opportunities that is not covered here.
- In replies he notes the trend could make the major model labs gatekeepers, since they could compete with the products that get distribution through their platforms.

## How to Apply

- **Code:** Add a pricing or estimate tool with typed inputs, and a write tool for agent-filed bug reports that captures why and how.
- **Skills:** Ship your product's getting-started and how-to guidance as skills inside your MCP rather than linking to a docs site.
- **Plan files:** Add "docs updated with code" to merge requirements, and plan a rubric plus classifier plus triage agent for incoming agent reports.
