---
type: Collected Advice
title: "Michael Barsky: Give agents six ordered questions to choose spacing"
description: Rogo replaced 'keep spacing consistent and use the scale' with six ordered questions that map each relationship between UI elements to one spacing value, then tested the guide both by counting values and through blind design comparisons.
resource: https://x.com/barskysworld/status/2132607485080903734
tags:
  - design-systems
  - spacing
  - tokens
  - skills
  - layout
status: stable
sources:
  - id: x-2132607485080903734
    resource: https://x.com/barskysworld/status/2132607485080903734
    title: Michael Barsky (@barskysworld) on X — How we wrote our spacing system for agents
    author: human:barskysworld
    x-ua-post-id: "2132607485080903734"
    x-ua-published-at: 2026-12-14T22:43:41.000Z
    x-ua-author-id: "2100601642290712576"
    x-ua-conversation-id: "2132607485080903734"
x-ua-id: barsky-agent-spacing-decision-order
x-ua-entry-kind: collected
x-ua-category: design-systems
x-ua-author:
  display: Michael Barsky (@barskysworld)
  handle: barskysworld
  x_user_id: "2100601642290712576"
  actor: human:barskysworld
x-ua-posted-at: 2026-12-14T22:43:41.000Z
x-ua-posted-at-basis: x-2132607485080903734
x-ua-latest-source-at: 2026-12-14T22:43:41.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: A numeric spacing scale only limits which values are allowed; it does not say which value to use for which relationship. Designers judge the result visually, while agents treat every value on the scale as equally valid and optimize one screen at a time, so the same icon-and-label pattern ended up with four different gaps across Rogo. Each kind of relationship now has a single spacing value, and the decision depends on the structure of the markup, which an agent can read.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/barsky-agent-spacing-decision-order.png
  alt: Dithered flat blue ink drawing of four rectangular blocks resting above a ruler, with a pink drafting compass measuring the wide middle gap between them.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2132607485080903734
    posted-at: 2026-12-14T22:43:41.000Z
    recorded-at: 2026-12-30
    author: human:barskysworld
    why: A numeric spacing scale only limits which values are allowed; it does not say which value to use for which relationship. Designers judge the result visually, while agents treat every value on the scale as equally valid and optimize one screen at a time, so the same icon-and-label pattern ended up with four different gaps across Rogo. Each kind of relationship now has a single spacing value, and the decision depends on the structure of the markup, which an agent can read.
x-ua-relations:
  - type: see_also
    id: serval-design-system-foundations
    path: /design-systems/serval-design-system-foundations.md
    note: Another team's design-system foundations for coding agents
  - type: see_also
    id: systomic-design-system-lint-rules
    path: /design-systems/systomic-design-system-lint-rules.md
    note: Enforcing design-system contracts in code
---

# Michael Barsky: Give agents six ordered questions to choose spacing

Sources:

- [Michael Barsky (@barskysworld) on X](https://x.com/barskysworld/status/2132607485080903734) — Dec 14, 2026, article [How we wrote our spacing system for agents](https://x.com/i/article/2132173272292724736)

## Why it works

- Rogo had a standard 4pt grid and one instruction for agents: "keep spacing consistent and use the scale". Everyone was using values from the scale, yet icon-and-label rows used gaps of 4, 6, 8, and 12, and similar containers had different padding.
- A numeric spacing scale only limits which values are allowed; it does not say which value to use for which relationship. Designers judge the result visually, while agents treat every value on the scale as equally valid and optimize one screen at a time, so the same icon-and-label pattern ended up with four different gaps across Rogo. Each kind of relationship now has a single spacing value, and the decision depends on the structure of the markup, which an agent can read.
- Giving each type of relationship a single answer produced the biggest difference. Agents know general design advice but still need the team's global defaults written down explicitly.

## The Technique

Ask these six questions in order and stop at the first yes.

| Order | Question | Spacing |
| --- | --- | --- |
| 1 | Two parts of the same fact, like a title and its subline? | 2 |
| 2 | Does one label the other? | 4 |
| 3 | Siblings in one group? | 8 |
| 4 | Different groups? | 16 |
| 5 | Different sections? | 24 |
| 6 | Different regions of the page? | 40 |

**Containers:** cards get 16px padding, modals 24px, and large modals 32px. The gap between blocks inside a container matches that container's padding.

**Test compliance:** several agents built the same page from the same brief, half with the old setup and half with the new guide. A script counted the spacing values they chose. Without the guide, agents picked about 10 off-scale values per screen; with it, they used the guide's steps every time. Barsky notes this was a small test with a handful of agents and one brief.

**Test the design:** following the rules did not guarantee good-looking pages, so he compared the two versions side by side in shuffled order with labels hidden. The guided builds won every round. He had assumed cards needed 24px padding, but blindly picked 16px on every page, and the team changed the spec to 16.

**Rollout:** add the tokens to the UI package, update a page on the design site for designers, and add the six questions to the skill agents load before building. Barsky considers the agent skill the most important because nobody opens a design doc unless they have to, and agents now do much of the building.

## Caveats

- The team did not migrate existing screens immediately. New work uses the tokens, and older pages change as people edit them.

## How to Apply

- **Code:** define semantic spacing tokens in the UI package, plus fixed padding for each container type.
- **Skills:** put the ordered questions and container values into the skill agents load before building UI.
- **Evaluation:** give agents the same brief with and without the guide, count the spacing values they produce, then run a blind visual comparison and adjust the tokens from the result.
