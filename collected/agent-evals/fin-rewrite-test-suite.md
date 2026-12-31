---
type: Collected Advice
title: "Fin: Rewrite tests from scratch inside an enforced testing harness"
description: Fin had Claude rewrite its tests from scratch because the value of
  individual tests is hard to judge across ~100,000 tests, while test cost is
  easy to measure and AI makes writing tests nearly free. It enforces fast,
  isolated, deterministic tests with lint rules and a diagnostic test runner
  instead of relying on prompts.
resource: https://fin.ai/blog/should-you-rewrite-your-whole-test-suite
tags:
  - testing
  - test-harness
  - linting
  - testing-pyramid
  - mutation-testing
  - ci
  - claude-code
  - agents
status: stable
sources:
  - id: fin-article
    resource: https://fin.ai/blog/should-you-rewrite-your-whole-test-suite
    title: Should you rewrite your whole test suite?
    author: human:John-McDowell
    x-ua-author-name: John McDowell
    x-ua-published-at: 2026-12-22
  - id: x-2135348590784442790
    resource: https://x.com/brian_scanlan/status/2135348590784442790
    title: Brian Scanlan (@brian_scanlan) on X
    author: human:brian_scanlan
    x-ua-post-id: "2135348590784442790"
    x-ua-published-at: 2026-12-22T12:15:51.000Z
    x-ua-author-id: "42494932"
    x-ua-conversation-id: "2135348590784442790"
x-ua-id: fin-rewrite-test-suite
x-ua-entry-kind: collected
x-ua-category: agent-evals
x-ua-author:
  display: Brian Scanlan (@brian_scanlan)
  handle: brian_scanlan
  x_user_id: "42494932"
  actor: human:brian_scanlan
x-ua-posted-at: 2026-12-22T12:15:51.000Z
x-ua-posted-at-basis: x-2135348590784442790
x-ua-latest-source-at: 2026-12-22T12:15:51.000Z
x-ua-saved-at: 2026-12-28
x-ua-apply-to:
  - code
  - skills
  - hooks
  - plan-files
x-ua-why:
  summary: The value of individual tests is hard to judge across ~100,000 tests,
    while test cost is easy to measure and AI makes writing tests nearly free.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/fin-rewrite-test-suite.png
  alt: Dithered blue ink drawing of a tangled heap of old punched tape and wires
    beside a stepped pyramid of blocks highlighted in pink, with a stopwatch in
    front.
  page-asset: asset:fin-test-rewrite.jpg
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2135348590784442790
    posted-at: 2026-12-22T12:15:51.000Z
    recorded-at: 2026-12-28
    author: human:brian_scanlan
    why: The value of individual tests is hard to judge across ~100,000 tests, while
      test cost is easy to measure and AI makes writing tests nearly free.
---

# Fin: Rewrite tests from scratch inside an enforced testing harness

Sources:

- [Should you rewrite your whole test suite?](https://fin.ai/blog/should-you-rewrite-your-whole-test-suite) — John McDowell, Fin engineering blog, Dec 22, 2026
- [Brian Scanlan (@brian_scanlan) on X](https://x.com/brian_scanlan/status/2135348590784442790) — Dec 22, 2026, sharing the article

## Why it works

**Rewrite instead of auditing or deleting.** Fin's first instinct was to delete tests, but a test's value is hard to see: whether it adds meaningful coverage or was written after a customer-facing bug requires reading the test and its source, which does not scale to ~100,000 tests. Deleting at that scale risks removing a meaningful regression check and shipping a defect. Cost is easier to measure at scale through run time and total compute, and writing a test, previously the expensive part, is now virtually free with AI. So Fin documented the behaviors already covered, removed the old tests and test guidance, and had Claude write new tests for the same behavior, optimized for speed. Tests had accumulated iteratively as product areas grew, and nobody had stopped to consolidate them. Slow tests are also more likely to flake, causing reruns.

**Enforce with a harness instead of prompt guidance.** Fin used to give Claude testing guidance through skills, but guidance can get lost or be overridden by conflicting guidance. Lint rules and pit-of-success tooling are more reliable. Each lint error names the replacement so Claude can fix the problem without asking. Lint only sees the source, though, and a normal test run told Claude only pass or fail, so Fin added a diagnostic runner to give Claude runtime "eyes": it sees what a test cost and what it left behind, and can fix the issue immediately. When a rewrite exposed a problem, Fin fixed the harness or the procedure rather than the tests by hand, so every later rewrite started from a better place.

**Testing pyramid instead of Kent C. Dodds' testing trophy, at scale.** Fin had followed Dodds' "Write tests. Not too many. Mostly integration." and defaulted to feature tests that render a whole screen with network requests mocked by Mock Service Worker. Claude writes nearly all of Fin's tests, so that default shaped the suite, and the guidance never said when not to write a test. Dodds argues that modern tools make high-level tests cheap; at Fin's scale, test duration itself became the bottleneck. Source code grows about 25% every six weeks and the test suite grows even faster, while tooling optimizations (which had brought CI under four minutes) only pay off once. Fin ships over 80 PRs an hour at peak, about one every 45 seconds, and 76% of respondents to an internal poll said they virtually never read the tests in a PR. Fin therefore treats code and tests as a black box and judges outcomes, which is why it chose measurable properties before rewriting: behavioral, isolated, deterministic, and fast, drawn from Kent Beck's Test Desiderata.

*Inference, not stated outright:* restricting each test level by file name probably makes the cheaper levels the easy default, because an agent has to choose a higher level explicitly to get a DOM or a mocked server.

## Core Takeaway

When AI makes writing tests cheap, replace a slow suite with new tests for the same behaviors instead of auditing every existing test. Define the outcomes you want, then measure and enforce them automatically, because engineers will not read every test.

## Technical Details / Code

**Rewrite procedure:**

1. Document all behaviors covered by the current tests in one product area.
2. Remove the existing tests and test guidance for that area.
3. Have Claude write new tests covering all documented behaviors, optimizing for speed.
4. Measure the results against `main` and review. The first experiment included a code review; the repeatable procedure needs almost no human involvement.

**Testing harness — lint rules:**

| Banned | Why | Replacement |
| --- | --- | --- |
| Real timers or sleeps | Waiting makes tests slow and flaky | A `clock` fixture that fakes every timer and advances only when the test says so |
| Reading the clock, such as `Date.now()` | A test can pass today and fail on New Year's Eve | Every test starts at the same fixed moment |
| `waitFor` | Polling until an assertion passes hides what the test is waiting for | Wait for what a user would see with a `findBy` query |
| Test IDs | Ties tests to component internals rather than behavior | Find elements by role, label, or text, as a user does |
| Custom timeouts | A longer timeout hides a slow or flaky cause | No replacement named; the rule blocks extending the timeout |

**Filename-scoped pyramid levels:** each test declares its level in its file name, for example `plan.unit.test.ts`, and the level decides what it can do.

- Unit tests: no DOM and no network.
- Component tests: a DOM but no network.
- Feature tests: a mocked server.

**Diagnostic test runner:** runs a test file and reports CPU cost, leaked listeners on `window`, and failures when rerun at year end, on a leap day, and across a daylight saving time change. Fin added these checks after some tests depended on the real date and the machine's timezone, which could fail at New Year or on a laptop in another country.

**Results:**

- The first rewritten product area ran in about 25% of the time and scored higher on coverage, readability, isolation, and determinism.
- Eight product areas have been rewritten so far. Their total test duration fell by 73%, and the suites changed shape from a trophy to a pyramid.
- Mutation score held or improved in five of the eight areas and dipped very slightly in the other three. Fin uses mutation testing, which Matt Pocock introduced to the author, because it is more useful than test coverage.
- Projected for the rest of the repo: the suite runs in the same time as today on about 55% of the compute, using 18 shards instead of 32. Fin expects the saving to compound as the codebase grows.

## Caveats / Gotchas

- **Test IDs:** banning test IDs surfaced elements with no accessible name, such as an icon-only badge and a status dot shown only by color. Fin changed the rewrite to add accessible names instead of falling back to test IDs. In the [replies to Brian's post](https://x.com/petertcg_/status/2137519748187636071), a commenter argued that systematic test IDs allow statically generated, typed Page Object Models that fail to compile when a locator no longer exists or no longer works after a change, and that agents write better tests when they get compile-time errors rather than runtime ones. Banning test IDs gives up that compile-time check.
- **Scope of results:** only eight product areas have been rewritten; the 55% compute figure is a projection. Mutation scores were not uniformly preserved.
- **Scale:** Fin notes that Dodds' argument may hold for many projects. The pyramid shift was driven by Fin's volume.

## How to Apply

- **Code:** Turn recurring test problems into lint rules whose errors name the replacement, and restrict DOM and network access by test file name.
- **Skills:** Keep testing skills short and move rules that must always hold into lint rules and test tooling.
- **Hooks:** Run a diagnostic test runner that reports CPU cost, leaked listeners, and date-dependent failures, so the agent sees more than pass or fail.
- **Plan files:** Pilot a rewrite on one product area: document covered behaviors, remove old tests and guidance, rewrite for speed, and compare duration and mutation score against the baseline. Fix the harness when the pilot finds a problem.
