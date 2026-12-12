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

## 2026-12-05 evening
**Standup:** Analyst (GSC 2026-11-06 to 12-03): 13 clicks, 9,475 impressions, impressions down 26% in the last 14 days. Striking distance is almost all Workday and Lumos queries on hand-written posts, which agents may not edit; title/description rewrites are for a human (see metrics.md). No query data for GitHub, Slack or metrics. Researcher compared b04, b05, b09 and picked b05. No disagreement; the pick rests on judgment, not volume data.
**Decision:** Ship b05 `github-offboarding-checklist`: same IT admin buyer as the M365 and Google posts, official GitHub docs with non-obvious facts (deploy keys survive removal, owners cannot revoke classic PATs), no overlap, no legal risk. `review: none`. Reconciled b02 and b03 to published.
**Rejected:** b04 Slack (sources too thin, needs another source pass; verified facts saved in the brief notes); b09 metrics (weak intent, no primary sources).
**Result:** Draft written (about 2,400 words), fact-checker passed it after one wording edit (enterprise-docs attribution on the first table row). Secret rotation and deploy-key replacement are labelled as the post's own recommendation. Next: b04 after a source pass. New backlog ideas b15-b17 added.

## 2026-12-12 morning
**Standup:** Analyst (GSC 2026-11-13 to 12-10): 14 clicks, 9,597 impressions, impressions down 16% over the last 14 days. No striking-distance query justifies a new post; the Workday and Lumos rows sit on hand-written posts that a human must edit (title suggestions in metrics.md). It leaned towards shipping nothing, with b16 as the least-bad option. Researcher compared b06, b10 and b16 and picked b10; b16 is runner-up (only one verified vendor source so far), b06 duplicates existing posts and lacks primary sources. Disagreement: analyst saw no data case for any post; researcher's pick rests on judgment (buyer intent and product fit), not volume.
**Decision:** Ship b10 `offboarding-checklist-google-sheets-template`: readers already running offboarding in a spreadsheet are close to the buyer, Google help pages give verifiable facts, no overlap with existing posts. `review: none`. Reconciled b04 and b05 to published.
**Rejected:** b06 (duplicate, no primary sources); b16 (needs a per-tool source pass; next candidate); b15, b17 (overlap existing posts).
**Result:** Draft (about 2,700 words) written and fact-checked, verdict pass with no text changes; the five Google pages were re-opened. Formulas are labelled as the post's own suggestion; the 4 validator warnings are formula/price false positives. For a human: `src/data/content.ts` line 651 says software "triggers access revocation automatically", which contradicts product-facts.md. Also apply the title rewrites for workday-alternatives and lumos-alternatives (metrics.md). Next: b16 after a source pass. Question for the owner: can we publish a view-only Sheet copy link?
