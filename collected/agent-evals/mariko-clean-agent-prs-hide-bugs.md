---
type: Collected Advice
title: "Mariko: Clean agent PRs are harder to review, not easier"
description: "A staff engineer's experience, relayed by Mariko: once coding
  agents stopped writing messy code, reviewers skim polished, green PRs and miss
  concurrency and state bugs, comments get pasted back to the agent, and git
  blame no longer points to someone who understands the change."
resource: https://x.com/Mariko9902/status/2139000642647806191
tags:
  - code-review
  - coding-agents
  - review-fatigue
  - decision-records
  - git-blame
status: stable
sources:
  - id: x-2139000642647806191
    resource: https://x.com/Mariko9902/status/2139000642647806191
    title: Mariko (@Mariko9902) on X
    author: human:Mariko9902
    x-ua-post-id: "2139000642647806191"
    x-ua-published-at: 2027-01-01T14:07:48.000Z
    x-ua-author-id: "1838514970306449408"
    x-ua-conversation-id: "2139000642647806191"
  - id: x-2139247666387378419
    resource: https://x.com/Mariko9902/status/2139247666387378419
    title: "Mariko (@Mariko9902) on X: decision records reply"
    author: human:Mariko9902
    x-ua-post-id: "2139247666387378419"
    x-ua-published-at: 2027-01-02T06:29:23.000Z
    x-ua-author-id: "1838514970306449408"
    x-ua-conversation-id: "2139000642647806191"
  - id: x-2139242498178634211
    resource: https://x.com/Mariko9902/status/2139242498178634211
    title: "Mariko (@Mariko9902) on X: boundaries, contracts, and tests reply"
    author: human:Mariko9902
    x-ua-post-id: "2139242498178634211"
    x-ua-published-at: 2027-01-02T06:08:51.000Z
    x-ua-author-id: "1838514970306449408"
    x-ua-conversation-id: "2139000642647806191"
  - id: x-2139243842213929383
    resource: https://x.com/Mariko9902/status/2139243842213929383
    title: "Mariko (@Mariko9902) on X: context-switching reply"
    author: human:Mariko9902
    x-ua-post-id: "2139243842213929383"
    x-ua-published-at: 2027-01-02T06:14:11.000Z
    x-ua-author-id: "1838514970306449408"
    x-ua-conversation-id: "2139000642647806191"
x-ua-id: mariko-clean-agent-prs-hide-bugs
x-ua-entry-kind: collected
x-ua-category: agent-evals
x-ua-author:
  display: Mariko (@Mariko9902)
  handle: Mariko9902
  x_user_id: "1838514970306449408"
  actor: human:Mariko9902
x-ua-posted-at: 2027-01-01T14:07:48.000Z
x-ua-posted-at-basis: x-2139000642647806191
x-ua-latest-source-at: 2027-01-02T06:29:23.000Z
x-ua-saved-at: 2027-01-02
x-ua-apply-to:
  - hooks
  - plan-files
x-ua-why:
  summary: Mariko's point is that a messy diff puts a reviewer on guard, while a
    clean, well-typed, green PR makes their eyes glaze over, so subtle
    concurrency or state bugs slip through. In replies she says the fix is to
    commit short decision records and "why" notes next to the code and to focus
    review on boundaries, contracts, and tests.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/mariko-clean-agent-prs-hide-bugs.png
  alt: Dithered stack of clean white tiles with a magnifying loupe showing a thin
    pink crack on the top tile.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2139000642647806191
    posted-at: 2027-01-01T14:07:48.000Z
    recorded-at: 2027-01-02
    author: human:Mariko9902
    why: Mariko's point is that a messy diff puts a reviewer on guard, while a
      clean, well-typed, green PR makes their eyes glaze over, so subtle
      concurrency or state bugs slip through. In replies she says the fix is to
      commit short decision records and "why" notes next to the code and to
      focus review on boundaries, contracts, and tests.
x-ua-relations:
  - type: see_also
    id: mattpocock-decision-reviews-and-agent-board
    path: /agent-evals/mattpocock-decision-reviews-and-agent-board.md
    note: "Another author's answer: make decisions, not code, the unit of review"
---

# Mariko: Clean agent PRs are harder to review, not easier

Sources:

- [Mariko (@Mariko9902) on X](https://x.com/Mariko9902/status/2139000642647806191) — Jan 1, 2027, relaying a staff engineer friend
- [Reply on decision records](https://x.com/Mariko9902/status/2139247666387378419) — Jan 2, 2027
- [Reply on boundaries, contracts, and tests](https://x.com/Mariko9902/status/2139242498178634211) — Jan 2, 2027
- [Reply on context-switching](https://x.com/Mariko9902/status/2139243842213929383) — Jan 2, 2027

## Why it works

**Clean code lowers the reviewer's guard.** Her friend, "basically a full-time PR reviewer", says review got harder "once Claude Code and Codex stopped writing bad code". With a messy diff "your guard goes up automatically". With a huge PR that lands "completely clean, well-typed, and green in CI, your eyes glaze over and you skim right past a subtle concurrency or state bug."

**Nobody else holds the mental model.** "Half the time the author barely read it, so you're the only one actually trying to understand the change." Review comments get pasted back into the agent and come back as "another spotless rewrite" minutes later, until "you click approve just to stop the notifications." `git blame` "just tells you who ran the prompt". At 2am even the author has to ask Claude to explain their own commit. Her summary: "The code ships as legacy code on day one, just with nicer docstrings."

**Write down the why, and review the edges.** In replies she names the fix: "start committing short decision records and 'why' notes next to the code, or every PR becomes a permanent black box two months later." She agrees with focusing "on the boundaries, contracts, and tests, and let automated checks deal with the lines inside." Running "five agent streams in parallel guarantees rubber-stamping by 3pm", because switching context hurts review quality.

## Core Takeaway

Polish is not evidence of correctness. When agents write clean code, the reviewer may be the only person who understands the change. Keep the reasoning next to the code in short decision records, and spend human review on boundaries, contracts, and tests.

## Technical Details / Code

Failure modes from the post:

| Symptom | What goes wrong |
| --- | --- |
| Huge, clean, green PR | Reviewer skims and misses concurrency or state bugs |
| Author barely read the diff | Reviewer is the only one building a mental model |
| Comment pasted back to the agent | Review turns into "prompt engineering through a middleman" |
| `git blame` | Names who ran the prompt, not who understands the code |

## Caveats / Gotchas

This is one staff engineer's experience, passed on secondhand, not a measured study. Mariko also notes that applying review suggestions through an agent "works best for local fixes" and breaks down on state or design bugs, where the agent "patches the symptom instead of the root cause."

## How to Apply

- **Hooks:** Require a short decision or "why" note in agent-written PRs, and flag large diffs that touch concurrency or shared state for a slower, focused review.
- **Plan files:** State the boundaries, contracts, and tests a change must respect, so review can check those instead of every line. Limit how many parallel agent streams one reviewer takes on.
