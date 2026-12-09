# Brief: github-offboarding-checklist (backlog b05)

Date: 2026-12-09. Review level: none (not legal). Type: how-to / checklist.

## Keywords
- Primary: github offboarding checklist
- Variants: offboard employee github; remove employee from github organization; github offboarding developer leaves; revoke github access when employee leaves; github enterprise managed users offboarding

## Overlap check
- No existing post in `src/data/posts.ts` or `content/agent-posts/` targets GitHub (grep for slack/github/kpi/metric in posts.ts: zero hits). Nearest: `it-offboarding-checklist`, `remove-employee-access-saas-applications` (tool-agnostic). Distinct vendor-specific intent.
- GSC (2026-11-10 to 12-07): no candidate-specific data checked; pick rests on judgment.

## Why this one wins over b04 Slack and b09 metrics (judgment, no volume data)
- b05 GitHub: buyer is IT/engineering lead at a 50-500 person firm. High-risk system (source code, secrets), so reader has real urgency. GitHub docs are open, specific and verified (below). Search results show GitHub's own pages plus a few engineering-team lists, so the SERP lacks a clear role/credential-by-credential checklist. Effort: moderate, all facts citable.
- b04 Slack: the only official page I opened (deactivate your own account) covers self-deactivation, not admin steps. Admin deactivation, ownership transfer, app tokens, and export (Slack help center) are not verified yet. Needs another source pass; do next. SERP is thin on official admin detail, so it is a good follow-up.
- b09 metrics: results are almost all vendor blogs (4spot, Hogonext, Hono, Applaud). No primary source exists for offboarding metrics; formulas would be our own opinion. Lowest buyer intent (informational), weakest sourcing, risk of invented benchmarks. Park.
- b01 email templates stays fallback: crowded, low buyer intent.

## Intent and what ranks
- Dominant intent: step list for admins who must remove a leaver safely. Winning format: ordered checklist plus decision table.
- Official GitHub docs cover individual pieces (remove member, enterprise offboarding) but are split across pages and do not give one sequence. Competitor/other pages (from search snippets only, not opened): one engineering-team list suggests rotating shared tokens and checking direct repo collaborator access. I did not read third-party pages in full; do not cite them.

## Information-gain angle
1. A "what the leaver still holds after you remove them" table: things that stop (their PATs, SSH keys, app authorizations for org resources) versus things that do not (deploy keys, machine-user accounts, shared secrets, local clones, forks in other orgs, personal account itself).
2. Branching by account type: standard org members, org with SCIM/SSO, Enterprise Managed Users (suspend via IdP; cannot be fully removed).
3. Trap list: removing from team vs org, internal-repo access via other enterprise orgs, unaffiliated members, volume-license seats not auto-reduced, three-month restore window.
4. Owner column and day-0 / day-1 / day-30 sequence, and a "who else knew this secret" rotation prompt framed as a recommendation, not GitHub guidance.

## Outline (H2s)
Start with a 30-80 word direct answer: remove from the org (or suspend via the IdP for EMU), then handle what is not tied to the person (deploy keys, machine users, secrets), then confirm and record it.
1. Before you start: account type (personal org member, SCIM, EMU) and who is an owner
2. Step 1: Remove or suspend the account (manual removal path; IdP route for SCIM/EMU)
3. What stops working and what does not (table)
4. Step 2: Check team, collaborator and enterprise access (internal repos, other orgs, unaffiliated members)
5. Step 3: Deploy keys, machine users and shared secrets (rotate; our recommendation, flagged as such)
6. Step 4: Forks, local copies and ex-employee reminders (GitHub says you are responsible for ensuring deletion)
7. Step 5: Licenses and billing (volume license does not auto-reduce)
8. The restore window (three months) and reinstating
9. Day-by-day sequence and owners (table)
10. How to prove it was done (tracking record; product fit)
11. FAQs (last)

## FAQs (candidate)
- Does removing someone from the org delete their GitHub account? (No: on personal accounts the person keeps their account; EMU accounts are suspended, not removed.)
- Do their personal access tokens and SSH keys still work?
- Do deploy keys stop when the person leaves?
- What happens to their commits and pull requests?
- Can I restore a removed member?
- Does removing a member reduce my bill?

## Sources (all opened 2026-12-09)
1. https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
   - Removal path: People tab, Remove from organization. Membership data kept three months; re-invite restores data and private forks they owned. Loses access to private forks of org private repos but may keep local copies; org responsible for ensuring deletion. Forks in other orgs are controlled by those orgs. Pending invitations they sent are canceled. SCIM: remove from the GitHub app in IdP and IdP groups. Internal repos stay accessible if the user remains in another enterprise org. Volume license billing: removal does not auto-reduce license count.
   - Page does NOT say: who may remove, last-owner rule, tokens, SSH keys. Do not claim those from this page.
2. https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
   - Personal accounts: remove from enterprise; outside collaborators removed per repository. EMU: suspend via IdP; "not possible to remove a managed user account from the enterprise completely". PATs, SSH keys, app authorizations stop working for enterprise/org resources. License use stops, billing may lag to next cycle. Personal-account users can still sign in and use other GitHub resources. Commits, issues, PRs remain; EMU username obfuscated. Removing from all orgs is often not sufficient to fully offboard (unaffiliated member and owner/billing-manager caveats). Page does not mention secrets or manual token revocation. Scope is GitHub Enterprise Cloud; label it so.
3. https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
   - Deploy key is attached to the repository, not a person; stays active if the creator is removed; no expiry. Machine user: non-human account used for automation. Page does not say what happens to a machine user when its setter leaves.
4. https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
   - Who can manage secrets (write access for repo secrets; admin for environment secrets; org owners for org secrets; org secret access policy limits repos). Page says NOTHING about rotation or departing users, so "rotate secrets the leaver could read" must be worded as OffboardSet's practical advice, not GitHub's.
5. Optional, not yet opened: https://docs.github.com/en/organizations/managing-membership-in-your-organization/reinstating-a-former-member-of-your-organization and https://docs.github.com/en/organizations/organizing-members-into-teams/removing-organization-members-from-a-team (linked from source 1). Writer should open before citing.

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/it-offboarding-checklist`
- `/blog/remove-employee-access-saas-applications`
- `/blog/employee-offboarding-checklist`
- `/blog/employee-offboarding-compliance-records-audit-trails`
- Also `/blog/google-workspace-offboarding-checklist` and `/blog/microsoft-365-offboarding-checklist` if those drafts are merged by then (check posts.ts and generated file first).

## Product fit (only from `agents/product-facts.md`)
- One or two mentions, never in the opening. Fit: the "prove it was done" section. GitHub is a preset in the tool list; each tool gets pending / revoked / not applicable with who, when, note, plus overdue alerts and audit trail (Starter+). Say "track and confirm". Also role-based checklist templates with owners and deadlines counted back from last working day.
- Make clear GitHub steps are done by an org owner in GitHub. Link `/pricing` or signup at most once.

## Do not claim
- That OffboardSet connects to GitHub, removes users, or revokes tokens. No "10 integrations", no deprovisioning.
- Any compliance badge, customers, results, competitor prices, or any statistic (e.g. cost of leaked secrets) without a linked source.
- Anything about GitHub tokens/SSH keys stopping for non-enterprise orgs: source 2 is Enterprise Cloud docs. Keep wording "on GitHub Enterprise Cloud, per GitHub".
- Who can remove members, last-owner behavior, PAT revocation procedure, or fine-grained token behavior: unverified.
- Menu labels beyond those quoted; say "as of December 2026".

## Risks
- Legal: low. Avoid retention-law claims; no legal-hold advice.
- Facts rot: GitHub UI and docs change; add "as of" date.
- Plan differences: Free/Team vs Enterprise Cloud behavior differs; label every claim with its scope.
- Competitor facts: none needed.
- Writer must run `npm run agents:check`; weekly cap.
