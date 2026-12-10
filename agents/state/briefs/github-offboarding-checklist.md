# Brief: github-offboarding-checklist

Date: 2026-12-10. Backlog id: b05. Review: none (no legal claims).

## Coverage check
- No match in `src/data/posts.ts` slugs/titles. Nearest: `it-offboarding-checklist`, `remove-employee-access-saas-applications` (generic, no GitHub specifics). Link, do not duplicate.
- `content/agent-posts/` holds only the Google Workspace and Microsoft 365 posts. No GitHub post. This extends that vendor series.

## Keywords
- Primary: github offboarding checklist
- Variants: remove employee from github organization; offboard a developer github; github offboarding personal access tokens; github enterprise managed users offboarding

## Intent
How-to / runbook for an IT admin, engineering manager or org owner (secondary reader: HR who needs to know what to ask IT). Winning format from the SERP: step list plus a short "what lingers after removal" section.

## Who ranks and what they miss (judgment, qualitative; no volume data)
- Official GitHub docs (remove a member, user offboarding for Enterprise Cloud): accurate, but split across many pages, written per feature, no single sequence by day.
- Vendor and security blogs, public company handbooks (GitLab, Sourcegraph, login.gov), checklist-tool pages: generic lists ("remove from org, revoke tokens"), often without the personal-account vs EMU split, and without saying which items GitHub cannot revoke for you (classic PATs, deploy keys).
- Competition: moderate, mostly vendor content; a precise, source-checked page can compete. Label: my judgment.

## Information-gain angle
1. Decision table: personal accounts vs Enterprise Managed Users vs SCIM/IdP-managed membership, so the reader does the right first step.
2. "What removal does NOT revoke" table: classic PATs, deploy keys, SSH keys created by PATs, Actions secrets the person knew, machine-user keys, billing seat count.
3. Sequence: before last day (find owned items), last day, day 1-7, day 30 (rotate, reclaim seats).
4. Ownership edge cases: sole org owner, repos the person owns personally, forks.
5. HR-to-IT handoff: who asks, who confirms (ties to tracker).

## Proposed outline
Open with 30-80 word direct answer (remove from org via IdP or People page, then clean up tokens, keys, secrets; removal alone is not enough).
- ## Which offboarding path applies (table: personal accounts / EMU / IdP-SCIM-managed)
- ## Before the last day: inventory what the person owns (owner roles, repos, org secrets, deploy keys, tokens, machine users)
- ## Last day: remove the member (manual steps; IdP route; what happens to forks, invitations, 3-month restore window)
- ## What removal does not revoke (table with fact and action per item)
- ## Personal access tokens: classic vs fine-grained (owner view, policy options)
- ## Deploy keys, machine users and Actions secrets (rotate; ownership)
- ## Seats, billing and enterprise unaffiliated users
- ## Day 1 to day 30 sequence (compact table)
- ## Tracking the revocation across your tools (product fit)
- ## FAQs (last): Does removing a user delete their commits? Can they still sign in? What about contractors/outside collaborators? What if the only owner leaves? How long can I restore a removed member?

## Sources (each opened 2026-12-10; fact confirmed)
1. https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
   - Manual steps from People page; membership data and private forks kept three months, restorable if reinvited in window; volume-license seat count does not drop automatically; member loses access to private forks but may keep local copies; pending invitations they sent are canceled; with SCIM/EMU remove in the IdP including linked groups; Enterprise Cloud internal repos stay accessible if member is in another org of the same enterprise. Page does not state which roles may remove, so do not claim a role from this page.
2. https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
   - Personal accounts: remove from enterprise (UI/API); outside collaborators cannot be removed at enterprise level, remove per repo. EMU: suspend by removing from the GitHub app in the IdP; managed account cannot be fully removed. After offboarding PATs, SSH keys and app authorizations cannot access enterprise/org resources (access returns if re-added). Personal-account users can still sign in elsewhere. Commits, issues, PRs stay in org repos. Removing from all orgs is often not enough (unaffiliated users, owner/billing manager roles). Licenses stop being consumed; billing may lag to next cycle. This page is Enterprise Cloud scope: label it that way in the post.
3. https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
   - Owners can view and revoke fine-grained PATs with org access; owners cannot view or revoke classic tokens in that UI; classic tokens can access org resources until expiry unless the org restricts them; SSH keys created by a token keep working after revocation. Page is silent on token fate at member removal; do not assert it (source 2 covers the enterprise case).
4. https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization
   - Owners can restrict or allow each token type; fine-grained default requires admin approval; lifetime limits (fine-grained default 366 days, classic no requirement); noncompliant tokens blocked, not revoked; configured under org Settings, Personal access tokens.
5. https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
   - Deploy key is tied to the repository, not a user; stays active if its creator is removed; not linked to org membership; read-only by default, write optional; machine users are automation-only accounts.
6. https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
   - Who can manage secrets (repo: write; org repo environment: admin; org secrets: owners). Page has NO rotation or offboarding guidance, so "rotate secrets the person could access" must be framed as our recommendation, not GitHub's. Only GitHub-stated advice: use OIDC to avoid long-lived secrets.
7. https://docs.github.com/en/organizations/managing-organization-settings/transferring-organization-ownership
   - If you are the only owner, give another member the owner role before leaving; removing yourself does not update billing info on file.
8. https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change
   - GitHub's guidance for the leaver: separate personal account from work, transfer needed repos, delete forks and local clones. Useful for an optional "ask the leaver to" box.

Writer must re-open pages before drafting; GitHub docs change. Menu text above is paraphrase.

## Internal links (slugs verified in posts.ts)
- `remove-employee-access-saas-applications`
- `it-offboarding-checklist`
- `employee-offboarding-checklist`
- `employee-hardware-return-process`
- Also the sibling agent posts `google-workspace-offboarding-checklist` and `microsoft-365-offboarding-checklist` (confirm they are merged before linking; checker validates links).

## Product fit (agents/product-facts.md only)
- One natural placement, near the end: access revocation is a tracker (Starter+). GitHub is among the preset tools; per departure each tool gets status pending / revoked / not applicable with who, when and a note, plus an access-revocation score. Say "track and confirm".
- Optional second mention: tasks with owners and deadlines counted back from the last working day for the HR-to-IT handoff.
- Must NOT say OffboardSet connects to GitHub, removes members, revokes tokens or automates anything. Link `/pricing` or sign-up only if natural.

## Risk note
- Not legal. Include a short "general operations guide" line, consistent with the Google post.
- Technical accuracy risk: GitHub plan differences (Free/Team vs Enterprise Cloud, EMU vs personal). Label each fact with its scope; do not claim steps for GitHub Enterprise Server.
- No competitor facts, no statistics, no invented benchmarks.
- Gaps GitHub docs do not confirm (do not assert): who can remove members, token fate on removal outside enterprise, secret rotation procedure, fork handling beyond private forks.
