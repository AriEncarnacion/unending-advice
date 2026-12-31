#!/usr/bin/env node
/**
 * One-time deterministic conversion of the knowledge base to OKF v0.3.
 * Entry bodies below the closing frontmatter delimiter stay byte-identical.
 */

import { execFileSync } from "node:child_process";
import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { dumpYaml, splitFrontmatter } from "./kb.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const STORE = "/cursor/stores/bot/okf-migration";
const CATALOGED_DATES = new Map();
const GITHUB_BLOB = "https://github.com/AriEncarnacion/unending-advice/blob/main";
const SNOWFLAKE_EPOCH = 1288834974657n;

const AUTHORS = {
  diegohaz: {
    display: "@diegohaz",
    handle: "diegohaz",
    x_user_id: "56391956",
    actor: "human:diegohaz",
  },
  brian_scanlan: {
    display: "Brian Scanlan (@brian_scanlan)",
    handle: "brian_scanlan",
    x_user_id: "42494932",
    actor: "human:brian_scanlan",
  },
  bcherny: {
    display: "Boris Cherny (@bcherny)",
    handle: "bcherny",
    x_user_id: "159337660",
    actor: "human:bcherny",
  },
  emilkowalski: {
    display: "Emil Kowalski (@emilkowalski)",
    handle: "emilkowalski",
    x_user_id: "1255500442898964481",
    actor: "human:emilkowalski",
  },
  trq212: {
    display: "Thariq (@trq212)",
    handle: "trq212",
    x_user_id: "352806502",
    actor: "human:trq212",
  },
  theo: {
    display: "Theo (@theo)",
    handle: "theo",
    x_user_id: "786375418685165568",
    actor: "human:theo",
  },
  semantic_mess: {
    display: "Pablo Gupta (@semantic_mess, Serval)",
    handle: "semantic_mess",
    x_user_id: "1382077800291586055",
    actor: "human:semantic_mess",
  },
  greggberry_: {
    display: "Gregg Berry (@greggberry_)",
    handle: "greggberry_",
    x_user_id: "3342111909",
    actor: "human:greggberry_",
  },
  hewarsaber: {
    display: "Hewar (@hewarsaber)",
    handle: "hewarsaber",
    x_user_id: "1727654155680968704",
    actor: "human:hewarsaber",
  },
};

const PERSONAL_AUTHOR = {
  display: "Kawaruuu (me)",
  handle: "Kawaruuu3",
  actor: "human:Kawaruuu3",
};

const THUMBNAILS = {
  "diegohaz-pure-css-squircles": {
    file: "squircles.png",
    alt: "Dithered blue ink drawing of a rounded square corner measured by a pink compass.",
  },
  "diegohaz-oklch-tactile-buttons": {
    file: "tactile-buttons.png",
    alt: "Dithered drawing of two blue circular buttons flanking a raised pink rectangular button.",
  },
  "diegohaz-pure-css-rolling-numbers": {
    file: "rolling-numbers.png",
    alt: "Dithered pink mechanical counter with five rolling digit drums.",
  },
  "diegohaz-css-toolbar-separators": {
    file: "toolbar-separators.png",
    alt: "Dithered toolbar of blue controls divided by a pink vertical separator and blue rules.",
  },
  "serval-design-system-foundations": {
    file: "serval.png",
    alt: "Dithered stacked platforms in blue with a pink top slab, showing layered surfaces.",
  },
  "emil-kowalski-composable-ui-skills": {
    file: "emil-skills.png",
    alt: "Dithered drawing of blue pens, a pink utility knife, a small flower, and a standing mirror.",
  },
  "agent-native-ds-compliance-blueprint": {
    file: "compliance-blueprint.png",
    alt: "Dithered drawing of a crumpled blueprint, a pink caliper, a crane hook, and a blue vise.",
  },
  "production-evals-and-infra": {
    file: "agent-evals.png",
    alt: "Dithered rows of blue terminals with a pink stamp, a dark block, and a blank sheet in front.",
  },
  "production-agent-patterns": {
    file: "legal-tech.png",
    alt: "Dithered law books, a pink sealed document with a magnifying glass, a pen, and scales of justice.",
  },
  "boris-cherny-how-i-use-claude-code": {
    file: "boris-claude-code.png",
    alt: "Dithered clipboard, three blue trays, a pink mechanical assembly, and a stamp.",
  },
  "fin-rewrite-test-suite": {
    file: "fin-rewrite-test-suite.png",
    alt: "Dithered blue ink drawing of a tangled heap of old punched tape and wires beside a stepped pyramid of blocks highlighted in pink, with a stopwatch in front.",
    pageAsset: "asset:fin-test-rewrite.jpg",
  },
  "hewar-agent-design-process": {
    file: "hewar-agent-design-process.png",
    alt: "Dithered fan of blue screen mockups feeding a pink machine that outputs crumpled paper.",
  },
  "greggberry-mcp-is-your-website": {
    file: "greggberry-mcp-is-your-website.png",
    alt: "Dithered browser window, keypad, open book, pink bug tile, and a blue engine.",
  },
  "thariq-taste-decisions-prompt": {
    file: "thariq-taste-decisions-prompt.png",
    alt: "Dithered open notebook with a pen beside a branching plant whose pink bloom is a decision node.",
  },
  "theo-claude-codebase-prompts": {
    file: "theo-claude-codebase-prompts.png",
    alt: "Dithered pink magnifying glass over tangled blue parts beside a compartmented tray of sorted pieces.",
  },
  "agent-design-system-foundations": {
    file: "agent-design-system-foundations.png",
    alt: "Dithered spirit level and book above stacked pink token trays.",
    bundle: "my-perspectives",
  },
  "narrow-skills-vs-bundled-prompts": {
    file: "narrow-skills-vs-bundled-prompts.png",
    alt: "Dithered row of four pink capsules beside a dense blue bundle of papers.",
    bundle: "my-perspectives",
  },
  "prompting-style-and-verification": {
    file: "prompting-style-and-verification.png",
    alt: "Dithered blank card, a laptop under a magnifying glass, and a pink loupe.",
    bundle: "my-perspectives",
  },
  "verification-evals-and-proof": {
    file: "verification-evals-and-proof.png",
    alt: "Dithered blue ink drawing of a machined part in a tray, set apart from an inspection gauge and a stamp, beside a sealed evidence folder highlighted in pink.",
    pageAsset: "asset:perspective-verification.png",
    bundle: "my-perspectives",
  },
};

const ARTICLE_DATES = {
  "https://fin.ai/blog/should-you-rewrite-your-whole-test-suite": {
    published: "2026-12-22",
    title: "Should you rewrite your whole test suite?",
    author: "human:John-McDowell",
    authorName: "John McDowell",
  },
  "https://www.serval.com/blog/design-system-foundations": {
    published: "2026-12-23",
    title: "Serval design system foundations",
    author: "human:semantic_mess",
    authorName: "Pablo Gupta",
  },
  "https://aiforui.dev/": { title: "AI for UI" },
  "https://aiforui.dev/prompts": { title: "AI for UI prompts" },
  "https://github.com/emilkowalski/skills": { title: "emilkowalski/skills" },
  "https://github.com/emilkowalski/skills/pull/78": {
    published: "2026-12-25T22:36:36Z",
    title: "Merge the animation skills into two, with six ways to use improve-animations",
    author: "human:emilkowalski",
  },
  "https://github.com/emilkowalski/skills/pull/79": {
    published: "2026-12-26",
    title: "emilkowalski/skills PR 79",
  },
  "https://github.com/emilkowalski/skills/pull/80": {
    published: "2026-12-26T21:33:13Z",
    title: "emilkowalski/skills PR 80",
  },
  "https://github.com/emilkowalski/skills/pull/81": {
    published: "2026-12-26T23:21:55Z",
    title: "emilkowalski/skills PR 81",
  },
  "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents": {
    published: "2026-01-09",
    title: "Demystifying evals for AI agents",
    author: "team:anthropic",
  },
  "https://legora.com/engineering/building-scalable-evals-infrastructure-for-legal-agents": {
    published: "2026-09-11",
    title: "Building scalable evals infrastructure for legal agents",
    author: "team:legora",
  },
  "https://modal.com/blog/how-legora-runs-thousand-scale-parallel-agent-evals-on-modal-sandboxes": {
    published: "2026-10-19",
    title: "How Legora runs thousand-scale parallel agent evals on Modal sandboxes",
    author: "team:modal",
  },
  "https://www.anthropic.com/research/harness-design-long-running-apps": {
    published: "2026-03-24",
    title: "Harness design for long-running apps",
    author: "team:anthropic",
  },
  "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents": {
    published: "2025-11-26",
    title: "Effective harnesses for long-running agents",
    author: "team:anthropic",
  },
  "https://developers.openai.com/api/docs/guides/trace-grading": {
    published: "2026-06-03",
    title: "Trace grading",
    author: "team:openai",
  },
  "https://designsystem.ny.gov/about/updates/nysds-mcp-server/": {
    published: "2026-11-11",
    title: "NYS Design System MCP server",
    author: "team:nysds",
  },
  "https://samrose.me/blog/ds-harness/": {
    published: "2026-12-07",
    title: "ds-harness",
    author: "human:sam-rose",
  },
  "https://github.com/sam-b-rose/design-system-harness": {
    title: "sam-b-rose/design-system-harness",
  },
  "https://www.harvey.ai/blog/introducing-legal-agent-benchmark-2-0": {
    published: "2026-12-17T17:00:00.000Z",
    title: "Introducing Legal Agent Benchmark 2.0",
    author: "team:harvey",
  },
  "https://www.harvey.ai/blog/how-harvey-is-building-reviews-and-verification": {
    published: "2026-11-19T18:00:00.000Z",
    title: "How Harvey is building reviews and verification",
    author: "team:harvey",
  },
  "https://www.harvey.ai/blog/introducing-biglaw-bench": {
    published: "2024-08-29T18:48:00.000Z",
    title: "Introducing BigLaw Bench",
    author: "team:harvey",
  },
  "https://www.thomsonreuters.com/en-us/posts/innovation/rebuilding-for-the-agent-era-the-next-generation-of-cocounsel-legal/": {
    published: "2026-03-10T11:59:26+00:00",
    title: "Rebuilding for the agent era: the next generation of CoCounsel Legal",
    author: "team:thomson-reuters",
  },
  "https://www.thomsonreuters.com/en-us/posts/innovation/why-legal-ai-needs-a-new-standard-inside-thomson-reuters-cocobench/": {
    published: "2026-05-04T19:42:38+00:00",
    title: "Why legal AI needs a new standard: inside Thomson Reuters CoCoBench",
    author: "team:thomson-reuters",
  },
  "https://www.thomsonreuters.com/en-us/posts/innovation/when-legal-ai-is-evaluated-like-legal-work-the-results-change/": {
    published: "2026-08-13T16:07:06+00:00",
    title: "When legal AI is evaluated like legal work, the results change",
    author: "team:thomson-reuters",
  },
  "https://www.hebbia.com/blog/inside-hebbias-deeper-research-agent": {
    published: "2025-07-30",
    title: "Inside Hebbia's deeper research agent",
    author: "team:hebbia",
  },
  "https://www.vals.ai/benchmarks/legal_index": {
    title: "Vals Legal Index",
    author: "team:vals",
  },
  "https://codepen.io/diegohaz/pen/ogWOQWw": {
    title: "Pure CSS rolling number counter",
    author: "human:diegohaz",
  },
};

const POSTED_AT = {
  "diegohaz-css-toolbar-separators": {
    at: "2026-12-10T20:05:54.000Z",
    basis: "x-2131118228088975810",
  },
  "diegohaz-pure-css-rolling-numbers": {
    at: "2026-12-13T00:20:38.000Z",
    basis: "x-2131907109495201991",
  },
  "diegohaz-oklch-tactile-buttons": {
    at: "2026-12-18T01:57:09.000Z",
    basis: "x-2133743339505651786",
  },
  "diegohaz-pure-css-squircles": {
    at: "2026-12-24T12:11:22.000Z",
    basis: "x-2136072237145104403",
  },
  "emil-kowalski-composable-ui-skills": {
    at: "2026-12-09T16:22:18.000Z",
    basis: "x-2130699568144863633",
  },
  "boris-cherny-how-i-use-claude-code": {
    at: "2026-12-23T19:36:09.000Z",
    basis: "x-2135821781680509089",
  },
  "theo-claude-codebase-prompts": {
    at: "2026-12-24T20:14:13.000Z",
    basis: "x-2136193752117252340",
  },
  "thariq-taste-decisions-prompt": {
    at: "2026-12-26T20:34:44.000Z",
    basis: "x-2136923689232855137",
  },
  "serval-design-system-foundations": {
    at: "2026-12-23",
    basis: "serval-article",
  },
  "fin-rewrite-test-suite": {
    at: "2026-12-22T12:15:51.000Z",
    basis: "x-2135348590784442790",
  },
  "greggberry-mcp-is-your-website": {
    at: "2026-12-28T00:21:52.000Z",
    basis: "x-2137343237778018380",
  },
  "hewar-agent-design-process": {
    at: "2026-12-28T17:11:32.000Z",
    basis: "x-2137597329800593723",
  },
  "production-evals-and-infra": {
    at: "2025-11-26",
    basis: "anthropic-effective-harnesses",
  },
  "production-agent-patterns": {
    at: "2024-08-29T18:48:00.000Z",
    basis: "harvey-biglaw-bench",
  },
  "agent-native-ds-compliance-blueprint": {
    at: "2026-11-11",
    basis: "nysds-mcp-server",
  },
};

const SYNTHESIS_IDS = new Set([
  "production-evals-and-infra",
  "production-agent-patterns",
  "agent-native-ds-compliance-blueprint",
]);

const HISTORY_SOURCES = {
  "boris-cherny-how-i-use-claude-code": "4bccb91:collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md",
  "emil-kowalski-composable-ui-skills": "4bccb91:collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md",
  "thariq-taste-decisions-prompt": "f4a1c77:collected/hooks-and-skills/thariq-taste-decisions-prompt.md",
};

const WHY_SECTIONS = {
  "fin-rewrite-test-suite": "Why it works",
  "hewar-agent-design-process": "Why",
  "greggberry-mcp-is-your-website": "Why",
  "thariq-taste-decisions-prompt": "Why it works",
};

const WHY_SUMMARIES = {
  "fin-rewrite-test-suite":
    "The value of individual tests is hard to judge across ~100,000 tests, while test cost is easy to measure and AI makes writing tests nearly free.",
};

const COLLECTED_TITLES = {
  "serval-design-system-foundations": "Serval design system foundations for coding agents",
  "emil-kowalski-composable-ui-skills": "Composable UI skills, doctor audits, and disposable tools",
  "diegohaz-oklch-tactile-buttons": "Single-token OKLCH tactile CSS buttons",
  "diegohaz-pure-css-squircles": "Pure CSS squircles with compensated border-radius",
  "agent-native-ds-compliance-blueprint": "Agent-native design system compliance blueprint",
  "boris-cherny-how-i-use-claude-code": "Boris Cherny: How I Use Claude Code Today (12-Part Thread)",
  "theo-claude-codebase-prompts": "Theo: Claude Prompts for Codebase Improvements (10 Prompts)",
  "production-evals-and-infra": "Production agent evals and infrastructure",
  "production-agent-patterns": "Production legal agent verification and eval patterns",
};

const COLLECTED_PATHS = {
  "serval-design-system-foundations": "collected/design-systems/serval-design-system-foundations.md",
  "emil-kowalski-composable-ui-skills": "collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md",
  "diegohaz-oklch-tactile-buttons": "collected/ui-craft/diegohaz-oklch-tactile-buttons.md",
  "diegohaz-pure-css-squircles": "collected/ui-craft/diegohaz-pure-css-squircles.md",
  "agent-native-ds-compliance-blueprint": "collected/design-systems/agent-native-ds-compliance-blueprint.md",
  "boris-cherny-how-i-use-claude-code": "collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md",
  "theo-claude-codebase-prompts": "collected/hooks-and-skills/theo-claude-codebase-prompts.md",
  "production-evals-and-infra": "collected/agent-evals/production-evals-and-infra.md",
  "production-agent-patterns": "collected/legal-tech/production-agent-patterns.md",
};

function snowflakeToIso(id) {
  if (CATALOGED_DATES.has(String(id))) return CATALOGED_DATES.get(String(id));
  const ms = (BigInt(id) >> 22n) + SNOWFLAKE_EPOCH;
  return new Date(Number(ms)).toISOString().replace(/\.\d{3}Z$/, ".000Z");
}

function handleFromAuthor(display) {
  const match = String(display).match(/@([A-Za-z0-9_]+)/);
  if (match) return match[1];
  if (String(display).startsWith("@")) return String(display).slice(1);
  return null;
}

function collectedAuthor(display) {
  const handle = handleFromAuthor(display);
  if (handle && AUTHORS[handle]) return { ...AUTHORS[handle], display };
  return { display };
}

function extractUrls(text) {
  const urls = [];
  const re = /https?:\/\/[^\s)>\]]+/g;
  let match;
  while ((match = re.exec(text))) {
    let url = match[0].replace(/[.,;]+$/, "");
    if (url.includes("](")) url = url.split("](")[0];
    urls.push(url);
  }
  return [...new Set(urls)];
}

function isKeptSource(url) {
  if (url.includes("pbs.twimg.com")) return false;
  if (url.includes("t.co/")) return false;
  if (/^https:\/\/x\.com\/[A-Za-z0-9_]+\/?$/.test(url)) return false;
  if (url.includes("claude.ai/") || url.includes("claude.com/") || url.includes("claude.dev/")) {
    return false;
  }
  return true;
}

function sourceIdFor(url) {
  const post = url.match(/(?:x|twitter)\.com\/[^/]+\/status\/(\d+)/);
  if (post) return `x-${post[1]}`;
  if (url === "https://fin.ai/blog/should-you-rewrite-your-whole-test-suite") return "fin-article";
  if (url === "https://www.serval.com/blog/design-system-foundations") return "serval-article";
  if (url === "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents") {
    return "anthropic-effective-harnesses";
  }
  if (url === "https://www.harvey.ai/blog/introducing-biglaw-bench") return "harvey-biglaw-bench";
  if (url === "https://designsystem.ny.gov/about/updates/nysds-mcp-server/") return "nysds-mcp-server";
  const slug = url
    .replace(/^https?:\/\//, "")
    .replace(/[^A-Za-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 80);
  return slug.toLowerCase();
}

function sourceObject(url, entryAuthor) {
  const id = sourceIdFor(url);
  const post = url.match(/(?:x|twitter)\.com\/([^/]+)\/status\/(\d+)/);
  const article = ARTICLE_DATES[url] || {};
  const source = {
    id,
    resource: url,
  };
  if (article.title) source.title = article.title;
  if (post) {
    const handle = post[1];
    const author = AUTHORS[handle];
    source.title = author ? `${author.display} on X` : `${handle} on X`;
    source.author = author?.actor || `human:${handle}`;
    source["x-ua-post-id"] = post[2];
    source["x-ua-published-at"] = snowflakeToIso(post[2]);
    if (author?.x_user_id) source["x-ua-author-id"] = author.x_user_id;
    source["x-ua-conversation-id"] = post[2];
  } else {
    if (article.author) source.author = article.author;
    else if (entryAuthor?.actor) source.author = entryAuthor.actor;
    if (article.authorName) source["x-ua-author-name"] = article.authorName;
    if (article.published) source["x-ua-published-at"] = article.published;
  }
  return source;
}

function collectSourceUrls(data, body) {
  const urls = [];
  if (data.source_url) urls.push(data.source_url);
  if (Array.isArray(data.sources)) urls.push(...data.sources);
  if (Array.isArray(data.revisions)) {
    for (const revision of data.revisions) {
      if (revision.cause) urls.push(revision.cause);
    }
  }
  urls.push(...extractUrls(body));
  const authorHandle = handleFromAuthor(data.author);
  return [...new Set(urls.filter(isKeptSource))].filter((url) => {
    const post = url.match(/(?:x|twitter)\.com\/([^/]+)\/status\/(\d+)/);
    if (!post) return true;
    if (!authorHandle) return true;
    return post[1] === authorHandle;
  });
}

function latestSourceAt(sources, fallback) {
  const dates = sources
    .map((source) => source["x-ua-published-at"])
    .filter(Boolean)
    .map((value) => (value.length === 10 ? `${value}T00:00:00.000Z` : value.replace(/\+00:00$/, "Z")));
  dates.sort();
  return dates.at(-1) || fallback;
}

function thumbnailMeta(id, bundle) {
  const thumb = THUMBNAILS[id];
  if (!thumb) return null;
  const meta = {
    resource: `/assets/thumbnails/${id}.png`,
    alt: thumb.alt,
  };
  if (thumb.pageAsset) meta["page-asset"] = thumb.pageAsset;
  return meta;
}

function whyMeta(id, summary) {
  return {
    summary: WHY_SUMMARIES[id] || summary,
    section: WHY_SECTIONS[id] || "Core Takeaway",
  };
}

function revisionRecords(data, sources, posted) {
  const records = [
    {
      version: 1,
      type: "create",
      source: posted.basis,
      "posted-at": posted.at,
      "recorded-at": data.date_saved,
      author: collectedAuthor(data.author).actor || collectedAuthor(data.author).display,
      why: WHY_SUMMARIES[data.id] || data.summary,
    },
  ];
  for (const revision of data.revisions || []) {
    const cause = revision.cause;
    const source = sources.find((item) => item.resource === cause);
    records.push({
      version: revision.version,
      type: revision.type || "update",
      source: source?.id || sourceIdFor(cause),
      "posted-at": source?.["x-ua-published-at"] || posted.at,
      "recorded-at": revision.date,
      author: collectedAuthor(data.author).actor || collectedAuthor(data.author).display,
      change: revision.change,
      why: revision.why,
    });
  }
  records.sort((a, b) => String(a["posted-at"]).localeCompare(String(b["posted-at"])) || a.version - b.version);
  return records;
}

function collectedFrontmatter(data, body, filePath) {
  const author = collectedAuthor(data.author);
  const urls = collectSourceUrls(data, body);
  const sources = urls.map((url) => sourceObject(url, author));
  const authorPosts = sources
    .filter((source) => source["x-ua-post-id"] && source.author === author.actor)
    .sort((a, b) => a["x-ua-published-at"].localeCompare(b["x-ua-published-at"]));
  if (authorPosts.length) {
    const conversationId = authorPosts[0]["x-ua-post-id"];
    for (const source of authorPosts) source["x-ua-conversation-id"] = conversationId;
  }
  const posted = POSTED_AT[data.id];
  if (!posted) throw new Error(`No posted-at mapping for ${data.id}`);
  const seeAlso = (data.see_also || []).map((item) => ({
    type: "see_also",
    id: item.id,
    path: `/${COLLECTED_PATHS[item.id].replace(/^collected\//, "")}`,
    note: item.note,
  }));
  const frontmatter = {
    type: "Collected Advice",
    title: data.title,
    description: data.summary,
    resource: data.source_url,
    tags: data.tags,
    status: "stable",
    sources,
    "x-ua-id": data.id,
    "x-ua-entry-kind": "collected",
    "x-ua-category": data.category,
    "x-ua-author": author,
    "x-ua-posted-at": posted.at,
    "x-ua-posted-at-basis": posted.basis,
    "x-ua-latest-source-at": latestSourceAt(sources, posted.at),
    "x-ua-saved-at": data.date_saved,
    "x-ua-apply-to": data.apply_to,
    "x-ua-why": whyMeta(data.id, data.summary),
    "x-ua-thumbnail": thumbnailMeta(data.id, "collected"),
    "x-ua-version": data.version || 1,
    "x-ua-revisions": revisionRecords(data, sources, posted),
  };
  if (data.updated) frontmatter["x-ua-updated-at"] = data.updated;
  if (SYNTHESIS_IDS.has(data.id)) frontmatter["x-ua-synthesis"] = true;
  if (seeAlso.length) frontmatter["x-ua-relations"] = seeAlso;
  if (filePath) frontmatter; // keep signature used
  return frontmatter;
}

function collectedGithubUrl(id) {
  const path = COLLECTED_PATHS[id];
  if (!path) throw new Error(`No collected path for ${id}`);
  return `${GITHUB_BLOB}/${path}`;
}

function personalFrontmatter(data) {
  const draws = data.draws_from || [];
  const sources = draws.map((item) => ({
    id: item.id,
    resource: collectedGithubUrl(item.id),
    title: COLLECTED_TITLES[item.id] || item.id,
  }));
  const frontmatter = {
    type: "Personal Perspective",
    title: data.title,
    description: data.summary,
    tags: data.tags,
    status: data.status === "adopted" ? "stable" : data.status,
    sources,
    "x-ua-id": data.id,
    "x-ua-entry-kind": "personal-perspective",
    "x-ua-category": data.category,
    "x-ua-author": PERSONAL_AUTHOR,
    "x-ua-created-at": data.date_created,
    "x-ua-updated-at": data.updated,
    "x-ua-apply-to": data.apply_to,
    "x-ua-draws-from": draws.map((item) => ({
      id: item.id,
      note: item.note,
      resource: collectedGithubUrl(item.id),
    })),
    "x-ua-positions": (data.positions || []).map((item) => ({
      source: item.source,
      stance: item.stance,
      resource: collectedGithubUrl(item.source),
    })),
    "x-ua-tensions": data.tensions,
    "x-ua-thumbnail": thumbnailMeta(data.id, "my-perspectives"),
    "x-ua-version": 1,
  };
  if (data.status === "adopted") frontmatter["x-ua-adoption"] = "adopted";
  return frontmatter;
}

function renderEntry(frontmatter, bodyBytes) {
  const yaml = dumpYaml(frontmatter);
  return Buffer.concat([Buffer.from(`---\n${yaml}\n---\n`), bodyBytes]);
}

async function convertFile(filePath, kind) {
  const source = await readFile(join(ROOT, filePath));
  const parsed = splitFrontmatter(source, filePath);
  if (parsed.data?.type) {
    return { skipped: true, bodyBytes: parsed.bodyBytes, id: parsed.data["x-ua-id"] };
  }
  const data = parsed.data;
  const frontmatter =
    kind === "collected"
      ? collectedFrontmatter(data, parsed.body, filePath)
      : personalFrontmatter(data);
  const output = renderEntry(frontmatter, parsed.bodyBytes);
  await writeFile(join(ROOT, filePath), output);
  return { skipped: false, bodyBytes: parsed.bodyBytes, id: data.id, frontmatter, body: parsed.body };
}

async function writeHistorySnapshot(id, spec) {
  const original = execFileSync("git", ["show", spec], { cwd: ROOT });
  const parsed = splitFrontmatter(original, spec);
  const data = parsed.data;
  const frontmatter = collectedFrontmatter(
    { ...data, version: 1, revisions: [], updated: undefined },
    parsed.body,
    spec,
  );
  frontmatter.type = "Advice Revision";
  frontmatter.status = "deprecated";
  frontmatter.superseded_by = `/${data.category}/${id}.md`;
  frontmatter["x-ua-original-id"] = id;
  frontmatter["x-ua-version"] = 1;
  const dir = join(ROOT, "collected/history", id);
  await mkdir(dir, { recursive: true });
  await writeFile(join(dir, "v1.md"), renderEntry(frontmatter, parsed.bodyBytes));
}

async function copyThumbnails() {
  await mkdir(join(ROOT, "collected/assets/thumbnails"), { recursive: true });
  await mkdir(join(ROOT, "my-perspectives/assets/thumbnails"), { recursive: true });
  for (const [id, thumb] of Object.entries(THUMBNAILS)) {
    const bundle = thumb.bundle || "collected";
    const from =
      id === "verification-evals-and-proof"
        ? join(STORE, "sample-okf/my-perspectives/assets/thumbnails/verification-evals-and-proof.png")
        : join(STORE, "thumbnails", thumb.file);
    await copyFile(from, join(ROOT, bundle, "assets/thumbnails", `${id}.png`));
  }
}

async function writeProcessing(collectedEntries) {
  const sources = {};
  for (const entry of collectedEntries) {
    for (const source of entry.frontmatter.sources || []) {
      const key = source["x-ua-post-id"] || source.id;
      sources[key] = {
        outcome: (entry.frontmatter["x-ua-version"] || 1) > 1 && source.resource === entry.frontmatter.sources.at(-1)?.resource
          ? "updated"
          : "added",
        entry_id: entry.id,
        resource: source.resource,
      };
    }
  }
  sources["2136965333894443166"] = {
    outcome: "excluded",
    reason: "Always exclude this Thariq post by ID.",
  };
  sources["2137326363421872508"] = {
    outcome: "excluded",
    reason: "Always exclude this Thariq post by ID.",
  };
  const payload = {
    note: "Processed source IDs for collected writes. Daily bookmark cursors stay in collected/authors.json. Skipped unrelated bookmarks are not published here.",
    excluded_post_ids: ["2136965333894443166", "2137326363421872508"],
    sources,
  };
  await writeFile(join(ROOT, "collected/processing.json"), `${JSON.stringify(payload, null, 2)}\n`);
}

async function ensureBundleFiles() {
  await mkdir(join(ROOT, "collected/facets"), { recursive: true });
  await mkdir(join(ROOT, "collected/history"), { recursive: true });
  await mkdir(join(ROOT, "my-perspectives/history"), { recursive: true });
  await writeFile(
    join(ROOT, "collected/facets/index.md"),
    "# Facets\n\n* [Authors](authors.json) - Author handles mapped to entry IDs.\n* [Tags](tags.json) - Tags and categories mapped to entry IDs.\n",
  );
  await writeFile(
    join(ROOT, "collected/history/index.md"),
    "# History\n\nImmutable snapshots of previous collected entry versions. Search excludes these unless `--history` is set.\n\n* [boris-cherny-how-i-use-claude-code v1](boris-cherny-how-i-use-claude-code/v1.md) - Version 1 snapshot.\n* [emil-kowalski-composable-ui-skills v1](emil-kowalski-composable-ui-skills/v1.md) - Version 1 snapshot.\n* [thariq-taste-decisions-prompt v1](thariq-taste-decisions-prompt/v1.md) - Version 1 snapshot.\n",
  );
  await writeFile(
    join(ROOT, "my-perspectives/history/index.md"),
    "# History\n\nOwner-approved personal perspective revisions. No snapshots yet.\n",
  );
  await writeFile(
    join(ROOT, "collected/log.md"),
    "# Bundle history\n\n## 2026-12-31\n\n* **Migration**: Converted collected entries to OKF v0.3 without changing entry bodies.\n",
  );
  await writeFile(
    join(ROOT, "my-perspectives/log.md"),
    "# Bundle history\n\n## 2026-12-31\n\n* **Migration**: Converted personal perspectives to OKF v0.3 without changing entry bodies.\n",
  );
}

async function gitMvIndex(bundle) {
  const from = `${bundle}/INDEX.md`;
  const temp = `${bundle}/INDEX.md.okf-rename`;
  const to = `${bundle}/index.md`;
  try {
    execFileSync("git", ["mv", from, temp], { cwd: ROOT });
    execFileSync("git", ["mv", temp, to], { cwd: ROOT });
  } catch {
    // Already renamed or generated later by build.
  }
}

async function verifyBodies(snapshots) {
  const failures = [];
  for (const snap of snapshots) {
    const current = await readFile(join(ROOT, snap.path));
    const parsed = splitFrontmatter(current, snap.path);
    if (!parsed.bodyBytes.equals(snap.bodyBytes)) {
      failures.push(snap.path);
    }
  }
  return failures;
}

async function loadCatalogedDates() {
  const rows = JSON.parse(await readFile(join(STORE, "cataloged-post-dates.json"), "utf8"));
  for (const row of rows) CATALOGED_DATES.set(String(row.id), row.created_at);
}

async function main() {
  await loadCatalogedDates();
  const collectedFiles = [
    "collected/ui-craft/diegohaz-css-toolbar-separators.md",
    "collected/ui-craft/diegohaz-oklch-tactile-buttons.md",
    "collected/ui-craft/diegohaz-pure-css-rolling-numbers.md",
    "collected/ui-craft/diegohaz-pure-css-squircles.md",
    "collected/design-systems/agent-native-ds-compliance-blueprint.md",
    "collected/design-systems/hewar-agent-design-process.md",
    "collected/design-systems/serval-design-system-foundations.md",
    "collected/hooks-and-skills/boris-cherny-how-i-use-claude-code.md",
    "collected/hooks-and-skills/emil-kowalski-composable-ui-skills.md",
    "collected/hooks-and-skills/greggberry-mcp-is-your-website.md",
    "collected/hooks-and-skills/thariq-taste-decisions-prompt.md",
    "collected/hooks-and-skills/theo-claude-codebase-prompts.md",
    "collected/agent-evals/fin-rewrite-test-suite.md",
    "collected/agent-evals/production-evals-and-infra.md",
    "collected/legal-tech/production-agent-patterns.md",
  ];
  const personalFiles = [
    "my-perspectives/agent-design-system-foundations.md",
    "my-perspectives/narrow-skills-vs-bundled-prompts.md",
    "my-perspectives/prompting-style-and-verification.md",
    "my-perspectives/verification-evals-and-proof.md",
  ];

  const snapshots = [];
  const convertedCollected = [];
  for (const filePath of collectedFiles) {
    const before = await readFile(join(ROOT, filePath));
    const parsed = splitFrontmatter(before, filePath);
    snapshots.push({ path: filePath, bodyBytes: parsed.bodyBytes });
    const result = await convertFile(filePath, "collected");
    convertedCollected.push({ id: result.id, frontmatter: result.frontmatter, path: filePath });
  }
  for (const filePath of personalFiles) {
    const before = await readFile(join(ROOT, filePath));
    const parsed = splitFrontmatter(before, filePath);
    snapshots.push({ path: filePath, bodyBytes: parsed.bodyBytes });
    await convertFile(filePath, "personal");
  }

  for (const [id, spec] of Object.entries(HISTORY_SOURCES)) {
    await writeHistorySnapshot(id, spec);
  }

  await copyThumbnails();
  await ensureBundleFiles();
  await gitMvIndex("collected");
  await gitMvIndex("my-perspectives");
  await writeProcessing(convertedCollected.filter((entry) => entry.frontmatter));

  const failures = await verifyBodies(snapshots);
  if (failures.length) {
    throw new Error(`Body bytes changed for: ${failures.join(", ")}`);
  }
  process.stdout.write(
    `Migrated ${collectedFiles.length} collected entries and ${personalFiles.length} personal perspectives. Body bytes identical for ${snapshots.length} files.\n`,
  );
}

await main();
