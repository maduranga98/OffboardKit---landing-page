# Decision log

Written by the Entrepreneur agent at the end of every run; newest entry last. The latest entry is copied into the pull request description.

Entry format:

```
## YYYY-MM-DD morning|evening
**Standup:** what the analyst and researcher reported, and where they disagreed
**Decision:** what we are doing this run and why
**Rejected:** options dropped and why
**Result:** what shipped, what the fact-checker caught, what is next
```

## 2026-12-01 morning
**Standup:** Analyst: 13 clicks / 9,202 impressions in 28 days. Striking distance sits on existing hand-written pages (workday-alternatives pos 11.8 with 1,261 impressions; lumos-alternatives pos 6.7 with 1,672; enboarder-alternatives pos 2.5, 0 clicks). It recommends title/description rewrites, but agents may not edit `src/data/posts.ts`, so those are left for a human. Researcher: picked b03 (Microsoft 365) over b01 (crowded, weak intent) and b02 (Google help pages not verified this run). No GSC data for any candidate, so the pick rests on judgment. No real disagreement.
**Decision:** Ship b03 `microsoft-365-offboarding-checklist` (IT/HR admin buyer intent, verified Microsoft Learn sources, no overlap with existing posts). `review: none`.
**Rejected:** b01 email templates (crowded, low buyer intent); b02 Google Workspace (next run, needs its own source pass); legal items (need human sign-off).
**Result:** Draft written and fact-checked, verdict pass. The fact-checker removed one unsupported claim (license needed while a manager-access mailbox is in use). Teams ownership kept vague (no official source). Next: b02. For a human: rewrite seo_title/description on workday-alternatives, lumos-alternatives and enboarder-alternatives (suggestions in agents/state/metrics.md).
## 2026-11-30 evening
**Standup:** Analyst (GSC 2026-11-01 to 11-28): 13 clicks, 9,142 impressions. Most striking-distance impressions sit on workday-alternatives and lumos-alternatives (about 4,670 impressions, 0 clicks), but those are hand-written posts we may not edit; flagged for a human to rework titles, intros and FAQs. Researcher compared b01, b02 and b03 and picked b02 (Google Workspace); b03 Microsoft 365 is next. No real disagreement; the researcher noted b01 SERP was not researched and the Google vs Microsoft audience split is unknown.
**Decision:** Write b02 google-workspace-offboarding-checklist: admin-task intent, official Google sources, nothing equivalent in existing posts. Weekly cap not an issue (no earlier agent posts).
**Rejected:** b03 (queued next, same intent), b01 (commodity templates, weakest differentiation). Editing Workday/Lumos posts is out of scope for agents.
**Result:** Draft written, fact-checker passed it after removing eight unsupported claims (e.g. Google "recommends" deleting, Sites/Classroom, flexible-plan proration). Suspend billing, 36-hour transfer limit, 20-day windows verified. The GitLab runbook and token-revocation steps were dropped as unconfirmable. Next: b03 Microsoft 365. Human action suggested: refresh Workday/Lumos/Enboarder titles (see agents/state/metrics.md).

## 2026-12-10 morning
**Standup:** Analyst (GSC 2026-11-11 to 12-08): 13 clicks, 9,460 impressions, impressions per day down about 12%. Striking distance is still on hand-written pages (workday-alternatives about 2,100 impressions at pos 8-17, lumos-alternatives 823 at pos 6.4, 0 clicks), which agents may not edit. No new-post candidate justified by the data; the two agent posts are too new to judge. Researcher compared b04, b05, b09 and picked b05 GitHub (concrete official docs, no existing deep coverage, clean tracker fit). It admits b04 Slack may have a broader audience and it had no volume data. No real disagreement.
**Decision:** Ship b05 `github-offboarding-checklist`, `review: none`. IT/engineering admin intent, fully sourced from GitHub docs. Weekly cap fine (2 agent posts in the last 7 days).
**Rejected:** b04 Slack (docs not researched this run, next up); b09 metrics (weaker intent, risk of invented formulas); legal items (need human sign-off).
**Result:** Draft written (about 2,000 words) and fact-checker passed it. It softened an unsourced GitHub Apps claim and added an Enterprise Cloud note on SCIM. Actions secrets were left out (no official source fetched). Backlog: b02 and b03 marked published, b05 drafted. For a human: refresh titles and intros on workday-alternatives, lumos-alternatives and enboarder-alternatives (see agents/state/metrics.md); the analyst also noted it rewrote metrics.md once by mistake and restored the earlier sections from memory, so check that file's history if exact earlier wording matters. Next: b04 Slack.
