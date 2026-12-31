---
type: Collected Advice
title: "Andreas Kruszaki: Use input:user-invalid so forms don't scold users mid-typing"
description: "Styling invalid form states with :invalid flashes harsh errors while a user is still typing an email or field; switching to native CSS :user-invalid waits until the user has interacted with and left the field before showing error styling."
resource: https://x.com/andreaskruszaki/status/2134959564516913285
tags:
  - css
  - forms
  - validation
  - ux
  - ui-craft
status: stable
sources:
  - id: x-2134959564516913285
    resource: https://x.com/andreaskruszaki/status/2134959564516913285
    title: Andreas Kruszaki (@andreaskruszaki) on X — input:user-invalid design engineering tip
    author: human:andreaskruszaki
    x-ua-post-id: "2134959564516913285"
    x-ua-published-at: 2026-12-21T10:30:00.000Z
    x-ua-author-id: "1188153437562855426"
    x-ua-conversation-id: "2134959564516913285"
x-ua-id: andreas-user-invalid-form-validation
x-ua-entry-kind: collected
x-ua-category: ui-craft
x-ua-author:
  display: Andreas Kruszaki (@andreaskruszaki)
  handle: andreaskruszaki
  x_user_id: "1188153437562855426"
  actor: human:andreaskruszaki
x-ua-posted-at: 2026-12-21T10:30:00.000Z
x-ua-posted-at-basis: x-2134959564516913285
x-ua-latest-source-at: 2026-12-21T10:30:00.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
x-ua-why:
  summary: "Standard CSS :invalid fires on the very first keystroke (or even before typing on required fields), punishing users for being partway through a valid input; native :user-invalid defers error styling until after the user has finished interacting and left the field (or submitted), eliminating premature red borders without custom JS touched-state boilerplate."
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/andreas-user-invalid-form-validation.png
  alt: Dithered blue ink drawing of a horizontal input-field slot with a pen nib exiting the right boundary gate and raising a pink-highlighted indicator flag outside the border.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2134959564516913285
    posted-at: 2026-12-21T10:30:00.000Z
    recorded-at: 2026-12-30
    author: human:andreaskruszaki
    why: Replacing :invalid with :user-invalid prevents premature validation errors mid-keystroke using native browser state instead of manual JS blur tracking.
x-ua-relations:
  - type: see_also
    id: andreas-instant-subsequent-tooltips
    path: /ui-craft/andreas-instant-subsequent-tooltips.md
    note: Companion micro-interaction polish tip from the same author on respecting user timing
---

# Andreas Kruszaki: Use `input:user-invalid` so forms don't scold users mid-typing

Sources:

- [Andreas Kruszaki (@andreaskruszaki) on X](https://x.com/andreaskruszaki/status/2134959564516913285) — Dec 21, 2026 (before/after comparison video)

## Why it works

- Using `:invalid` in CSS flags an `<input type="email">` as broken the moment someone types `s` on their way to `sam.okoro@mail.com`, creating noisy, adversarial feedback while the user is still in the middle of entering a valid value.
- The native `:user-invalid` pseudo-class matches an invalid control only **after** the user has meaningfully interacted with it (typically on blur / leaving the field, or on form submission), giving the exact "reward early, punish late" UX with zero JavaScript `touched` state.

## The Technique

```css
/* Avoid: fires mid-typing */
/* input:invalid { border-color: var(--color-danger); } */

/* Prefer: waits until the user leaves the field or submits */
input:user-invalid {
  border-color: var(--color-danger);
}
```

## How to Apply

- Default design-system form primitives to `:user-invalid` (and `:user-valid` where positive feedback is desired) instead of raw `:invalid`.
- Only validate eagerly on keystroke when the field has an unusual strict format where live guidance genuinely helps, or *after* a field has already entered an invalid state so the error clears immediately as soon as the user fixes it.
