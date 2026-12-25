#!/usr/bin/env node
/**
 * Zero-dependency knowledge-base CLI.
 *
 *   node scripts/kb.mjs build
 *   node scripts/kb.mjs search --category ui-craft --tag css --q squircles --json
 */

import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CATEGORIES = [
  "ui-craft",
  "design-systems",
  "hooks-and-skills",
  "agent-evals",
  "legal-tech",
];
const APPLY_TO = ["code", "skills", "hooks", "plan-files"];
const REQUIRED = [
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

function usage(exitCode = 0) {
  const text = `Usage:
  node scripts/kb.mjs build
  node scripts/kb.mjs search [--category <cat>] [--tag <tag>] [--author <handle>] [--q <query>] [--json]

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

  for (const line of raw.split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentListKey) {
      data[currentListKey].push(unquote(listItem[1]));
      continue;
    }
    const match = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!match) {
      throw new Error(`${filePath}: cannot parse frontmatter line: ${line}`);
    }
    const [, key, rest] = match;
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

function validateEntry(entry, filePath) {
  const errors = [];
  for (const field of REQUIRED) {
    if (entry[field] === undefined || entry[field] === "") {
      errors.push(`missing required field "${field}"`);
    }
  }
  if (entry.id && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(entry.id)) {
    errors.push(`id "${entry.id}" must be a kebab-case slug`);
  }
  if (entry.category && !CATEGORIES.includes(entry.category)) {
    errors.push(`category "${entry.category}" is not one of ${CATEGORIES.join(", ")}`);
  }
  const dir = filePath.split("/")[0];
  if (entry.category && dir !== entry.category) {
    errors.push(`category "${entry.category}" does not match directory "${dir}"`);
  }
  if (entry.tags && !Array.isArray(entry.tags)) {
    errors.push("tags must be an array");
  }
  if (entry.apply_to) {
    if (!Array.isArray(entry.apply_to)) {
      errors.push("apply_to must be an array");
    } else {
      for (const value of entry.apply_to) {
        if (!APPLY_TO.includes(value)) {
          errors.push(`apply_to value "${value}" is not one of ${APPLY_TO.join(", ")}`);
        }
      }
    }
  }
  if (entry.date_saved && !/^\d{4}-\d{2}-\d{2}$/.test(entry.date_saved)) {
    errors.push(`date_saved "${entry.date_saved}" must be YYYY-MM-DD`);
  }
  if (entry.source_url && !/^https?:\/\//.test(entry.source_url)) {
    errors.push(`source_url "${entry.source_url}" must be an http(s) URL`);
  }
  if (errors.length) {
    throw new Error(`${filePath}: ${errors.join("; ")}`);
  }
}

async function listMarkdownFiles() {
  const files = [];
  for (const category of CATEGORIES) {
    let names;
    try {
      names = await readdir(join(ROOT, category));
    } catch (error) {
      if (error.code === "ENOENT") continue;
      throw error;
    }
    for (const name of names.sort()) {
      if (name.endsWith(".md")) files.push(join(category, name));
    }
  }
  return files;
}

async function loadEntries() {
  const files = await listMarkdownFiles();
  const entries = [];
  const ids = new Map();

  for (const filePath of files) {
    const source = await readFile(join(ROOT, filePath), "utf8");
    const { data, body } = parseFrontmatter(source, filePath);
    validateEntry(data, filePath);
    if (ids.has(data.id)) {
      throw new Error(
        `${filePath}: duplicate id "${data.id}" (also in ${ids.get(data.id)})`,
      );
    }
    ids.set(data.id, filePath);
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

function publicEntry(entry) {
  const { body, ...rest } = entry;
  return rest;
}

function renderIndexMarkdown(entries) {
  const lines = [
    "# Knowledge index",
    "",
    "Auto-generated by `node scripts/kb.mjs build`. Do not edit by hand.",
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
      lines.push(`### [${entry.title}](${entry.path})`);
      lines.push("");
      lines.push(`- **id:** \`${entry.id}\``);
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

async function build() {
  const entries = await loadEntries();
  const index = {
    generated_at: new Date().toISOString(),
    count: entries.length,
    categories: CATEGORIES,
    entries: entries.map(publicEntry),
  };
  await writeFile(join(ROOT, "index.json"), `${JSON.stringify(index, null, 2)}\n`);
  await writeFile(join(ROOT, "INDEX.md"), renderIndexMarkdown(entries));
  process.stdout.write(
    `Indexed ${entries.length} entries into index.json and INDEX.md\n`,
  );
}

function normalize(value) {
  return String(value).toLowerCase();
}

function matchesQuery(entry, query) {
  const haystack = [
    entry.id,
    entry.title,
    entry.category,
    entry.author,
    entry.summary,
    entry.source_url,
    ...(entry.tags || []),
    ...(entry.apply_to || []),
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
    process.stdout.write(
      `${entry.id}\n  ${entry.title}\n  ${entry.category} · ${entry.author} · ${entry.date_saved}\n  tags: ${entry.tags.join(", ")}\n  ${entry.path}\n  ${entry.summary}\n\n`,
    );
  }
  process.stdout.write(`${entries.length} match${entries.length === 1 ? "" : "es"}\n`);
}

async function search(args) {
  if (args.category && !CATEGORIES.includes(args.category)) {
    throw new Error(
      `Unknown category "${args.category}". Use one of: ${CATEGORIES.join(", ")}`,
    );
  }
  const entries = await loadEntries();
  const matches = filterEntries(entries, args).map(publicEntry);
  if (args.json) {
    process.stdout.write(`${JSON.stringify({ count: matches.length, entries: matches }, null, 2)}\n`);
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
