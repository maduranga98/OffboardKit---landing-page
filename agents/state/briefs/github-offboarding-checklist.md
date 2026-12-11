# Brief: github-offboarding-checklist (backlog b05)

Date: 2026-12-05. Review level: none (not legal). Type: how-to / checklist.

## Keywords
- Primary: github offboarding checklist
- Variants: offboard employee from github; remove employee from github organization; github offboarding developer; revoke github access when employee leaves; github personal access token departing employee

## Overlap check
- `src/data/posts.ts` has no GitHub, Slack or metrics post. Nearest: `it-offboarding-checklist`, `remove-employee-access-saas-applications` (tool-agnostic), `employee-hardware-return-process`. `content/agent-posts/` holds only the Google Workspace and Microsoft 365 drafts. No overlap in intent; link, do not repeat.
- GSC (2026-11-06 to 12-03): zero queries mentioning GitHub, Slack, metrics or KPIs. Closest signals: "it offboarding", "it offboarding checklist", "how do i offboard an employee and revoke access to all cloud apps at once" (all tiny impressions, our pages ranking 15-70). No data favors any of the three candidates, so the pick rests on judgment (below).

## Candidate comparison (judgment, no volume data)
- b05 GitHub (PICK): reader is the IT admin / engineering manager who owns access removal, the same buyer as the M365 and Google posts. Official docs exist and contain several non-obvious facts that top results blur (deploy keys survive removal, owners cannot revoke classic PATs from the org UI, SSH keys from a revoked fine-grained token keep working, Actions secrets must be rotated by hand). Highest information gain, moderate effort, no legal risk. Product fit is natural (the tracker covers GitHub, a setup preset).
- b04 Slack: verified Slack pages are thin (deactivate page does not cover workflows, channel ownership, billing, SSO/SCIM; no export or delete-vs-deactivate detail confirmed this run). Good, but Slack's own page gives little beyond "deactivate; messages stay; tokens revoked", so information gain is lower and more claims would be unsupportable. Do next only after a further source pass (see below).
- b09 metrics: weakest buyer intent (research-stage), no primary sources possible (formulas are our own), and "no invented benchmarks" removes what top pages lead with. Information gain exists (formula definitions) but it is the most likely to read as generic. Do after b05/b04. Product fit is analytics (Growth+) only; do not describe which metrics the product reports beyond what product-facts says.

## Intent and what ranks
- Dominant intent: practical checklist for a developer-access removal, with an order of operations. Winning format: numbered steps plus a "what survives removal" table.
- Results seen via search snippets only (not read in full; do not cite): Manifestly checklist templates, madewithlove, safeguard.sh, passwork.pro, a DEV Community script post, plus GitHub's own docs. Generic checklists say "remove from org, rotate keys" without saying which credentials survive removal. Many push scripts or paid tools.
- Competitor and third-party wording must not be copied. The post needs only GitHub docs.

## Information-gain angle
1. "What dies on removal vs what survives" table: PATs, SSH keys and app authorizations lose org access on removal; deploy keys do not; Actions/org secrets the person knew do not rotate themselves; forks and local clones persist; their personal account stays theirs.
2. Personal accounts vs Enterprise Managed Users (EMU) vs SCIM/SSO branch: three different removal paths, with the doc caveats.
3. Owner-side token review: fine-grained tokens can be reviewed and revoked by owners; classic tokens cannot be revoked there; SSH keys created by a revoked token keep working.
4. Sequence by day with owners (HR notifies, engineering manager lists repos and secrets, org owner removes, security rotates), and a "before removal" step to hand over repo ownership and move automation off personal tokens.
5. A closing "prove it" step tied to a tracking record (see product fit).

## Proposed outline (H2s)
Start with a 30-80 word direct answer: remove the person from the org (or deprovision via your IdP), review tokens, delete or rotate deploy keys and secrets they knew, hand over repos and automation, then confirm and record it.
1. Before you remove anyone: inventory what the person owns (repos, automation using their tokens, org owner role, deploy keys they added)
2. Step 1: Remove from the organization (UI path, SCIM/EMU path, outside collaborators)
3. What removal does and does not revoke (table)
4. Step 2: Review and revoke tokens (fine-grained in org settings; classic tokens limits; SAML authorized credentials)
5. Step 3: Deploy keys, machine users and Actions secrets (find, replace, rotate)
6. Step 4: Forks, local clones and commit history (what stays)
7. Step 5: Licenses and billing (volume licensing does not auto-reduce)
8. Day-by-day sequence and owners (table)
9. How to prove it was done (tracking record; product fit)
10. FAQs (last)

## FAQ candidates
- Does removing someone from the org revoke their personal access tokens and SSH keys?
- Do deploy keys stop working when the person who added them leaves?
- Can an org owner revoke a departing employee's classic personal access token?
- Can I restore a removed member? (three months of membership data)
- What happens to their commits and pull requests?
- Does removal stop billing?
- What changes with Enterprise Managed Users?

## Sources (all opened 2026-12-05; re-verify wording at write time)
1. https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
   - Removed members lose access to org repositories and private forks of private repos, but may keep local copies they can no longer sync; owners are responsible for ensuring confidential material is deleted.
   - Membership data kept three months; re-inviting within that window can restore data and private forks.
   - Volume license billing does not auto-lower paid count after removal.
   - SCIM or EMU: remove the user from the GitHub app in the IdP instead of manually. Manual path: org People tab, select members, Remove from organization, confirm.
   - Internal repo exception on GitHub Enterprise Cloud for users still in another enterprise org. Unaccepted invites sent by the member are canceled.
2. https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
   - PATs, SSH keys and app authorizations "can no longer be used to access your enterprise's and organizations' resources"; access returns if the user is re-added.
   - License consumption stops (billing may lag to next cycle). Personal accounts: the user can still sign in to GitHub and use non-enterprise resources. EMU: user cannot sign in to managed account and cannot be completely removed from the enterprise.
   - Commits, issues, PRs and comments remain in organization-owned repos; EMU usernames are obfuscated.
   - Page does NOT cover forks, deploy keys, Actions secrets or give a manual checklist, so those claims need sources 3-6.
3. https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
   - Owners review and revoke fine-grained PATs: org Settings, Personal access tokens, Active tokens. Cannot review or revoke classic tokens in this UI; classic tokens can access org resources until they expire unless the org restricts them. SSH keys created by a revoked token keep working. Creator is emailed.
4. https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
   - Deploy keys are tied to the repository, not to organization membership; if the creator is removed the key stays active; no expiry. Machine-user keys typically lack a passphrase.
5. https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
   - Who can create secrets (repo write, environment admin, org owners); `gh secret list` with `--env` and `--org`; admin:org scope needed for org secrets; OIDC reduces long-lived stored credentials. Page says nothing about rotating on departure, so phrase rotation as OffboardSet's recommended practice, not GitHub doctrine.
6. https://docs.github.com/en/organizations/granting-access-to-your-organization-with-saml-single-sign-on/viewing-and-managing-a-members-saml-access-to-your-organization
   - Per member: People, member, "SAML identity linked": revoke linked identity, active sessions, authorized credentials. Revoking a credential removes only the SAML authorization; token/key not deleted. With SCIM, identity revoke removes metadata so IdP can no longer deprovision that user. Actions logged in the audit log.
7. https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository
   - Owners and repo admins remove outside collaborators; forks of private repos are deleted; local clones remain. Outside collaborators cannot be removed in enterprise settings (source 2).
8. (Optional, user-side) https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change
   - Personal account stays with the employee; guidance for the departing person: remove company email, move 2FA off company devices, transfer owned repos, leave org, delete work forks and local copies. Does not mention SSH keys or PATs.

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/it-offboarding-checklist`
- `/blog/remove-employee-access-saas-applications`
- `/blog/employee-offboarding-checklist`
- `/blog/employee-hardware-return-process` (local clones, laptops)
- `/blog/employee-offboarding-compliance-records-audit-trails` (proof step)
- Sibling drafts `/blog/google-workspace-offboarding-checklist` and `/blog/microsoft-365-offboarding-checklist` only if they are published by merge time (check `agents:check` link validation).

## Product fit (only from `agents/product-facts.md`)
- Natural spot: "How to prove it was done". OffboardSet is a tracker: a company lists its own tools (GitHub is a setup preset); each tool gets pending / revoked / not applicable with who, when and a note, plus overdue alerts and an audit trail (Starter+). Say "track and confirm". Also role-based checklist templates with owners and deadlines counted back from the last working day (Basic 1 template, Starter 5).
- One or two mentions, never in the opening. At most one link to `/pricing` or https://app.offboardset.com/signup. Make clear GitHub removal is done by an org owner in GitHub.

## Do not claim
- OffboardSet connects to GitHub, removes members, revokes tokens or deprovisions. No "10 integrations".
- SOC 2/GDPR/HIPAA, uptime, customers, results, competitor prices.
- Any statistic (leaked-secret rates, breach cost) without a linked source; none from competitor blogs.
- That removal deletes SSH keys or tokens. Docs say they can no longer access org resources, and fine-grained token revocation leaves created SSH keys working; use the doc wording.
- GitHub doctrine on secret rotation or "best practice" for deploy keys (docs are silent); label as the post's recommendation.
- Exact UI labels beyond those quoted above; add "as of December 2026". Enterprise Cloud vs Team/Free differ (source 2 is the enterprise page); say which plan a step applies to and do not assume SCIM/SAML exist.
- Copilot seat details beyond "license consumption stops" per source 2.

## Risks
- Legal: low. No retention-law statements; if the topic of removing access during a dispute comes up, defer to counsel.
- Facts rot: GitHub renames settings often. Include "as of" date and source links.
- Plan variance (Free/Team vs Enterprise Cloud vs EMU) is the main accuracy risk; fact-checker should verify each branch.
- Competitor facts: none needed.
- Run `npm run agents:check`; keep within weekly cap.

## Notes for the next briefs
- b04 Slack: still need a source pass on https://slack.com/help/articles/204475027 (deactivate), https://slack.com/help/articles/360000446446 (apps/tokens), Slack's data export, and Slack's delete/ownership/channel docs, plus Slack workflow ownership. Verified so far: only owners/admins deactivate; role hierarchy; primary owner cannot be deactivated until ownership is transferred; no notification; messages/files remain; removed from all channels and signed out; profile data kept; apps may deactivate, API tokens revoked, bot users/slash commands/incoming webhooks can stay active; internal apps with all collaborators deactivated may deactivate; enterprise org deactivation only at org level.
- b09 metrics: build from definitions and formulas the reader can compute; cite only official sources for any stats (e.g. none needed).
