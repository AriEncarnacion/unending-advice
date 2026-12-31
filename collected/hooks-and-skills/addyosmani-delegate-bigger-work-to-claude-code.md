---
type: Collected Advice
title: "Addy Osmani: Hand Claude Code bigger work by letting it verify its own results"
description: "Twelve practices for delegating larger tasks to Claude Code: teach it to run and test the app, define measurable outcomes, settle unclear decisions up front, run long jobs in the cloud, and review the riskiest changes first."
resource: https://x.com/addyosmani/status/2136723307953262903
tags:
  - claude-code
  - verification
  - delegation
  - skills
  - hooks
  - cloud-sessions
  - code-review
status: stable
sources:
  - id: x-2136723307953262903
    resource: https://x.com/addyosmani/status/2136723307953262903
    title: Addy Osmani (@addyosmani) on X — How to hand Claude Code bigger work
    author: human:addyosmani
    x-ua-post-id: "2136723307953262903"
    x-ua-published-at: 2026-12-26T07:18:29.000Z
    x-ua-author-id: "35432643"
    x-ua-conversation-id: "2136723307953262903"
x-ua-id: addyosmani-delegate-bigger-work-to-claude-code
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Addy Osmani (@addyosmani)
  handle: addyosmani
  x_user_id: "35432643"
  actor: human:addyosmani
x-ua-posted-at: 2026-12-26T07:18:29.000Z
x-ua-posted-at-basis: x-2136723307953262903
x-ua-latest-source-at: 2026-12-26T07:18:29.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - skills
  - hooks
  - plan-files
  - code
x-ua-why:
  summary: Passing tests do not prove that an application starts or works, and every check that only a person can run keeps that person in the loop. Giving Claude the means to start, test, and verify the app itself lets it take on larger outcomes. Broad delegation also risks early wrong guesses and more output than a person can review, so Osmani settles design questions before the run, sets permission boundaries, and reviews the hardest-to-undo changes first.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/addyosmani-delegate-bigger-work-to-claude-code.png
  alt: Dithered flat blue ink drawing of a closed laptop cabled to a cloud beside a conveyor carrying packages through an inspection gate, with the package under inspection highlighted in pink.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2136723307953262903
    posted-at: 2026-12-26T07:18:29.000Z
    recorded-at: 2026-12-30
    author: human:addyosmani
    why: Passing tests do not prove that an application starts or works, and every check that only a person can run keeps that person in the loop. Giving Claude the means to start, test, and verify the app itself lets it take on larger outcomes. Broad delegation also risks early wrong guesses and more output than a person can review, so Osmani settles design questions before the run, sets permission boundaries, and reviews the hardest-to-undo changes first.
x-ua-relations:
  - type: see_also
    id: boris-cherny-how-i-use-claude-code
    path: /hooks-and-skills/boris-cherny-how-i-use-claude-code.md
    note: Another author's workflow for delegating work to Claude Code
  - type: see_also
    id: claude-devs-rethinking-long-session-best-practices
    path: /hooks-and-skills/claude-devs-rethinking-long-session-best-practices.md
    note: Related guidance on long-running Claude Code sessions
  - type: see_also
    id: thariq-taste-decisions-prompt
    path: /hooks-and-skills/thariq-taste-decisions-prompt.md
    note: Surfacing decisions before an agent makes them
---

# Addy Osmani: Hand Claude Code bigger work by letting it verify its own results

Sources:

- [Addy Osmani (@addyosmani) on X](https://x.com/addyosmani/status/2136723307953262903) — Dec 25, 2026, article [How to hand Claude Code bigger work](https://x.com/i/article/2135994655087202304)

## Why it works

- Passing tests do not prove that an application starts or works, and every check that only a person can run keeps that person in the loop. Giving Claude the means to start, test, and verify the app itself lets it take on larger outcomes. Broad delegation also risks early wrong guesses and more output than a person can review, so Osmani settles design questions before the run, sets permission boundaries, and reviews the hardest-to-undo changes first.
- A narrow request such as fixing one crash produces one fixed crash. Asking for the broader outcome, and providing the crash reports, version-to-commit mapping, and reproduction steps, lets Claude find root causes; in his demo it traced 11 of 12 crash reports to two causes.
- Claude tends to follow a prescribed process even when a more efficient path exists. A measurable target gives it a way to iterate on its own.
- On a long task, decisions the user forgot to mention become guesses. Settling them before starting avoids discovering a wrong first assumption hours later.

## The Technique

### 1. Teach Claude how to run and test the app

Run `/run-skill-generator` so Claude learns the startup process once and writes it down as a skill. Read the generated skill before committing it. Use `/verify` or the desktop Browser pane to check changes in the running app. For stronger verification, Osmani points to end-to-end tests, feature maps, property tests, TLA+, Lean, and multi-agent adversarial reviews.

### 2. Give Claude the whole problem

> Look at the crash reports in crash-reports/ and find the causes behind most of them. Reproduce each one, fix it, and show me it no longer happens. Then tell me what access you were missing, so that you could do this every week without me.

Start in one area and read the first couple of fixes in detail. Claude's answer to the last sentence is a list of access to connect next. To generalize, raise the last small request by one level, for example from "fix this test" to "fix all our flaky tests and keep them fixed".

### 3. Describe the outcome and leave the steps to Claude

> The CSV export in src/export.js is too slow. Get an export of 20,000 readings under 100 ms, with the same output as today and every test still passing. How you get there is up to you. Show me the times before and after.

In his run, exporting 20,000 readings dropped from 3.2 seconds to about 40 milliseconds with identical output. Prefer a numeric target; otherwise use a failing test, a screenshot, or the previous version. Use `/goal` for longer runs. Write out the steps only when the order matters, such as for a release.

### 4. Have Claude interview you before a big job

> I want to let customers download their tide history as CSV from this project. Before you plan or write anything, look at the code, then interview me about what's still unclear. Ask one question at a time, start with the ones where my answer would change the design, and give me your best guess with each. Stop when the rest no longer matters, and sum up what we decided.

Do the interview before launch and pass the summary to a cloud session. For unfamiliar code, first ask Claude to point out what you don't know that you don't know. For decisions that arise mid-run, add:

> Keep an implementation-notes.md as you go. If you have to depart from what we agreed, take the safer option, write down what you did and why, and carry on.

Read that file first when you return.

### 5. Challenge conclusions with a second Claude

> Have one subagent list everything wrong with server.js. Then have a second, fresh subagent try to prove each finding wrong by running the code. Show me only the ones that survive, with what you ran.

Asking Claude to verify its own analysis mostly rechecks its assumptions. Reserve the extra cost for critical code. For race conditions, have Claude model the scenario in TLA+ and reproduce the failing sequence in the real code before fixing it.

### 6. Use a Stop hook to run tests

```json
{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          { "type": "command", "command": "npm test >&2 || { echo 'Tests failed'; exit 2; }" }
        ]
      }
    ]
  }
}
```

Commit this to `.claude/settings.json` for desktop and cloud sessions; threads in a Project rely on CI instead. Use a subset of tests if the suite is slow.

### 7. Turn a repeated correction into a rule

> You used the old date helper again. Add a short rule to CLAUDE.md so this doesn't happen next time, say where the new helper is, and show me the line before you save it.

If Claude was missing context rather than a rule, ask: "What would you have needed to see to get this right the first time?" and connect that log, ticket, or document. Keep `CLAUDE.md` under about 200 lines, put full processes in skills, and periodically audit it with `/doctor prompt-audit CLAUDE.md`, especially when switching models.

### 8. Set auto mode boundaries in plain language

```json
{
  "autoMode": {
    "soft_deny": [
      "$defaults",
      "Deleting or rewriting anything under data/tide-archive/"
    ],
    "allow": [
      "$defaults",
      "Restarting the harbor-log dev server on port 4000"
    ]
  }
}
```

- `soft_deny` can be overridden for a specific action on request, `hard_deny` cannot, and `allow` covers common actions that get stuck. Include `"$defaults"` to keep default behavior.
- Configure auto mode in `~/.claude/settings.json`, which cloud sessions cannot read; write the same rules as plain sentences in the repo's root `CLAUDE.md` for cloud use.
- Auto mode usually approves file edits inside the project without checking these rules. Also commit a permissions deny rule such as `Edit(data/tide-archive/**)`, and keep `soft_deny` for shell commands like `rm`.

### 9. Move long jobs to the cloud

Start a cloud session, or choose Continue in cloud from a local session, so the task continues with the laptop closed. Push the current branch first. Each session has its own copy of the repo; a Project can launch and manage several sessions from one outcome. In the terminal, use `claude --cloud` to start, `/desktop` to move to the desktop app, and `claude --teleport` to bring a cloud session back. For work that must stay local, use Remote Control (`/rc`) to monitor it from a phone while the laptop remains on.

### 10. Automate recurring chores

After asking for the same chore twice, schedule it weekly in the cloud with Scheduled tasks or `/schedule`. Start with one boring, easy-to-review chore in one repository.

> Go through our recent CI runs and pick the flakiest test that doesn't have an open pull request yet. Fix its root cause. Then open a draft pull request showing that it failed before, and passes 20 times in a row now. If you can't find one, or can't reproduce it, skip the pull request and tell me what you checked.

If a scheduled run produces a bad pull request, fix that change and have Claude update its instructions. Scheduled tasks include all connectors by default; remove those the task does not need.

### 11. Let Claude prepare pull requests for merge

```shell
git status
/ship
```

`/ship` prepares the pull request, handles tests and review comments, and leaves the merge to you. In the cloud, create the pull request from the session and turn on Auto-fix (requires the Claude GitHub App).

### 12. Decide what to review before reading the code

> Before I read the code: which of these changes would be hardest to undo if it's wrong? For each change, show me what you ran to check it. Then list what you didn't check, and any decision you made that I should know about.

Repeat one of Claude's checks yourself, since the report is Claude's own account. Focus manual review on changes that are hard or expensive to roll back, such as authentication, billing, deleting data, and migrations. Use a side chat (`/btw`) to ask about work in progress without adding to the main conversation.

## Caveats

- Start Stop hooks from a passing test suite and make sure they do not conflict with the prompt. In one example, a prompt restricted edits to one file while a failing test required changing another, creating a loop. After eight consecutive blocks, Claude Code overrides the next one and ends the turn.
- `/ship` can commit all uncommitted changes and checks only file names for secrets, not file contents. Disable auto-merge if you want to control merging yourself, and protect the branch if Claude must never merge.
- A cloud diff can omit changes that have not been pushed; have Claude commit and push them first.
- Some features described are beta or research previews.

## How to Apply

- **Skills:** generate and review a skill for running the app, and reuse the outcome-based and pre-run interview prompts for large tasks.
- **Hooks:** commit a Stop hook that runs a fast test subset before Claude finishes.
- **Plan files:** record the desired outcome, measurable completion criteria, constraints, decisions from the interview, and which changes need manual review.
- After each large task, find the single point where you still had to step in and fix it with a skill, a check, or a connector. Keep a list of what failed and revisit it when a new model arrives.
