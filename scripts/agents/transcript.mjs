// Prints a compact transcript of an agent run and appends it to the GitHub job summary,
// so you can see what the agents actually did (the action hides this by default).
// Usage: node scripts/agents/transcript.mjs <claude-execution-output.json>
import { appendFileSync, existsSync, readFileSync } from "node:fs";

const file = process.argv[2];
if (!file || !existsSync(file)) {
  console.log("No agent execution log found.");
  process.exit(0);
}

let events;
try {
  events = JSON.parse(readFileSync(file, "utf8"));
} catch (error) {
  console.log(`Could not parse ${file}: ${error.message}`);
  process.exit(0);
}
if (!Array.isArray(events)) events = [events];

const clip = (value, max = 600) => {
  const text = String(value ?? "").replace(/\s+/g, " ").trim();
  return text.length > max ? `${text.slice(0, max)}...` : text;
};
const asText = (content) => (typeof content === "string" ? content : JSON.stringify(content));

const lines = [];
for (const event of events) {
  if (event.type === "assistant") {
    for (const part of event.message?.content ?? []) {
      if (part.type === "text" && part.text?.trim()) lines.push(`**Agent:** ${clip(part.text)}`);
      if (part.type === "tool_use") lines.push(`- tool \`${part.name}\` ${clip(JSON.stringify(part.input), 160)}`);
    }
  } else if (event.type === "user" && Array.isArray(event.message?.content)) {
    for (const part of event.message.content) {
      if (part.type === "tool_result" && part.is_error) lines.push(`  - tool error: ${clip(asText(part.content), 300)}`);
    }
  } else if (event.type === "result") {
    const denials = event.permission_denials?.length ?? event.permission_denials_count ?? 0;
    lines.push(
      "",
      `**Result:** ${event.subtype} | turns: ${event.num_turns} | cost: $${(event.total_cost_usd ?? 0).toFixed(3)} | permission denials: ${denials}`,
      clip(event.result, 1500),
    );
  }
}

const output = lines.length ? lines.join("\n") : "The execution log contained no readable messages.";
console.log(output);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Agent transcript\n\n${output}\n`);
