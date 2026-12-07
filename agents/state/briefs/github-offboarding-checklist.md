# Brief: github-offboarding-checklist (backlog b05)

Date: 2026-12-07. Review level: none (not legal). Type: how-to / checklist.

## Keywords
- Primary: github offboarding checklist
- Variants: offboard developer github; remove employee from github organization; github offboarding best practices; revoke personal access tokens when employee leaves; github enterprise managed users offboarding

## Overlap check
- No post in `src/data/posts.ts` or `content/agent-posts/` targets GitHub. Generic neighbours (tool-agnostic): `it-offboarding-checklist`, `remove-employee-access-saas-applications`. Distinct intent (vendor-specific how-to). Link, do not repeat.
- Existing agent posts: Google Workspace (b02) and Microsoft 365 (b03), both drafted. This post matches their format; consider a cross-link only if those posts are merged and slugs exist.

## Why b05 wins over b04 and b01 (judgment, no volume data)
- b01 email templates: SERP is crowded with HR vendors and template sites (SHRM, Hunter, Xoxoday, Nectar, Reed, Adaface, Employment Hero). Low effort, but low information gain, no official sources to cite, and weak buyer intent (reader wants copy, not software). Third time it has lost; consider parking it or reframing (see new ideas).
- b04 Slack: Slack's official deactivation page is verified and clean, but the factual surface is thin (one action, deactivate; messages kept; primary owner must transfer first; Enterprise org-level). Hard to reach 1,000+ words of verified, non-obvious content without padding. Billing effects not stated on that page. Fold into a later "SaaS tools" post or write as a short follow-up.
- b05 GitHub: GitHub's own docs have a dedicated offboarding page plus org-removal, token, deploy key and SSO-revocation pages, all opened and verified. Competitors' checklists (Manifestly, safeguard.sh, Medium, handbooks) mostly say "remove from org" and skip the gaps below. Reader is an engineering lead, IT admin or People Ops person at a 50-500 person company, the target buyer, with a security-driven reason to act. Real traps give information gain.

## Intent and what ranks
- Dominant intent: checklist/how-to for removing a departing developer safely. Winning format: ordered steps plus a "what removal does NOT do" table.
- Ranking pages (from search results, titles/snippets only; competitor text not copied): GitHub Docs pages, company handbooks (GitLab, Sourcegraph, Mattermost, UK gov Hackney playbook), checklist sites (Manifestly), a few security-vendor blogs. Competitor claims are not to be cited.
- Gaps: most treat removal as the whole job; few separate personal accounts from Enterprise Managed Users (EMU); few mention classic tokens are invisible in the org token UI; few mention deploy keys outlive the person; few cover local copies and private forks.
- Competition: moderate and fragmented (my judgment). Doc pages dominate, so win with a role-split, sequenced checklist.

## Information-gain angle
1. Decision table: personal accounts vs EMU, what "offboard" means in each (EMU: suspend via IdP, cannot remove entirely; personal: remove from org/enterprise; person keeps their personal account).
2. "What removal does and does not cover" table: tokens, SSH keys, OAuth/app authorizations lose org access; fine-grained PATs reviewable by org owners, classic tokens not in that UI; deploy keys stay active; GitHub Apps not tied to a user; local copies and private forks cannot be recalled.
3. Order of operations: IdP first if SCIM/EMU, then org removal, then credential sweep, then repo ownership handover, then seats/billing.
4. Who-owns-it split (manager, IT/org owner, billing admin) and a day 0 / day 1 / day 30 sequence.
5. Reversibility: 3-month restore window for membership data; revoked SSO authorizations cannot be restored; bulk revoke can break automations.

## Outline (H2s)
Open with a 30-80 word direct answer: remove them where membership is managed (IdP if SCIM/EMU, otherwise People page), then sweep tokens and deploy keys, hand over repos, reclaim the seat; removal alone does not recall local copies or delete deploy keys.
1. Before you start: personal accounts vs Enterprise Managed Users (table), org owner roles, legal hold note
2. Step 1: Transfer anything only they owned (last owner role, repo ownership, GitHub Apps/automation tied to their account)
3. Step 2: Remove them (IdP first if SCIM/EMU; People page otherwise; outside collaborators removed per repo)
4. What removal does and does not do (table)
5. Step 3: Sweep credentials (fine-grained tokens via org UI; classic tokens caveat; SSH keys; deploy keys; SSO authorizations on Enterprise Cloud)
6. Step 4: Private forks and local copies (cannot recall; get written confirmation; ask them to follow GitHub's leaving guide)
7. Step 5: Seats and billing (volume license does not drop automatically; Enterprise seat bill may lag)
8. Day-by-day sequence and owners (table)
9. Mistakes that leave access open (short list)
10. How to prove it was done (tracker; product fit)
11. FAQs (last)

## FAQs (candidates)
- Do I delete a departing employee's GitHub account? (No: personal accounts belong to the person; you remove membership. EMU accounts are suspended, not removable.)
- Does removing someone from the org revoke their personal access tokens and SSH keys?
- Can I see classic personal access tokens in my organization?
- What happens to their commits and pull requests?
- Do deploy keys they created stop working?
- Can I restore a removed member?
- Do I stop paying for the seat right away?

## Sources (opened 2026-12-07; re-verify at write time, GitHub updates docs often)
1. https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
   - Personal accounts: remove from enterprise via UI/API; outside collaborators removed per repo. EMU: suspend by removing user from the GitHub app in the IdP; a managed account cannot be fully removed.
   - Tokens, SSH keys, OAuth/app authorizations can no longer access enterprise/org resources; return if re-added. Seats stop being consumed but the bill may not reflect it until next cycle. Personal-account users can still sign in to GitHub. Commits/issues/PRs stay in org repos.
   - Not enough to remove from all orgs: unaffiliated-user behavior and owner/billing manager roles persist.
2. https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
   - Removed member loses access to private forks but may have local copies; org is responsible for ensuring confidential info is deleted. Membership data kept three months, restorable on re-invite. Volume-license billing does not auto-reduce. SCIM/EMU: remove in the IdP app and linked groups; otherwise People page. Pending invitations sent by them are canceled.
3. https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
   - Owners can view/revoke only fine-grained PATs in this UI; unless restricted, classic tokens can reach org resources until they expire. Revoking: SSH keys created by the token keep working; token can still read public resources; creator is emailed. Steps: Settings > Personal access tokens > Active tokens > Revoke (bulk filter by creator). Menu labels: "as of December 2026".
4. https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
   - Deploy key is tied to the repository, not the creator; stays active if creator is removed; has no expiry date. (Search snippet of same page also says a PAT-created deploy key is deleted when the PAT is deleted; re-verify wording before using.)
5. https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/respond-to-incidents/revoke-authorizations-or-tokens
   - Enterprise Cloud with EMU or SAML SSO: revoke SSO authorizations; deleting keys/tokens needs EMU. Who can act per credential type. Not affected: GitHub App installation tokens, deploy keys (unless created with PAT/OAuth token), GITHUB_TOKEN. Revoked SSO authorizations cannot be restored; deletion is asynchronous; bulk actions can break automations.
6. https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change
   - Employee-side guide: org owners must transfer ownership before leaving; transfer repos colleagues need; delete work forks and local copies; remove company email; personal account stays after leaving (unless managed user account). Use as a "send this to the leaver" link.
7. (Secondary, search snippet only, confirm by opening before use) https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys and https://docs.github.com/en/organizations/managing-oauth-access-to-your-organizations-data/about-oauth-app-access-restrictions for the claim that GitHub Apps are not tied to the installing user.

## Not verified (do not state as fact)
- Who can create or must own Actions repository/organization secrets, and what happens to secrets when a creator leaves. I found no GitHub page saying it. Say only "review secrets the person could have created or knew" as general advice, no GitHub claim, or omit. A rotation recommendation is advice, label it so.
- Exact "Remove from organization" button labels and the last-owner removal behavior (the removal page is silent).
- Anything about GitLab or Bitbucket (backlog idea only).

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/it-offboarding-checklist`
- `/blog/remove-employee-access-saas-applications`
- `/blog/employee-offboarding-checklist`
- `/blog/employee-hardware-return-process` (local copies, devices)
- `/blog/employee-offboarding-compliance-records-audit-trails` (proof step)
- Optionally `/blog/offboarding-remote-employees`

## Product fit (only from `agents/product-facts.md`)
- Natural spot: the "prove it was done" section, one or two mentions, never in the opening. OffboardSet is a tracker. GitHub is a preset in the company's tool list (also GitLab and Linear). Each departure gives each tool a status (pending / revoked / not applicable) with who, when and a note, plus overdue alerts and an audit trail (Starter+). Say "track and confirm".
- Also fits: role-based checklist templates with owners and deadlines counted back from the last working day.
- Link `/pricing` or https://app.offboardset.com/signup at most once. State clearly that the GitHub steps are done by an org owner in GitHub.

## Do not claim
- That OffboardSet connects to GitHub, removes members, revokes tokens or deprovisions. No "integrations", no certifications, no customers or results, no competitor prices.
- Any statistic (breaches, ex-employee access) without a linked source.
- That removal revokes classic PATs visibly in the org UI, or that removal deletes deploy keys.
- Legal retention periods; no legal advice.

## Risks
- Legal: low. Source-code and IP exposure is mentioned only as "confirm deletion in writing, ask counsel for enforcement".
- Facts rot: GitHub plan differences (Free/Team vs Enterprise Cloud vs EMU) and menu labels change; add "as of December 2026" and state which plan each step needs.
- Competitor facts: none needed; do not cite the vendor blogs.
- Writer runs `npm run agents:check`; keep within weekly cap.
