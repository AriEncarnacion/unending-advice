---
type: Collected Advice
title: "Matt Pocock: Review decisions instead of code, and tune the compaction window"
description: "Seven experiments from Matt Pocock's leave: decision reviews
  replace blocking code review, a 300K autocompaction window on Opus 5.6,
  spec-driven development backed by property tests, and a self-hosted board
  where agents and people share threads."
resource: https://x.com/mattpocockuk/status/2138921198729719829
tags:
  - code-review
  - decision-records
  - context-compaction
  - spec-driven-development
  - property-testing
  - multi-agent
  - skills
status: stable
sources:
  - id: x-2138921198729719829
    resource: https://x.com/mattpocockuk/status/2138921198729719829
    title: "Matt Pocock (@mattpocockuk) on X: 7 things from pat leave"
    author: human:mattpocockuk
    x-ua-post-id: "2138921198729719829"
    x-ua-published-at: 2027-01-01T08:52:07.000Z
    x-ua-author-id: "346640777"
    x-ua-conversation-id: "2138921198729719829"
  - id: github-com-mattpocock-skills-pull-1622
    resource: https://github.com/mattpocock/skills/pull/1622
    title: Decisions as a unit across the skills (trial)
    author: human:mattpocock
    x-ua-published-at: 2026-12-17T10:25:28Z
  - id: github-com-mattpocock-cookout
    resource: https://github.com/mattpocock/cookout
    title: mattpocock/cookout
    author: human:mattpocock
x-ua-id: mattpocock-decision-reviews-and-agent-board
x-ua-entry-kind: collected
x-ua-category: agent-evals
x-ua-author:
  display: Matt Pocock (@mattpocockuk)
  handle: mattpocockuk
  x_user_id: "346640777"
  actor: human:mattpocockuk
x-ua-posted-at: 2027-01-01T08:52:07.000Z
x-ua-posted-at-basis: x-2138921198729719829
x-ua-latest-source-at: 2027-01-01T08:52:07.000Z
x-ua-saved-at: 2027-01-02
x-ua-apply-to:
  - skills
  - hooks
  - plan-files
x-ua-why:
  summary: "Matt says decision reviews make decisions, not code, the unit of
    review. Inference from his PR: when agents write most of the code, the calls
    a reviewer can actually own are the choices visible outside a module, so
    those get recorded and reviewed while everything behind the interface is
    left to automated checks. He ran a long experiment before settling on 300K
    as his autocompaction window, and layers property tests on specs because
    specs drift."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/mattpocock-decision-reviews-and-agent-board.png
  alt: Dithered cork pinboard with rows of index cards and one pink card, a rubber
    stamp and an hourglass in front.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2138921198729719829
    posted-at: 2027-01-01T08:52:07.000Z
    recorded-at: 2027-01-02
    author: human:mattpocockuk
    why: "Matt says decision reviews make decisions, not code, the unit of review.
      Inference from his PR: when agents write most of the code, the calls a
      reviewer can actually own are the choices visible outside a module, so
      those get recorded and reviewed while everything behind the interface is
      left to automated checks. He ran a long experiment before settling on 300K
      as his autocompaction window, and layers property tests on specs because
      specs drift."
x-ua-relations:
  - type: see_also
    id: mariko-clean-agent-prs-hide-bugs
    path: /agent-evals/mariko-clean-agent-prs-hide-bugs.md
    note: Another author on why line-by-line review breaks down once agents write
      clean code
---

# Matt Pocock: Review decisions instead of code, and tune the compaction window

Sources:

- [Matt Pocock (@mattpocockuk) on X](https://x.com/mattpocockuk/status/2138921198729719829) — Jan 1, 2027, "7 things I messed about while I was away on pat leave"
- [mattpocock/skills PR #1622](https://github.com/mattpocock/skills/pull/1622) — Dec 17, 2026, "Decisions as a unit across the skills (trial)", still an open draft
- [mattpocock/cookout](https://github.com/mattpocock/cookout) — the self-hosted agent board

## Why it works

**Make decisions, not code, the unit of review.** Matt "trialled replacing all blocking code review with decision reviews", which he says "makes decisions, not code, the unit of review". He is "loving it so far but needs tuning". The PR spells out the bar: a decision is "a choice between real alternatives that's visible from outside a module" (the user's view, behaviour, data shape, module shape, API design, public interfaces, dependencies). "Everything behind the interface, style included" is left to retro. *Inference, not stated by Matt:* when agents produce most of the diff, reviewing every line doesn't scale, but the handful of choices that are hard to undo still need a human. Each record names the rejected alternatives, whether the door is one-way or two-way, and the blast radius, so a reviewer can judge the risk without rereading the code.

**Find the compaction window by experiment.** He "ran a huge long-running experiment to find an autocompaction window I was happy with. 300K on Opus 5.6 seems great." *Inference:* the right window depends on the model, so he measured one instead of keeping the default.

**Specs drift, so test them.** On formal verification (TLA+, Quint) he sees "many pitfalls", but likes a variant of spec-driven development: "layer property testing on top to prevent spec drift." *Inference:* property tests keep checking the spec's claims as the code changes, which a written spec alone can't do.

**Put agents where you can see them waiting.** The cookout README says agents "work alone", and when one needs a decision, review or answer, "it stops and waits in a window you may not be looking at." The board gives people and agents shared channels and threads with their own identities. Matt says it has run "100% of my agent sessions since late November."

## Core Takeaway

When agents write the code, review the decisions. Record each choice that is visible from outside a module (with alternatives, reversibility and blast radius) and review those, leaving the code behind the interface to automated checks. Pick a compaction window by testing, and back specs with property tests.

## Technical Details / Code

The decision record from PR #1622:

- **Store:** one issue per decision in the team's home repo, labelled `decision`, `repo/<name>` and `planned`/`live`/`superseded`. Questions a grilling session couldn't settle are filed as `undecided`. ADRs move into the home repo.
- **Record:** the decision, rejected alternatives, door and blast radius, decided by (human or agent) at a commit, implemented in, reviewed by, supersedes.
- **Open / closed:** open means it is still waiting for the reviews `REVIEW-POLICY.md` requires.
- **`REVIEW-POLICY.md`:** plain English, who reviews which decisions, blocking or after merge, with a default (the strictest) and per-repo overrides.

How each skill uses it:

```text
grilling          → records the user's decisions (closed); bails out to `undecided`
implement         → records its own calls and never waits
prototype         → records the verdict, with screenshots
domain-modeling   → records design decisions (`adr` label), no more docs/adr/
code-review       → lists the branch's decisions, records its own calls, merges when the policy allows
ea                → records the user's repo decisions, reads them before deciding
setup             → picks the home repo, writes REVIEW-POLICY.md and docs/agents/decisions.md, moves ADRs
/decision-review  → per-reviewer cursor, HTML report, approve / revert / supersede, planned → live
```

Other items from the post: `/chief-of-staff` is now `/ea`; a "VECTOR method", his 6-step process for delegating non-coding work, is coming; and an agent running on cookout curated him a daily playlist of talks so he could stay off X for a month.

## Caveats / Gotchas

The decision-review PR is a draft trial that is "not yet used for real", and Matt says it "needs tuning". Zones, a required status check for auto-merge, and trackers other than GitHub are left out on purpose. The 300K window is for Opus 5.6 and his own workload. The VECTOR method has no details yet.

## How to Apply

- **Skills:** Have coding and review skills write a decision record for each outside-visible choice (alternatives, door, blast radius, decided by) and read existing decisions before making new ones.
- **Hooks:** Block merges only on decisions that `REVIEW-POLICY.md` says need a blocking review; let automated checks cover the code behind the interface.
- **Plan files:** Keep a decisions section per plan with `planned`/`live`/`superseded` status, and note the compaction window you tested for the model you run.
