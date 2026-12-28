---
entry_kind: collected
id: thariq-taste-decisions-prompt
title: "Thariq: Prompt to surface unstated taste and design decisions"
category: hooks-and-skills
tags: [prompts, taste, design-decisions, slop, prompt-hygiene]
author: "Thariq (@trq212)"
source_url: "https://x.com/trq212/status/2136923689232855137"
date_saved: "2026-12-28"
summary: "Thariq's anti-slop prompt: while implementing, the agent keeps a running list of the taste and design decisions it runs into that weren't in the prompt, and outputs them at the end along with the other options it considered for each."
apply_to: [skills, plan-files, code]
version: 2
updated: "2026-12-28"
sources:
  - "https://x.com/trq212/status/2136923689232855137"
  - "https://x.com/trq212/status/2136923893533376975"
  - "https://x.com/trq212/status/2137014544056676410"
revisions:
  - version: 2
    date: "2026-12-28"
    type: update
    cause: "https://x.com/trq212/status/2136923893533376975"
    change: "Added Thariq's example-output screenshot from the same thread (a design decision log with a Why column) and his reply that the prompt is too opinionated to build into every harness."
    why: "Inference: in his example, Thariq's log adds a Why column that the prompt itself does not ask for, which suggests the reasoning behind each decision is part of what makes the list useful to review. Thariq does not say this outright."
---

# Thariq: Prompt to surface unstated taste and design decisions

> Updated 2026-12-28 (v2)

Source: [Thariq on X, Dec 26, 2026](https://x.com/trq212/status/2136923689232855137)

Additional sources by Thariq: [example output](https://x.com/trq212/status/2136923893533376975) · [reply on building it into the harness](https://x.com/trq212/status/2137014544056676410)

Thariq introduced it as "a prompt I've been liking to avoid slop". v2 adds his example output and one reply about the prompt.

## Why it works

*Inference, not stated by Thariq:* while implementing, an agent makes taste and design calls the prompt never specified, and those unreviewed calls are plausibly where slop comes from. Asking for a running list of those decisions, plus the other options considered for each, surfaces them at the end so you can review and steer them. Thariq introduced the prompt as one he likes "to avoid slop" without explaining that mechanism.

## Core Takeaway

Add one instruction to an implementation request: the agent keeps a running list of the taste and design decisions it runs into that weren't in your prompt, and outputs that list at the end together with the other options it considered for each decision.

## Technical Details / Code

The prompt, verbatim:

```text
while implementing this, keep a running list of the taste and design decisions you run into that weren't in my prompt. Output them for me at the end, along with the other options you considered for each one.
```

**What it does:** it asks the agent to track taste and design decisions that were not specified in the prompt, and to report them at the end with the alternatives it considered.

**When to use:** alongside an implementation request, when you want to see the taste and design calls the agent made on its own.

## Example output

In the same thread, Thariq posted [an example output](https://x.com/trq212/status/2136923893533376975) (screenshot). It is a "Design decision log" table with three columns: **Decision**, **Other options considered**, and **Why**. The prompt itself only asks for the decisions and the other options; the Why column appears in his example. Rows in the example:

| Decision | Other options considered | Why |
| --- | --- | --- |
| Three-line inline preview | Hover preview, miniature editor, side panel | Immediately useful without crowding the composer. |
| Stationary orange caret | Blinking caret, paragraph highlight | Precise and visually quiet. |
| Match the manuscript typography | Standard chat typography | Makes the excerpt feel like part of the document. |
| Surround blank lines with nearby prose | Empty preview, document title alone | Gives an empty insertion point meaningful context. |
| Keep each chat anchored independently | Frozen snapshot, follow the latest cursor | Preserves what you meant by "here" across edits. |
| Click the excerpt to navigate | Passive excerpt, separate navigation button | One fewer control to learn. |

Screenshot: [Hafg2B5XEAA3rRI.jpg](https://pbs.twimg.com/media/Hafg2B5XEAA3rRI.jpg)

## Caveats / Gotchas

The original post gives no caveats. It does not say how the agent should format the list or what to do with it afterward; his example output uses a table of decision, other options considered, and why.

From Thariq's later replies in the same thread:

- Asked why prompts like this are not built into the harness, he replied that "since the tools are so generic, it's really hard to do something like this on every prompt and it's opinionated enough that it's not clear everyone wants this" ([reply](https://x.com/trq212/status/2137014544056676410)). So this stays an opt-in instruction you add yourself.

## How to Apply

- **Skills:** Add the prompt text to a skill or standing instruction used for implementation work, so the end-of-task report includes the unstated taste and design decisions and their alternatives.
- **Plan files:** Append the prompt to the implementation brief, and add a review step at the end to read the reported decisions.
- **Code:** When asking an agent to implement a change, paste the prompt after the request, then review the list it outputs before accepting the result.

## Revision history

- v2 · 2026-12-28 · update · cause: Thariq's [example output](https://x.com/trq212/status/2136923893533376975) and his [reply on building it into the harness](https://x.com/trq212/status/2137014544056676410). Added the example decision log, including its Why column, and his note that the prompt stays opt-in.
