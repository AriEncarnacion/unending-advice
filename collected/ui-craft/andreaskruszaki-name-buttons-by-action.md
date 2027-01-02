---
type: Collected Advice
title: "Andreas: Make a button say what it does"
description: Label dialog buttons with the action they take ("Cancel flight" /
  "Keep flight") instead of generic Cancel/OK, so a user never has to guess
  whether Cancel means the flight or the dialog.
resource: https://x.com/andreaskruszaki/status/2139308220279861295
tags:
  - buttons
  - dialogs
  - microcopy
  - ux-writing
  - destructive-actions
status: stable
sources:
  - id: x-2139308220279861295
    resource: https://x.com/andreaskruszaki/status/2139308220279861295
    title: Andreas (@andreaskruszaki) on X
    author: human:andreaskruszaki
    x-ua-post-id: "2139308220279861295"
    x-ua-published-at: 2027-01-02T10:30:00.000Z
    x-ua-author-id: "1188153437562855426"
    x-ua-conversation-id: "2139308220279861295"
x-ua-id: andreaskruszaki-name-buttons-by-action
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Andreas (@andreaskruszaki)
  handle: andreaskruszaki
  x_user_id: "1188153437562855426"
  actor: human:andreaskruszaki
x-ua-posted-at: 2027-01-02T10:30:00.000Z
x-ua-posted-at-basis: x-2139308220279861295
x-ua-latest-source-at: 2027-01-02T10:30:00.000Z
x-ua-saved-at: 2027-01-02
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: "Andreas's demo shows a \"Cancel your flight?\" dialog where the
    generic Cancel button keeps the flight booked, the opposite of what the word
    suggests. Inference: when the question itself contains the verb, generic
    labels become ambiguous, so naming the exact action removes the guess."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/andreaskruszaki-name-buttons-by-action.png
  alt: Dithered hard-shell suitcase with a folded boarding pass leaning on it and
    a blank pink luggage tag on the handle.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2139308220279861295
    posted-at: 2027-01-02T10:30:00.000Z
    recorded-at: 2027-01-02
    author: human:andreaskruszaki
    why: "Andreas's demo shows a \"Cancel your flight?\" dialog where the generic
      Cancel button keeps the flight booked, the opposite of what the word
      suggests. Inference: when the question itself contains the verb, generic
      labels become ambiguous, so naming the exact action removes the guess."
---

# Andreas: Make a button say what it does

Sources:

- [Andreas (@andreaskruszaki) on X](https://x.com/andreaskruszaki/status/2139308220279861295) — Jan 2, 2027 (video: before/after flight-cancellation dialog)

## Why it works

- In the "before" half of the video, a dialog asks "Cancel your flight?" (Amsterdam to Warsaw, Friday at 09:40) with **Cancel** and **OK**. Clicking Cancel dismisses the dialog, and the result is "See you on board, your flight is still booked". The word the user reads as "cancel the flight" actually cancels the cancellation.
- In the "after" half, the buttons read **Keep flight** and **Cancel flight**. Clicking Cancel flight gives "Flight cancelled, your refund is on its way". There is nothing to interpret.
- *Inference, not stated by Andreas:* generic labels depend on the user understanding dialog conventions. When the question shares a verb with a generic button, that breaks, and the risk is highest on destructive or costly actions like this one.

## Core Takeaway

Name the action so nobody has to guess: `<button>Cancel flight</button>`, and give the safe option its own verb (`Keep flight`).

## Technical Details / Code

```html
<!-- Before: ambiguous -->
<h2>Cancel your flight?</h2>
<button>Cancel</button>
<button>OK</button>

<!-- After: each button names its outcome -->
<h2>Cancel your flight?</h2>
<button>Keep flight</button>
<button>Cancel flight</button>
```

## Caveats / Gotchas

The demo covers one confirmation dialog. Keep labels short, and make sure the safe button reads as a real choice ("Keep flight"), not a dismissal.

## How to Apply

- **Code:** In confirmation dialogs, write both buttons as verb + object from the dialog's question. Never pair a generic "Cancel" with a question that contains "cancel".
- **Skills:** Add a UI review rule that flags generic OK/Cancel/Yes/No labels on destructive or paid actions and suggests action-named labels.
