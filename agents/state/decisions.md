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

## 2026-12-11 morning
**Standup:** Analyst (GSC 2026-11-12 to 12-09): 15 clicks, 9,763 impressions, impressions down 14%. First agent-post click on google-workspace-offboarding-checklist (33 impressions, pos 9.5). Striking distance is still Workday and Lumos on hand-written posts (human title rewrites in metrics.md). Slack and GitHub posts have no rows yet. Analyst suggested holding the next post until those show impressions. Researcher ranked b10 first, b16 second, b06 drop or reframe (crowded, overlaps existing posts).
**Decision:** Disagreed with the hold: weekly cap is fine (2 posts in the last 7 days, cap 5) and new posts need time to be indexed anyway. Shipped b10 `offboarding-checklist-google-sheets-template`: high buyer intent (reader is one step from tooling), verified Google help sources, no overlap. `review: none`. Reconciled b04 and b05 to published.
**Rejected:** b16 (primary vendor docs not yet verified, partial overlap with SaaS access post; next candidate); b06 (crowded, no primary sources).
**Result:** Draft written, fact-checker passed it. It added "Starter plan and up" to the access-revocation claim and removed an unsupported build-time estimate. Formulas checked for syntax but not run in Sheets. Gate passes with 4 heuristic "figure without source" warnings (cell references, formulas, product-facts price). Next: b16 after a vendor-doc pass.

## 2026-12-12 evening
**Standup:** Analyst (GSC 2026-11-13 to 12-10): 14 clicks, 9,597 impressions, down 16%. No unserved query; striking distance is still Workday/Lumos on hand-written posts (title rewrites for a human, now proposed in five reports). Slack, GitHub, Sheets and shared-accounts posts have no rows yet. Researcher compared b15, b17, b01 and picked b17; b15 mostly rewords b05/b16; b01 has no official sources. No disagreement on the pick.
**Decision:** Ship b17 `offboarding-access-review-audit-evidence`: high buyer intent (reader must prove access removal), four vendor docs with concrete log-retention windows, system-by-system angle distinct from the hand-written audit-trails post. `review: none`, no legal claims. Weekly cap fine (3 agent posts in the last 7 days, cap 5). Reconciled b10 and b16 to published.
**Rejected:** b15 (overlaps b05/b16), b01 (no sources), b06 (crowded).
**Result:** Draft written and fact-checked, verdict pass. Fact-checker removed an unsupported "portal download" export route and two vendor-blog attributions that were not opened. All retention figures (Entra 7/30 days, Google 6 months, CloudTrail 90 days, GitHub 180 days) confirmed as of December 2026. Gate passes with 4 old warnings on the Sheets post. Next: human should apply Workday/Lumos title rewrites; further posts wait for index data on recent ones.

## 2026-12-13 evening
**Standup:** Analyst (GSC 2026-11-14 to 12-11): 13 clicks, 9,185 impressions, down 13%. No unserved query; Workday/Lumos title rewrites (hand-written posts) still await a human. Slack, GitHub, Sheets, shared-accounts and audit-evidence posts have no rows yet. Researcher ranked b07 UK first (no UK post, seven official gov.uk/Acas/ICO sources opened), b06 and b14 dropped (crowded / intent mismatch), b13 parked untested. No disagreement; the analyst saw no data-backed topic, but weekly cap allows one (4 posts in the last 7 days, cap 5).
**Decision:** Ship b07 `employee-offboarding-uk` (UK is a target market, official sources, duty-vs-good-practice angle). `review: legal`. Reconciled b17 to published.
**Rejected:** b06 manager checklist (crowded, no sources), b14 gusto-alternatives (payroll intent), b13 hibob-alternatives (not researched, low information gain), b01 and b15 (unchanged).
**Result:** Draft (about 2,400 words) fact-checked, verdict pass. Fact-checker softened three inferred labels (FPS "required", Acas final pay date "should", ICO retention) to match source wording. NEEDS HUMAN LEGAL SIGN-OFF before merge: re-verify gov.uk, Acas and ICO pages; Northern Ireland out of scope. Next: b08 Australia (legal) or b12 after human review of this one.

## 2026-12-15 evening
**Standup:** Not run. The weekly cap decided it before any research was needed. Agent posts dated in the last 7 days (Dec 9 to 15): 6 (Sheets and shared-accounts Dec 11, audit evidence Dec 12, UK Dec 13, Atlassian Dec 14, Jira/Confluence Dec 15), against a cap of 5. GSC (2026-11-16 to 12-13): 13 clicks, 8,379 impressions; no new signal that would justify breaking the cap.
**Decision:** Ship nothing this run. The cap is already exceeded, and recent posts have no index data yet. Reconciled b18 to published.
**Rejected:** b08 Australia, b12 GDPR, b11 layoffs (all legal, need human sign-off on the UK post first); b19 Salesforce and b20 IdP (need an official-docs source pass); b13, b15, b01 (unchanged weak cases).
**Result:** No new post. Gate failed on the weekly cap (6 vs 5) and the Dec 15 `atlassian-jira-confluence-offboarding-checklist` duplicated the Dec 14 `atlassian-offboarding-checklist` (same Jira/Confluence deactivate-vs-delete intent). Moved the Dec 15 draft to `agents/state/rejected/` (not deleted; a human can restore it if preferred). The UK post still needs human legal sign-off. Next run: wait for the cap window to clear, then b19 or b20 after a source pass.

## 2026-12-16 evening
**Standup:** Not run. The weekly cap decided it before research was needed. Agent posts dated Dec 10 to 16: 5 (Sheets and shared-accounts Dec 11, audit evidence Dec 12, UK Dec 13, Atlassian Dec 14), against a cap of 5. No new signal that would justify more volume; recent posts have no index data yet.
**Decision:** Ship nothing this run. Adding a sixth post would break the weekly cap, and the UK post still awaits human legal sign-off.
**Rejected:** b08 Australia, b12 GDPR, b11 layoffs (legal, need human sign-off on the UK post first); b19 Salesforce and b20 IdP (need an official-docs source pass); b13, b15, b01 (unchanged weak cases).
**Result:** No new post. Build and gate pass (9 posts, 4 old warnings on the Sheets post). Next run: once the window clears (Dec 11 posts drop out on Dec 18), consider b19 or b20 after a source pass.

## 2026-12-17 evening
**Standup:** Not run. The weekly cap decided it before research was needed. Agent posts dated Dec 11 to 17: 5 (Sheets and shared-accounts Dec 11, audit evidence Dec 12, UK Dec 13, Atlassian Dec 14), against a cap of 5. No new signal that would justify more volume.
**Decision:** Ship nothing this run. A sixth post in the window would break the weekly cap; the Dec 11 posts drop out of the window on Dec 18. The UK post still awaits human legal sign-off.
**Rejected:** b08 Australia, b12 GDPR, b11 layoffs (legal, need human sign-off on the UK post first); b19 Salesforce and b20 IdP (need an official-docs source pass); b13, b15, b01 (unchanged weak cases).
**Result:** No new post. Next run: once the window clears, consider b19 or b20 after an official-docs source pass.

## 2026-12-19 evening
**Standup:** Analyst (GSC 2026-11-20 to 12-17): 14 clicks, 8,336 impressions, flat. No unserved query clears the bar; Workday title rewrite and the best-employee-offboarding-software vs homepage cannibalization are for a human (hand-written posts). Atlassian and UK posts have no rows yet. Researcher compared b20, b19, b08 and picked b20. b19 Salesforce Help is still unfetchable; b08 is legal and Fair Work pages were not opened. No disagreement; the analyst saw no data-backed topic, but the cap allows one (2 agent posts in the last 7 days, cap 5).
**Decision:** Ship b20 `okta-entra-idp-offboarding-checklist`: IT admin buyer, official Okta and Microsoft Learn docs, fills the gap left by posts that say "deprovision in the IdP first" without explaining how. `review: none`.
**Rejected:** b19 (sources unfetchable), b08 (legal, UK post unsigned, sources unopened), b01, b13, b15 (unchanged).
**Result:** Draft (about 2,500 words) fact-checked, verdict pass. Fact-checker re-opened all six sources, removed an unsupported "first step in most IT plans" line and clarified Okta's 30-day deletion runs from user deletion. Next: b19 once a human supplies Salesforce pages; UK post still needs legal sign-off.
