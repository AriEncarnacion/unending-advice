#!/usr/bin/env node
/**
 * Zero-dependency knowledge-base CLI.
 *
 *   node scripts/kb.mjs build
 *   node scripts/kb.mjs search --kind collected --category ui-craft --tag css --q squircles --json
 *   node scripts/kb.mjs search --kind personal --q verification --json
 *   node scripts/kb.mjs search --kind all --q skills --json
 */

import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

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
const APPLY_TO = ["code", "skills", "hooks", "plan-files"];
const COLLECTED_REQUIRED = [
  "entry_kind",
  "id",
  "title",
  "category",
  "tags",
  "author",
  "source_url",
  "date_saved",
  "summary",
  "apply_to",
];
const PERSONAL_REQUIRED = [
  "entry_kind",
  "id",
  "title",
  "author",
  "status",
  "draws_from",
  "positions",
  "tensions",
  "date_created",
  "updated",
  "summary",
];
const PERSONAL_AUTHOR = "Kawaruuu (me)";
const PERSONAL_STATUSES = ["draft", "adopted"];
const SKIP_MARKDOWN = new Set(["INDEX.md", "README.md"]);
const KINDS = ["collected", "personal", "all"];

function usage(exitCode = 0) {
  const text = `Usage:
  node scripts/kb.mjs build
  node scripts/kb.mjs search [--kind collected|personal|all] [--category <cat>] [--tag <tag>] [--author <handle>] [--q <query>] [--json]

Kinds:
  collected  saved entries from other authors (default)
  personal   owner's personal perspective entries
  all        both catalogs

Categories: ${CATEGORIES.join(", ")}
`;
  if (exitCode === 0) process.stdout.write(text);
  else process.stderr.write(text);
  process.exit(exitCode);
}

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === "--json") {
      args.json = true;
      continue;
    }
    if (token === "--help" || token === "-h") {
      args.help = true;
      continue;
    }
    if (token.startsWith("--")) {
      const key = token.slice(2);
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

function unquote(value) {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

function parseScalar(raw) {
  const value = raw.trim();
  if (value.startsWith("[") && value.endsWith("]")) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(",").map((part) => unquote(part));
  }
  return unquote(value);
}

function parseFrontmatter(source, filePath) {
  if (!source.startsWith("---\n") && !source.startsWith("---\r\n")) {
    throw new Error(`${filePath}: missing YAML frontmatter`);
  }
  const end = source.indexOf("\n---", 4);
  if (end === -1) {
    throw new Error(`${filePath}: unterminated YAML frontmatter`);
  }
  const raw = source.slice(4, end).replace(/\r/g, "");
  const body = source.slice(end + 4).replace(/^\r?\n/, "");
  const data = {};
  let currentListKey = null;
  let currentMapItem = null;

  for (const line of raw.split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;

    const nestedField = line.match(/^\s{4,}([A-Za-z0-9_]+):\s*(.*)$/);
    if (nestedField && currentMapItem) {
      currentMapItem[nestedField[1]] = parseScalar(nestedField[2]);
      continue;
    }

    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentListKey) {
      const item = listItem[1];
      const mapped = item.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
      if (mapped) {
        currentMapItem = { [mapped[1]]: parseScalar(mapped[2]) };
        data[currentListKey].push(currentMapItem);
      } else {
        currentMapItem = null;
        data[currentListKey].push(unquote(item));
      }
      continue;
    }

    const match = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!match) {
      throw new Error(`${filePath}: cannot parse frontmatter line: ${line}`);
    }
    const [, key, rest] = match;
    currentMapItem = null;
    if (rest === "") {
      data[key] = [];
      currentListKey = key;
    } else {
      data[key] = parseScalar(rest);
      currentListKey = Array.isArray(data[key]) ? key : null;
    }
  }

  return { data, body };
}

function requireFields(entry, fields, errors) {
  for (const field of fields) {
    if (entry[field] === undefined || entry[field] === "") {
      errors.push(`missing required field "${field}"`);
    }
  }
}

function validateId(entry, errors) {
  if (entry.id && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id)) {
    errors.push(`id "${entry.id}" must be a kebab-case slug`);
  }
}

function validateDate(value, field, errors) {
  if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    errors.push(`${field} "${value}" must be YYYY-MM-DD`);
  }
}

function validateApplyTo(entry, errors) {
  if (!entry.apply_to) return;
  if (!Array.isArray(entry.apply_to)) {
    errors.push("apply_to must be an array");
    return;
  }
  for (const value of entry.apply_to) {
    if (!APPLY_TO.includes(value)) {
      errors.push(`apply_to value "${value}" is not one of ${APPLY_TO.join(", ")}`);
    }
  }
}

function validateCollected(entry, filePath) {
  const errors = [];
  requireFields(entry, COLLECTED_REQUIRED, errors);
  validateId(entry, errors);
  if (entry.entry_kind && entry.entry_kind !== "collected") {
    errors.push(`entry_kind "${entry.entry_kind}" must be "collected"`);
  }
  if (entry.category && !CATEGORIES.includes(entry.category)) {
    errors.push(`category "${entry.category}" is not one of ${CATEGORIES.join(", ")}`);
  }
  const parts = filePath.split("/");
  const dir = parts[1];
  if (parts[0] !== COLLECTED_DIR) {
    errors.push(`collected entries must live under ${COLLECTED_DIR}/`);
  }
  if (entry.category && dir !== entry.category) {
    errors.push(`category "${entry.category}" does not match directory "${dir}"`);
  }
  if (entry.tags && !Array.isArray(entry.tags)) {
    errors.push("tags must be an array");
  }
  validateApplyTo(entry, errors);
  validateDate(entry.date_saved, "date_saved", errors);
  if (entry.source_url && !/^https?:\/\//.test(entry.source_url)) {
    errors.push(`source_url "${entry.source_url}" must be an http(s) URL`);
  }
  if (errors.length) {
    throw new Error(`${filePath}: ${errors.join("; ")}`);
  }
}

function validateMappedList(value, field, requiredKeys, errors) {
  if (!Array.isArray(value)) {
    errors.push(`${field} must be a list`);
    return;
  }
  if (!value.length) {
    errors.push(`${field} must not be empty`);
    return;
  }
  for (const [index, item] of value.entries()) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      errors.push(`${field}[${index}] must be a mapping with ${requiredKeys.join(", ")}`);
      continue;
    }
    for (const key of requiredKeys) {
      if (!item[key]) errors.push(`${field}[${index}] missing "${key}"`);
    }
  }
}

function validatePersonal(entry, filePath, collectedIds) {
  const errors = [];
  requireFields(entry, PERSONAL_REQUIRED, errors);
  validateId(entry, errors);
  if (entry.entry_kind && entry.entry_kind !== "personal-perspective") {
    errors.push(`entry_kind "${entry.entry_kind}" must be "personal-perspective"`);
  }
  if (entry.author && entry.author !== PERSONAL_AUTHOR) {
    errors.push(`author must be "${PERSONAL_AUTHOR}"`);
  }
  if (entry.status && !PERSONAL_STATUSES.includes(entry.status)) {
    errors.push(`status "${entry.status}" must be one of ${PERSONAL_STATUSES.join(", ")}`);
  }
  const parts = filePath.split("/");
  if (parts[0] !== PERSPECTIVES_DIR || parts.length !== 2) {
    errors.push(`personal entries must live directly under ${PERSPECTIVES_DIR}/`);
  }
  if (entry.category && !CATEGORIES.includes(entry.category)) {
    errors.push(`category "${entry.category}" is not one of ${CATEGORIES.join(", ")}`);
  }
  if (entry.tags && !Array.isArray(entry.tags)) {
    errors.push("tags must be an array");
  }
  validateApplyTo(entry, errors);
  validateDate(entry.date_created, "date_created", errors);
  validateDate(entry.updated, "updated", errors);
  validateMappedList(entry.draws_from, "draws_from", ["id", "note"], errors);
  validateMappedList(entry.positions, "positions", ["source", "stance"], errors);
  if (entry.tensions && !Array.isArray(entry.tensions)) {
    errors.push("tensions must be a list");
  } else if (Array.isArray(entry.tensions) && !entry.tensions.length) {
    errors.push("tensions must not be empty");
  }
  if (Array.isArray(entry.draws_from)) {
    for (const item of entry.draws_from) {
      if (item?.id && !collectedIds.has(item.id)) {
        errors.push(`draws_from id "${item.id}" is not a collected entry`);
      }
    }
  }
  if (Array.isArray(entry.positions)) {
    for (const item of entry.positions) {
      if (item?.source && !collectedIds.has(item.source)) {
        errors.push(`positions source "${item.source}" is not a collected entry`);
      }
    }
  }
  if (errors.length) {
    throw new Error(`${filePath}: ${errors.join("; ")}`);
  }
}

async function listMarkdownFiles(dir, { nestedCategories = false } = {}) {
  const files = [];
  if (nestedCategories) {
    for (const category of CATEGORIES) {
      let names;
      try {
        names = await readdir(join(ROOT, dir, category));
      } catch (error) {
        if (error.code === "ENOENT") continue;
        throw error;
      }
      for (const name of names.sort()) {
        if (name.endsWith(".md") && !SKIP_MARKDOWN.has(name)) {
          files.push(join(dir, category, name));
        }
      }
    }
    return files;
  }

  let names;
  try {
    names = await readdir(join(ROOT, dir));
  } catch (error) {
    if (error.code === "ENOENT") return files;
    throw error;
  }
  for (const name of names.sort()) {
    if (name.endsWith(".md") && !SKIP_MARKDOWN.has(name)) {
      files.push(join(dir, name));
    }
  }
  return files;
}

async function loadMarkdownEntries(files) {
  const loaded = [];
  for (const filePath of files) {
    const source = await readFile(join(ROOT, filePath), "utf8");
    const { data, body } = parseFrontmatter(source, filePath);
    loaded.push({ data, body, filePath });
  }
  return loaded;
}

function rememberId(ids, id, filePath) {
  if (ids.has(id)) {
    throw new Error(`${filePath}: duplicate id "${id}" (also in ${ids.get(id)})`);
  }
  ids.set(id, filePath);
}

async function loadCollectedEntries() {
  const files = await listMarkdownFiles(COLLECTED_DIR, { nestedCategories: true });
  const loaded = await loadMarkdownEntries(files);
  const entries = [];
  const ids = new Map();

  for (const { data, body, filePath } of loaded) {
    validateCollected(data, filePath);
    rememberId(ids, data.id, filePath);
    entries.push({
      ...data,
      path: filePath,
      body,
    });
  }

  entries.sort((a, b) => {
    const cat = CATEGORIES.indexOf(a.category) - CATEGORIES.indexOf(b.category);
    if (cat !== 0) return cat;
    return a.title.localeCompare(b.title);
  });
  return entries;
}

async function loadPersonalEntries(collectedIds) {
  const files = await listMarkdownFiles(PERSPECTIVES_DIR);
  const loaded = await loadMarkdownEntries(files);
  const entries = [];
  const ids = new Map();

  for (const { data, body, filePath } of loaded) {
    validatePersonal(data, filePath, collectedIds);
    rememberId(ids, data.id, filePath);
    entries.push({
      ...data,
      path: filePath,
      body,
    });
  }

  entries.sort((a, b) => a.title.localeCompare(b.title));
  return entries;
}

async function loadCatalogs() {
  const collected = await loadCollectedEntries();
  const collectedIds = new Set(collected.map((entry) => entry.id));
  const personal = await loadPersonalEntries(collectedIds);
  const allIds = new Map(collected.map((entry) => [entry.id, entry.path]));
  for (const entry of personal) {
    rememberId(allIds, entry.id, entry.path);
  }
  return { collected, personal };
}

function publicEntry(entry) {
  const { body, ...rest } = entry;
  return rest;
}

function collectedIndexPayload(entries, generatedAt) {
  return {
    generated_at: generatedAt,
    kind: "collected",
    count: entries.length,
    categories: CATEGORIES,
    entries: entries.map(publicEntry),
  };
}

function personalIndexPayload(entries, generatedAt) {
  return {
    generated_at: generatedAt,
    kind: "personal-perspective",
    count: entries.length,
    statuses: PERSONAL_STATUSES,
    entries: entries.map(publicEntry),
  };
}

function renderCollectedIndexMarkdown(entries, { linkPrefix = "" } = {}) {
  const lines = [
    "# Collected knowledge index",
    "",
    "Auto-generated by `node scripts/kb.mjs build`. Do not edit by hand.",
    "",
    "These are saved entries from other authors. Personal perspective entries live in [`my-perspectives/`](../my-perspectives/).",
    "",
    `${entries.length} entries across ${CATEGORIES.length} categories.`,
    "",
  ];

  for (const category of CATEGORIES) {
    const group = entries.filter((entry) => entry.category === category);
    lines.push(`## ${category}`, "");
    if (!group.length) {
      lines.push("_No entries yet._", "");
      continue;
    }
    for (const entry of group) {
      const tags = entry.tags.map((tag) => `\`${tag}\``).join(", ");
      const href = `${linkPrefix}${entry.path.replace(/^collected\//, "")}`;
      lines.push(`### [${entry.title}](${href})`);
      lines.push("");
      lines.push(`- **id:** \`${entry.id}\``);
      lines.push(`- **kind:** ${entry.entry_kind}`);
      lines.push(`- **author:** ${entry.author}`);
      lines.push(`- **date:** ${entry.date_saved}`);
      lines.push(`- **tags:** ${tags}`);
      lines.push(`- **apply to:** ${entry.apply_to.join(", ")}`);
      lines.push(`- **source:** ${entry.source_url}`);
      lines.push("");
      lines.push(entry.summary);
      lines.push("");
    }
  }

  return `${lines.join("\n").trim()}\n`;
}

function renderPersonalIndexMarkdown(entries, { linkPrefix = "" } = {}) {
  const lines = [
    "# Personal perspectives index",
    "",
    "Auto-generated by `node scripts/kb.mjs build`. Do not edit by hand.",
    "",
    "These are the owner's synthesized opinions. Collected entries from other authors live in [`collected/`](../collected/).",
    "",
    `${entries.length} personal perspective ${entries.length === 1 ? "entry" : "entries"}.`,
    "",
  ];

  for (const status of PERSONAL_STATUSES) {
    const group = entries.filter((entry) => entry.status === status);
    lines.push(`## ${status}`, "");
    if (!group.length) {
      lines.push("_No entries yet._", "");
      continue;
    }
    for (const entry of group) {
      const tags = (entry.tags || []).map((tag) => `\`${tag}\``).join(", ");
      const href = `${linkPrefix}${entry.path.replace(/^my-perspectives\//, "")}`;
      const draws = (entry.draws_from || []).map((item) => `\`${item.id}\``).join(", ");
      lines.push(`### [${entry.title}](${href})`);
      lines.push("");
      lines.push(`- **id:** \`${entry.id}\``);
      lines.push(`- **kind:** ${entry.entry_kind}`);
      lines.push(`- **author:** ${entry.author}`);
      lines.push(`- **status:** ${entry.status}`);
      lines.push(`- **created:** ${entry.date_created}`);
      lines.push(`- **updated:** ${entry.updated}`);
      if (entry.category) lines.push(`- **category:** ${entry.category}`);
      if (tags) lines.push(`- **tags:** ${tags}`);
      if (entry.apply_to) lines.push(`- **apply to:** ${entry.apply_to.join(", ")}`);
      lines.push(`- **draws from:** ${draws}`);
      lines.push("");
      lines.push(entry.summary);
      lines.push("");
    }
  }

  return `${lines.join("\n").trim()}\n`;
}

function renderRootIndexMarkdown(collected, personal) {
  const lines = [
    "# Knowledge index",
    "",
    "Auto-generated by `node scripts/kb.mjs build`. Do not edit by hand.",
    "",
    "This repo keeps two catalogs apart at the data level:",
    "",
    `- Collected entries from other authors: [\`collected/INDEX.md\`](collected/INDEX.md) and [\`collected/index.json\`](collected/index.json) (${collected.length})`,
    `- Personal perspective entries: [\`my-perspectives/INDEX.md\`](my-perspectives/INDEX.md) and [\`my-perspectives/index.json\`](my-perspectives/index.json) (${personal.length})`,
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
      lines.push(`- [${entry.title}](${entry.path}) — ${entry.author}`);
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

async function build() {
  const { collected, personal } = await loadCatalogs();
  const generatedAt = new Date().toISOString();
  const collectedIndex = collectedIndexPayload(collected, generatedAt);
  const personalIndex = personalIndexPayload(personal, generatedAt);
  const compatibilityIndex = {
    ...collectedIndex,
    compatibility: {
      note: "Root index.json is a compatibility alias of collected/index.json. Personal perspectives live in my-perspectives/index.json.",
      collected: "collected/index.json",
      personal: "my-perspectives/index.json",
    },
  };

  await writeFile(
    join(ROOT, COLLECTED_DIR, "index.json"),
    `${JSON.stringify(collectedIndex, null, 2)}\n`,
  );
  await writeFile(
    join(ROOT, COLLECTED_DIR, "INDEX.md"),
    renderCollectedIndexMarkdown(collected),
  );
  await writeFile(
    join(ROOT, PERSPECTIVES_DIR, "index.json"),
    `${JSON.stringify(personalIndex, null, 2)}\n`,
  );
  await writeFile(
    join(ROOT, PERSPECTIVES_DIR, "INDEX.md"),
    renderPersonalIndexMarkdown(personal),
  );
  await writeFile(join(ROOT, "index.json"), `${JSON.stringify(compatibilityIndex, null, 2)}\n`);
  await writeFile(join(ROOT, "INDEX.md"), renderRootIndexMarkdown(collected, personal));

  process.stdout.write(
    `Indexed ${collected.length} collected entries into collected/index.json and collected/INDEX.md\n` +
      `Indexed ${personal.length} personal perspective entries into my-perspectives/index.json and my-perspectives/INDEX.md\n` +
      `Wrote compatibility aliases index.json and INDEX.md\n`,
  );
}

function normalize(value) {
  return String(value).toLowerCase();
}

function flattenSearchValue(value) {
  if (value == null) return "";
  if (Array.isArray(value)) return value.map(flattenSearchValue).join("\n");
  if (typeof value === "object") return Object.values(value).map(flattenSearchValue).join("\n");
  return String(value);
}

function matchesQuery(entry, query) {
  const haystack = [
    entry.id,
    entry.title,
    entry.category,
    entry.author,
    entry.summary,
    entry.source_url,
    entry.entry_kind,
    entry.status,
    flattenSearchValue(entry.tags),
    flattenSearchValue(entry.apply_to),
    flattenSearchValue(entry.draws_from),
    flattenSearchValue(entry.positions),
    flattenSearchValue(entry.tensions),
    entry.body || "",
  ]
    .join("\n")
    .toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((term) => haystack.includes(term));
}

function filterEntries(entries, args) {
  return entries.filter((entry) => {
    if (args.category && entry.category !== args.category) return false;
    if (args.tag && !(entry.tags || []).map(normalize).includes(normalize(args.tag))) {
      return false;
    }
    if (args.author) {
      const needle = normalize(args.author).replace(/^@/, "");
      if (!normalize(entry.author).replace(/@/g, "").includes(needle)) return false;
    }
    if (args.q && !matchesQuery(entry, args.q)) return false;
    return true;
  });
}

function printHuman(entries) {
  if (!entries.length) {
    process.stdout.write("No matching entries.\n");
    return;
  }
  for (const entry of entries) {
    if (entry.entry_kind === "personal-perspective") {
      process.stdout.write(
        `${entry.id}\n  ${entry.title}\n  personal-perspective · ${entry.status} · ${entry.author} · ${entry.updated}\n  tags: ${(entry.tags || []).join(", ")}\n  ${entry.path}\n  ${entry.summary}\n\n`,
      );
      continue;
    }
    process.stdout.write(
      `${entry.id}\n  ${entry.title}\n  ${entry.category} · ${entry.author} · ${entry.date_saved}\n  tags: ${entry.tags.join(", ")}\n  ${entry.path}\n  ${entry.summary}\n\n`,
    );
  }
  process.stdout.write(`${entries.length} match${entries.length === 1 ? "" : "es"}\n`);
}

function resolveKind(kind) {
  if (!kind) return "collected";
  if (kind === "personal-perspective") return "personal";
  if (!KINDS.includes(kind)) {
    throw new Error(`Unknown kind "${kind}". Use one of: ${KINDS.join(", ")}`);
  }
  return kind;
}

async function search(args) {
  if (args.category && !CATEGORIES.includes(args.category)) {
    throw new Error(
      `Unknown category "${args.category}". Use one of: ${CATEGORIES.join(", ")}`,
    );
  }
  const kind = resolveKind(args.kind);
  const { collected, personal } = await loadCatalogs();
  let pool = collected;
  if (kind === "personal") pool = personal;
  if (kind === "all") pool = [...collected, ...personal];
  const matches = filterEntries(pool, args).map(publicEntry);
  if (args.json) {
    process.stdout.write(
      `${JSON.stringify({ kind, count: matches.length, entries: matches }, null, 2)}\n`,
    );
    return;
  }
  printHuman(matches);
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
    if (command === "build") await build();
    else if (command === "search") await search(args);
    else usage(1);
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exit(1);
  }
}

await main();
