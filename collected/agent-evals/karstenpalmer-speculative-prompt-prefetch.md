---
type: Collected Advice
title: "Karsten Palmer: Predict the final prompt while the user types, and
  pre-run the model"
description: A tiny on-device model reads typing cadence, cursor moves, and
  paste events and outputs a 0-1 confidence that the current text is the prompt
  the user will send; crossing thresholds triggers small-model pre-processing
  and then the full LLM call before the user hits send.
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
  - id: x-2137988203831525841
    resource: https://x.com/KarstenPalmer/status/2137988203831525841
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2137988203831525841"
    x-ua-published-at: 2026-12-29T19:04:44.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2137988203831525841"
  - id: x-2138045442294198288
    resource: https://x.com/KarstenPalmer/status/2138045442294198288
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138045442294198288"
    x-ua-published-at: 2026-12-29T22:52:11.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2138045442294198288"
  - id: x-2138084727777316951
    resource: https://x.com/KarstenPalmer/status/2138084727777316951
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138084727777316951"
    x-ua-published-at: 2026-12-30T01:28:17.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2138084727777316951"
  - id: x-2138087193176359346
    resource: https://x.com/KarstenPalmer/status/2138087193176359346
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138087193176359346"
    x-ua-published-at: 2026-12-30T01:38:05.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2138087193176359346"
  - id: x-2138091421370376271
    resource: https://x.com/KarstenPalmer/status/2138091421370376271
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138091421370376271"
    x-ua-published-at: 2026-12-30T01:54:53.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2138091421370376271"
  - id: x-2138333813822648356
    resource: https://x.com/KarstenPalmer/status/2138333813822648356
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138333813822648356"
    x-ua-published-at: 2026-12-30T17:58:04.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2137972444304466076"
  - id: x-2138334691984076873
    resource: https://x.com/KarstenPalmer/status/2138334691984076873
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138334691984076873"
    x-ua-published-at: 2026-12-30T18:01:33.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2137972444304466076"
  - id: x-2138339423624519820
    resource: https://x.com/KarstenPalmer/status/2138339423624519820
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138339423624519820"
    x-ua-published-at: 2026-12-30T18:20:21.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2137972444304466076"
  - id: x-2138401883647574176
    resource: https://x.com/KarstenPalmer/status/2138401883647574176
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138401883647574176"
    x-ua-published-at: 2026-12-30T22:28:33.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2137972444304466076"
  - id: x-2138518159783285083
    resource: https://x.com/KarstenPalmer/status/2138518159783285083
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138518159783285083"
    x-ua-published-at: 2026-12-31T06:10:35.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2138518159783285083"
  - id: x-2138538657816449375
    resource: https://x.com/KarstenPalmer/status/2138538657816449375
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138538657816449375"
    x-ua-published-at: 2026-12-31T07:32:02.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2138538657816449375"
  - id: x-2138664445220163587
    resource: https://x.com/KarstenPalmer/status/2138664445220163587
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138664445220163587"
    x-ua-published-at: 2026-12-31T15:51:52.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2138664445220163587"
  - id: x-2138689557696508288
    resource: https://x.com/KarstenPalmer/status/2138689557696508288
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138689557696508288"
    x-ua-published-at: 2026-12-31T17:31:40.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2138689557696508288"
  - id: x-2138880838335148389
    resource: https://x.com/KarstenPalmer/status/2138880838335148389
    title: Karsten Palmer (@KarstenPalmer) on X
    author: human:KarstenPalmer
    x-ua-post-id: "2138880838335148389"
    x-ua-published-at: 2027-01-01T06:11:45.000Z
    x-ua-author-id: "1969785767989002240"
    x-ua-conversation-id: "2138880838335148389"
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
x-ua-latest-source-at: 2027-01-01T06:11:45.000Z
x-ua-saved-at: 2026-12-31
x-ua-apply-to:
  - code
  - plan-files
x-ua-why:
  summary: "Karsten says frontier models are capable but he spends more time
    waiting than working, so he moves the wait before the send: predict when the
    typed text is final and start the work early. He runs the predictor
    on-device so it takes under a millisecond and no data leaves the device."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/karstenpalmer-speculative-prompt-prefetch.png
  alt: Dithered typewriter with a half-typed page and a stopwatch, beside a pink
    envelope already waiting in a wire outbox tray.
x-ua-version: 2
x-ua-revisions:
  - version: 1
    type: create
    source: x-2137972444304466076
    posted-at: 2026-12-29T18:02:06.000Z
    recorded-at: 2026-12-31
    author: human:KarstenPalmer
    why: "Karsten says he spends more time waiting on capable models than working,
      so he starts the model work before send by predicting when the typed
      prompt is final, using an on-device predictor for speed and privacy."
  - version: 2
    date: 2027-01-01
    type: update
    cause: https://x.com/KarstenPalmer/status/2138091421370376271
    source: x-2138091421370376271
    posted-at: 2026-12-30T01:54:53.000Z
    recorded-at: 2027-01-01
    author: human:KarstenPalmer
    change: Added Karsten's follow-up replies on cancelling speculative work, side
      effects, prediction signals, model size, languages, and cost.
    why: Karsten says processing stops as soon as the user's prompt changes meaning,
      and a small-model gate precedes the LLM, so most requests waste no
      processing; sensitive actions can be prepared up to an approval card or
      excluded from preemptive processing.
x-ua-updated-at: 2027-01-01
---

# Karsten Palmer: Predict the final prompt while the user types, and pre-run the model

> Updated 2027-01-01 (v2)

Sources:

- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2137972444304466076) — Dec 29, 2026 (3-minute whiteboard explainer video)
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2137988203831525841) — Dec 29, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138045442294198288) — Dec 29, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138084727777316951) — Dec 30, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138087193176359346) — Dec 30, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138091421370376271) — Dec 30, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138333813822648356) — Dec 30, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138334691984076873) — Dec 30, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138339423624519820) — Dec 30, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138401883647574176) — Dec 30, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138518159783285083) — Dec 31, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138538657816449375) — Dec 31, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138664445220163587) — Dec 31, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138689557696508288) — Dec 31, 2026
- [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138880838335148389) — Jan 1, 2027

## Why (v2 update)

**Stop work when the meaning changes.** Karsten says he had not included this earlier: any processing stops as soon as the user's prompt semantically changes, so wasted processing is very likely minimal ([reply](https://x.com/KarstenPalmer/status/2138091421370376271)). Answering a claim that every wrong guess costs an extra call to the big model, he wrote "no! we have the slm gate before the llm" ([reply](https://x.com/KarstenPalmer/status/2138880838335148389)).

**Watch for movement toward send.** He explains why cursor movement is a signal: if the user is moving toward the send button, the text they have typed is very likely what they will send, so processing can begin early ([reply](https://x.com/KarstenPalmer/status/2138689557696508288)).

**Prepare side-effecting actions without executing them.** For actions that would usually require user approval, everything can be set up ahead of time so the approval card appears immediately when the user hits send; sensitive actions can also be disabled in preemptive processing ([reply](https://x.com/KarstenPalmer/status/2138334691984076873)). *Inference, not stated by Karsten:* this keeps the speed benefit while leaving the user in control of consequential actions.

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

### Update Dec 30, 2026 to Jan 1, 2027: cancelling work, side effects, and limits

- **Cancellation and waste:** processing stops when the prompt semantically changes. Karsten says the large majority of requests have no wasted processing ([Dec 30](https://x.com/KarstenPalmer/status/2138084727777316951)), and describes the extra token use on average as "negligible" ([Dec 31](https://x.com/KarstenPalmer/status/2138518159783285083)). Asked about caching common responses, he said their cache rates are very high ([Dec 29](https://x.com/KarstenPalmer/status/2137988203831525841)).
- **Additional signals:** the predictor takes into account the previous agent message ([Dec 30](https://x.com/KarstenPalmer/status/2138333813822648356)) and per-user typing patterns, on device ([Dec 30](https://x.com/KarstenPalmer/status/2138087193176359346)).
- **Side effects:** prepare actions that need approval so the approval card is ready on send, or disable sensitive actions during preemptive processing.
- **Model and languages:** the local model is 2 MB and runs in under a millisecond ([Dec 31](https://x.com/KarstenPalmer/status/2138538657816449375)), and Karsten shared it as [ecogpt/preemptive-prompter](https://huggingface.co/ecogpt/preemptive-prompter). Asked whether it supports multiple languages, he answered "works on all langs" ([Dec 30](https://x.com/KarstenPalmer/status/2138339423624519820)).

## Caveats / Gotchas

The latency numbers are Karsten's own demo figures, not an independent benchmark. The video does not say how the predictor is trained, what the gate thresholds are, or how much speculative work is wasted on drafts the user abandons or rewrites. Speculatively sending a prompt to an LLM spends tokens and may trigger side effects, so only side-effect-free work (reads, retrieval, drafting) should start before the user commits.

- **Paste and send immediately:** asked about latency when the user pastes an entire prompt and immediately sends it, Karsten said there is nothing they can do in that case except reading the clipboard ahead of time ([Dec 31](https://x.com/KarstenPalmer/status/2138664445220163587)).
- **Hosted compute:** asked for cost stats, he said it will cost more if not using your own GPUs ([Dec 29](https://x.com/KarstenPalmer/status/2138045442294198288)). The waste and token figures above are still his own statements, without published measurements.

## How to Apply

- **Code:** In chat or agent inputs, add a debounce-free "likely final" signal and run read-only pre-work (retrieval, file search, doc fetches) when it crosses a medium threshold. Reuse the in-flight result when the final text differs only by punctuation or whitespace.
- **Plan files:** For agent products, record which steps are safe to start speculatively (reads, context gathering) and which must wait for an explicit send (writes, tool calls with side effects, billable actions), plus how you'll measure wasted speculative spend.
- **Code:** Cancel speculative processing as soon as the prompt's meaning changes. For actions that need approval, prepare the approval card but wait for the user; exclude sensitive actions from preemptive processing.

## Revision history

- v2 · 2027-01-01 · update · cause: [Karsten Palmer (@KarstenPalmer) on X](https://x.com/KarstenPalmer/status/2138091421370376271). Added Karsten's follow-up replies on cancelling speculative work, side effects, prediction signals, model size, languages, and cost. Why: Karsten says processing stops as soon as the user's prompt changes meaning, and a small-model gate precedes the LLM, so most requests waste no processing; sensitive actions can be prepared up to an approval card or excluded from preemptive processing.
