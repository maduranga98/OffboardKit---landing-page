# Brief: okta-entra-idp-offboarding-checklist

Date: 2026-12-19. Backlog id b20. review: none. Recommendation: WRITE.

## Candidate comparison (why b20)

| Candidate | Buyer intent | Official sources fetchable today | Overlap | Verdict |
| --- | --- | --- | --- | --- |
| b20 IdP offboarding (Okta + Entra) | High: IT admins at 50-500 person firms who run an IdP; fits the tracker pitch (IdP covers only SSO apps, the rest need tracking) | Yes: Okta Help (3 pages) and Microsoft Learn (2 pages) opened and read | Moderate, manageable (see below) | CHOSEN |
| b19 Salesforce freeze vs deactivate | Medium-high, narrow (Salesforce is a preset in the product tracker) | NO. help.salesforce.com article URLs return only a JS "Loading / CSS Error" shell via fetch (two URL forms tried, 2026-12-19). Cannot verify any fact | None | Park until a fetchable source exists (Salesforce developer docs or a human pastes the help text). Do not write from memory. |
| b08 Australia (legal) | Medium; legal review and human sign-off needed | fairwork.gov.au returned HTTP 403 to fetch; ATO not tried. Cannot confirm facts | None | Park; needs a human or another route to the Fair Work pages first |

(Competition and intent notes are my judgment; no keyword tool used, no volumes claimed.)

## Keywords

- Primary: identity provider offboarding checklist
- Variants: okta offboarding checklist; entra id offboarding checklist; okta deactivate vs suspend user; sso offboarding does not remove access (last one is a long-tail angle, not verified as searched)

## Intent

How-to / checklist for IT admins: what to do in the IdP first, what the IdP does and does not remove, and what remains outside it. Format that wins for this intent: ordered step list plus a comparison table plus a day-by-day table (same shape as the existing vendor posts).

## Who ranks and what they miss

Web search 2026-12-19 for "identity provider offboarding checklist Okta Entra ID deprovisioning leaver" returned mostly vendor blogs and generic templates (WorkOS, Lumos, Torii, Siit, 1Password, community posts). Judgment: they lean on vendor marketing, mix Okta and Entra timing claims without citing the docs, and give unsourced figures (e.g. "~40 minute" Entra cycle, "90 day" tokens, which I could not confirm and the post must not use). I did not open those pages in full; this is from search summaries only.

## Information gain

1. Side-by-side state table, Okta (suspend / deactivate / delete) vs Entra (disable / soft-delete / hard-delete), each cell sourced.
2. The "what the IdP does NOT end" section, sourced from Microsoft: session-token apps keep working until the app revokes its own session; access tokens last 1 hour by default; sign-in-directly apps ignore Entra entirely.
3. Deactivate-vs-delete downstream effect: Entra sends disable (SCIM active=false) first and a DELETE only after the 30-day soft-delete window, so downstream accounts may exist for a month unless handled.
4. Edge cases: nested groups not provisioned, dynamic group loss counts as deprovisioning, unassigning from an app sends disable and then stops managing the user, Okta Privileged Access must be ended first, Okta deactivation is a background task.
5. Sequence by day with owner, and an "apps outside the IdP" tracking step.

## Overlap to avoid (checked)

- microsoft-365-offboarding-checklist: already covers password reset, sign out of all sessions, block sign-in, 24h block lag, 1h token, Revoke-MgUserSignInSession, mailbox/OneDrive/license. DO NOT repeat these steps; link to it for M365 data. This post stays at identity-layer and app-provisioning level.
- atlassian-offboarding-checklist: already says "deactivate in the IdP first" for Atlassian. Link to it as an example; do not restate.
- github-offboarding-checklist: SCIM/EMU removal via IdP. Link only.
- shared-accounts-and-service-credentials-offboarding: IdP suspend does not touch shared credentials. Link for that gap.
- offboarding-access-review-audit-evidence: covers Entra audit log retention (7 days free, 30 P1/P2). Do not restate retention numbers; link to it for evidence. Okta log retention is not researched here, so do not state any.
- Existing posts.ts: remove-employee-access-saas-applications (SSO-only gap is touched there), it-offboarding-checklist. Differentiate: those are generic; this one is vendor-specific.

## Proposed outline

Direct answer (30-80 words) first: do it in the IdP first, end sessions, then handle apps the IdP cannot reach, then record it.

1. ## Before you start: what your IdP actually controls. Which apps are SSO and provisioned (SCIM), which sign in directly, who has the admin role.
2. ## Suspend, deactivate or delete: the state table. Okta vs Entra, effect on sessions, app assignments, groups, reversibility.
3. ## Okta steps. End Privileged Access if used; clear user sessions including Universal Logout apps; deactivate; note background task; delete only later.
4. ## Entra steps. Account enabled off; Revoke sessions; devices; hybrid AD: disable and reset password twice; link to M365 post for mailbox data.
5. ## What happens downstream. Provisioning behaviour table: disable vs delete, 30-day window, scope changes, nested and dynamic groups, token and session timing.
6. ## Apps the IdP cannot reach. Non-provisioned apps, local logins, API tokens; track each; product-fit note.
7. ## Day-by-day sequence and owners (table).
8. ## Mistakes that leave access open. Bulleted, each tied to a source.
9. ## FAQs: Okta suspend vs deactivate; does disabling in Entra log the person out immediately; how long until apps lose access; should I delete the account on the last day; does deactivating in Okta remove group membership.

## Sources verified (opened 2026-12-19)

| URL | Fact supported |
| --- | --- |
| https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm | Deactivation moves status Active to Deactivated; deactivated users lose access to assigned apps; sessions end and new ones blocked; app assignments revoked/removed; "the users aren't removed from any groups"; suspension keeps app assignments and admin roles; deactivation runs as a background task and large batches can take significant time; reactivation may require reassigning some apps; Privileged Access must be ended before deactivating; users must be deactivated before deletion; deletion cannot be undone; technical and billing contacts cannot be deleted; Okta initiates permanent deletion of Customer Data in 30 days |
| https://help.okta.com/oie/en-us/Content/topics/users-groups-profiles/usgp-end-user-states.htm | Suspended: user cannot access apps, Admin Console or dashboard, app assignments unaffected, profile editable. Deactivated (API status Deprovisioned): app assignments removed and password permanently deleted. NOTE: this page says password deleted; the other page does not mention password. Cite the password fact to this page only. |
| https://help.okta.com/oie/en-us/content/topics/apps/universal-logout-amfa.htm | Admin Console path Directory > People > user > More Actions > Clear user sessions; option to include "Logout enabled apps and Okta API tokens" invokes Universal Logout; clears IdP sessions and refresh tokens. Page does NOT say downstream app sessions end, and does not list supported apps (links to a separate page, not opened). Do not claim app sessions end. |
| https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access | Admin center path: Entra ID > Users > All users > user > Account status Edit > clear Account enabled > Save, then Revoke sessions on Overview. Access tokens last 1 hour by default. App session tokens: Entra cannot directly revoke a session token an application issued; the app may never send the user back to Entra while its token is valid. Hybrid: disable in AD, reset password twice (once if safely not compromised). After revocation user cannot get new tokens; access-token apps lose access when token expires. Best practice: automated provisioning/deprovisioning; Entra app provisioning "typically runs automatically every 20-40 minutes"; manual process for apps that cannot be provisioned; CAE for CAE-capable apps; Intune wipe needs device online; Graph PowerShell Revoke-MgUserSignInSession; roles: User Administrator for non-admin users, Privileged Authentication Administrator for admins. Page updated 2026-06-19 per its metadata. |
| https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works | Users disabled or soft-deleted in Entra, unassigned, or out of scope are disabled in the target app via an update (SCIM active=false); hard-delete (30 days after soft-delete) triggers a DELETE in the app; at 30 days permanent deletion sends a DELETE; manual permanent delete sends it earlier; gallery apps can differ and some get a delete instead; unassigned users get a disable and are then no longer managed (no later delete); nested groups cannot be provisioned, only immediate members; loss of dynamic-group membership is a deprovisioning event; errors retry and appear in provisioning logs; quarantine drops cycle frequency to once a day and job is disabled after four weeks; the service can be set to skip out-of-scope deletions. Page updated 2026-11-17 per metadata. |

Do not cite (could not confirm in official docs): "Entra cycle is about 40 minutes" (official page says 20-40 minutes on the revoke-access page); Okta "almost immediate" SCIM pushes; "OAuth tokens last 90 days"; "24 hour deprovision pending check" (vendor blog advice only).

Open gap to close in drafting: Okta docs read so far do not say whether deactivation ends downstream app sessions. A search snippet attributed to the device-logout page (https://help.okta.com/en-us/content/topics/oda/device-logout.htm) says deactivated or suspended users are signed out of devices; that page was NOT opened. Writer must open it before citing, or omit.

## Internal links (slugs exist)

- /blog/microsoft-365-offboarding-checklist (mailbox, OneDrive, license steps)
- /blog/atlassian-offboarding-checklist (IdP-first example)
- /blog/shared-accounts-and-service-credentials-offboarding (credentials IdP cannot rotate)
- /blog/offboarding-access-review-audit-evidence (proof and log retention)
- /blog/remove-employee-access-saas-applications (finding every app)
- Optional: /blog/github-offboarding-checklist

## Product fit (per agents/product-facts.md)

One or two mentions, in the "Apps the IdP cannot reach" and "record" sections. OffboardSet is an access-revocation tracker: each tool gets pending / revoked / not applicable, with who, when and a note, plus a time-stamped audit trail. It does not connect to apps or disable accounts. Say "track and confirm", never "automatically revoke" or "deprovision". Tracker is Starter+ (do not name pricing beyond what is needed). SSO/SAML is listed as Enterprise only; no claim about Okta or Entra integration. Link: /pricing, signup https://app.offboardset.com/signup.

## Risk note

- Not legal. No legal claims.
- Competitor facts: none needed. Okta and Microsoft are vendor docs for how-to facts, not competitors. Do not mention Lumos or other IdG vendors.
- Staleness risk: Okta Help has several URL case variants and the en-us/oie split; UI paths change. Add "check your console, labels change" and re-fetch before publishing. Entra revoke-access page still mentions the deprecated AzureAD/MSOnline modules; use Graph PowerShell only.
- Okta docs contradict nothing material between the two pages, but one says group membership is kept on deactivation; the password-deleted detail is only on the end-user-states page. State each only with its own source.
- Do not state any search volume, difficulty or traffic.
