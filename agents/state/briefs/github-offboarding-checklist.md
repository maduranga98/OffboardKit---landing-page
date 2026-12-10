# Brief: github-offboarding-checklist (backlog b05)

Review level: none (not legal). Date researched: 2026-12-10.

## Keywords
- Primary: github offboarding checklist
- Variants: offboard a developer from github; remove employee from github organization; github offboarding employee access; revoke personal access tokens when employee leaves

## Duplicate check
- No existing post in src/data/posts.ts or content/agent-posts/ targets GitHub. src/data/content.ts only has one line in "SaaS Tool Revocation Checklist" (GitHub: remove org membership, revoke PATs and SSH keys, check IAM) inside `remove-employee-access-saas-applications`, plus `it-offboarding-checklist`. Those are generic; this post is the deep GitHub version, not a duplicate. Link to them.

## Intent
How-to / checklist for IT admins, engineering managers and People Ops at 50-500 person companies. Reader is about to remove a departing developer and wants to know what is easy to miss.

## Who ranks and what they miss (judgment, from one search pass; I read result titles/snippets, not every page in full)
- GitHub's own docs (removing a member; user offboarding concept page) are accurate but split across pages and written per feature, not as a sequence.
- Company handbooks (GitLab, Mattermost, Sourcegraph, Hackney) are internal checklists where GitHub is one line.
- Generic template sites (Manifest etc.) and a few vendor blogs give flat lists.
- Gaps: no one decision table by account model (personal accounts vs Enterprise Managed Users vs SCIM-managed), the classic-PAT blind spot, deploy keys surviving removal, billing not dropping automatically, outside collaborators handled separately, and the "after removal" verification step. Competition: moderate, official docs rank; judgment only.

## Information gain
1. Decision table: how you offboard depends on membership model (manual, SCIM/IdP-managed, EMU, outside collaborator).
2. "What removal does NOT cover" section: classic PATs, deploy keys, local clones, cross-org private forks, licence count, enterprise-level residual membership.
3. Sequence by timing: before last day (transfer ownership, repos, owned secrets/automation), on last day (remove), within 7 days (verify via audit log, tokens, deploy keys, billing).
4. Verification checks tied to who owns each task (feeds the product fit).

## Proposed outline
- Direct answer (30-80 words): identify membership model, remove via IdP or People page, then clean up tokens, deploy keys, forks, licences and verify.
- ## Before the last day: ownership and handoff (org owner transfer, repos others depend on, automation running under their account, deploy keys they created)
- ## Step 1: Identify how membership is managed (decision table: manual / SCIM / EMU / outside collaborator)
- ## Step 2: Remove the person (UI steps, IdP route, enterprise-level removal and unaffiliated-user caveat)
- ## Step 3: Tokens, keys and app authorizations (fine-grained PAT review and revoke; classic PAT gap; SSH keys/app authorizations stop working for org resources)
- ## Step 4: Deploy keys, machine users and automation (key stays active after creator removed; prefer GitHub Apps)
- ## Step 5: Forks and local copies (private forks lost, cross-org fork exception, local clones remain, retrieval of confidential info is on you)
- ## Step 6: Licences and billing (does not auto-reduce)
- ## Step 7: Verify with the audit log (filters, retention, export)
- ## Restoring access if you removed the wrong person (3 months data window)
- ## Tracking GitHub removal alongside every other tool (product fit)
- ## FAQs: How do I remove someone from a GitHub org? Does removing them revoke their PATs? What about outside collaborators/contractors? Do deploy keys stop working? Can I restore a removed member? Does the licence count drop automatically?

## Sources (all fetched and confirmed 2026-12-10)
1. https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
   - Personal accounts: remove user from enterprise in UI/API; outside collaborators can't be removed at enterprise level, must be removed per repository.
   - EMU: suspend by removing user from the GitHub app in the IdP; managed account cannot be fully removed.
   - After offboarding, PATs, SSH keys and app authorizations stop working for enterprise resources; access returns if re-added.
   - Licence use stops but billing may not reflect until next cycle.
   - Personal-account users can still sign in to other GitHub resources.
   - Commits, issues, PRs, comments remain in org repos.
   - Removing from all orgs is not always enough (owners/billing managers; unaffiliated users policy).
2. https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
   - Manual steps: Organizations > org > People > select > Remove from organization.
   - With SCIM, remove from GitHub app and linked groups in the IdP; manual steps only apply when SCIM doesn't manage membership.
   - Loses private forks of private repos; may keep local copies; owner responsible for confidential info.
   - Forks in other orgs keep that org's access control.
   - Membership data kept three months; re-invite within window restores data and private forks.
   - Volume licence count doesn't drop automatically.
   - The page does not say which role can remove, and does not mention tokens (do not cite it for either).
3. https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository
   - Remove from all repos or one repo; forks of private repos deleted; local clones kept; licence count not auto-reduced.
4. https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
   - Only org owners; UI covers fine-grained PATs only; classic PATs can access org resources until they expire unless the org restricts them; revoking leaves SSH keys the token created working.
5. https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
   - Deploy key is tied to the repo, not a person; stays active if its creator is removed. Machine users and GitHub Apps described; app installation tokens expire after one hour. Page does not cover deletion steps (do not claim them from it).
6. https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
   - Owners only; default view three months; filters actor/action/operation/created/repo; CSV/JSON export with caps; API access on Enterprise Cloud. Audit log retention of 180 days appeared in a fetch summary; re-open the page and confirm wording before stating it.
7. https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change
   - Departing owner must transfer ownership first; personal-account access continues after leaving an org unless managed user account; transfer repos others depend on.

Not verified: GitHub Actions secrets and repo secrets ownership (backlog angle mentions it). I did not fetch an official page. Writer must fetch the Actions secrets docs before claiming anything, or leave it out. Also not fetched: SSH key/app-authorization removal by admin, deploy key deletion steps.

## Safe claims
- Anything in the source list above, worded as in the docs and attributed to GitHub docs.
- Docs change; note "check your plan (Free/Team vs Enterprise Cloud)": some features (API audit log, EMU, enterprise removal) are Enterprise Cloud only.
- Product: OffboardSet tracks GitHub as an item in an access-revocation list with status pending/revoked/not applicable, who and when, and a note (Starter+; GitHub is a preset tool).

## Not safe
- "Automatically revokes/deprovisions GitHub," any GitHub integration, "10 integrations."
- Any competitor name/price, statistics on breaches or ex-employee access (none sourced).
- Claims that removal revokes classic PATs.
- Claims on Actions secrets until sourced.

## Internal links
- /blog/remove-employee-access-saas-applications
- /blog/it-offboarding-checklist
- /blog/employee-offboarding-checklist
- /blog/knowledge-transfer-template (repo/handoff documentation)
- /blog/google-workspace-offboarding-checklist and /blog/microsoft-365-offboarding-checklist (sibling agent posts; confirm they are merged before linking, otherwise agents:check link validation may fail)

## Product fit
One natural place, near the end: the GitHub removal is one of many tools; OffboardSet lets each company keep a list of its tools (GitHub is a preset), mark each pending/revoked/not applicable with who and when, and see an access-revocation score. State plainly it is a tracker and that removal happens in GitHub or the IdP. Link /pricing (Starter+). Optionally mention role-based checklists with owners and deadlines counted back from last day. Second mention: none needed.

## Risk note
Not legal. Main risk is outdated or plan-dependent GitHub behavior; cite docs, add "last checked" wording, and flag Enterprise Cloud-only items. No competitor facts needed.
