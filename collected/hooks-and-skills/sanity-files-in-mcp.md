---
type: Collected Advice
title: "Sanity: Move files through MCP with one-use upload URLs, never base64 in context"
description: Base64-encoding a 178 KB image into an agent's context costs ~161,000 tokens and CLI fallbacks break in sandboxed environments; Sanity solved 500k+ agent uploads with one-use upload URLs and cut server upload memory 99.96% using fetch redirect error.
resource: https://www.sanity.io/engineering/what-half-a-million-agent-uploads-taught-us-about-files-in-mcp
tags:
  - mcp
  - files
  - token-efficiency
  - uploads
  - agents
  - infrastructure
status: stable
sources:
  - id: sanity-mcp-files-blog
    resource: https://www.sanity.io/engineering/what-half-a-million-agent-uploads-taught-us-about-files-in-mcp
    title: What half a million agent uploads taught us about files in MCP
    author: human:ai_ftw_
    x-ua-author-name: Daniel Shapiro
    x-ua-published-at: 2026-12-09
  - id: x-2130684034498076713
    resource: https://x.com/ai_ftw_/status/2130684034498076713
    title: Daniel Shapiro (@ai_ftw_) on X
    author: human:ai_ftw_
    x-ua-post-id: "2130684034498076713"
    x-ua-published-at: 2026-12-09T15:20:34.000Z
    x-ua-author-id: "2081721520921952256"
    x-ua-conversation-id: "2130684034498076713"
x-ua-id: sanity-files-in-mcp
x-ua-entry-kind: collected
x-ua-category: hooks-and-skills
x-ua-author:
  display: Daniel Shapiro (@ai_ftw_)
  handle: ai_ftw_
  x_user_id: "2081721520921952256"
  actor: human:ai_ftw_
x-ua-posted-at: 2026-12-09T15:20:34.000Z
x-ua-posted-at-basis: x-2130684034498076713
x-ua-latest-source-at: 2026-12-09T15:20:34.000Z
x-ua-saved-at: 2026-12-30
x-ua-apply-to:
  - code
  - skills
  - plan-files
x-ua-why:
  summary: Passing binary files through model context as base64 blows up token budgets (~161k tokens for 178 KB) and CLI workarounds fail in egress-restricted sandboxes or require separate auth; issuing a one-use upload URL lets the agent POST bytes directly out of band without ever touching the context window.
  section: Why it works
x-ua-thumbnail:
  resource: /assets/thumbnails/sanity-files-in-mcp.png
  alt: Dithered blue ink drawing of a clogged funnel overflowing with film reels on the left beside a pink-highlighted direct brass pneumatic tube and perforated ticket voucher on the right.
x-ua-version: 1
x-ua-revisions:
  - version: 1
    type: create
    source: x-2130684034498076713
    posted-at: 2026-12-09T15:20:34.000Z
    recorded-at: 2026-12-30
    author: human:ai_ftw_
    why: Passing binary files through model context as base64 blows up token budgets (~161k tokens for 178 KB) and CLI workarounds fail in egress-restricted sandboxes or require separate auth; issuing a one-use upload URL lets the agent POST bytes directly out of band without ever touching the context window.
x-ua-relations:
  - type: see_also
    id: greggberry-mcp-is-your-website
    path: /hooks-and-skills/greggberry-mcp-is-your-website.md
    note: Complementary production MCP design pattern focused on out-of-band file transport
---

# Sanity: Move files through MCP with one-use upload URLs, never base64 in context

Sources:

- [What half a million agent uploads taught us about files in MCP](https://www.sanity.io/engineering/what-half-a-million-agent-uploads-taught-us-about-files-in-mcp) — Daniel Shapiro, Sanity engineering blog, Dec 9, 2026
- [Daniel Shapiro (@ai_ftw_) on X](https://x.com/ai_ftw_/status/2130684034498076713) — Dec 9, 2026

## Why it works

**Binary bytes must bypass the model context.** MCP has no built-in file transport yet. When Sanity first base64-encoded images into MCP tool arguments, a single **178 KB** image expanded to **~161,000 tokens**—and made two trips through the model (once read into context, once retyped as a tool argument).

**Why "just use the CLI" breaks in production.** Sanity shipped a CLI upload command and asked agents to report failures. Sandboxed agents with restricted network egress couldn't install the CLI or hit external Assets API hosts, and agents that *could* run it had to authenticate separately instead of reusing their MCP OAuth session.

**One-use upload URLs solve both.** The agent calls an MCP tool once to mint a scoped, one-use upload URL (reusing MCP auth), then `POST`s the raw bytes directly from its sandbox to that URL. Bytes never enter the context window, enabling 500,000+ agent uploads including a 24,000-asset single-day migration.

## Bonus Server-Side Finding: Streaming Uploads in Node / Undici

Under concurrent upload load (16 in-flight 50 MiB assets), Sanity's server held ~800 MiB in RAM because Node's Undici `fetch` defaults to `redirect: 'follow'`, which buffers the entire request body in memory in case it must replay on a redirect. Setting a single flag let the body stream straight through and cut memory use **99.96%** (from ~800 MiB to ~0.3 MiB):

```js
// Safe whenever the upload endpoint will never redirect
fetch(input, { ...init, redirect: "error" });
```

## How to Apply

- **Code:** In any MCP server that accepts attachments, expose a tool that mints a short-lived, single-use upload URL (plus a public-URL fetch option when assets are already hosted). Never accept base64 file payloads in MCP tool schemas.
- **Code (Node servers):** Pass `redirect: "error"` on streaming `fetch` upload proxies so Undici does not clone full request bodies in memory.
- **Plan files:** Pair with [Gregg Berry: Treat your MCP as your company's website for agents](/hooks-and-skills/greggberry-mcp-is-your-website.md) when designing production MCP capabilities.
