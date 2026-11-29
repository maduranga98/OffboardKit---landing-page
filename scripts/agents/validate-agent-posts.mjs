// Quality gate for agent-written posts. Fails the run (and the PR) on any error.
// Usage: npm run agents:check
import {
  ICONS,
  REQUIRED_FIELDS,
  existingSlugs,
  loadAgentPosts,
  loadConfig,
  parseDate,
  wordCount,
} from "./lib/posts.mjs";

const config = loadConfig();
const posts = loadAgentPosts();
const known = existingSlugs();
const agentSlugs = new Set(posts.map((p) => p.data.slug));
const STATIC_ROUTES = new Set(["/", "/pricing", "/blog", "/exit-interview-software"]);
const OFFICIAL_HOST = /(^|\.)(europa\.eu|acas\.org\.uk|ico\.org\.uk)$|(^|\.)gov$|\.gov\.[a-z]{2}$/;
const BANNED_PHRASES = [
  "in today's fast-paced",
  "delve",
  "game-changer",
  "game changer",
  "revolutionize",
  "unlock the power",
  "seamless",
  "cutting-edge",
  "ever-evolving",
  "navigate the complexities",
  "it's important to note",
  "look no further",
];
const PLACEHOLDER = /\b(TODO|TBD|FIXME)\b|lorem ipsum|\[(insert|citation needed)/i;
const PERSONAL_NAME = /\b(Madu|Maduranga|Gunasekara)\b/i;
const DAY_MS = 86_400_000;

const errors = [];
const warnings = [];
const today = new Date();
today.setUTCHours(0, 0, 0, 0);

for (const { file, data, body } of posts) {
  const err = (message) => errors.push(`${file}: ${message}`);
  const warn = (message) => warnings.push(`${file}: ${message}`);
  const text = `${data.title ?? ""}\n${data.description ?? ""}\n${body}`;

  // ---- frontmatter
  for (const key of REQUIRED_FIELDS) if (!data[key]) err(`missing frontmatter field "${key}"`);
  if (data.slug) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(data.slug)) err(`slug "${data.slug}" must be lowercase-kebab-case`);
    if (file !== `${data.slug}.md`) err(`file name must be ${data.slug}.md`);
    if (known.has(data.slug)) err(`slug "${data.slug}" already exists as a hand-written post`);
  }
  if (data.title && data.title.length > 110) err(`title is ${data.title.length} chars (max 110)`);
  if (data.seo_title && (data.seo_title.length < 20 || data.seo_title.length > 46)) {
    err(`seo_title is ${data.seo_title.length} chars (need 20-46; " | OffboardSet" is appended)`);
  }
  if (data.description && (data.description.length < 120 || data.description.length > 155)) {
    err(`description is ${data.description.length} chars (need 120-155; seo:check allows 155 max)`);
  }
  if (data.excerpt && (data.excerpt.length < 60 || data.excerpt.length > 220)) {
    err(`excerpt is ${data.excerpt.length} chars (need 60-220)`);
  }
  if (data.tag && data.tag.length > 24) err(`tag "${data.tag}" is longer than 24 chars`);
  if (data.icon && !ICONS.includes(data.icon)) err(`icon "${data.icon}" is not one of: ${ICONS.join(", ")}`);
  if (data.review && !["none", "legal"].includes(data.review)) err(`review must be "none" or "legal"`);
  if (data.qa_verdict && data.qa_verdict !== "pass") {
    err(`qa_verdict is "${data.qa_verdict}"; only fact-checked posts ("pass") may ship`);
  }

  const date = parseDate(data.date);
  if (data.date && !date) err(`date "${data.date}" must look like "Nov 30, 2026"`);
  if (date && date.getTime() > today.getTime() + DAY_MS) err(`date ${data.date} is in the future`);
  if (data.updated) {
    const updated = parseDate(data.updated);
    if (!updated) err(`updated "${data.updated}" must look like "Nov 30, 2026"`);
    else if (date && updated < date) err("updated is earlier than date");
  }

  // ---- sources
  const sources = data.sources;
  if (!Array.isArray(sources) || sources.length < 1) {
    err("sources: list at least one https URL the article is grounded in");
  } else {
    for (const url of sources) if (!/^https:\/\/[^\s]+$/.test(url)) err(`source "${url}" must be an https URL`);
    if (data.review === "legal") {
      const hosts = sources.map((url) => {
        try {
          return new URL(url).hostname;
        } catch {
          return "";
        }
      });
      if (sources.length < 2) err("review: legal needs at least 2 sources");
      if (!hosts.some((h) => OFFICIAL_HOST.test(h))) {
        err("review: legal needs at least one official source (government, regulator or Acas)");
      }
      if (!/not legal advice/i.test(body)) err('review: legal posts must say "not legal advice" in the body');
    }
  }

  // ---- body structure
  if (/^# /m.test(body)) err('body must not contain an H1 ("# "); the title is rendered as the H1');
  const words = wordCount(body);
  if (words < config.minWords) err(`${words} words (min ${config.minWords})`);
  const firstBlock = body.split(/\n\s*\n/)[0] ?? "";
  const firstWords = wordCount(firstBlock);
  if (firstBlock.startsWith("#") || firstWords < 30 || firstWords > 80) {
    err(`first paragraph must be a 30-80 word direct answer (found ${firstBlock.startsWith("#") ? "a heading" : `${firstWords} words`})`);
  }
  if ((body.match(/^## /gm) ?? []).length < 4) err("needs at least 4 H2 sections (including FAQs)");

  const faq = body.split(/^## FAQs?\s*$/m)[1]?.split(/^## /m)[0];
  const questions = faq ? faq.split(/^### /m).slice(1) : [];
  if (questions.length < 3) err('needs a "## FAQs" section with at least 3 "### Question" entries');
  for (const block of questions) {
    const [question, ...answer] = block.trim().split("\n");
    if (wordCount(answer.join(" ")) < 25) warn(`FAQ answer for "${question}" is under 25 words`);
  }

  // ---- links
  const links = [...body.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => m[2]);
  let internal = 0;
  for (const link of links) {
    if (link.startsWith("http://")) err(`insecure link ${link}`);
    else if (link.startsWith("/")) {
      internal += 1;
      const path = link.split(/[?#]/)[0].replace(/\/+$/, "") || "/";
      const blogSlug = path.match(/^\/blog\/([a-z0-9-]+)$/)?.[1];
      if (!STATIC_ROUTES.has(path) && !(blogSlug && (known.has(blogSlug) || agentSlugs.has(blogSlug)))) {
        err(`internal link ${link} does not match any page`);
      }
    }
  }
  if (internal < 3) err(`${internal} internal links (need at least 3)`);

  // ---- hygiene
  if (PLACEHOLDER.test(text)) err("contains placeholder text (TODO / TBD / lorem ipsum / [insert ...])");
  if (PERSONAL_NAME.test(text)) err("contains a personal name; public content is credited to OffboardSet only");
  const lower = text.toLowerCase();
  const banned = BANNED_PHRASES.filter((phrase) => lower.includes(phrase));
  if (banned.length) warn(`filler phrases to rewrite: ${banned.join(", ")}`);
  for (const paragraph of body.split(/\n\s*\n/)) {
    if (/\d+(\.\d+)?\s?%|\$\s?\d/.test(paragraph) && !/\]\(https?:\/\//.test(paragraph)) {
      warn(`figure without a source link: "${paragraph.replace(/\s+/g, " ").slice(0, 70)}..."`);
    }
  }
}

// ---- cross-post rules
const keywords = new Map();
for (const { file, data } of posts) {
  const key = (data.primary_keyword ?? "").toLowerCase().trim();
  if (!key) continue;
  if (keywords.has(key)) errors.push(`${file}: primary_keyword "${key}" is already targeted by ${keywords.get(key)} (cannibalization)`);
  else keywords.set(key, file);
}
const weekStart = today.getTime() - 6 * DAY_MS;
const lastWeek = posts.filter((p) => {
  const time = parseDate(p.data.date)?.getTime();
  return time !== undefined && time >= weekStart;
});
if (lastWeek.length > config.maxPostsPerWeek) {
  errors.push(`${lastWeek.length} agent posts dated in the last 7 days; cap is ${config.maxPostsPerWeek} (agents/config.json)`);
}

for (const message of warnings) console.warn(`warn  ${message}`);
if (errors.length) {
  console.error(`\n${errors.map((e) => `error ${e}`).join("\n")}`);
  console.error(`\nagents:check failed: ${errors.length} error(s), ${warnings.length} warning(s)`);
  process.exit(1);
}
console.log(`agents:check passed: ${posts.length} post(s), ${warnings.length} warning(s)`);
