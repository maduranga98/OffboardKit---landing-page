# Brief: okta-entra-idp-offboarding-checklist (backlog b20)

Date: 2026-12-19. Review level: none (not legal). Type: how-to / checklist. Recommendation: WRITE.

## Candidate comparison (judgment, no volume data)
| Candidate | Verdict | Why |
| --- | --- | --- |
| **b20 IdP-first (Okta + Entra ID)** | **Winner** | Okta Help and Microsoft Learn pages opened and read by tool on 2026-12-19. Non-legal. Complements, not duplicates, existing vendor posts. |
| b19 Salesforce | Lose | Salesforce Help is JS-rendered. Two fetch attempts (sf.users_freeze.htm and platform.users_freeze.htm) returned only a "CSS Error / Sorry to interrupt" shell, same as the 2026-12-14 attempt. Nothing is verifiable by tool. Do not write until a human pastes the pages. |
| b08 Australia | Lose | Legal, so needs human sign-off, and the UK post (b07) still awaits sign-off. fairwork.gov.au final-pay fetch timed out and one variant 404ed. Only search-result summaries were seen, not opened pages. Revisit after the UK sign-off with ATO and Fair Work pages opened directly. |

## Overlap check
- `src/data/posts.ts`: nothing on Okta, Entra, SCIM or IdPs. Neighbours are generic: `it-offboarding-checklist`, `remove-employee-access-saas-applications`.
- `content/agent-posts/`: `atlassian-offboarding-checklist` and `github-offboarding-checklist` tell the reader to deprovision in the IdP but do not explain how. `offboarding-access-review-audit-evidence` covers Entra audit-log retention only (7/30 days), not the deprovisioning steps. `microsoft-365-offboarding-checklist` covers the Microsoft 365 account (mailbox, OneDrive, licenses), not Entra provisioning or app deprovisioning. `shared-accounts-and-service-credentials-offboarding` mentions IdP in one line.
- Boundary for the writer: this post owns "what the IdP does and does not cut off, and in what order", and links out to the per-app posts for what the IdP cannot reach. Do not repeat the M365 mailbox/OneDrive steps or the Entra log retention table; link them. Not a duplicate.

## Keywords
- Primary: identity provider offboarding checklist
- Variants: okta offboarding checklist; entra id offboarding; deactivate user okta; disable user entra id when employee leaves; sso offboarding; scim deprovisioning offboarding
- Competition (my judgment, not measured): top results seen in two searches are vendor blogs and automation pages (WorkOS, Bitwarden, 1Password, Tines, Nudge Security, community scripts) plus Microsoft Learn pages. No page seen joins Okta and Entra side by side. Vendor pages push their own product; I did not open them in full, so do not cite them.

## Intent and what ranks
Admin how-to: "what do I click first and what is still open afterwards". Winning format: ordered steps plus a decision/timing table. Vendor docs each cover one action on one platform.

## Information-gain angle
1. A "what the IdP cut and what it did not" table: sign-in, Okta/Entra sessions, access and refresh tokens, app session cookies, SCIM-provisioned apps, non-SSO apps, groups and roles, devices.
2. A side-by-side Okta vs Entra table: the disable action, session revoke, how app deprovisioning is triggered, timing, what stays (groups), restore window.
3. The group trap: Okta deactivation does not remove group memberships (reactivation can restore access via groups). Entra deprovisioning follows scope, and nested groups are not read by provisioning.
4. A day-0 sequence by owner, with a "verify in each app" step because IdP deprovisioning does not reach app-issued session tokens.
5. A closing "proof" step tying to the existing evidence post.

## Proposed outline (H2s)
Open with a 30-80 word direct answer: disable the account in the IdP first, end sessions, then confirm each app received the deprovision signal, because the IdP cannot end tokens and sessions that apps issued themselves.
1. Why start in the identity provider (and what that does not cover)
2. Before you start: roles, hybrid Active Directory, which Okta engine you run (Classic vs Identity Engine labels differ)
3. Okta: deactivate, clear sessions, check app deprovisioning
4. Entra ID: disable, revoke sessions, hybrid caveat
5. What each cuts and when (timing table: 1 hour access tokens, 20-40 minute provisioning cycle, app session tokens)
6. Apps the IdP does not reach (manual deprovisioning, non-SSO logins, shared credentials; link out)
7. Deactivate or delete: when to delete (Okta deletion permanent; Entra 30-day soft-delete then DELETE sent to apps)
8. Day-0 sequence by owner (table)
9. Proving it was done (tracker; product fit)
10. FAQs (last)

## FAQs (candidate)
- Is deactivating a user in Okta enough to remove access to every app?
- How long until a disabled Entra ID user loses access?
- Does disabling the user in Entra delete them from SaaS apps?
- Should I delete the IdP account or just deactivate it?
- What about apps that are not behind SSO?
- Does Okta deactivation remove group memberships?

## Sources (opened by tool 2026-12-19; re-verify at write time)
1. https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm
   - Deactivated users can no longer access assigned apps; Okta deprovisions them from those apps if deprovisioning is enabled, except for apps that are inactive, private, system apps or deprecated. Sessions stop; admin roles revoked; users are NOT removed from groups. Reactivation may require reassigning some apps. Runs as a background task; admins get an email of users deactivated in the past 30 minutes. Deletion is separate and permanent, requires prior deactivation, cannot be undone; users who are technical or billing contact cannot be deleted; Customer Data is deleted automatically after 30 days.
2. https://help.okta.com/en-us/content/topics/provisioning/lcm/lcm-deprovision-user.htm
   - Deactivating a user deprovisions them from assigned app integrations they were provisioned to; reactivating reassigns previous integrations. Manual path: Directory > People > user > More Actions > Deactivate. (Page does not mention admin notifications; do not claim any from this page.)
3. https://help.okta.com/en-us/Content/Topics/Provisioning/lcm/lcm-automatic-deactivate.htm
   - Classic Engine article. The "Deactivate Users" option under the app's Provisioning > To App settings deactivates the external account when the user is unassigned or their Okta account is deactivated. It is a setting you must enable per app. Reactivation is possible on reassignment.
4. https://help.okta.com/en-us/content/topics/security/slo/session-revoke.htm
   - More Actions > Clear User Sessions signs the user out of Okta sessions on all devices and browsers. Page does not say app sessions end or which tokens are revoked; do not claim it.
5. https://help.okta.com/oie/en-us/content/topics/itp/universal-logout.htm
   - Universal Logout is an Identity Threat Protection feature that can end sessions and tokens for supported apps and generic SAML/OIDC apps. Page does not list supported apps or what triggers on deactivation. Mention only as "check whether your license and apps support it"; or omit.
6. https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access (page updated 2026-06-19)
   - Entra-only steps: Entra admin center > Users > select user > Account status Edit, clear Account enabled, then Revoke sessions on the Overview page. PowerShell: Update-MgUser -AccountEnabled:$false, Revoke-MgUserSignInSession, disable registered devices. Roles: User Administrator for non-admin users; Privileged Authentication Administrator for admin accounts; Cloud Device Administrator for devices.
   - Hybrid: disable in on-prem AD and reset the password twice (once if you can safely assume the account is not compromised).
   - Access tokens last 1 hour by default; apps using access tokens lose access when the token expires. Apps using their own session tokens: Entra cannot directly revoke them; the app must revoke, or react to the synced disabled state, depending on sync frequency.
   - Best practice: deprovision from apps, including a process for apps needing manual deprovisioning; Entra app provisioning typically runs every 20-40 minutes; Intune wipe needs the device online; CAE for CAE-capable apps.
7. https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works (updated 2026-11-17)
   - Provisioning uses SCIM 2.0. Users unassigned, out of scope, disabled or soft-deleted in Entra are disabled in the target app via an update (SCIM active=false); hard-deleted users are deleted in the app. Entra hard-deletes 30 days after soft-delete. Default behavior soft-deletes or disables out-of-scope users; a skip-out-of-scope-deletions flag exists. Nested groups are not read by provisioning. Limitation: once a user is unassigned from an app, a disable is sent and later soft-deletes do not send a delete. Quarantine and retries exist, with errors shown in provisioning logs.

Not opened (do not use): Okta Universal Logout supported-apps page; Okta session-clearing Identity Engine page (my first guessed URL 404ed; the search tool described a "Also include logout enabled apps and Okta API tokens" option, which I did not read on the page, so leave it out unless the writer opens it); Microsoft Entra Lifecycle Workflows docs (license requirement seen only via search summary). Vendor blogs (WorkOS, Bitwarden, 1Password, Tines) were seen in snippets only; no citations.

## Internal links (slugs verified in `src/data/posts.ts` or `content/agent-posts/`)
- `microsoft-365-offboarding-checklist` (the Microsoft 365 account steps the IdP post hands off to)
- `atlassian-offboarding-checklist` and `github-offboarding-checklist` (apps with IdP-first rules)
- `shared-accounts-and-service-credentials-offboarding` (what an IdP cannot reach)
- `offboarding-access-review-audit-evidence` (proof; Entra log retention)
- Optional: `remove-employee-access-saas-applications`, `it-offboarding-checklist`; `/pricing` once.

## Product fit (agents/product-facts.md only)
- Genuine fit in the "prove it" section: OffboardSet tracks and confirms. Each company lists its tools, and each gets pending / revoked / not applicable with who, when and a note, plus overdue alerts and a time-stamped audit trail (access tracker Starter+). Tasks with owners and deadlines counted back from the last working day fit the day-0 sequence.
- Say "track and confirm". OffboardSet does not connect to Okta, Entra or any app, does not disable accounts, and does not do SCIM. Enterprise lists SSO/SAML for signing in to OffboardSet itself; do not blur that with IdP offboarding.
- One or two mentions, not in the opening.

## Risk note
- Legal: none. Avoid retention-law claims.
- Facts rot: portal labels, Classic vs Identity Engine wording, and token/provisioning timings change. Add "as of December 2026" and the source links; label Okta engine differences.
- Do not state that Okta deactivation or Entra disabling is immediate for downstream apps; sources say tasks run in the background, provisioning cycles run every 20-40 minutes, and app session tokens may outlive both.
- Do not claim Okta Clear User Sessions revokes app sessions or tokens (source silent).
- Competitor facts: none needed; do not cite WorkOS, Bitwarden, 1Password, Tines or Nudge Security.
- Writer must run `npm run agents:check`. Weekly cap: Dec 13 (UK) and Dec 14 (Atlassian) posts are the only agent posts in the 7 days to Dec 19, so the cap of 5 allows it.
