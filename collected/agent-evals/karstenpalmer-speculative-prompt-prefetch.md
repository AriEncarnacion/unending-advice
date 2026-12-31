---
type: Collected Advice
title: "Karsten Palmer: Predict the final prompt while the user types, and pre-run the model"
description: A tiny on-device model reads typing cadence, cursor moves, and paste events and outputs a 0-1 confidence that the current text is the prompt the user will send; crossing thresholds triggers small-model pre-processing and then the full LLM call before the user hits send.
resource: https://x.com/KarstenPalmer/status/2137972444304466076
tags:
  - latency
  - speculative-execution
  - on-device-models
  - agent-ux
  - production-agents
status: stable
sources:
  - id: x-2137972444304466076
    resource: https://x.com/KarstenPalmer/status/2137972444304466076
    title: Karsten Palmer (@KarstenPalmer) on X (video)
    author: human:KarstenPalmer
    x-ua-post-id: "2137972444304466076"
    x-ua-published-at: 2026-12-29T18:02:06.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2137972444304466076"
x-ua-id: karstenpalmer-speculative-prompt-prefetch
x-ua-entry-kind: collected
x-ua-category: agent-evals
x-ua-author:
  display: Karsten Palmer (@KarstenPalmer)
  handle: KarstenPalmer
  x_user_id: "1969785767989002240"
  actor: human:KarstenPalmer
x-ua-posted-at: 2026-12-29T18:02:06.000Z
x-ua-posted-at-basis: x-2137972444304466076
x-ua-latest-source-at: 2026-12-29T18:02:06.000Z
x-ua-saved-at: 2026-12-31
x-ua-apply-to:
  - code
  - plan-files
x-ua-why:
  summary: "Karsten says frontier models are capable but he spends more time waiting than working, so he moves the wait before the send: predict when the typed text is final and start the work early. He runs the predictor on-device so it takes under a millisecond and no data leaves the device."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/karstenpalmer-speculative-prompt-prefetch.png
  alt: Dithered typewriter with a half-typed page and a stopwatch, beside a pink envelope already waiting in a wire outbox tray.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2137972444304466076
    posted-at: 2026-12-29T18:02:06.000Z
    recorded-at: 2026-12-31
    author: human:KarstenPalmer
    why: "Karsten says he spends more time waiting on capable models than working, so he starts the model work before send by predicting when the typed prompt is final, using an on-device predictor for speed and privacy."
---

# Karsten Palmer: Predict the final prompt while the user types, and pre-run the model

Sources:

- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2137972444304466076) — Dec 29, 2026 (3-minute whiteboard explainer video)

## Why it works

**Move the wait before the send.** Karsten states his reason at the end of the video: frontier models "are incredibly capable, but I find myself sitting and waiting around for much longer than I am actually working." Rather than only making the model faster, he starts the work while the user is still typing, so by the time they press send "everything's already processed, and we instantly surface the answer."

He gives two reasons for running the predictor locally: the model is small enough to run in the browser or on a phone, which keeps its inference under a millisecond, and "no data ever leaves your device."

*Inference, not stated by Karsten:* the two gates (small model first, full LLM only at high confidence) keep speculative work cheap. Most of the expensive LLM calls only start once the predictor is nearly sure, so wasted calls on abandoned drafts stay limited.

## Core Takeaway

Treat "is this the final prompt?" as a prediction problem. A tiny on-device model scores the in-progress text from 0 to 1. At medium confidence, run the cheap pre-work (retrieval, file reads, a small model). At high confidence, send the prompt to the LLM speculatively, and show the answer the instant the user hits send.

## Technical Details / Code

From the whiteboard walkthrough:

1. **Signals:** typing patterns and cadence, cursor movement and position inside the input, and copy/paste events.
2. **Predictor:** a very small local model on the edge (browser or mobile) that outputs, in under 1 ms, a float from 0 to 1: its confidence that the current text is the prompt the user will send.
3. **Gates on the confidence curve:** as the user types "weather in New York City", confidence starts low, rises past an **SLM gate** (run small-model pre-processing), then approaches 1 at the **LLM gate** (pre-process and send to the LLM).
4. **Ignore non-semantic edits:** the predictor is trained so changes that don't change meaning (adding "?" to "who is Elon Musk") don't drop confidence, so the already-running answer is reused instead of reprocessed.
5. **Surface on send:** when the user submits, show the pre-computed response.

Numbers he cites: about 1.5 s average wait for a typical AI response, about 700 ms with Eco's SLM, and as low as 6 ms with the predictor (the on-screen demo shows "EcoGPT demo 6 ms" against "ChatGPT 1.2 s").

Other uses he names: coding agents that search and read files and docs while you type, voice agents that detect end of speech earlier, and search that runs the query in the background before submit.

## Caveats / Gotchas

The latency numbers are Karsten's own demo figures, not an independent benchmark. The video does not say how the predictor is trained, what the gate thresholds are, or how much speculative work is wasted on drafts the user abandons or rewrites. Speculatively sending a prompt to an LLM spends tokens and may trigger side effects, so only side-effect-free work (reads, retrieval, drafting) should start before the user commits.

## How to Apply

- **Code:** In chat or agent inputs, add a debounce-free "likely final" signal and run read-only pre-work (retrieval, file search, doc fetches) when it crosses a medium threshold. Reuse the in-flight result when the final text differs only by punctuation or whitespace.
- **Plan files:** For agent products, record which steps are safe to start speculatively (reads, context gathering) and which must wait for an explicit send (writes, tool calls with side effects, billable actions), plus how you'll measure wasted speculative spend.
