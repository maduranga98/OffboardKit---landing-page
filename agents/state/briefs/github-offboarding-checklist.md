# Brief: github-offboarding-checklist (backlog b05)

Date: 2026-12-08. Review level: none (not legal). Type: how-to / checklist.

## Keywords
- Primary: github offboarding checklist
- Variants: offboard employee from github; remove employee from github organization; github offboarding developer; revoke personal access tokens when employee leaves; github deploy keys former employee

## Overlap check
- No post in `src/data/posts.ts` or `content/agent-posts/` targets GitHub. `remove-employee-access-saas-applications` mentions GitHub in one tool-category line only (content.ts ~1440: "Remove org membership, revoke personal access tokens and SSH keys, and check IAM users and roles"). `it-offboarding-checklist` is tool-agnostic. Distinct intent (vendor-specific how-to). Link to them, do not repeat them.
- No GSC evidence for this keyword (judgment only).

## Pick comparison (judgment, no volume data)
- b05 GitHub (winner): buyer is IT/engineering lead at a 50-500 person firm. GitHub has the highest-risk leftovers of any SaaS tool (tokens, keys, secrets) and official docs are open and verified. Top results skim as generic "remove from org" lists or third-party security blogs; the credential layer is where information gain sits.
- b04 Slack: reasonable, but I did not open Slack's help center this run, so facts are unverified. Lower risk-per-step than GitHub, so a weaker hook. Do after b05.
- b09 metrics: no official source possible, "no invented benchmarks" rule leaves mostly definitions and formulas, and the product's analytics are Growth+ only. Weakest buyer intent and sourcing.
- b01 email templates: crowded (judgment), low information gain.

## Intent and what ranks
- Dominant intent: step list for an admin. Winning format: numbered sequence plus a "what survives removal" table.
- Search results seen (snippets only): GitHub's own docs (leaving-company best practices, enterprise user-offboarding), company handbooks (GitLab, Mattermost, Sourcegraph, login.gov), a third-party security blog, generic checklist sites (Manifestly, Zapier, Atlassian).
- What they miss or get wrong: treat "remove from org" as the whole job; skip that classic PATs cannot be viewed or revoked by owners in the org UI; skip that deploy keys are not tied to a user; skip that SAML credential revocation does not delete the token or key; skip personal-account vs Enterprise Managed Users difference; skip the three-month restore window and the local-copy gap. (Competitor content is summarized from search snippets; do not cite them.)

## Information-gain angle
1. "What survives removing someone from the org" table: deploy keys (yes), repo/org secrets (yes), classic PATs (limited visibility), local clones and forks elsewhere (yes), outside-collaborator access (separate removal), IdP link (depends on SCIM).
2. Branch by account model: personal accounts vs Enterprise Managed Users (suspend in IdP; cannot be fully removed) vs SAML SSO org.
3. Day-0 / day-1 / day-30 sequence with owner column (IT admin, org owner, engineering manager).
4. Rotation list: secrets and keys the person had access to. GitHub's secrets page gives no rotation guidance, so frame rotation as "our recommendation", not GitHub guidance.
5. Proof step: record who did what and when (product fit).

## Proposed outline (H2s)
Open with a 30-80 word direct answer: remove from org (or suspend in IdP), revoke tokens and SAML credentials, audit repo-level keys and secrets, review the audit log, then record it; removal alone leaves deploy keys and secrets in place.
1. Before you start: owner count, account model (personal / EMU / SAML), who is the org owner
2. Step 1: Remove or suspend (manual removal steps; SCIM/IdP route; what removal does to forks and invitations)
3. Step 2: Revoke SAML sessions and credential authorizations (and what it does not delete)
4. Step 3: Fine-grained tokens, then the classic token gap
5. Step 4: Outside collaborator and repo-level access
6. Step 5: Deploy keys and Actions secrets (not tied to a person; rotate what they could read)
7. Step 6: Transfer ownership of repos, apps and org admin role
8. Step 7: Audit log review (actor search, 180-day window)
9. Step 8: Licenses and billing (volume billing does not drop automatically)
10. What survives removal (table)
11. Day-by-day sequence and owners (table)
12. How to prove it was done (product fit)
13. FAQs (last)

## FAQs (candidate)
- Is removing someone from the GitHub organization enough?
- Do personal access tokens stop working when a member is removed?
- What happens to deploy keys when the employee who added them leaves?
- How long can I restore a removed member's data?
- Can I delete an Enterprise Managed User account?
- How far back does the audit log go?
- Does removing a member reduce my GitHub bill?

## Sources (all opened 2026-12-08)
1. https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
   - Removing from all orgs is often not sufficient. Personal accounts: remove from enterprise; outside collaborators must be removed per repo. EMU: suspend via IdP; a managed user cannot be fully removed from the enterprise. Unaffiliated users keep enterprise roles and Copilot licenses. Their PATs, SSH keys, app authorizations can no longer access enterprise/org resources; access returns if re-added. Licenses stop being consumed but billing may lag to next cycle. Commits/issues/PRs stay in org repos.
2. https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
   - Removed members lose private forks of org private repos but may keep local copies and forks in other orgs. Pending invitations they sent are canceled. Membership data kept three months for restore. Volume license billing does not auto-reduce. If SCIM/IdP manages membership, remove via the IdP. Manual steps: Organizations > People > select > Remove from organization.
3. https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
   - Owners can review/revoke fine-grained PATs (Settings > Personal access tokens > Active tokens). After revoking, SSH keys the token created still work. Classic PATs cannot be viewed or revoked there; they keep access until expiry unless the org restricts classic tokens by policy.
4. https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
   - Deploy key attaches to a repository, not a personal account; not tied to the user; not linked to org membership; single repository only.
5. https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
   - Secrets exist at repo, environment and org level; org owners create org secrets; page gives no rotation guidance for departures (do not attribute rotation advice to GitHub).
6. https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository
   - Remove from all repositories via People > Outside collaborators; private forks deleted, local clones kept; license count does not auto-downgrade.
7. https://docs.github.com/en/organizations/granting-access-to-your-organization-with-saml-single-sign-on/viewing-and-managing-a-members-saml-access-to-your-organization
   - Revoke linked identity, active SAML sessions, authorized credentials (PATs, SSH keys); revoking removes only the SAML authorization, not the token or key. In SCIM orgs, revoking the linked identity removes SCIM metadata so the IdP can no longer deprovision; revoke via the IdP instead. Revoking removes IdP-mapped team membership.
8. https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
   - `actor:` qualifier with a GitHub username; log covers 180 days (web view defaults to three months); only org owners can access.
9. https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change
   - Owner must transfer ownership before leaving; transfer repos teammates need; personal account remains with the person (unless managed account). Use only as the "what the leaver should do" handover note.

Failed fetches (404, do not cite): the deploy-keys org page, managing-the-ownership-of-your-organization. Writer should not claim a number of owners GitHub recommends. Re-check retention/UI labels at write time; add "as of December 2026".

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/remove-employee-access-saas-applications` (all other apps)
- `/blog/it-offboarding-checklist` (broader IT scope)
- `/blog/employee-offboarding-checklist` (full checklist)
- `/blog/employee-offboarding-compliance-records-audit-trails` (proof step)
- `/blog/offboarding-remote-employees` (optional)
- Sibling agent posts when published: `/blog/google-workspace-offboarding-checklist`, `/blog/microsoft-365-offboarding-checklist` (confirm they exist in the build before linking).

## Product fit (only from `agents/product-facts.md`)
- One or two mentions, never the opening. Fit: the proof step. OffboardSet is a tracker: GitHub is a preset in the tool list; each departure gets a status (pending, revoked, not applicable) with who, when and a note, plus overdue alerts and an audit trail (Starter+). Also role-based checklist templates with deadlines counted back from the last working day.
- Say "track and confirm". State plainly that the steps above are done by an admin in GitHub; OffboardSet does not connect to GitHub or disable accounts. At most one link to `/pricing` or https://app.offboardset.com/signup.

## Do not claim
- Any live GitHub connection, automatic revocation or "deprovisioning" by OffboardSet.
- SOC 2/GDPR/HIPAA, SLAs, customers, results, competitor prices.
- Any statistic (leaked-secrets rates, breach costs) without a linked source.
- That GitHub says secrets must be rotated when someone leaves (not in the page).
- That classic PATs can be revoked by owners in the org UI (docs say they cannot).
- Exact menu labels beyond those quoted above; GitHub changes the UI.
- Who may use the SAML credential page (docs do not state roles).

## Risks
- Legal: low. Do not state employee-data or retention law.
- Facts rot: GitHub UI and plan features (EMU, SAML need Enterprise Cloud); state plan caveats and the "as of" date. Some GitHub features differ by plan; do not assume the reader has Enterprise.
- Competitor facts: none needed.
- Run `npm run agents:check`; weekly cap.
