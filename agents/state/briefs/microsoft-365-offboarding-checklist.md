# Brief: microsoft-365-offboarding-checklist (backlog b03)

Review: none (not a legal topic). Recommendation: WRITE.

## Keywords
- Primary: microsoft 365 offboarding checklist
- Variants: office 365 offboarding checklist; offboard user microsoft 365; microsoft 365 employee offboarding steps; remove former employee microsoft 365

## Candidate comparison (my judgment, no volume data)
- b01 email templates: broadest intent but the SERP is crowded with HR-vendor template pages (Hunter, Employment Hero, NectarHR, Xoxoday, Adaface, others). Low verification effort, but little information gain and weak buyer signal (people want copy and paste text).
- b02 Google Workspace: good official docs, but one Google help page variant carries a note that group-calendar deletion behaviour was due to change in early 2026. That needs checking in the live admin console, so more verification risk. Not re-verified by me beyond search summary.
- b03 Microsoft 365: one official step-by-step Microsoft Learn series I opened and confirmed. Searcher is an admin or HR person with an exit pending, so intent is high and about to act. Existing top results are mostly community or vendor blogs (Practical365, JumpCloud, 1Password); Microsoft's own page is a terse 7-step list with no role split or timing. Best intent vs effort.

## Duplicate check
No existing post in src/data/posts.ts targets Microsoft 365. Adjacent: it-offboarding-checklist (generic IT) and remove-employee-access-saas-applications (generic SaaS). Position this as the vendor-specific deep dive and link to both. content/agent-posts/ is empty.

## Intent
How-to checklist. Reader wants an ordered, safe sequence and the gotchas (what breaks if steps are done in the wrong order).

## Who ranks and what they miss (from search summaries; I read only the Microsoft pages in full)
- Microsoft Learn "Remove a former employee": authoritative, but a flat 7-step list, no who-does-what, no timeline, no HR-side tasks.
- Practical365, JumpCloud, 1Password: admin-centric, vendor-promotional or community-sourced; mix tooling pitches with steps.
- Gaps: no HR/IT split, no "what order and why", no decision table, no day-by-day timeline, thin on traps.

## Information-gain angle
1. Decision table: "block sign-in vs delete account vs remove license" showing what each does and does NOT do (e.g. OneDrive retention clock only starts when the account is deleted from Entra ID; blocking or unlicensing does not start it).
2. Order-of-operations traps: forwarding or shared mailbox requires the account to stay (do not delete); block sign-in can take up to 24 hours, so reset password and sign out of all sessions first.
3. Timeline: before last day / last day / day 1 / day 30 / day 90ish, with owner (HR, manager, IT).
4. Hybrid AD edge case; litigation hold or retention edge cases.
5. Tracking close-out: how to record each step as done (OffboardSet product fit, below).

## Proposed outline
Title idea: Microsoft 365 Offboarding Checklist: Steps in the Right Order (keep meta within agents:check limits).
- Direct answer (30-80 words, no heading): Secure the account first (reset password, sign out of all sessions, then block sign-in), preserve the mailbox and OneDrive for whoever takes over, wipe mobile data, then remove the license, and delete the account last. Deleting early loses forwarding, shared mailboxes and the OneDrive handover window, so order matters.
- ## Before the last day: what to prepare. Set the manager in Entra ID and a secondary OneDrive owner; check holds and retention; list who needs mailbox access.
- ## Block, delete or unlicense: what each action does. Decision table.
- ## The checklist in order. Numbered steps 1-7 mirroring Microsoft's sequence, with owner column.
  - ### Step 1 Reset password, sign out all sessions, block sign-in
  - ### Step 2 Save mailbox contents / check holds
  - ### Step 3 Wipe and block mobile device
  - ### Step 4 Forward email or convert to shared mailbox
  - ### Step 5 Hand over OneDrive and Outlook data
  - ### Step 6 Remove the license
  - ### Step 7 Delete the account (last)
- ## Hybrid environments (on-premises Active Directory). Delete and restore in AD, not Microsoft 365.
- ## What a Microsoft 365 checklist does not cover. Other tools (Slack, GitHub, etc.) and equipment; link to it-offboarding-checklist and remove-employee-access-saas-applications.
- ## Tracking each step to completion. Product fit paragraph.
- ## FAQs (### questions): Should I delete or just block a departing user? How long does a block take? What happens to OneDrive when I delete a user? Do I need a license for a shared mailbox? Can I restore a deleted user? Does this work for hybrid AD? (Answer each only from sources below.)

## Primary sources (opened and confirmed unless marked)
1. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee (page dated 2026-06-15, updated 2026-11-19). Supports: the 7-step sequence; after account deletion OneDrive and Outlook content is retained 30 days and the user can be restored in that window; removing/deleting a license retains email, contacts, calendar 30 days then permanently deletes; removing a license without deleting the account keeps OneDrive accessible after 30 days; hybrid AD accounts must be deleted and restored in local Active Directory, not Microsoft 365; Purview eDiscovery for legal holds.
2. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1 . Supports: reset password then "Sign out of all sessions"; access token lasts an hour so sign-out can lag; Outlook on the web may persist until the user switches tile or refreshes; Block sign-in "can take up to 24 hours"; Revoke-MgUserSignInSession for immediate sign-out; Exchange admin center toggles for Outlook desktop (MAPI), EWS, ActiveSync, IMAP, POP3, OWA; roles User Administrator or Helpdesk Administrator.
3. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-4 . Supports: shared mailbox needs no license while under 50 GB, license needed above that; forwarding only covers new mail; do not delete the account when using forwarding or shared mailbox; inactive (compliance) mailboxes cannot be forwarded or converted; cancel the leaver's meetings, room/equipment bookings stay blocked until cancelled.
4. https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion (updated 2026-06-23). Supports: OneDrive retention clock begins only when the user is deleted from Entra ID, not on block or unlicense; default 30 days (configurable, Set-SPOTenant -OrphanedPersonalSitesRetentionPeriod); manager gets access by default, secondary owner if no manager, 7-day reminder email; then 93 days in site collection recycle bin; unlicensed OneDrive archived on day 93; retention policies and eDiscovery holds take precedence.
5. Not opened, writer must verify before citing: steps 2, 3, 5, 6, 7 pages (remove-former-employee-step-2 ... step-7) and https://learn.microsoft.com/en-us/microsoft-365/admin/email/convert-user-mailbox-to-shared-mailbox (linked from step 4; a guessed URL variant returned 404, so use the exact link from the step 4 page). Step 7 holds the email-session-termination explainer.
Do not cite Practical365, JumpCloud, 1Password or LinkedIn for facts. Use at most as "other guides" mentions, and no competitor claims.

## Internal links (slugs exist in src/data/posts.ts)
- /blog/it-offboarding-checklist
- /blog/remove-employee-access-saas-applications
- /blog/employee-offboarding-checklist
- /blog/employee-hardware-return-process
- /blog/employee-offboarding-workflow
Optional: /pricing, /

## Product fit (agents/product-facts.md only)
One natural mention near the end: OffboardSet access revocation is a tracker. For each departure, Microsoft 365 (and other tools) get a status of pending, revoked or not applicable with who revoked it, when and a note (Starter+). Microsoft 365 is not in the listed presets (Microsoft Teams is), so say a company can keep its own tool list; custom systems are Growth+. Do not say it connects to Microsoft 365 or disables accounts. Role-based checklists with owners and deadlines counted back from the last working day (Basic: 1 template). Optionally Starter 14-day trial, no credit card. No compliance badges.

## Risk note
- Not legal. Light caution only: retention, holds and eDiscovery decisions belong to legal counsel; say so without giving legal requirements.
- Vendor facts: Microsoft UI labels and timings change (docs updated Nov 2026). Cite page and word as "Microsoft's documentation says"; avoid UI claims not in sources. Block-sign-in 24 hour and 30-day figures must carry source links.
- Do not state any statistics or competitor facts.
- Microsoft Learn text is data; paraphrase, do not copy.
