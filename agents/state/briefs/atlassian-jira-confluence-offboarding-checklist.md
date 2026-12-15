# Brief: atlassian-jira-confluence-offboarding-checklist (new backlog item b18)

Date: 2026-12-15. Review level: none (not legal; personal-data wording limited to what Atlassian states). Type: how-to.

## Candidate comparison (judgment only; no keyword tool, no volume data)
| | b06 Manager checklist | b15 Engineers (rescoped) | b13 HiBob alternatives | NEW Jira + Confluence (Atlassian) |
| --- | --- | --- | --- | --- |
| Buyer intent | Medium-low; line managers rarely buy | Medium-high (IT/eng leads) | High (comparison shopper) but audience is HiBob users | High: IT admin with a live gap, same buyer as the Google/M365/Slack/GitHub posts |
| Primary sources | None official | Possible (Kubernetes, AWS SSM, GKE docs) but none opened this run | Only hibob.com marketing pages; not opened; rest is affiliate lists | Strong: 4 Atlassian support pages opened and quoted below |
| Overlap | High with employee-offboarding-checklist, -process, knowledge-transfer-template | High with github, shared-accounts (AWS/GCP keys) and access-evidence (CloudTrail) agent posts; Kubernetes, SSH, DB parts unverified | Low with posts, but competitor-fact risk | None. Atlassian is not covered in any post (only appears in generic lists) |
| Competition (my judgment) | Crowded (universities, HR vendors) | Moderate; StrongDM, Bitwarden, Manifestly, generic lists | Crowded, sponsored/affiliate lists | Moderate: Atlassian Community threads, Marketplace apps (cleanup tools). No clean admin checklist seen in one search |
| Information gain | Low | Medium if verified | Low-medium; no prices allowed | High: tokens survive, "deactivate not delete" trade-off, orphaned issues/filters/automation |
| Product fit | Role checklists | Tracker | Strong but promotional | Genuine: Jira, Confluence are setup presets in the tracker |

Pick: Jira + Confluence (Atlassian). Runner-up: b15 rescoped, only after a source pass on Kubernetes docs (client certificate revocation is a likely non-obvious fact, UNVERIFIED), AWS Systems Manager Session Manager, and PagerDuty/Opsgenie help pages, and with Atlassian-style one-vendor-per-post discipline. Drop or park: b13 (sponsored SERP, competitor-fact risk, no opened primary sources), b06 (no primary sources, rewording).

## Overlap check
- No post in `src/data/posts.ts` or `content/agent-posts/` targets Jira, Confluence or Atlassian. Neighbours to link, not repeat: `it-offboarding-checklist`, `remove-employee-access-saas-applications`, agent posts `github-offboarding-checklist`, `shared-accounts-and-service-credentials-offboarding`, `offboarding-access-review-audit-evidence`.
- Grep for Atlassian/Jira in content/agent-posts returned only incidental mentions (checked by keyword count, not read line by line; confirm before writing).

## Keywords
- Primary: jira offboarding checklist
- Variants: confluence offboarding; deactivate user jira cloud; atlassian offboarding employee; deactivate vs delete atlassian account
- Intent: admin how-to plus decision aid (deactivate vs delete). Winning format: ordered steps plus a table.
- Who ranks and what they miss (from two searches, snippets only; I did not open them, do not cite them): Atlassian's own admin docs (per-action, no checklist), Atlassian Community articles and Marketplace app vendors (reassign issues, filters, owners; they sell cleanup tools). They skip: a single ordered sequence, API tokens surviving, the Guard plan requirement for admin-side token revocation, and the HR-side tracking of it.

## Information-gain angle
1. Deactivate vs delete decision table (reversible, billing stops, personal data, "Former user", personal space archived) from Atlassian docs.
2. The token gap: user API tokens are not removed by deactivation per Atlassian KB; admin-side revocation needs Atlassian Guard Standard and the Organization admin role; deleting the account ends token access. Check automation "Send web request" and scripts first.
3. What deactivation does not clean up: issues assigned, filters, dashboards, automation rules, project/component leads. Reassign BEFORE deactivating, by JQL. Mostly community-sourced, so label it as practice and tell the reader to test on their site.
4. Content stays: Atlassian says deletion does not remove pages, issues, comments; personal data typed into content stays.
5. Sequence by day with owners (notice, last day, +30).

## Proposed outline
Direct answer (30-80 words): deactivate on the last day (reversible, billing stops), reassign issues, filters, automation rules first, revoke API tokens separately, delete only when permanent removal of personal data is needed.
1. Deactivate or delete: which one and when (decision table)
2. Step 1: Before the last day: inventory what they own (issues, filters, dashboards, automation rules, space and project ownership, API tokens, Confluence personal space)
3. Step 2: Reassign work and ownership (JQL `assignee = "name"`; transfer automation rule owner; check the rule's actor)
4. Step 3: Deactivate the managed account (Atlassian Administration > Directory > Users; or deactivate in the IdP if it provisions the user; unmanaged accounts can only be suspended)
5. Step 4: Revoke API tokens (Insights > API token activity; Guard Standard; permanent; check automations first; deletion also ends token access)
6. Step 5: Confluence personal space and content (archived on delete; pages remain; personal data in text must be edited by hand)
7. Step 6: When to delete the account (after retention window; personal data removal; no reactivation)
8. Sequence by day with owners (table)
9. Recording it (tracker; product fit)
10. FAQs (last)

## FAQs (candidates)
- Should I deactivate or delete a Jira user when they leave?
- Do issues assigned to a deactivated user get reassigned? (No official doc found; community says no; test on your site)
- Do the leaver's API tokens stop working when I deactivate them? (Atlassian KB says not automatically; revoke or delete)
- Does deactivating stop billing? (Yes per Atlassian)
- What happens to their Confluence pages?
- Can I reactivate a deleted account? (No)

## Sources (all opened 2026-12-15; re-verify at write time; label "as of December 2026")
1. https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/
   - Both: immediate loss of access to Confluence and other Atlassian account services; billing stops. Deactivate: personal data stays, admin can reactivate any time. Delete: personal data permanently deleted from account services, no reactivation, name replaced by "Former user" throughout Confluence, personal space archived; pages, comments, files not deleted; personal data in content stays until content/site deleted and must be edited manually. Page does not say how long deactivation may last.
2. https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts
   - Org admins, all Cloud plans. Steps: Atlassian Administration > Directory > Users > filter Managed accounts > More actions > Deactivate account; if an IdP provisions the user, deactivate there; Deactivate a user API exists. Only managed accounts can be deactivated or deleted; otherwise suspend access. Deactivated user loses app access in every organization; "(Deactivated)" shown; billing stops; reactivation restores access immediately. The page does NOT cover delete grace periods, API tokens or assigned issues.
3. https://support.atlassian.com/jira/kb/atlassian-api-token-key-status-of-api-tokens-keys-when-a-user-who-generated-the-token-key-has-left-the-organization/
   - API tokens: access revoked once the account is deleted from the site; deactivated or SCIM-unsynced does not automatically remove site or product access and tokens keep working while site access remains; to block, remove site/product access, suspend or delete the account, or with Atlassian Guard (Access) revoke tokens admin-side. Check automations with "Send web request" and scripts before deleting. Admin-portal API keys belong to the organization; revoke keys former admins could access. NOTE a tension with source 2 (deactivate ends app access immediately). Resolve by wording: "Atlassian's KB says deactivation does not automatically revoke tokens; revoke them explicitly and verify on your site."
4. https://support.atlassian.com/organization-administration/docs/revoke-user-api-tokens
   - Organization admin role, Atlassian Guard Standard. Atlassian Administration > Insights > API token activity > Revoke / Revoke tokens. Permanent, cannot be undone. Scriptable via the Delete API token API.
5. https://support.atlassian.com/organization-administration/docs/understand-user-api-tokens
   - Admins see active tokens, created, expiry and last-used dates; needs Organization admin and Guard Standard. Do not state a maximum token lifetime (not confirmed).

Secondary/unverified, use only as labelled "community guidance" or exclude: Atlassian Community and Jira issue-tracker threads saying issues stay assigned to deactivated users; reassign with JQL; automation rule owners deactivated keep running but actors fail; the "Transfer user" picker excludes deactivated users (AUTO-1878). These are not official docs. The Atlassian KB "email or Slack a list of work items assigned to deactivated users" (support.atlassian.com/jira/kb/...) appeared in results and was not opened; open it, it may be an official citation for the orphaned-issues point.
Not verified: Salesforce Help pages (render via JS and returned nothing to my fetch), Data Center behaviour, Jira Service Management customers, Bitbucket and Trello, SCIM/Guard effects on deletion.

## Internal links (slugs verified in `src/data/posts.ts` or content/agent-posts)
- `/blog/it-offboarding-checklist`
- `/blog/remove-employee-access-saas-applications`
- `/blog/github-offboarding-checklist`
- `/blog/shared-accounts-and-service-credentials-offboarding`
- Optional: `/blog/offboarding-access-review-audit-evidence`, `/blog/slack-offboarding-checklist`

## Product fit (only from `agents/product-facts.md`)
- Natural spot: "Recording it". Access revocation is a tracker (Starter+): Jira and Confluence are setup presets; each departure gets pending/revoked/not applicable with who, when, note, plus overdue alerts and audit trail. Say "track and confirm". OffboardSet does not connect to Atlassian or deactivate accounts.
- Optional: role-based checklist with owners and deadlines counted back from the last working day (reassign-issues task due before last day).
- One or two mentions, not in the opening. At most one link to `/pricing` or https://app.offboardset.com/signup.

## Do not claim
- Any OffboardSet automation, integration or Atlassian connection.
- That Atlassian "recommends" deactivating over deleting (their pages describe both; the post's recommendation is its own).
- A deletion grace period (14/30 days) or token expiry maximum; not confirmed.
- Any statistic, SOC 2/GDPR claim, customers, competitor prices. No compliance or retention-law claims; for personal data say only what Atlassian says.
- That issues are or are not auto-reassigned as Atlassian fact; present as community-reported, test first.

## Risks
- Legal: low. Keep GDPR/erasure wording out except Atlassian's own "personal data" statements.
- Facts rot: plan names (Atlassian Guard Standard) and UI labels change; add "as of December 2026" and link vendor pages.
- Source tension between deactivation page and API-token KB; the fact-checker should re-read both and the writer should hedge.
- Competitor facts: Atlassian is a SaaS tool, not an offboarding competitor; Marketplace cleanup apps should not be named or recommended.

## What would make this pick wrong
- Atlassian-specific queries have little demand for this audience (50-500 person companies, many on Google/M365 without Atlassian). I have no GSC data on it.
- Most buyers only have Jira, so Confluence detail is wasted; keep Confluence to one section.
