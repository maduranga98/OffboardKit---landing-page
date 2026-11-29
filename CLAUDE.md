# OffboardSet landing site: repo rules

Static Next.js 16 site (`output: "export"`), Tailwind 4, deployed to Firebase Hosting. Domain: offboardset.com.

## Automated agent runs: hard rules

- Agents may only create or change files in `content/agent-posts/`, `agents/state/` and `src/data/agentPosts.generated.ts` (generated, never hand-edited). The workflow fails the run if anything else changes.
- Never edit `src/data/content.ts` or `src/data/posts.ts`. Those hold the hand-written articles.
- Never invent statistics, quotes, studies, legal requirements, competitor facts or OffboardSet features. Every number needs a source link. Product claims come only from `agents/product-facts.md`.
- Public content is credited to the brand ("OffboardSet"). Never put a personal name in a post.
- Legal and compliance topics use `review: legal`: two or more sources including an official one, a "not legal advice" line, and human sign-off before merge.
- No post is better than a weak post. If nothing clears the bar, ship nothing and say why in `agents/state/decisions.md`.

## How a post is published

1. A post is one markdown file: `content/agent-posts/<slug>.md` (frontmatter plus body, spec in `.claude/agents/writer.md`).
2. `npm run agents:build` turns those files into `src/data/agentPosts.generated.ts`. It also runs in `prebuild`.
3. `src/data/posts.ts` merges generated posts with the hand-written ones. Blog index, post pages, sitemap, JSON-LD and related posts pick them up automatically.
4. `npm run agents:check` is the quality gate (length, meta lengths, links, FAQs, sources, legal rules, weekly cap).

## Commands

- `npm run agents:gsc` pulls Search Console data into `agents/state/gsc/latest.json` (git-ignored)
- `npm run agents:build` regenerates the generated posts file
- `npm run agents:check` builds, then validates all agent posts
- `npm run build && npm run validate:jsonld && npm run seo:check` full site verification

## Article body syntax

Same as the hand-written posts: `##` and `###` headings, paragraphs, `- ` bullets, `1. ` lists, `> ` quotes, pipe tables, `[label](/url)` links and `**bold**`. No H1 (the title is the H1). Start with a 30-80 word direct answer. End with a `## FAQs` section of `### Question` entries.
