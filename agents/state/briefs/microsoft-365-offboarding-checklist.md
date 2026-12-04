# Brief: microsoft-365-offboarding-checklist (backlog b03)

Date: 2026-12-01. Review level: none (not legal). Type: how-to / checklist.

## Keywords
- Primary: microsoft 365 offboarding checklist
- Variants: office 365 offboarding checklist; offboard employee microsoft 365; microsoft 365 user offboarding steps; convert mailbox to shared mailbox when employee leaves; remove former employee microsoft 365

## Overlap check
- No existing post in `src/data/posts.ts` or `content/agent-posts/` (empty) targets Microsoft 365. Generic neighbours: `it-offboarding-checklist`, `remove-employee-access-saas-applications`. Those are tool-agnostic, so this post is a distinct intent (vendor-specific how-to). Link to them rather than repeat them.
- GSC (28 days to 2026-11-29): zero queries for Microsoft 365, Google Workspace or email templates. Nearest demand signals are "it offboarding checklist", "it offboarding", "how do i offboard an employee and revoke access to all cloud apps at once" (all low volume, our pages rank 7-70). No GSC evidence for any of the three candidates, so the choice rests on judgment.

## Why this one wins (judgment, no volume data)
- b01 (email templates): saturated by HR-vendor and template-site pages (Hunter, Xoxoday, Nectar, Adaface, Employment Hero). Low effort but low information gain and weak buyer intent (reader wants copy, not software).
- b02 (Google Workspace): good fit but mirrors b03; do it next. I did not verify Google's help pages this run.
- b03 (Microsoft 365): readers are IT admins and HR/IT at 50-500 person firms, the exact buyer. Top results are vendor blogs (JumpCloud, Spin.AI, Zluri, TechTarget, smikar) that mostly paraphrase Microsoft and several give an order that is wrong or risky. Microsoft's own docs are open and verified below, so facts are citable. Strong trap content gives real information gain.

## Intent and what ranks
- Dominant intent: step-by-step checklist with an order of operations. Winning format: numbered sequence plus a decision table.
- Competitors tend to: list steps without the dependencies between them; say "remove license" without warning about the 30-day mailbox deletion; skip the sign-in token and 24-hour block delay; skip the forwarding/shared-mailbox blocks on deletion; push their own automation.
- (Competitor content summarized from search snippets only; not copied. Re-open before citing any competitor, which the post should not need to do.)

## Information-gain angle
1. A dependency-ordered sequence with the "do not do X before Y" reasons (license vs mailbox, delete vs shared mailbox/forwarding).
2. A decision table: what to do with the mailbox (forward / shared / inactive mailbox / delete) by situation, with the license consequence of each.
3. A timing table: what takes effect immediately vs up to 1 hour vs up to 24 hours vs 30 days vs 93 days.
4. A "who owns it" column (HR, manager, IT admin, billing admin) and a day-0 / day-1 / day-30 sequence.
5. A closing "proof" step: record who did what and when, tying to the tracking approach (see product fit).

## Outline (H2s)
Start with a 30-80 word direct answer: block access in this order (reset password and sign out sessions, block sign-in, secure mail and devices, hand over mailbox and OneDrive, then license, then delete last), and the two mistakes that lose data.
1. Before you start: roles, legal hold check, hybrid Active Directory caveat
2. Step 1: Cut access (reset password, sign out all sessions, block sign-in) with timing table
3. Step 2: Save or hand over the mailbox (forward, shared mailbox, inactive mailbox) with decision table
4. Step 3: Wipe or block mobile devices
5. Step 4: OneDrive and SharePoint access for the manager
6. Step 5: Reclaim the license (and why not before step 2)
7. Step 6: Delete the account last (and when not to)
8. Day-by-day sequence and owners (table)
9. Mistakes that lose data (short list)
10. How to prove it was done (tracking record; product fit)
11. FAQs (last)

## FAQs (candidate questions)
- Should I delete or just block a Microsoft 365 account when someone leaves?
- How long until a blocked user is actually locked out?
- Does removing a license delete the mailbox?
- Do I need a license for a shared mailbox?
- What happens to OneDrive files after the account is deleted?
- Can I restore a deleted user, and for how long?
- What about Teams ownership? (answer cautiously, see "do not claim")

## Sources (all opened and read on 2026-12-01)
1. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee?view=o365-worldwide
   - Seven-step Microsoft sequence: prevent sign-in, save mailbox, wipe/block mobile device, forward or convert to shared mailbox, give access to OneDrive/Outlook, remove license, delete account.
   - After account deletion, OneDrive and Outlook content retained 30 days and the account can be restored in that window.
   - Removing/deleting a license: email, contacts and calendar retained 30 days then deleted permanently. Removing a license without deleting the account leaves OneDrive content accessible even after 30 days.
   - Synced from on-prem Active Directory: delete and restore must be done in Active Directory, not Microsoft 365. Purview eDiscovery can apply legal holds to departing employees.
2. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1?view=o365-worldwide
   - First step is to reset the password; also "Sign out of all sessions". User is prompted to sign in again within an hour (access token lasts an hour); Outlook on the web may not sign out immediately.
   - "Block sign-in" can take up to 24 hours; resetting password is the way to cut access immediately. Revoke-MgUserSignInSession for immediate PowerShell sign-out.
   - Roles: User Administrator or Helpdesk Administrator; signing out other admins needs Global Administrator. Exchange admin center can switch off Outlook desktop, EWS, ActiveSync, IMAP, POP3 and Outlook on the web per mailbox.
3. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide
   - 30 days to restore a deleted user before data is permanently deleted. Keep email: move it BEFORE deleting.
   - OneDrive default retention for deleted users is 30 days; after that the OneDrive goes to the site collection recycle bin for 93 days (restore needs PowerShell). Retention can be increased.
   - Enterprise plans (e.g. E3) can preserve a deleted user's mailbox as an inactive mailbox.
   - Do not delete the account if converted to shared mailbox or forwarding is set; removing the license on a forwarding account stops forwarding and deactivates the mailbox. Deleting a user does not stop billing; license reduction is a separate billing-admin step; licenses bought via a partner or volume licensing, or within an annual commitment, cannot be removed mid-term.
   - Deleted mailbox aliases: cannot reuse addresses until the retention period (default 30 days) passes unless aliases are removed first.
   - Files already synced to a personal computer cannot be wiped by the admin.
4. https://learn.microsoft.com/en-us/microsoft-365/admin/email/convert-user-mailbox-to-shared-mailbox?view=o365-worldwide
   - Mailbox needs a license to convert; license can be removed after conversion. Unlicensed shared mailbox limit 50 GB; 100 GB with Exchange Online Plan 2.
   - The user account must not be deleted (it anchors the shared mailbox).
   - If the password is not reset, the original username and password keep working on the shared mailbox after conversion. Inbox rules preserved. Litigation/In-Place Hold on a shared mailbox needs Exchange Online Plan 2 (or Plan 1 plus Archiving).

Sources 1-4 are all Microsoft Learn pages and cover every factual claim. Verify retention numbers again at write time; the pages were updated Nov 2026.

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/it-offboarding-checklist` (broader IT scope)
- `/blog/remove-employee-access-saas-applications` (other apps beyond Microsoft 365)
- `/blog/employee-offboarding-checklist` (full checklist)
- `/blog/employee-hardware-return-process` (devices, step 3)
- `/blog/employee-offboarding-compliance-records-audit-trails` (proof step)
- Optionally `/blog/offboarding-remote-employees`

## Product fit (only from `agents/product-facts.md`)
- One or two natural mentions, never in the opening. Fit: the "prove it was done" section. OffboardSet is a tracker: each company lists its tools (Microsoft Teams is a preset; there is no "Microsoft 365" preset in the facts, so say "your own list of tools"), and each tool gets pending / revoked / not applicable with who, when and a note, plus overdue alerts and an audit trail (Starter+). Say "track and confirm".
- Also fits: role-based checklist templates with owners and deadlines counted back from the last working day.
- Link `/pricing` or sign-up https://app.offboardset.com/signup at most once. Be clear Microsoft 365 steps are done by the admin in Microsoft's consoles.

## Do not claim
- That OffboardSet connects to, disables, or automatically revokes Microsoft 365, Entra ID or any app. No "10 integrations", no deprovisioning.
- Any security or compliance badge (SOC 2, GDPR, HIPAA), uptime SLA, customers, results, competitor prices.
- Any statistic (cost of a breach, share of ex-employees with access, etc.) without a linked source. Do not use any from competitor blogs.
- Anything about Teams team ownership for standard teams as documented fact: I found only Microsoft Q&A community threads, and an official page about shared channels only (https://learn.microsoft.com/en-us/microsoftteams/shared-channels). If included, keep it to "check team and group ownership in the admin center" without procedure detail or cite an official page found later. Don't state it as Microsoft guidance.
- Exact portal menu labels beyond those quoted in the sources above; Microsoft changes the UI. Say "as of December 2026".
- That "block sign-in" is immediate. Docs say up to 24 hours.
- Do not tell readers to delete accounts for legal-hold situations; point to Microsoft's Purview/inactive mailbox docs and "check with your counsel". No legal advice is given, so `review: none` is fine, but avoid retention-law claims.

## Risks
- Legal: low. Avoid statements about legal retention periods.
- Facts rot: Microsoft retention windows and portal names change; add "as of" date and link sources.
- Competitor facts: none needed. Do not cite JumpCloud, Zluri, Spin.AI etc. for claims.
- Writer must run `npm run agents:check`; keep within weekly cap.

## Next in queue
b02 Google Workspace checklist (same structure). Needs its own primary-source pass on support.google.com (suspend vs delete, Data Transfer tool, license billing) before writing.
