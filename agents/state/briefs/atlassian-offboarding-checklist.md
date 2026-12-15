# Brief: atlassian-offboarding-checklist (new idea, not yet in backlog)

Date: 2026-12-14. Review level: none (not legal). Type: how-to / checklist. Recommendation: WRITE.

## Candidate comparison (judgment, no volume data)
| Candidate | Verdict | Why |
| --- | --- | --- |
| b06 manager checklist | Defer | Crowded generic intent (checklist for managers); only primary sources would be opinion/HR blogs. Reframe only if a human wants a "manager owns / hands off" split with no stats. |
| b13 hibob-alternatives, b14 gusto-alternatives | Defer | HiBob and Gusto are HRIS/payroll, not offboarding tools; competitor facts must come from their pages and I did not verify any. Lower bottom-funnel fit than a vendor how-to. Do later with official pages opened. |
| b15 engineers (rescoped) | Drop for now | I did not source SSH/Kubernetes/database/on-call docs this run; overlaps b05 and b16 published posts. Needs a separate multi-vendor source pass. |
| b01, b09 | Stay parked | No official sources. |
| b07, b08, b11, b12 | Not this run | Legal; need human sign-off and official sources. |
| Salesforce checklist | Next after Atlassian | I could not open Salesforce Help (JS-rendered, fetch returned an error page). Only third-party sources seen. Do not write until official pages are read by a tool or human. |
| **Atlassian (Jira/Confluence) checklist** | **Winner** | All official pages opened and confirmed; Jira and Confluence are setup presets in the product; same proven format as Slack/GitHub/M365/Google posts. |

Other new idea: Okta or Entra ID offboarding (IdP-first deprovisioning), high bottom-of-funnel but needs a source pass; Zoom, Jamf also candidates. Not verified this run.

## Overlap check
Grepped `src/data/posts.ts` slugs and `content/agent-posts/`: nothing on Atlassian, Jira or Confluence offboarding (one mention of those words exists only in `agents/state/metrics.md`). Generic neighbours are tool-agnostic. Distinct intent.

## Keywords
- Primary: atlassian offboarding checklist
- Variants: jira offboarding checklist; deactivate user jira confluence; offboard employee atlassian cloud; atlassian deactivate vs delete account; remove user from jira
- Competition (my judgment, not measured): one search showed Atlassian's own docs, Atlassian Community posts, Marketplace vendor pages (Offboarding Map for Jira, Resolution) and generic checklists. Marketplace/community pages are vendor-promotional; do not cite them. Atlassian docs are split across five pages, so a joined-up sequence is the gap.

## Intent and what ranks
Dominant intent: admin how-to ("what do I click, in what order, and what breaks"). Winning format: ordered steps plus a decision table. Atlassian's pages each cover one action; none says which to choose for a leaver.

## Information-gain angle
1. Decision table: Remove app access vs Suspend access vs Remove user vs Deactivate vs Delete, with reversibility, billing, personal data, roles/groups kept or not.
2. IdP-first trap: if users are provisioned from an identity provider, deactivate in the IdP; for delete, removing in the IdP first is required or the account is recreated and the person can still log in.
3. Group-based access trap: removing access means removing from all groups granting the app; default groups block removal; admin role must be removed first.
4. Delete specifics: 14-day grace, cannot be expedited, only org admins cancel, personal data removed within 30 days, content stays with "Former user", personal data typed into pages/issues stays, Opsgenie/Jira Align/Halp accounts handled separately.
5. Day-by-day sequence with owners (manager, HR, Jira/Confluence admin, org admin).
6. Honest gap: Atlassian docs I opened do not describe Jira issue assignment, filters, or dashboards for leavers. Tell the reader to review these before the last day as a manager/admin task, labelled as our recommendation, not an Atlassian statement.

## Proposed outline
Direct answer (30-80 words): deactivate rather than delete on the last day (via your IdP if you use one), remove admin roles first, and delete only after the retention window; deactivation cuts access to all Atlassian account services and keeps personal data; deletion is permanent after 14 days.
- ## Before you start: roles and who is in charge (org admin vs user access admin; managed vs unmanaged accounts; IdP check)
- ## Step 1: Hand over what they own while still active (our recommendation: issues, filters, dashboards, space ownership, automation, Confluence content; flag as not covered in Atlassian docs)
- ## Step 2: Choose the right action (decision table)
- ## Step 3: Deactivate the account (steps; IdP variant; Opsgenie note; email notice to the user)
- ## Removing access to one app only (Apps tab, groups, admin role first)
- ## Suspend or remove from a site/org (reinstating needs a new invite; roles reassigned)
- ## If you must delete (14 days, 30 days, Former user, what stays, IdP first)
- ## Day-by-day sequence and owners (table)
- ## Mistakes that leave access open (short list)
- ## Proving it was done (tracker; product fit)
- ## FAQs (last)

## FAQs (candidates)
- Should I deactivate or delete an Atlassian account when someone leaves?
- Does deactivating remove access to Jira and Confluence?
- Can a deactivated account be reactivated?
- Why did the account come back after I deleted it? (IdP)
- What happens to pages and issues when an account is deleted?
- Do I stop paying for a deactivated user? (Atlassian says billing stops; do not add numbers)

## Sources (all opened 2026-12-14; re-verify at write time, label "as of December 2026")
1. https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts (also content at /user-management/docs/deactivate-or-delete-managed-accounts/ returned 404; use the jira-cloud-administration URL)
   - Role: Organization admin; all Cloud plans. Steps: Atlassian Administration > Directory > Users > Account type filter "Managed accounts" > user > ••• > Deactivate account. Deactivation: personal data kept, reversible, billing stops, access lost to apps in any organization, Support, Community, my.atlassian.com; name shows "(Deactivated)"; user emailed. Linked Opsgenie account also deactivated. If provisioned from an IdP, deactivate there. Deactivate API `/api/users/{account_id}/manage/lifecycle/disable`; reactivate: Directory > Users > Reactivate account (org admin), billing resumes.
2. https://support.atlassian.com/user-management/docs/delete-a-managed-account/
   - Org admin; steps as above with "Delete account". Remove from IdP first or account is recreated. 14-day deactivated grace, cannot be expedited, only org admins can cancel, reminder email at 10 days; personal data removed within 30 days; not deleted: purchase info, content (pages, issues, comments), personal data typed into content, Marketplace/custom app profile info, non-public Loom videos; Jira Align, Halp, Opsgenie handled separately; name becomes "Former user" after the 14 days. Deactivating keeps roles and group membership.
3. https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/
   - Confluence Cloud only. Deactivate: access lost immediately, personal data kept, reactivable. Delete: permanent, name "Former user", personal space archived, pages/blogs/comments/files not deleted, personal data in text remains until content/site deleted. Does not cover Jira.
4. https://support.atlassian.com/user-management/docs/remove-product-access-for-users/
   - Roles: org admin; user access admin (own app only); unit admin; site admin (original experience only). Directory > Users > user > Apps tab > ••• > Remove access (removes from all groups granting that app). Remove admin role first; only org admins can remove app access from an org admin. Must be removed from all groups giving access; cannot remove a group that is a default group for an app role. Revoke user access API exists. Does not state licence effects.
5. https://support.atlassian.com/user-management/docs/remove-or-suspend-a-user/
   - Suspend = temporary, roles/groups restored on restore; Remove user = must re-invite, roles/groups reassigned; neither permanently deletes the Atlassian account; billing stops for both; only managed accounts can be permanently deleted. Menu: ••• > Remove user / Suspend access / Restore access.

Not verified, so exclude or label as our recommendation: Jira issue/filter/dashboard behaviour for deleted users (only a community post mentioned it), automation-rule offboarding, Bitbucket/Trello/Jira Service Management specifics, Government Cloud IdP-only note beyond one line, exact UI labels beyond those quoted, Atlassian Community and Marketplace claims.

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/it-offboarding-checklist`
- `/blog/remove-employee-access-saas-applications`
- `/blog/employee-offboarding-checklist`
- Sibling agent posts (exist in `content/agent-posts/`): `/blog/slack-offboarding-checklist`, `/blog/github-offboarding-checklist`, `/blog/shared-accounts-and-service-credentials-offboarding`
- Optional: `/blog/employee-offboarding-compliance-records-audit-trails`

## Product fit (only from `agents/product-facts.md`)
- Natural spot: "Proving it was done". OffboardSet is a tracker: each company lists its tools (Jira and Confluence are setup presets), each departure gets a status (pending, revoked, not applicable) with who, when and a note (Starter+), plus overdue alerts and a time-stamped audit trail. Say "track and confirm". Admin does the deactivation in Atlassian Administration or the IdP.
- Optional: role-based templates with deadlines counted back from last working day. One or two mentions, not in the opening. At most one link to `/pricing` or signup.

## Do not claim
- Any Atlassian connection, auto-deactivation or deprovisioning by OffboardSet.
- SOC 2/GDPR/HIPAA, SLAs, customers, results, competitor prices.
- Any statistic without a linked source. Do not cite community/Marketplace pages for facts.
- Jira-specific leaver behaviour as Atlassian fact.

## Risks
- Legal: low. Personal-data deletion is described only as Atlassian's documented behaviour; no GDPR advice. If the writer wants to mention erasure rights, escalate to `review: legal`.
- Facts rot: Atlassian renames admin menus and roles often; add "as of December 2026".
- Competitor facts: none.
- Run `npm run agents:check`; watch weekly cap.

## What would make this pick wrong
- Audience is mostly non-Atlassian shops (Google/Microsoft posts then matter more). I have no keyword or GSC data.
- Atlassian's own docs dominate the SERP and leave little room (judgment, from one search).
