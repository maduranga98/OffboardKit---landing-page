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

## 2026-12-08 evening
**Standup:** Analyst (GSC 2026-11-09 to 12-06): 14 clicks, 9,675 impressions; impressions down 16% after the mid-November spike. Striking distance still sits on hand-written workday-alternatives and lumos-alternatives (about 4,060 impressions at pos 8-13, 0 clicks), which agents may not edit; title rewrites are in agents/state/metrics.md for a human. No demand data for Slack, GitHub or metrics queries. Researcher picked b04 Slack over b05 GitHub (deploy key and Actions secrets sources unverified) and b09 metrics (no official sources, thin differentiation). No real disagreement; the pick rests on judgment, not keyword data.
**Decision:** Ship b04 `slack-offboarding-checklist`: admin-task buyer intent, official Slack help pages, no overlap with existing posts. Weekly cap fine (2 agent posts this week). `review: none`.
**Rejected:** b05 GitHub (next, needs source pass); b09 metrics (no sources, no demand signal); legal items (need human sign-off).
**Result:** Draft written and fact-checked, verdict pass. The Enterprise click path was corrected to match Slack's page; Enterprise org-level wording kept generic. Product mention is tracker-only. Marked b02 and b03 published. Next: b05 GitHub. For a human: apply title/description rewrites to workday-alternatives, lumos-alternatives, enboarder-alternatives (agents/state/metrics.md).
