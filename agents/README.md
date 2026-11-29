# The OffboardSet agent team

A boss and four specialists grow organic search traffic for offboardset.com. They run twice a day in GitHub Actions and open **one pull request per run**. A human merges; merging deploys through the existing Firebase workflow.

```
Entrepreneur (agents/entrepreneur.md)
├─ analyst         reads Search Console, reports winners and quick wins
├─ seo-researcher  picks topics, studies the SERP, writes a brief
├─ writer          drafts content/agent-posts/<slug>.md
└─ fact-checker    verifies every claim, holds a veto
```

## Where things live

| Path | Purpose |
| --- | --- |
| `.claude/agents/*.md` | the four specialists |
| `agents/entrepreneur.md` | the boss's persona and operating loop |
| `agents/product-facts.md` | the only allowed source of product claims |
| `agents/config.json` | caps: posts per run, posts per week, minimum words |
| `agents/state/backlog.json` | topic queue (edit freely) |
| `agents/state/mentor-notes.md` | **your weekly note to the boss** |
| `agents/state/decisions.md`, `metrics.md` | the team's log, appended every run |
| `agents/state/questions-for-human.md` | facts the agents will not guess |
| `content/agent-posts/` | published agent posts (markdown) |
| `scripts/agents/` | build, quality gate, Search Console pull, PR summary |
| `.github/workflows/agent-team.yml` | the scheduler |

## One-time setup

1. **Anthropic auth:** add repo secret `ANTHROPIC_API_KEY` (pay per token), or `CLAUDE_CODE_OAUTH_TOKEN` from `claude setup-token` to use a Claude subscription. One is enough.
2. **Allow PRs from Actions:** repo Settings, Actions, General, "Allow GitHub Actions to create and approve pull requests".
3. **Search Console (recommended):** create a Google Cloud service account, enable the Search Console API, add the service account's email as a **Restricted user** on the offboardset.com property, and save its JSON key as secret `GSC_SERVICE_ACCOUNT_JSON`. If your property is a URL-prefix property, set repo variable `GSC_SITE_URL` to `https://offboardset.com/`; the default is `sc-domain:offboardset.com`.
4. **Preview deploys on agent PRs (optional):** PRs opened with the default token do not trigger other workflows. Add a fine-grained PAT (contents and pull requests write) as `AGENT_PR_TOKEN` to get the Firebase preview link on each PR.
5. Run it once by hand: Actions, "Agent team", Run workflow. Tick `dry_run` first to test the data pull and gates without spending tokens.

Optional: set repo variable `AGENT_MODEL` to change the model (default `claude-sonnet-5-5`).

## Steering

- **Weekly mentoring:** add a dated line to `agents/state/mentor-notes.md`. It outranks the boss's own plans.
- **Topics:** edit `agents/state/backlog.json` (add, reorder, set `status` to `parked`).
- **Pace:** change `maxNewPostsPerRun` and `maxPostsPerWeek` in `agents/config.json`. The gate enforces the weekly cap.
- **One-off steer:** run the workflow manually and fill in "focus".
- **Pause:** disable the workflow in the Actions tab.

## Reviewing a PR

Read the summary table, open the Firebase preview, skim each new post, spot-check two sources. Legal and compliance posts are marked and need a real read of the statements against the official source before merging. Close the PR to reject; the backlog item stays queued.

## Guardrails (enforced in code, not just prompts)

- The workflow fails if agents change anything outside `content/agent-posts/`, `agents/state/` and the generated file.
- `agents:check` blocks posts without a fact-check pass, enough words, valid meta lengths, 3+ working internal links, FAQs, sources, or that exceed the weekly cap. Legal posts also need an official source and a "not legal advice" line.
- Posts credit "OffboardSet", never a personal name.

## Honest expectations

A new B2B domain usually needs months before organic traffic compounds, and AI-assisted content is only worth publishing when it carries real information gain and verified facts. Keep the cadence modest, merge only what you would be happy to put your name on, and let the Search Console data decide what to do more of.
