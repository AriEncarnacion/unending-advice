---
type: Collected Advice
title: "stoic: Move the dialog icon out of the title and into its own cutout"
description: Take the warning icon out of the title line and give it a separate
  corner piece cut into the dialog, so title and body share one clean left edge
  16px in, with an even 4px gap around the curve.
resource: https://x.com/stoicdesignn/status/2139007095920054622
tags:
  - dialogs
  - icons
  - alignment
  - spacing
  - shape
status: stable
sources:
  - id: x-2139007095920054622
    resource: https://x.com/stoicdesignn/status/2139007095920054622
    title: stoic (@stoicdesignn) on X
    author: human:stoicdesignn
    x-ua-post-id: "2139007095920054622"
    x-ua-published-at: 2027-01-01T14:33:27.000Z
    x-ua-author-id: "2121125318002081792"
    x-ua-conversation-id: "2139007095920054622"
x-ua-id: stoicdesignn-icon-cutout-piece
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: stoic (@stoicdesignn)
  handle: stoicdesignn
  x_user_id: "2121125318002081792"
  actor: human:stoicdesignn
x-ua-posted-at: 2027-01-01T14:33:27.000Z
x-ua-posted-at-basis: x-2139007095920054622
x-ua-latest-source-at: 2027-01-01T14:33:27.000Z
x-ua-saved-at: 2027-01-02
x-ua-apply-to:
  - code
x-ua-why:
  summary: "stoic's stated goal is \"one clean left edge, 16px in\". Inference: an
    icon inline with the title pushes the title's text away from the body's left
    edge, so moving the icon into its own piece lets both lines align, and the
    even 4px gap keeps the two pieces reading as one shape."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/stoicdesignn-icon-cutout-piece.png
  alt: Dithered pale stone slab with a notch in one corner holding a small pink
    tile with an even gap, and a steel ruler beside it.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2139007095920054622
    posted-at: 2027-01-01T14:33:27.000Z
    recorded-at: 2027-01-02
    author: human:stoicdesignn
    why: "stoic's stated goal is \"one clean left edge, 16px in\". Inference: an
      icon inline with the title pushes the title's text away from the body's
      left edge, so moving the icon into its own piece lets both lines align,
      and the even 4px gap keeps the two pieces reading as one shape."
---

# stoic: Move the dialog icon out of the title and into its own cutout

Sources:

- [stoic (@stoicdesignn) on X](https://x.com/stoicdesignn/status/2139007095920054622) — Jan 1, 2027 (video: before/after delete confirmation dialog with measurement overlays)

## Why it works

- In the "before" state, a delete confirmation ("Delete 3 invoices?" / "They are removed for everyone. This cannot be undone." with "Keep them" and "Delete") has its warning icon inline with the title. The title text starts to the right of the icon, so it doesn't line up with the body text.
- In the "after" state, the bottom-left corner of the dialog becomes its own small rounded piece (labelled "Icon piece"), and the icon moves into it. A red guide shows the title and body on one left axis, labelled **16**. A hatched **Gap 4px** follows the curve between the main body and the icon piece.
- *Inference, not stated by stoic:* the icon keeps its warning role without breaking the text's alignment, and a constant gap around the concave curve makes the cutout look intentional, so the dialog still reads as one shape.

## Core Takeaway

Don't let an inline icon break the title's alignment. Give it its own piece of the container, align all text to one edge (16px in), and keep a single even gap (4px) around the cut.

## Technical Details / Code

- Text: title and body share one left edge, 16px from the container.
- Shape: the main body has a concave inner curve where the icon piece sits; the icon piece is a small rounded shape.
- Gap: 4px everywhere between the two pieces, including along the curve.
- *Inference:* one way to build this is two elements with matching radii, the main body clipped with a mask or SVG path that is offset 4px from the icon piece's outline.

## Caveats / Gotchas

This is a visual detail shown in a 13-second video with no code. A cutout takes more work than an inline icon. It suits high-stakes dialogs like destructive confirmations more than every surface.

## How to Apply

- **Code:** In destructive confirmation dialogs, align title and body text to one 16px edge, and place the status icon in a separate corner piece with an even 4px gap rather than inline with the title.
