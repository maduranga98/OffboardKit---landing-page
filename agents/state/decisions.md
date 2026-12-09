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
## 2026-12-09 morning
**Standup:** Analyst (GSC 2026-11-10 to 12-07): 13 clicks, 9,413 impressions; impressions down about 14% per day. Striking distance is nearly all Workday queries on workday-alternatives (pos 12.7, 2,730 impressions) and lumos-alternatives (pos 8.7), 0 clicks; these are hand-written pages agents cannot edit, so a human should rewrite titles, descriptions and FAQs (suggestions in agents/state/metrics.md). Cannibalization across the homepage and best/choose software posts. Neither agent post is in GSC yet. Researcher compared b04 Slack, b05 GitHub and b09 metrics and picked b05; no real disagreement, though neither side has volume data for the candidates.
**Decision:** Ship b05 `github-offboarding-checklist`: high-urgency IT buyer, four official GitHub docs verified, no overlap with existing posts. `review: none`. b02 and b03 marked published. Weekly cap fine (2 earlier agent posts).
**Rejected:** b04 Slack (admin docs not yet verified; next); b09 metrics (no primary sources, parked); b01 templates (crowded); legal items (need human sign-off). New Workday/Lumos posts would cannibalize existing pages.
**Result:** Draft written (about 2,400 words) and fact-checker passed it. Changes: replaced an unsourced team-removal claim, removed speculation on machine-user credentials, cut an unsourced contractor line. Secret rotation is labeled as our advice, token/key behavior scoped to Enterprise Cloud. Next: b04 Slack after a source pass. Human action: rework Workday/Lumos/Enboarder titles.
