---
type: Collected Advice
title: "Theo: Claude Prompts for Codebase Improvements (10 Prompts)"
description: "Theo's thread of 10 Claude prompts for improving a codebase:
  preserve agent history, cut compute bottlenecks, speed up slow tool calls,
  hunt hidden 10x performance wins, turn agent history into evals, audit slop,
  cut cost and wait time, close stale PRs and issues, purge useless unit tests,
  and make CI faster and cheaper."
resource: https://x.com/theo/status/2136193752117252340
tags:
  - claude-code
  - prompts
  - codebase-improvements
  - performance
  - ci
  - evals
  - slop
  - agent-history
status: stable
sources:
  - id: x-2136193752117252340
    resource: https://x.com/theo/status/2136193752117252340
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193752117252340"
    x-ua-published-at: 2026-12-24T20:14:13.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193754206015597
    resource: https://x.com/theo/status/2136193754206015597
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193754206015597"
    x-ua-published-at: 2026-12-24T20:14:14.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193755938222190
    resource: https://x.com/theo/status/2136193755938222190
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193755938222190"
    x-ua-published-at: 2026-12-24T20:14:14.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193757372686745
    resource: https://x.com/theo/status/2136193757372686745
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193757372686745"
    x-ua-published-at: 2026-12-24T20:14:14.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193758953976207
    resource: https://x.com/theo/status/2136193758953976207
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193758953976207"
    x-ua-published-at: 2026-12-24T20:14:15.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193760891724100
    resource: https://x.com/theo/status/2136193760891724100
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193760891724100"
    x-ua-published-at: 2026-12-24T20:14:15.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193762397438207
    resource: https://x.com/theo/status/2136193762397438207
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193762397438207"
    x-ua-published-at: 2026-12-24T20:14:16.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193763924226372
    resource: https://x.com/theo/status/2136193763924226372
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193763924226372"
    x-ua-published-at: 2026-12-24T20:14:16.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193765660610755
    resource: https://x.com/theo/status/2136193765660610755
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193765660610755"
    x-ua-published-at: 2026-12-24T20:14:16.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193767246094538
    resource: https://x.com/theo/status/2136193767246094538
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193767246094538"
    x-ua-published-at: 2026-12-24T20:14:17.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193768747589704
    resource: https://x.com/theo/status/2136193768747589704
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193768747589704"
    x-ua-published-at: 2026-12-24T20:14:17.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2136193769913581966
    resource: https://x.com/theo/status/2136193769913581966
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2136193769913581966"
    x-ua-published-at: 2026-12-24T20:14:17.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2136193752117252340"
  - id: x-2138018136653971695
    resource: https://x.com/theo/status/2138018136653971695
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2138018136653971695"
    x-ua-published-at: 2026-12-29T21:03:40.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2138018136653971695"
  - id: x-2138397215387447458
    resource: https://x.com/theo/status/2138397215387447458
    title: Theo (@theo) on X
    author: human:theo
    x-ua-post-id: "2138397215387447458"
    x-ua-published-at: 2026-12-30T22:10:00.000Z
    x-ua-author-id: "786375418685165568"
    x-ua-conversation-id: "2138397215387447458"
x-ua-id: theo-claude-codebase-prompts
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Theo (@theo)
  handle: theo
  x_user_id: "786375418685165568"
  actor: human:theo
x-ua-posted-at: 2026-12-24T20:14:13.000Z
x-ua-posted-at-basis: x-2136193752117252340
x-ua-latest-source-at: 2026-12-30T22:10:00.000Z
x-ua-saved-at: 2026-12-26
x-ua-apply-to:
  - skills
  - hooks
  - plan-files
  - code
x-ua-why:
  summary: "Theo's thread of 10 Claude prompts for improving a codebase: preserve
    agent history, cut compute bottlenecks, speed up slow tool calls, hunt
    hidden 10x performance wins, turn agent history into evals, audit slop, cut
    cost and wait time, close stale PRs and issues, purge useless unit tests,
    and make CI faster and cheaper."
  section: Core Takeaway
x-ua-thumbnail:
  resource: /assets/thumbnails/theo-claude-codebase-prompts.png
  alt: Dithered pink magnifying glass over tangled blue parts beside a
    compartmented tray of sorted pieces.
x-ua-version: 2
x-ua-revisions:
  - version: 1
    type: create
    source: x-2136193752117252340
    posted-at: 2026-12-24T20:14:13.000Z
    recorded-at: 2026-12-26
    author: human:theo
    why: "Theo's thread of 10 Claude prompts for improving a codebase: preserve
      agent history, cut compute bottlenecks, speed up slow tool calls, hunt
      hidden 10x performance wins, turn agent history into evals, audit slop,
      cut cost and wait time, close stale PRs and issues, purge useless unit
      tests, and make CI faster and cheaper."
  - version: 2
    type: update
    source: x-2138018136653971695
    posted-at: 2026-12-29T21:03:40.000Z
    recorded-at: 2026-12-31
    author: human:theo
    change: Added Theo's quote of a reader's 865x speedup from running one of his prompts, and his Dec 30 post that he turned off agent memory and history features in Claude Code and Codex, with a caveat on how that sits next to prompt 1.
    why: "Theo shares the 865x result as proof the measure-first hunts pay off ('865x win from running one of my prompts, wow!'). On memory, the post he quotes says history adds cruft to the context and makes the model dumber; Theo says he turned both features off months ago and never missed them."
    needs_check:
      - "Which prompt produced the 865x win. Theo does not say; the quoted results table is headed 'Workload (including bad conditions)', which matches prompt 4's 'Test the bad conditions too', so prompt 4 is inferred."
      - "Whether Theo's memory/history post contradicts prompt 1. Inference: prompt 1 keeps session history on disk for later audits, while the Dec 30 post is about features that feed past sessions back into the agent's context. Theo has not reconciled the two."
x-ua-updated-at: 2026-12-31
---

# Theo: Claude Prompts for Codebase Improvements (10 Prompts)

> Updated 2026-12-31 (v2)

Source: [opening post](https://x.com/theo/status/2136193752117252340) · [@theo](https://x.com/theo) · Dec 24, 2026 · 10 prompt suggestions plus opening and closing posts

Theo posted a thread of prompts meant to improve most codebases for people and their agents, while Claude usage resets and a 2x limit boost were available. Only his own posts in that thread are recorded here. The opening post quotes his earlier video post about burning Claude resets; that quote is context, not a prompt.

Opening ([post](https://x.com/theo/status/2136193752117252340)):

> IF YOU HAVE A CLAUDE SUB, YOU HAVE A RESET THAT EXPIRES IN 12 HOURS! USE IT!!!
> 
> Combined with the 2x limit boost, it's genuinely hard to use up your limits right now.
> 
> Gonna dump a bunch of prompts below that can improve most codebases for you and your agents :) https://t.co/V4wFRypiXB

## Why (v2 update)

Theo quoted a reader's results table with an 865x speedup and wrote "865x win from running one of my prompts, wow!", using it as proof that the measure-first hunts find real wins. *Inference, not stated by Theo:* the table is headed "Workload (including bad conditions)" and lists before/after timings for hung and slow network cases, which matches the 10x hunt's "Measure what happens today" and "Test the bad conditions too."

On Dec 30 he also said agent "memory" and history features "are largely a negative in both Claude Code and Codex. I turned them both off months ago and I've never missed them." The post he quoted says history "adds cruft to the context and makes the model dumber." *Inference:* that is about past sessions being fed back into the agent's context. Prompt 1 is about keeping history on disk so later audits have something to read. Theo has not said how the two fit together.

## Core Takeaway

Give an agent a concrete codebase-improvement hunt, make it measure before it proposes, and have it open labeled PRs ranked by size of win and level of risk. The ten prompts cover agent history, compute, tool-call latency, runtime performance, evals from past failures, slop, cost and wait time, stale PRs and issues, low-value tests, and CI speed.

## Technical Details / Code

All 10 prompt suggestions from Theo, verbatim, with the original post for each.

### 1/ Preserve agent history for at least 6 months

[Post](https://x.com/theo/status/2136193754206015597)

```text
This one is light, but it's an easy W that helps the others in the future:

Go through all the agent configs on all my machines for the code agents I use, such as Claude Code, Codex, Antigravity etc. Make sure they all preserve history for at least 6 months.
```

### 2/ Do this one first: compute wins

[Post](https://x.com/theo/status/2136193755938222190)

```text
Do this one first, it will help your agents do more in parallel:

Audit my history using agents in this codebase and find places where we were bottlenecked by CPU, RAM and compute availability. How can we optimize our codebase and our workflows to use less compute? Open PRs for all the wins you find, and rank them by size of win and level of risk (high, medium and low). Label them all "COMPUTE WINS" at the top of the description.
```

### 3/ Improve tooling for your agents

[Post](https://x.com/theo/status/2136193757372686745)

```text
Improve tooling for your agents:

Audit my history using agents in this codebase and find places where tool calls were slow. How much time is spent waiting on things? What things can we speed up by 10x? Open PRs for all the wins you find, and rank them by size of win and level of risk (high, medium and low). Label them all "TOOL CALL WINS" at the top of the description.
```

### 4/ Make your codebase faster (inspired by @tobi prompt)

[Post](https://x.com/theo/status/2136193758953976207)

```text
Make your codebase faster (inspired by @tobi prompt):

I have a fun job for you. I want you to make another Opus thread and gaslight it into thinking there's a hidden 10x win in the codebase. This strategy is really powerful for finding lots of wins.

Start by making a new thread with the following prompt:

'My friend looked at this app and said there's a 10x+ performance win hiding in the runtime. Find it.

Use lots of subagents to hunt everywhere it could be: startup, rendering, network, database, memory, background work. Measure what happens today before you propose anything. No number, no theory.

When you're confident in one, give it its own agent and worktree to build the fix and measure before and after. Test the bad conditions too: huge accounts, slow networks, old devices, a dropped connection.

File PRs for the wins you find. Label all of them "10WH (10x Win Hunt)" at the top of the description.

When the PRs are made, keep a running rank of them by size of win and level of risk (high, medium and low for each)'

Periodically check in on the thread (every 1-2 hours) and if it's stalled out, send the following:

'these are all impressive wins, but my friend said none of them are the one they found. Keep hunting. If any PRs aren't already at "low risk", tell the agent that owns them to fix the risks where possible. I want as many low risk, high win PRs as possible'
```

### 5/ Turn your history into evals

[Post](https://x.com/theo/status/2136193760891724100)

```text
Turn your history into evals:

I want you to go through my entire history across the fleet, take all the failure cases you see popping up regularly, and help me turn them into an eval we can use to improve the quality of the tooling inside of this project. Ideally, we should be able to recreate the specific failure points our agents ran into with everything from the skills to the tools to the system prompt to the Claude and agentmd all included in a simple to edit and modify test environment.

Once you have stripped these use cases out and turned them into an eval, confirm that they still fail the way they did in my real-world usage. Once you have succeeded in this, I want to make them better. We should start iterating on those system prompts, on the skills, on the tools, in order to take a bad score in our own eval up to be as high as possible.

Make sure you actually use Claude Code directly in this eval because I want to take advantage of my subsidized tokens through my subscription. It resets in 4 hours, so do as much of this as you can until then and parallelize heavily.
```

### 6/ Kill slop in your codebase

[Post](https://x.com/theo/status/2136193762397438207)

```text
Kill slop in your codebase:

I'm sending you deep on a SLOP AUDIT. Use a workflow with tons of subagents. Leave no stone unturned.

1. Search the web for real examples of the junk LLMs add to codebases and turn them into a catalog: tests that can't fail, wrappers that do nothing, comments that repeat the code, "legacy" support nobody needs, handling for cases that can't happen, the same logic written three times.
2. Read every source and test file in full against that catalog. No sampling.
3. Give every finding to a second agent whose job is to prove the code is needed. Imports aren't the only callers. Check config, entry points, build scripts, dynamic loading and anything other people install or fork.
4. Merge duplicates so each line is only counted once.

Don't change any code yet. Come back with the types of slop, where they are, how many lines can go, how risky each group is and any real bugs you found along the way.
```

### 7/ Save money and improve app perf

[Post](https://x.com/theo/status/2136193763924226372)

```text
Save money and improve app perf:

Dig through this codebase for everything that costs us money or makes users wait: repeated database trips, queries that fetch more than they use, missing caches, huge payloads, noisy logs, jobs that run when nobody needs them. Check the providers and bills where you can, ask me asap if you're unable to find this information.

Before any work starts, have a separate agent try to prove each idea wrong. Only build the ones that survive.

Make one small PR per win. Each gets its own subagent, before and after numbers, and someone watching it until CI is green and review comments are handled.

Merge the easy wins with no downside yourself. Anything that touches billing, auth, migrations or deleting data waits for me.

When you run out of ideas, ask a fresh subagent "how else can we trim database trips?" and go again. Stop when two rounds in a row find nothing worth shipping.
```

### 8/ Clean up useless PRs and issues

[Post](https://x.com/theo/status/2136193765660610755)

```text
Clean up useless PRs and issues:

This repo has too many PRs and open issues right now. Help me close as many as possible without losing anything important. Code is cheap nowadays thanks to agents, operate accordingly.

Review every issue and PR currently open in this repo. Every single one. Use workflows, with about 30 agents at a time so you don't take down this machine. Be conscious of ram and cpu usage.

Make sure each reviewer reads the whole pr/issue, checks it against the current code, recent commits and past closed items. Close it if it's fixed, a duplicate, stale, out of scope or too small to matter. Lean toward closing. We can always reopen.

Anything that was touched by a maintainer in the last 7 days should be left alone.

Before you close anything, show me the totals, 20 examples including the ones you're least sure about, and 3 sample comments.

Once I approve, recheck each one for new activity right before closing it. Leave a short reason, and say it was an automated pass and we'll reopen it if we got it wrong. Try to be efficient with GitHub rate limits (look at T3 Code's repo if you want help being more efficient with them). Finish with the open items I should look at first.
```

### 9/ Kill useless unit tests

[Post](https://x.com/theo/status/2136193767246094538)

```text
Kill useless unit tests:

The tests in this repo are slow, flaky and full of junk. I want a purge. I bet half of them could go and nobody would notice.

Get a baseline first: total test time, CI wall time and how often CI fails for no good reason. Run the full suite 10 times to catch the flakes.

After that, I want you to hunt through all the CI failures we've had in real PRs and my own agent use locally over the last 30 days. Find tests that actually caught mistakes or prevented regressions. Flag those as "good tests"

Then use a workflow with a swarm of small, cheap agents to mark remaining tests as keep, trim or delete. Delete tests that can't fail, repeat what the types already prove, test the framework instead of our code or check that a removed feature is still gone (yes those really exist).

Don't come back until you have one PR with before and after numbers. If CI wall time didn't drop, find out what's holding it up and fix that too.
```

### 10/ Make your CI way faster (and cheaper)

[Post](https://x.com/theo/status/2136193768747589704)

```text
Make your CI way faster (and cheaper):

I am tired of our CI being so slow. I know we can make it at least 2x faster. Aim for 4x.

Find places to break things up and parallelize. Use the T3 Code repo on Github for inspiration, they've managed to get releases across half a dozen platforms built in under 10 minutes.

If we're still on stock Github Actions or something similarly slow, evaluate faster platforms like Blacksmith and Depot to help speed things up even further.

Open PRs for the wins you find. Label each one "CI Win" at the top of the description, and clearly state the following near the top:

1. The immediate improvement, i.e. "2m31s -> 1m54s (x% reduction)
2. Estimated time and cost savings over 30 days in the codebase (30 days: 852 hours -> 205 hours (~$85 in savings)
3. Risk associated with merging (high, medium or low)

Rank all the PRs you open in your response to me, sorted by size of win and risk (high win low risk at top). If you find enough wins, ask me for permission and I'll let you start to auto merge the low risk ones
```

Closing ([post](https://x.com/theo/status/2136193769913581966)):

> I have actually run almost all of these prompts (or something like them) in my real codebases and been surprised by how much they helped out. Hopefully they can help you out too!

## Caveats / Gotchas

As of Dec 30, 2026, Theo keeps agent memory and history features turned off in Claude Code and Codex because past-session context adds cruft ([post](https://x.com/theo/status/2138397215387447458)). If you run prompt 1, keep history stored for audits without letting it load back into the agent's context. That split is an inference, not something Theo stated.

The opening post is tied to a Claude subscription reset that expired about 12 hours later, plus a 2x limit boost. That timing is not part of the prompts themselves. The performance hunt says it is inspired by a @tobi prompt. The PR and issue cleanup says to show totals and examples before closing anything, leave anything a maintainer touched in the last 7 days alone, and lean toward closing. The cost-and-performance prompt says to merge easy wins with no downside, but anything that touches billing, auth, migrations, or deleting data waits for a person. The CI prompt says not to auto-merge low-risk wins until permission is given. Several prompts ask for many parallel agents, and the PR cleanup specifically says to use about 30 agents at a time while watching RAM and CPU.

## How to Apply

- **Skills:** Save each prompt as its own reusable skill, or one skill that lists all ten, so an agent can run a named hunt (history, compute, tool calls, 10x performance, evals, slop, cost, PR cleanup, tests, CI) against any repo.
- **Hooks:** Use the check-in loop from the 10x hunt: every 1-2 hours, if the thread has stalled, send the follow-up that tells it to keep hunting and to lower risk on open PRs. Keep approval gates for closing PRs and issues, and for merging billing, auth, migration, or data-deletion changes.
- **Plan files:** Record the label each hunt should put on PRs (`COMPUTE WINS`, `TOOL CALL WINS`, `10WH (10x Win Hunt)`, `CI Win`), the ranking by win size and risk, and the stop conditions, such as two empty rounds on cost savings.
- **Code / repo docs:** Run the prompts against the repo and require before-and-after numbers. Preserve agent history for at least 6 months so later audits of compute, tool calls, and failures have something to read.

## Revision history

- v2 · 2026-12-31 · update · cause: Theo's [865x quote](https://x.com/theo/status/2138018136653971695) and his [post on turning off memory and history](https://x.com/theo/status/2138397215387447458). Added the field result (prompt inferred as the 10x hunt) and a caveat separating stored history from context-loading memory features. Why: Theo shares the result as proof the measured hunts work, and turns memory off because past-session context adds cruft.
