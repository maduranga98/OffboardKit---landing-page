# Brief: github-offboarding-checklist (backlog b05)

Date: 2026-12-06. Review level: none (not legal). Type: how-to / checklist.

## Keywords
- Primary: github offboarding checklist
- Variants: offboard employee github; remove employee from github organization; github offboarding developer; revoke personal access tokens when employee leaves; deploy keys employee leaves

## Overlap check
- `src/data/posts.ts` has no GitHub post. Neighbours are generic: `it-offboarding-checklist`, `remove-employee-access-saas-applications`, `employee-offboarding-checklist`. Different intent (vendor-specific how-to). Link, do not repeat.
- `content/agent-posts/` holds only Google Workspace and Microsoft 365 drafts. GitHub is the natural third in the vendor-checklist series.
- No GSC evidence for this term (not checked per term; judgment only).

## Why GitHub wins (judgment, no volume data)
- Buyer: IT/engineering managers and HR at 50-500 person firms, the product's buyer. Developer exits are the highest-risk exits (code, tokens, keys), so intent is closer to "we need a process" than b01 (template seekers) or b09 (informational).
- Effort: GitHub docs are open and fetchable, so facts are verifiable now. Slack's help URL I tried returned 404 this run, so b04 would need a source hunt.
- Information gain: the traps are real and under-covered (see below).
- Competition (my judgment, SERP not read this run): likely HR-vendor generic IT checklists plus a few dev-tool blogs; I did not open top results, so "who ranks and what they miss" is a hypothesis. The writer or reviewer should skim the top 5 before drafting.

## Intent and format
- Dominant intent: ordered how-to checklist. Format: numbered sequence plus a "what survives removal" table.

## Information-gain angle
1. A "what survives removing the person" table: deploy keys (stay), classic PATs (not visible in the owner UI), fine-grained PATs (revocable by owner), local clones (stay), forks in other orgs (stay), Actions secrets (not documented as user-tied; rotate anyway as a judgment call, labelled).
2. Order of operations: remove via IdP first if SCIM/SSO; then org removal; then credential review; then rotate shared secrets.
3. Edge cases: owner role handover, outside collaborator vs member, reinstatement window of 3 months, license counts not auto-downgrading, personal account stays the person's (they keep their personal GitHub account).
4. A day-0 / day-1 / day-30 table with owners (IT admin, eng manager, HR).
5. A proof step: record who removed what, when.

## Outline (H2s)
Start with a 30-80 word direct answer: remove the person from the org (via your identity provider if it manages membership), review tokens and keys, rotate anything shared, then record it. Removal does not stop deploy keys or local clones.
1. Before you start: who is an owner, SSO/SCIM or manual, legal hold or code-handover needs
2. Step 1: Hand over what they own (repos, owner role, open PRs, secrets they set up)
3. Step 2: Remove them from the organization (manual vs IdP-managed; what happens to forks; 3-month reinstatement)
4. Step 3: Revoke SAML sessions and authorized credentials (if SSO)
5. Step 4: Personal access tokens (fine-grained vs classic, owner revoke UI, restrict classic)
6. Step 5: Deploy keys, machine users and Actions secrets (what is and is not tied to a user)
7. Step 6: Licenses and billing
8. Step 7: Check the audit log
9. What survives removal (table)
10. Day-by-day sequence and owners (table)
11. How to prove it was done (product fit)
12. FAQs (last)

## FAQs (candidate)
- Does removing someone from a GitHub organization delete their account?
- Can I get a removed member back, and how long is their data kept?
- Do deploy keys stop working when the person who added them leaves?
- Can an org owner revoke a classic personal access token?
- What happens to their forks of our private repos?
- Do I stop paying for the seat automatically? (volume licensing: no, not automatically)

## Sources (all opened 2026-12-06)
1. https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
   - Removed members lose access to private forks of the org's private repos but may keep local copies and cannot sync them. Forks in other orgs are controlled by those orgs. Pending invitations they sent are canceled.
   - Membership data saved three months; re-invite within that period restores data and private forks.
   - Volume license billing: paid license count does not automatically downgrade.
   - If membership is managed by SCIM or an IdP, remove the user in the IdP application and linked groups instead.
2. https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens
   - GitHub recommends fine-grained over classic. Tokens are tied to the user who created them and become inactive if the user loses access to the resource. Classic tokens reach all repos the user can access. Owners can require approval of fine-grained tokens and restrict classic tokens (403 when restricted). (Page does not explicitly cover leaving an org; do not claim more than "inactive if the user loses access".)
3. https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
   - Owners: Settings > Personal access tokens > Active tokens; filter by owner; revoke one or many. Owners can only view and revoke fine-grained tokens in this UI. Unless restricted, any classic token can access org resources until it expires.
4. https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
   - Deploy key attaches to the repository, not a personal account; not linked to org membership, so it stays active when the person leaves. Machine users are regular accounts; keys usually lack passphrases.
5. https://docs.github.com/en/organizations/granting-access-to-your-organization-with-saml-single-sign-on/viewing-and-managing-a-members-saml-access-to-your-organization
   - Owner can revoke linked SSO identity, active SAML sessions and authorized credentials (PAT or SSH key). Revoking removes only the SAML authorization; the token or key still exists. With SCIM, revoke through the IdP. Team sync removes teams mapped to IdP groups. (Applies to orgs using SAML SSO.)
6. https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
   - Audit log covers activity in the last 180 days; web UI shows three months by default; entries exportable as JSON/CSV; shows actor, affected user, repo, action, country, time.
7. https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
   - Who can manage repo (write), environment (admin) and org (owners) secrets. Page does NOT say secrets are tied to a user or give rotation advice. Any "rotate secrets they could read" advice must be framed as the post's recommendation, not GitHub guidance.

Two other URLs I tried (an org-level "removing a member" path and the "reviewing your SSH keys" page) returned 404; do not cite them. Slack URL also 404; irrelevant here.

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/it-offboarding-checklist`
- `/blog/remove-employee-access-saas-applications`
- `/blog/employee-offboarding-checklist`
- `/blog/employee-offboarding-compliance-records-audit-trails` (proof step)
- `/blog/employee-hardware-return-process` (laptops with local clones)
- Also link sibling agent posts `/blog/google-workspace-offboarding-checklist` and `/blog/microsoft-365-offboarding-checklist` if they are published by write time (verify slugs exist then).

## Product fit (only `agents/product-facts.md`)
- Fit: the proof step and checklist ownership. OffboardSet is a tracker: GitHub is a preset tool in the company's list; each departure gets pending / revoked / not applicable per tool with who, when and a note, and an access-revocation score (Starter+). Also role-based checklists with owners and deadlines counted back from the last day, overdue alerts and audit trail.
- Say "track and confirm". The GitHub steps are done by an owner in GitHub. One or two mentions, not in the opening; at most one link to `/pricing` or sign-up.

## Do not claim
- Any OffboardSet GitHub connection, automatic removal or deprovisioning; "10 integrations"; SOC 2/GDPR/HIPAA; customers; competitor prices.
- That owners can see or revoke classic PATs in the org UI (they cannot, per source 3), or that removal revokes classic tokens (not documented).
- That deploy keys or Actions secrets are cleaned up by removal (deploy keys explicitly are not).
- Menu labels beyond those quoted; add "as of December 2026".
- Any breach cost or statistic without a linked source.

## Risks
- Legal: low. Avoid retention-law statements; code ownership or IP assignment is out of scope.
- Facts rot: GitHub UI and token policies change; date-stamp.
- Source gaps: Actions-secret rotation and classic-token behavior after removal are not covered by the docs; the writer must label them as judgment or omit. Fact-checker should check this.
- Enterprise Cloud / EMU differences: keep to org-level guidance and say so.
- Weekly cap: confirm via `npm run agents:check`.
