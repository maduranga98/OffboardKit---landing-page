// Builds the pull-request title/body for an agent run and exposes step outputs.
// Usage: node scripts/agents/pr-summary.mjs <body-file>
// Outputs (GITHUB_OUTPUT): has_changes, post_count, needs_legal, title
import { execFileSync } from "node:child_process";
import { appendFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ROOT, loadAgentPosts, wordCount } from "./lib/posts.mjs";

const bodyFile = process.argv[2];
if (!bodyFile) {
  console.error("usage: pr-summary.mjs <body-file>");
  process.exit(1);
}

const status = execFileSync(
  "git",
  ["status", "--porcelain", "--untracked-files=all", "--", "content/agent-posts", "agents/state", "src/data/agentPosts.generated.ts"],
  { cwd: ROOT, encoding: "utf8" },
);
const changed = status
  .split("\n")
  .filter(Boolean)
  .map((line) => line.slice(3).trim());
if (changed.length === 0 && process.env.AGENT_SESSION) {
  console.log("::warning::The agents produced no changes. Open the 'Agent transcript' step to see what they did and why.");
}
const changedPosts = new Set(changed.filter((f) => /^content\/agent-posts\/.+\.md$/.test(f)).map((f) => f.split("/").pop()));
const posts = loadAgentPosts().filter((p) => changedPosts.has(p.file));
const needsLegal = posts.some((p) => p.data.review === "legal");
const session = process.env.AGENT_SESSION || "manual";

const decisionsPath = join(ROOT, "agents/state/decisions.md");
const decisions = existsSync(decisionsPath) ? readFileSync(decisionsPath, "utf8") : "";
const lastEntry = decisions.split(/^(?=## )/m).filter((s) => s.startsWith("## ")).pop() ?? "_No decision logged._";

const rows = posts.map(({ data, body }) => {
  const review = data.review === "legal" ? "**legal review**" : "standard";
  return `| [${data.title}](/blog/${data.slug}) | ${data.primary_keyword} | ${wordCount(body)} | ${review} | ${(data.sources ?? []).length} |`;
});

const markdown = `## Agent run: ${session}

${posts.length ? `### New or changed posts\n\n| Post | Keyword | Words | Review | Sources |\n| --- | --- | --- | --- | --- |\n${rows.join("\n")}\n` : "_No post changes in this run (planning, backlog and metrics only)._\n"}
### The boss's decision

${lastEntry.trim()}

### Before you merge

- [ ] Open the Firebase preview link and read each new post once
- [ ] Spot-check two cited sources per post
${needsLegal ? "- [ ] **Legal/compliance post:** confirm every legal statement against the official source before merging\n" : ""}- [ ] Merging deploys to production; close the PR to reject

Quality gates already passed in CI: \`agents:check\`, \`next build\`, \`validate:jsonld\`, \`seo:check\`.
`;
writeFileSync(bodyFile, markdown);

const title = posts.length
  ? `Agents (${session}): ${posts.length} new post${posts.length > 1 ? "s" : ""}${needsLegal ? " [legal review]" : ""}`
  : `Agents (${session}): planning and metrics update`;
const outputs = { has_changes: String(changed.length > 0), post_count: String(posts.length), needs_legal: String(needsLegal), title };
if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `${Object.entries(outputs).map(([k, v]) => `${k}=${v}`).join("\n")}\n`);
}
console.log(JSON.stringify(outputs));
