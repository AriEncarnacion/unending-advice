#!/usr/bin/env node
/**
 * OKF-aware knowledge-base CLI.
 *
 *   node scripts/kb.mjs build [--kind collected|personal|all]
 *   node scripts/kb.mjs search --q "testing" --category agent-evals --json
 *   node scripts/kb.mjs get fin-rewrite-test-suite --json
 *   node scripts/kb.mjs timeline --author emilkowalski
 *   node scripts/kb.mjs validate
 */

import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const COLLECTED_DIR = "collected";
const PERSPECTIVES_DIR = "my-perspectives";
const CATEGORIES = [
  "ui-craft",
  "design-systems",
  "hooks-and-skills",
  "agent-evals",
  "legal-tech",
];
const CATEGORY_TITLES = {
  "ui-craft": "UI craft",
  "design-systems": "Design systems",
  "hooks-and-skills": "Hooks and skills",
  "agent-evals": "Agent evals",
  "legal-tech": "Legal tech",
};
const CATEGORY_BLURBS = {
  "ui-craft": "CSS techniques, visual details, and interaction recipes.",
  "design-systems": "Tokens, surfaces, and agent-native design-system compliance.",
  "hooks-and-skills": "Composable agent skills, prompt hygiene, and disposable tools.",
  "agent-evals": "Testing, evaluation, and verification.",
  "legal-tech": "Verification, citation grounding, and long-horizon legal agents.",
};
const APPLY_TO = ["code", "skills", "hooks", "plan-files"];
const KINDS = ["collected", "personal", "all"];
const RESERVED_MD = new Set(["index.md", "log.md", "INDEX.md", "README.md", "timeline.md"]);
const EXCLUDED_THARIQ = ["2136965333894443166", "2137326363421872508"];
const GITHUB_BLOB = "https://github.com/AriEncarnacion/unending-advice/blob/main";
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function usage(exitCode = 0) {
  const text = `Usage:
  node scripts/kb.mjs build [--kind collected|personal|all]
  node scripts/kb.mjs search [--kind collected|personal|all] [--category <cat>] [--tag <tag>] [--author <handle>] [--from YYYY-MM-DD] [--to YYYY-MM-DD] [--q <query>] [--post <id>] [--source <url>] [--limit <n>] [--oldest] [--history] [--include-superseded] [--json]
  node scripts/kb.mjs get <id> [--kind collected|personal|all] [--history] [--json]
  node scripts/kb.mjs timeline [--kind collected|personal|all] [--author <handle>] [--json]
  node scripts/kb.mjs validate

Kinds:
  collected  saved entries from other authors (default)
  personal   owner's personal perspective entries
  all        both catalogs, still returned as separate lists

Categories: ${CATEGORIES.join(", ")}
`;
  if (exitCode === 0) process.stdout.write(text);
  else process.stderr.write(text);
  process.exit(exitCode);
}

function parseArgs(argv) {
  const args = { _: [] };
  const flags = new Set([
    "json",
    "help",
    "oldest",
    "history",
    "include-superseded",
  ]);
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--help" || token === "-h") {
      args.help = true;
      continue;
    }
    if (token.startsWith("--")) {
      const key = token.slice(2);
      if (flags.has(key)) {
        args[key] = true;
        continue;
      }
      const value = argv[i + 1];
      if (value === undefined || value.startsWith("--")) {
        throw new Error(`Missing value for --${key}`);
      }
      args[key] = value;
      i++;
      continue;
    }
    args._.push(token);
  }
  return args;
}

function resolveKind(kind) {
  if (!kind) return "collected";
  if (kind === "personal-perspective") return "personal";
  if (!KINDS.includes(kind)) {
    throw new Error(`Unknown kind "${kind}". Use one of: ${KINDS.join(", ")}`);
  }
  return kind;
}

export function splitFrontmatter(source, filePath) {
  const text = Buffer.isBuffer(source) ? source.toString("utf8") : source;
  if (!text.startsWith("---\n") && !text.startsWith("---\r\n")) {
    return { data: null, body: text, raw: "", bodyBytes: Buffer.from(text) };
  }
  const newline = text.startsWith("---\r\n") ? "\r\n" : "\n";
  const endToken = `${newline}---`;
  const start = 3 + newline.length;
  const end = text.indexOf(endToken, 3);
  if (end === -1) {
    throw new Error(`${filePath}: unterminated YAML frontmatter`);
  }
  const raw = text.slice(start, end).replace(/\r/g, "");
  let bodyStart = end + endToken.length;
  if (text.slice(bodyStart, bodyStart + 2) === "\r\n") bodyStart += 2;
  else if (text[bodyStart] === "\n") bodyStart += 1;
  const body = text.slice(bodyStart);
  const bodyBytes = Buffer.isBuffer(source)
    ? source.subarray(Buffer.byteLength(text.slice(0, bodyStart)))
    : Buffer.from(body);
  let data = {};
  if (raw.trim()) {
    data = YAML.parse(raw) ?? {};
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    throw new Error(`${filePath}: frontmatter is not a YAML mapping`);
  }
  return { data, body, raw, bodyBytes };
}

export function dumpYaml(value) {
  return YAML.stringify(value, {
    lineWidth: 80,
    defaultKeyType: "PLAIN",
    defaultStringType: "PLAIN",
    nullStr: "",
  }).replace(/\n$/, "");
}

function isOkfCollected(data) {
  return data?.type === "Collected Advice" || data?.["x-ua-entry-kind"] === "collected";
}

function isOkfPersonal(data) {
  return (
    data?.type === "Personal Perspective" ||
    data?.["x-ua-entry-kind"] === "personal-perspective"
  );
}

function isLegacyCollected(data) {
  return data?.entry_kind === "collected";
}

function isLegacyPersonal(data) {
  return data?.entry_kind === "personal-perspective";
}

function entryId(data) {
  return data["x-ua-id"] || data.id;
}

function entryTitle(data) {
  return data.title;
}

function entryDescription(data) {
  return data.description || data.summary || "";
}

function entryCategory(data) {
  return data["x-ua-category"] || data.category;
}

function entryTags(data) {
  return Array.isArray(data.tags) ? data.tags : [];
}

function entryApplyTo(data) {
  return data["x-ua-apply-to"] || data.apply_to || [];
}

function authorDisplay(data) {
  const author = data["x-ua-author"] || data.author;
  if (!author) return "";
  if (typeof author === "string") return author;
  return author.display || author.handle || "";
}

function authorHandle(data) {
  const author = data["x-ua-author"] || data.author;
  if (!author) return "";
  if (typeof author === "object" && author.handle) return author.handle;
  const display = authorDisplay(data);
  const match = display.match(/@([A-Za-z0-9_]+)/);
  return match ? match[1] : display.replace(/^@/, "");
}

function postedAt(data) {
  return data["x-ua-posted-at"] || data["x-ua-created-at"] || data.date_created || "";
}

function savedAt(data) {
  return data["x-ua-saved-at"] || data.date_saved || "";
}

function whySummary(data) {
  const why = data["x-ua-why"];
  if (why && typeof why === "object" && why.summary) return why.summary;
  if (typeof why === "string") return why;
  return entryDescription(data);
}

function thumbnailOf(data) {
  return data["x-ua-thumbnail"] || null;
}

function versionOf(data) {
  return data["x-ua-version"] || data.version || 1;
}

function sourceUrls(data) {
  const urls = [];
  if (Array.isArray(data.sources)) {
    for (const source of data.sources) {
      if (typeof source === "string") urls.push(source);
      else if (source?.resource) urls.push(source.resource);
    }
  }
  if (data.source_url) urls.push(data.source_url);
  if (data.resource) urls.push(data.resource);
  return [...new Set(urls)];
}

function postIds(data) {
  const ids = [];
  if (Array.isArray(data.sources)) {
    for (const source of data.sources) {
      if (source && typeof source === "object" && source["x-ua-post-id"]) {
        ids.push(String(source["x-ua-post-id"]));
      } else if (typeof source === "string") {
        const match = source.match(/status\/(\d+)/);
        if (match) ids.push(match[1]);
      }
    }
  }
  for (const url of sourceUrls(data)) {
    const match = String(url).match(/status\/(\d+)/);
    if (match) ids.push(match[1]);
  }
  return [...new Set(ids)];
}

function conceptId(filePath, bundleDir) {
  return filePath.replace(new RegExp(`^${bundleDir}/`), "").replace(/\.md$/, "");
}

async function pathExists(path) {
  try {
    await stat(path);
    return true;
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
}

async function writeIfChanged(filePath, contents) {
  const abs = join(ROOT, filePath);
  let previous = null;
  try {
    previous = await readFile(abs, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  if (previous === contents) return false;
  await writeFile(abs, contents);
  return true;
}

async function listMarkdown(dir, { recursive = false } = {}) {
  const files = [];
  async function walk(current, rel) {
    let names;
    try {
      names = await readdir(current);
    } catch (error) {
      if (error.code === "ENOENT") return;
      throw error;
    }
    for (const name of names.sort()) {
      const abs = join(current, name);
      const childRel = rel ? `${rel}/${name}` : name;
      const info = await stat(abs);
      if (info.isDirectory()) {
        if (!recursive) continue;
        if (name === "history" || name === "assets" || name === "facets") continue;
        await walk(abs, childRel);
        continue;
      }
      if (name.endsWith(".md")) files.push(childRel);
    }
  }
  await walk(join(ROOT, dir), dir);
  return files;
}

async function loadFile(filePath) {
  const source = await readFile(join(ROOT, filePath));
  const parsed = splitFrontmatter(source, filePath);
  return { ...parsed, filePath, source };
}

function normalizeCollected(data, filePath, body) {
  const id = entryId(data);
  return {
    kind: "collected",
    data,
    body,
    path: filePath,
    id,
    concept_id: conceptId(filePath, COLLECTED_DIR),
    title: entryTitle(data),
    description: entryDescription(data),
    category: entryCategory(data),
    tags: entryTags(data),
    apply_to: entryApplyTo(data),
    author: data["x-ua-author"] || data.author,
    author_display: authorDisplay(data),
    author_handle: authorHandle(data),
    posted_at: postedAt(data),
    latest_source_at: data["x-ua-latest-source-at"] || postedAt(data),
    saved_at: savedAt(data),
    status: data.status || "stable",
    version: versionOf(data),
    why: whySummary(data),
    thumbnail: thumbnailOf(data),
    source_urls: sourceUrls(data),
    post_ids: postIds(data),
    source_url: data.resource || data.source_url || sourceUrls(data)[0] || "",
    date_saved: savedAt(data),
    summary: entryDescription(data),
    entry_kind: "collected",
    superseded: data.status === "deprecated",
  };
}

function normalizePersonal(data, filePath, body) {
  const id = entryId(data);
  return {
    kind: "personal",
    data,
    body,
    path: filePath,
    id,
    concept_id: conceptId(filePath, PERSPECTIVES_DIR),
    title: entryTitle(data),
    description: entryDescription(data),
    category: entryCategory(data),
    tags: entryTags(data),
    apply_to: entryApplyTo(data),
    author: data["x-ua-author"] || data.author,
    author_display: authorDisplay(data),
    created_at: data["x-ua-created-at"] || data.date_created || "",
    updated_at: data["x-ua-updated-at"] || data.updated || "",
    status: data.status,
    version: versionOf(data),
    thumbnail: thumbnailOf(data),
    draws_from: (data["x-ua-draws-from"] || data.draws_from || []).map((item) =>
      typeof item === "string" ? item : item.id,
    ),
    entry_kind: "personal-perspective",
    summary: entryDescription(data),
  };
}

function comparePostedDesc(a, b) {
  const aDate = a.posted_at || a.created_at || "";
  const bDate = b.posted_at || b.created_at || "";
  if (aDate !== bDate) return bDate.localeCompare(aDate);
  return String(a.id).localeCompare(String(b.id), "en", { numeric: true });
}

function comparePostedAsc(a, b) {
  const aDate = a.posted_at || a.created_at || "";
  const bDate = b.posted_at || b.created_at || "";
  if (aDate !== bDate) return aDate.localeCompare(bDate);
  return String(a.id).localeCompare(String(b.id), "en", { numeric: true });
}

function monthSortKey(heading) {
  if (heading === "Date unknown") return "0000-00";
  const [monthName, year] = heading.split(" ");
  const month = String(MONTHS.indexOf(monthName) + 1).padStart(2, "0");
  return `${year}-${month}`;
}

async function loadCollectedEntries({ history = false, includeSuperseded = false } = {}) {
  const files = await listMarkdown(COLLECTED_DIR, { recursive: true });
  const entries = [];
  const ids = new Map();
  for (const filePath of files) {
    const name = filePath.split("/").pop();
    if (RESERVED_MD.has(name)) continue;
    if (filePath.includes("/history/") && !history) continue;
    const { data, body } = await loadFile(filePath);
    if (!data) continue;
    if (!isOkfCollected(data) && !isLegacyCollected(data) && data.type !== "Advice Revision") {
      continue;
    }
    if (data.type === "Advice Revision" && !history) continue;
    const entry = normalizeCollected(data, filePath, body);
    if (entry.superseded && !includeSuperseded && data.type !== "Advice Revision") continue;
    if (data.type !== "Advice Revision") {
      if (ids.has(entry.id)) {
        throw new Error(`${filePath}: duplicate id "${entry.id}" (also in ${ids.get(entry.id)})`);
      }
      ids.set(entry.id, filePath);
    }
    entries.push(entry);
  }
  entries.sort(comparePostedDesc);
  return entries;
}

async function loadPersonalEntries({ history = false } = {}) {
  const files = await listMarkdown(PERSPECTIVES_DIR, { recursive: true });
  const entries = [];
  const ids = new Map();
  for (const filePath of files) {
    const name = filePath.split("/").pop();
    if (RESERVED_MD.has(name)) continue;
    if (filePath.includes("/history/") && !history) continue;
    if (filePath.split("/").length !== 2 && !filePath.includes("/history/")) continue;
    const { data, body } = await loadFile(filePath);
    if (!data) continue;
    if (!isOkfPersonal(data) && !isLegacyPersonal(data)) continue;
    const entry = normalizePersonal(data, filePath, body);
    if (ids.has(entry.id)) {
      throw new Error(`${filePath}: duplicate id "${entry.id}" (also in ${ids.get(entry.id)})`);
    }
    ids.set(entry.id, filePath);
    entries.push(entry);
  }
  entries.sort((a, b) => {
    if (a.created_at !== b.created_at) return b.created_at.localeCompare(a.created_at);
    return a.id.localeCompare(b.id);
  });
  return entries;
}

function monthHeading(dateValue) {
  if (!dateValue || dateValue === "unknown") return "Date unknown";
  const [year, month] = dateValue.split("-");
  const index = Number(month) - 1;
  if (!year || Number.isNaN(index) || !MONTHS[index]) return "Date unknown";
  return `${MONTHS[index]} ${year}`;
}

function collectedCatalogRow(entry) {
  return {
    id: entry.id,
    concept_id: entry.concept_id,
    path: entry.path,
    type: entry.data.type || "Collected Advice",
    title: entry.title,
    description: entry.description,
    author: entry.author,
    category: entry.category,
    tags: entry.tags,
    posted_at: entry.posted_at || null,
    latest_source_at: entry.latest_source_at || null,
    saved_at: entry.saved_at || null,
    status: entry.status,
    version: entry.version,
    why: entry.why,
    apply_to: entry.apply_to,
    source_urls: entry.source_urls,
    post_ids: entry.post_ids,
    thumbnail: entry.thumbnail,
    entry_kind: "collected",
    source_url: entry.source_url,
    date_saved: entry.date_saved,
    summary: entry.summary,
  };
}

function personalCatalogRow(entry) {
  return {
    id: entry.id,
    concept_id: entry.concept_id,
    path: entry.path,
    type: entry.data.type || "Personal Perspective",
    title: entry.title,
    description: entry.description,
    author: entry.author,
    category: entry.category,
    tags: entry.tags,
    created_at: entry.created_at,
    updated_at: entry.updated_at,
    status: entry.status,
    version: entry.version,
    draws_from: entry.draws_from,
    thumbnail: entry.thumbnail,
    apply_to: entry.apply_to,
    entry_kind: "personal-perspective",
    summary: entry.summary,
    date_created: entry.created_at,
    updated: entry.updated_at,
  };
}

function renderRootIndex(kind, entries) {
  const isCollected = kind === "collected";
  const lines = [];
  if (isCollected) {
    lines.push("# Categories", "");
    for (const category of CATEGORIES) {
      lines.push(
        `* [${CATEGORY_TITLES[category]}](${category}/index.md) - ${CATEGORY_BLURBS[category]}`,
      );
    }
    lines.push("", "# Catalogs", "");
    lines.push("* [Machine catalog](index.json) - All current collected entries, sorted by original post date.");
    lines.push("* [Authors](facets/authors.json) - Author handles mapped to entry IDs.");
    lines.push("* [Tags](facets/tags.json) - Tags and categories mapped to entry IDs.");
    lines.push("* [Timeline](timeline.md) - Collected entries ordered by original post date, oldest first.");
    lines.push("* [History](history/index.md) - Immutable snapshots of previous entry versions.");
  } else {
    const groups = new Map();
    for (const entry of [...entries].sort(comparePostedAsc)) {
      const heading = monthHeading(entry.created_at);
      if (!groups.has(heading)) groups.set(heading, []);
      groups.get(heading).push(entry);
    }
    const headings = [...groups.keys()].sort((a, b) => monthSortKey(b).localeCompare(monthSortKey(a)));
    for (const heading of headings) {
      lines.push(`# ${heading}`, "");
      for (const entry of groups.get(heading)) {
        lines.push(`* [${entry.title}](${entry.id}.md) - ${entry.description}`);
      }
      lines.push("");
    }
    lines.push("# Catalogs", "");
    lines.push("* [Machine catalog](index.json) - All personal perspectives.");
    lines.push("* [Timeline](timeline.md) - Personal perspectives ordered by creation date, oldest first.");
    lines.push("* [History](history/index.md) - Owner-approved personal revisions.");
  }
  return `${lines.join("\n").trim()}\n`;
}

function renderCategoryIndex(category, entries) {
  const current = entries.filter((entry) => entry.category === category && !entry.superseded);
  const superseded = entries.filter((entry) => entry.category === category && entry.superseded);
  const groups = new Map();
  for (const entry of current) {
    const heading = monthHeading(entry.posted_at);
    if (!groups.has(heading)) groups.set(heading, []);
    groups.get(heading).push(entry);
  }
  const headings = [...groups.keys()].sort((a, b) => {
    if (a === "Date unknown") return 1;
    if (b === "Date unknown") return -1;
    return monthSortKey(b).localeCompare(monthSortKey(a));
  });
  const lines = [];
  if (!current.length) {
    lines.push(`# ${CATEGORY_TITLES[category]}`, "", "_No entries yet._", "");
  }
  for (const heading of headings) {
    lines.push(`# ${heading}`, "");
    const group = groups.get(heading).sort(comparePostedDesc);
    for (const entry of group) {
      lines.push(`* [${entry.title}](${entry.id}.md) - ${entry.description}`);
    }
    lines.push("");
  }
  if (superseded.length) {
    lines.push("# Historical", "");
    for (const entry of superseded.sort(comparePostedDesc)) {
      lines.push(`* [${entry.title}](${entry.id}.md) - ${entry.description}`);
    }
    lines.push("");
  }
  return `${lines.join("\n").trim()}\n`;
}

function renderTimeline(kind, entries) {
  const lines = [
    `# ${kind === "collected" ? "Collected advice" : "Personal perspectives"} timeline`,
    "",
    "Generated from original post dates (collected) or creation dates (personal). Oldest first.",
    "",
  ];
  const ordered = [...entries].sort(kind === "collected" ? comparePostedAsc : (a, b) => {
    if (a.created_at !== b.created_at) return a.created_at.localeCompare(b.created_at);
    return a.id.localeCompare(b.id);
  });
  for (const entry of ordered) {
    const date = kind === "collected" ? entry.posted_at || "unknown" : entry.created_at;
    const href = kind === "collected" ? entry.path.replace(/^collected\//, "") : `${entry.id}.md`;
    lines.push(`* ${date} — [${entry.title}](${href}) — ${entry.author_display}`);
    const revisions = entry.data["x-ua-revisions"] || [];
    for (const revision of revisions) {
      if (!revision || revision.type === "create") continue;
      const revDate = revision["posted-at"] || revision.posted_at || revision["recorded-at"] || "";
      lines.push(`  * ${revDate} — ${revision.type || "update"} v${revision.version}: ${revision.change || revision.why || ""}`.trimEnd());
    }
  }
  lines.push("");
  return `${lines.join("\n")}\n`;
}

function renderHub(collected, personal) {
  const lines = [
    "# Knowledge index",
    "",
    "Auto-generated by `node scripts/kb.mjs build`. Do not edit by hand.",
    "",
    "This repo keeps two catalogs apart at the data level:",
    "",
    `- Collected entries from other authors: [\`collected/index.md\`](collected/index.md) and [\`collected/index.json\`](collected/index.json) (${collected.length})`,
    `- Personal perspective entries: [\`my-perspectives/index.md\`](my-perspectives/index.md) and [\`my-perspectives/index.json\`](my-perspectives/index.json) (${personal.length})`,
    "",
    "Root [`index.json`](index.json) remains a compatibility alias of the collected catalog.",
    "",
    "## Collected entries",
    "",
  ];
  for (const category of CATEGORIES) {
    const group = collected.filter((entry) => entry.category === category);
    lines.push(`### ${category}`, "");
    if (!group.length) {
      lines.push("_No entries yet._", "");
      continue;
    }
    for (const entry of group) {
      lines.push(`- [${entry.title}](${entry.path}) — ${entry.author_display} — ${entry.posted_at || "unknown"}`);
    }
    lines.push("");
  }
  lines.push("## Personal perspectives", "");
  if (!personal.length) {
    lines.push("_No entries yet._", "");
  } else {
    for (const entry of personal) {
      lines.push(`- [${entry.title}](${entry.path}) — ${entry.status}`);
    }
    lines.push("");
  }
  return `${lines.join("\n").trim()}\n`;
}

function collectedFacets(entries) {
  const authors = {};
  const tags = { categories: {}, tags: {} };
  for (const entry of entries) {
    const key = entry.author_handle || entry.author_display || "unknown";
    if (!authors[key]) authors[key] = [];
    authors[key].push(entry.id);
    if (!tags.categories[entry.category]) tags.categories[entry.category] = [];
    tags.categories[entry.category].push(entry.id);
    for (const tag of entry.tags) {
      if (!tags.tags[tag]) tags.tags[tag] = [];
      tags.tags[tag].push(entry.id);
    }
  }
  return { authors, tags };
}

async function preserveRootFrontmatter(bundleDir, fallback) {
  const indexPath = join(ROOT, bundleDir, "index.md");
  if (await pathExists(indexPath)) {
    const source = await readFile(indexPath, "utf8");
    const { data } = splitFrontmatter(source, `${bundleDir}/index.md`);
    if (data && data.okf_version) return data;
  }
  const legacy = join(ROOT, bundleDir, "INDEX.md");
  if (await pathExists(legacy)) {
    return fallback;
  }
  return fallback;
}

async function build(args = {}) {
  const kind = args.kind ? resolveKind(args.kind) : "all";
  const collected = await loadCollectedEntries({ includeSuperseded: true });
  const currentCollected = collected.filter((entry) => !entry.superseded);
  const personal = await loadPersonalEntries();
  const wrote = [];

  if (kind === "collected" || kind === "all") {
    const frontmatter = await preserveRootFrontmatter(COLLECTED_DIR, {
      okf_version: "0.3",
      title: "Unending advice — Collected",
      description:
        "Advice collected from other authors on UI craft, design systems, and production AI agents. Use it for external authors' approaches and their reasoning.",
      "x-ua-entry-kind": "collected",
    });
    const collectedIndex = {
      okf_version: "0.3",
      kind: "collected",
      count: currentCollected.length,
      default_sort: "posted_at_desc",
      entries: currentCollected.map(collectedCatalogRow),
    };
    const { authors, tags } = collectedFacets(currentCollected);
    if (await writeIfChanged("collected/index.json", `${JSON.stringify(collectedIndex, null, 2)}\n`)) {
      wrote.push("collected/index.json");
    }
    const rootBody = renderRootIndex("collected", currentCollected);
    const rootIndex = `---\n${dumpYaml(frontmatter)}\n---\n\n${rootBody}`;
    if (await writeIfChanged("collected/index.md", rootIndex)) wrote.push("collected/index.md");
    for (const category of CATEGORIES) {
      if (
        await writeIfChanged(
          `collected/${category}/index.md`,
          renderCategoryIndex(category, collected),
        )
      ) {
        wrote.push(`collected/${category}/index.md`);
      }
    }
    if (
      await writeIfChanged(
        "collected/facets/authors.json",
        `${JSON.stringify({ generated_from: "collected entries", authors }, null, 2)}\n`,
      )
    ) {
      wrote.push("collected/facets/authors.json");
    }
    if (
      await writeIfChanged(
        "collected/facets/tags.json",
        `${JSON.stringify({ generated_from: "collected entries", ...tags }, null, 2)}\n`,
      )
    ) {
      wrote.push("collected/facets/tags.json");
    }
    if (await writeIfChanged("collected/timeline.md", renderTimeline("collected", currentCollected))) {
      wrote.push("collected/timeline.md");
    }
    const compatibility = {
      ...collectedIndex,
      compatibility: {
        note: "Root index.json is a compatibility alias of collected/index.json. Personal perspectives live in my-perspectives/index.json.",
        collected: "collected/index.json",
        personal: "my-perspectives/index.json",
      },
      kind: "collected",
      categories: CATEGORIES,
    };
    if (await writeIfChanged("index.json", `${JSON.stringify(compatibility, null, 2)}\n`)) {
      wrote.push("index.json");
    }
  }

  if (kind === "personal" || kind === "all") {
    const frontmatter = await preserveRootFrontmatter(PERSPECTIVES_DIR, {
      okf_version: "0.3",
      title: "Unending advice — My perspectives",
      description:
        "Kawaruuu's own synthesized perspectives. Read only when the user asks for their stance.",
      "x-ua-entry-kind": "personal-perspective",
    });
    const personalIndex = {
      okf_version: "0.3",
      kind: "personal-perspective",
      count: personal.length,
      default_sort: "created_at_desc",
      entries: personal.map(personalCatalogRow),
    };
    if (
      await writeIfChanged(
        "my-perspectives/index.json",
        `${JSON.stringify(personalIndex, null, 2)}\n`,
      )
    ) {
      wrote.push("my-perspectives/index.json");
    }
    const rootBody = renderRootIndex("personal", personal);
    const rootIndex = `---\n${dumpYaml(frontmatter)}\n---\n\n${rootBody}`;
    if (await writeIfChanged("my-perspectives/index.md", rootIndex)) {
      wrote.push("my-perspectives/index.md");
    }
    if (
      await writeIfChanged("my-perspectives/timeline.md", renderTimeline("personal", personal))
    ) {
      wrote.push("my-perspectives/timeline.md");
    }
  }

  if (kind === "all") {
    if (await writeIfChanged("INDEX.md", renderHub(currentCollected, personal))) {
      wrote.push("INDEX.md");
    }
  }

  process.stdout.write(
    wrote.length
      ? `Updated ${wrote.length} generated file${wrote.length === 1 ? "" : "s"}:\n${wrote.map((file) => `  ${file}`).join("\n")}\n`
      : "Generated files already up to date.\n",
  );
}

function flattenSearchValue(value) {
  if (value == null) return "";
  if (Array.isArray(value)) return value.map(flattenSearchValue).join("\n");
  if (typeof value === "object") return Object.values(value).map(flattenSearchValue).join("\n");
  return String(value);
}

function dateValue(entry) {
  return entry.posted_at || entry.created_at || "";
}

function inDateRange(entry, from, to) {
  const value = dateValue(entry).slice(0, 10);
  if (!value) return !from && !to;
  if (from && value < from) return false;
  if (to && value > to) return false;
  return true;
}

function matchesQuery(entry, query) {
  const haystack = [
    entry.id,
    entry.title,
    entry.category,
    entry.author_display,
    entry.description,
    entry.why,
    entry.source_url,
    flattenSearchValue(entry.tags),
    flattenSearchValue(entry.apply_to),
    flattenSearchValue(entry.source_urls),
    flattenSearchValue(entry.post_ids),
    entry.body || "",
  ]
    .join("\n")
    .toLowerCase();
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);
  if (!terms.every((term) => haystack.includes(term))) return 0;
  let score = 0;
  const title = (entry.title || "").toLowerCase();
  const why = (entry.why || "").toLowerCase();
  for (const term of terms) {
    if (title.includes(term)) score += 5;
    if (why.includes(term)) score += 3;
    if ((entry.tags || []).some((tag) => tag.toLowerCase().includes(term))) score += 2;
    score += 1;
  }
  return score;
}

function filterEntries(entries, args) {
  return entries.filter((entry) => {
    if (args.category && entry.category !== args.category) return false;
    if (args.tag && !(entry.tags || []).map((tag) => tag.toLowerCase()).includes(args.tag.toLowerCase())) {
      return false;
    }
    if (args.author) {
      const needle = args.author.toLowerCase().replace(/^@/, "");
      const hay = `${entry.author_display} ${entry.author_handle || ""}`.toLowerCase().replace(/@/g, "");
      if (!hay.includes(needle)) return false;
    }
    if (!inDateRange(entry, args.from, args.to)) return false;
    if (args.post && !(entry.post_ids || []).includes(String(args.post))) return false;
    if (args.source) {
      const needle = args.source.toLowerCase();
      const hit = (entry.source_urls || []).some((url) => url.toLowerCase().includes(needle));
      if (!hit) return false;
    }
    if (args.q && !matchesQuery(entry, args.q)) return false;
    return true;
  });
}

function rankEntries(entries, args) {
  const ranked = entries.map((entry) => ({
    entry,
    score: args.q ? matchesQuery(entry, args.q) : 0,
  }));
  ranked.sort((a, b) => {
    if (args.q && b.score !== a.score) return b.score - a.score;
    const dateCmp = args.oldest
      ? dateValue(a.entry).localeCompare(dateValue(b.entry))
      : dateValue(b.entry).localeCompare(dateValue(a.entry));
    if (dateCmp) return dateCmp;
    return String(a.entry.id).localeCompare(String(b.entry.id), "en", { numeric: true });
  });
  const limited = args.limit ? ranked.slice(0, Number(args.limit)) : ranked;
  return limited.map((item) => item.entry);
}

function publicCollected(entry) {
  return collectedCatalogRow(entry);
}

function publicPersonal(entry) {
  return personalCatalogRow(entry);
}

function printHuman(entries) {
  if (!entries.length) {
    process.stdout.write("No matching entries.\n");
    return;
  }
  for (const entry of entries) {
    if (entry.kind === "personal") {
      process.stdout.write(
        `${entry.id}\n  ${entry.title}\n  personal-perspective · ${entry.status} · ${entry.author_display} · ${entry.created_at}\n  tags: ${(entry.tags || []).join(", ")}\n  ${entry.path}\n  ${entry.description}\n\n`,
      );
      continue;
    }
    process.stdout.write(
      `${entry.id}\n  ${entry.title}\n  ${entry.category} · ${entry.author_display} · ${entry.posted_at}\n  why: ${entry.why}\n  tags: ${entry.tags.join(", ")}\n  ${entry.path}\n  ${entry.description}\n\n`,
    );
  }
  process.stdout.write(`${entries.length} match${entries.length === 1 ? "" : "es"}\n`);
}

async function search(args) {
  if (args.category && !CATEGORIES.includes(args.category)) {
    throw new Error(`Unknown category "${args.category}". Use one of: ${CATEGORIES.join(", ")}`);
  }
  const kind = resolveKind(args.kind);
  const collected = await loadCollectedEntries({
    history: Boolean(args.history),
    includeSuperseded: Boolean(args["include-superseded"] || args.history),
  });
  const personal = await loadPersonalEntries({ history: Boolean(args.history) });
  let pool = collected;
  if (kind === "personal") pool = personal;
  if (kind === "all") pool = [...collected, ...personal];
  const matches = rankEntries(filterEntries(pool, args), args);
  if (args.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          kind,
          count: matches.length,
          entries: matches.map((entry) =>
            entry.kind === "personal" ? publicPersonal(entry) : publicCollected(entry),
          ),
        },
        null,
        2,
      )}\n`,
    );
    return;
  }
  printHuman(matches);
}

async function getEntry(args) {
  const id = args._[1];
  if (!id) throw new Error("get requires an entry id");
  const kind = resolveKind(args.kind);
  const collected = await loadCollectedEntries({
    history: Boolean(args.history),
    includeSuperseded: true,
  });
  const personal = await loadPersonalEntries({ history: Boolean(args.history) });
  const pool =
    kind === "personal" ? personal : kind === "all" ? [...collected, ...personal] : collected;
  const entry = pool.find((item) => item.id === id);
  if (!entry) throw new Error(`No entry with id "${id}"`);
  if (args.json) {
    const payload =
      entry.kind === "personal"
        ? { ...publicPersonal(entry), body: entry.body, frontmatter: entry.data }
        : { ...publicCollected(entry), body: entry.body, frontmatter: entry.data };
    process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
    return;
  }
  process.stdout.write(`${entry.path}\n${entry.title}\n\n${entry.body}`);
}

async function timeline(args) {
  const kind = resolveKind(args.kind);
  const collected = rankEntries(
    filterEntries(await loadCollectedEntries(), { ...args, oldest: true }),
    { ...args, oldest: true },
  );
  const personal = [...(await loadPersonalEntries())]
    .filter((entry) => filterEntries([entry], args).length)
    .sort((a, b) => a.created_at.localeCompare(b.created_at) || a.id.localeCompare(b.id));
  const rows =
    kind === "personal" ? personal : kind === "all" ? [...collected, ...personal] : collected;
  if (args.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          kind,
          count: rows.length,
          entries: rows.map((entry) =>
            entry.kind === "personal" ? publicPersonal(entry) : publicCollected(entry),
          ),
        },
        null,
        2,
      )}\n`,
    );
    return;
  }
  for (const entry of rows) {
    const date = entry.posted_at || entry.created_at;
    process.stdout.write(`${date}  ${entry.id}  ${entry.title}\n`);
  }
}

function localError(errors, filePath, message) {
  errors.push(`${filePath}: ${message}`);
}

async function validate() {
  const errors = [];
  const collected = await loadCollectedEntries({ includeSuperseded: true, history: true });
  const personal = await loadPersonalEntries({ history: true });
  const collectedIds = new Set(
    collected.filter((entry) => entry.data.type !== "Advice Revision").map((entry) => entry.id),
  );
  const seen = new Map();

  for (const entry of collected) {
    const data = entry.data;
    if (data.type && data.type !== "Collected Advice" && data.type !== "Advice Revision") {
      localError(errors, entry.path, `type "${data.type}" does not belong in collected/`);
    }
    if (data["x-ua-entry-kind"] && data["x-ua-entry-kind"] !== "collected") {
      localError(errors, entry.path, "x-ua-entry-kind must be collected");
    }
    if (!entry.id) localError(errors, entry.path, "missing x-ua-id");
    if (entry.id && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id)) {
      localError(errors, entry.path, `id "${entry.id}" must be a kebab-case slug`);
    }
    if (data.type !== "Advice Revision") {
      if (seen.has(entry.id)) localError(errors, entry.path, `duplicate id "${entry.id}"`);
      seen.set(entry.id, entry.path);
      const dir = entry.path.split("/")[1];
      if (entry.category && dir !== entry.category) {
        localError(errors, entry.path, `category "${entry.category}" does not match directory "${dir}"`);
      }
    }
    if (entry.category && !CATEGORIES.includes(entry.category)) {
      localError(errors, entry.path, `unknown category "${entry.category}"`);
    }
    for (const value of entry.apply_to || []) {
      if (!APPLY_TO.includes(value)) localError(errors, entry.path, `invalid apply_to "${value}"`);
    }
    if (entry.thumbnail?.resource) {
      const thumb = join(ROOT, COLLECTED_DIR, entry.thumbnail.resource.replace(/^\//, ""));
      if (!(await pathExists(thumb))) {
        localError(errors, entry.path, `thumbnail ${entry.thumbnail.resource} does not resolve`);
      }
    }
    const blob = JSON.stringify(data);
    for (const banned of EXCLUDED_THARIQ) {
      if (blob.includes(banned) || (entry.body || "").includes(banned)) {
        localError(errors, entry.path, `excluded Thariq post ${banned} is present`);
      }
    }
    if (JSON.stringify(data).includes("my-perspectives")) {
      localError(errors, entry.path, "collected metadata must not reference personal perspectives");
    }
  }

  for (const entry of personal) {
    const data = entry.data;
    if (data.type && data.type !== "Personal Perspective") {
      localError(errors, entry.path, `type "${data.type}" does not belong in my-perspectives/`);
    }
    if (authorDisplay(data) !== "Kawaruuu (me)") {
      localError(errors, entry.path, 'author display must be "Kawaruuu (me)"');
    }
    if (data.status && !["draft", "stable"].includes(data.status) && data.status !== "adopted") {
      localError(errors, entry.path, `unexpected personal status "${data.status}"`);
    }
    for (const id of entry.draws_from) {
      if (!collectedIds.has(id)) {
        localError(errors, entry.path, `draws_from id "${id}" is not a collected entry`);
      }
    }
    if (entry.thumbnail?.resource) {
      const thumb = join(ROOT, PERSPECTIVES_DIR, entry.thumbnail.resource.replace(/^\//, ""));
      if (!(await pathExists(thumb))) {
        localError(errors, entry.path, `thumbnail ${entry.thumbnail.resource} does not resolve`);
      }
    }
    for (const source of data.sources || []) {
      if (source.resource && source.resource.startsWith("../")) {
        localError(errors, entry.path, "personal sources must use absolute URLs, not out-of-bundle paths");
      }
    }
  }

  if (errors.length) {
    throw new Error(errors.join("\n"));
  }
  process.stdout.write(
    `Local validation passed for ${collected.filter((e) => e.data.type !== "Advice Revision").length} collected entries and ${personal.length} personal perspectives.\n`,
  );
}

async function main() {
  const argv = process.argv.slice(2);
  if (!argv.length || argv.includes("--help") || argv.includes("-h")) usage(0);

  let args;
  try {
    args = parseArgs(argv);
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    usage(1);
  }

  const command = args._[0];
  try {
    if (command === "build") await build(args);
    else if (command === "search") await search(args);
    else if (command === "get") await getEntry(args);
    else if (command === "timeline") await timeline(args);
    else if (command === "validate") await validate();
    else usage(1);
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exit(1);
  }
}

const isDirect = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isDirect) await main();

export {
  loadCollectedEntries,
  loadPersonalEntries,
  GITHUB_BLOB,
  CATEGORIES,
};
