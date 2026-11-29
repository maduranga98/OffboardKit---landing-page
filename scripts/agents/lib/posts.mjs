// Shared helpers for the agent content pipeline. Dependency-free on purpose.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
export const POSTS_DIR = join(ROOT, "content/agent-posts");
export const CONFIG_PATH = join(ROOT, "agents/config.json");
export const GENERATED_PATH = join(ROOT, "src/data/agentPosts.generated.ts");

/** Keep in sync with PostIcon in src/data/posts.ts. */
export const ICONS = [
  "layers",
  "shuffle",
  "building",
  "key",
  "compass",
  "clipboard",
  "wrench",
  "brain",
  "message",
  "refresh",
  "shield",
  "repeat",
  "dollar",
  "globe",
  "scroll",
];

/** Gradients already used by the hand-written posts, so Tailwind has these classes and the look stays consistent. */
export const GRADIENTS = [
  "from-teal/20 to-slate/80",
  "from-blue-500/25 to-navy/80",
  "from-ember/20 to-navy/80",
  "from-success/25 to-navy/80",
  "from-teal/25 to-navy/80",
  "from-warning/20 to-navy/80",
  "from-slate/80 to-teal/20",
];

export const REQUIRED_FIELDS = [
  "slug",
  "title",
  "seo_title",
  "description",
  "excerpt",
  "tag",
  "icon",
  "date",
  "primary_keyword",
  "review",
  "qa_verdict",
];

/** Post dates use the same shape as the hand-written posts: "Nov 30, 2026". */
export const DATE_RE = /^[A-Z][a-z]{2} \d{1,2}, \d{4}$/;

export function parseDate(text) {
  if (typeof text !== "string" || !DATE_RE.test(text)) return null;
  const date = new Date(`${text} UTC`);
  return Number.isNaN(date.getTime()) ? null : date;
}

function unquote(raw) {
  const value = raw.trim();
  if (value.length >= 2 && value.startsWith('"') && value.endsWith('"')) {
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1);
    }
  }
  if (value.length >= 2 && value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1);
  return value;
}

/** Minimal frontmatter parser: `key: value` scalars and `key:` followed by `  - item` lists. */
export function parseFrontmatter(raw, file) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file}: missing frontmatter block (--- ... ---)`);
  const data = {};
  let listKey = null;
  for (const line of match[1].split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      data[listKey].push(unquote(item[1]));
      continue;
    }
    const kv = line.match(/^([a-z_]+):\s*(.*)$/);
    if (!kv) throw new Error(`${file}: cannot parse frontmatter line "${line}"`);
    const [, key, value] = kv;
    if (value === "") {
      data[key] = [];
      listKey = key;
    } else {
      data[key] = unquote(value);
      listKey = null;
    }
  }
  return { data, body: `${match[2].replace(/^\s+/, "").trimEnd()}\n` };
}

export function loadConfig() {
  return JSON.parse(readFileSync(CONFIG_PATH, "utf8"));
}

export function loadAgentPosts() {
  if (!existsSync(POSTS_DIR)) return [];
  return readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") && f.toLowerCase() !== "readme.md")
    .sort()
    .map((file) => {
      const { data, body } = parseFrontmatter(readFileSync(join(POSTS_DIR, file), "utf8"), file);
      return { file, data, body };
    });
}

/** Slugs of the hand-written posts in src/data/posts.ts. */
export function existingSlugs() {
  const source = readFileSync(join(ROOT, "src/data/posts.ts"), "utf8");
  return new Set([...source.matchAll(/^\s*slug:\s*"([^"]+)"/gm)].map((m) => m[1]));
}

export const wordCount = (text) => text.trim().split(/\s+/).filter(Boolean).length;
