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
---

# Thariq: Prompt to surface unstated taste and design decisions

Source: [Thariq on X, Dec 26, 2026](https://x.com/trq212/status/2136923689232855137)

Thariq introduced it as "a prompt I've been liking to avoid slop". Only the prompt is recorded here.

## Why it works

*Inference, not stated by Thariq:* while implementing, an agent makes taste and design calls the prompt never specified, and those unreviewed calls are plausibly where slop comes from. Asking for a running list of those decisions, plus the other options considered for each, surfaces them at the end so you can review and steer them. Thariq only says he likes the prompt "to avoid slop"; he does not explain the mechanism.

## Core Takeaway

Add one instruction to an implementation request: the agent keeps a running list of the taste and design decisions it runs into that weren't in your prompt, and outputs that list at the end together with the other options it considered for each decision.

## Technical Details / Code

The prompt, verbatim:

```text
while implementing this, keep a running list of the taste and design decisions you run into that weren't in my prompt. Output them for me at the end, along with the other options you considered for each one.
```

**What it does:** it asks the agent to track taste and design decisions that were not specified in the prompt, and to report them at the end with the alternatives it considered.

**When to use:** alongside an implementation request, when you want to see the taste and design calls the agent made on its own.

## Caveats / Gotchas

The post gives no caveats. It does not say how the agent should format the list or what to do with it afterward.

## How to Apply

- **Skills:** Add the prompt text to a skill or standing instruction used for implementation work, so the end-of-task report includes the unstated taste and design decisions and their alternatives.
- **Plan files:** Append the prompt to the implementation brief, and add a review step at the end to read the reported decisions.
- **Code:** When asking an agent to implement a change, paste the prompt after the request, then review the list it outputs before accepting the result.
