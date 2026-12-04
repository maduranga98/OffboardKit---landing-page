# Brief: google-workspace-offboarding-checklist (backlog b02)

Date: 2026-11-30. review: none (not a legal topic, but contains data-loss warnings; fact-check every step against the Google pages below).

## Keywords
- Primary: google workspace offboarding checklist
- Variants: offboard employee google workspace; suspend vs delete user google workspace; transfer google drive ownership when employee leaves; google workspace archived user

## Triage of the three candidates (my judgment, no volume data)
- b02 Google Workspace: PICK. Concrete admin-task intent (an IT admin mid-task), clear official docs, real irreversible-data-loss decision. Moderate effort.
- b03 Microsoft 365: close second, same intent and similar effort. Write next. Microsoft's own docs are strong and an obvious competitor for the query.
- b01 email templates: broad HR intent, probably the most crowded SERP (HR vendors, template sites), no official sources to anchor, and information gain is hard (templates are commodity). Cheapest to write but weakest differentiation. Park behind b02/b03.
- Overlap: nothing in `src/data/posts.ts` targets Google Workspace or Microsoft 365 by name. `it-offboarding-checklist` has one generic "Identity Provider and SSO Checklist" section (Google Workspace, Okta, Entra ID, a few bullets) and the hand-written FAQ in content.ts has one line on Google Workspace. That is a different intent (generic IT list vs Google admin-console runbook). Link to it, do not duplicate it. `remove-employee-access-saas-applications` is app-agnostic.

## Intent
How-to / checklist for an IT admin or HR-ops person who owns the Google admin console. They want the ordered steps and the "what do I lose if I click Delete" answer.

## Who ranks and what they miss (from search snippets only; the writer should open the top 3 before drafting)
- Google's own help page (delete or remove a user): accurate but reference-style, not a sequence, and not framed around a real offboarding day.
- Vendor and IT-service blogs (ITGenius, SuiteBriar, 1Password SaaS Manager guide): generic step lists, mostly "suspend, transfer, delete", little about the exceptions.
- GitLab public runbook (handbook.gitlab.com ... google-workspace/deprovisioning): a real worked example (suspend, move to a separate OU, revoke OAuth tokens and app passwords, transfer to manager, archive after 90 days). Cite as one company's example, not as a recommendation.
- Missed by most (to verify): litigation-hold block, failed transfers stopping deletion, the Archived User option, billing behavior by plan, 20-day windows, calendar and group edge cases, super admin vs other admin differences.

## Information gain
1. A decision table: Suspend vs Archive vs Delete (what happens to data, access, license, reversibility, when to use).
2. A "what gets deleted vs what survives" table per data type (Gmail, owned Drive files, shared drive files, files owned by others, primary and secondary calendars, groups, Sites).
3. A day-by-day sequence: before last day, last day, day 1-20, day 20+.
4. Edge cases with the exact Google behavior: litigation hold (up to 48 hours to lift), failed transfer halts deletion, super admin vs other admin, 20-day email address reuse, Annual plan billing not reduced by deletion.
5. Honest boundary: which steps are in the Admin console and which belong to a person (e.g. users own brand accounts, Play developer apps).

## Proposed outline
Answer-first paragraph (30-80 words): suspend first, transfer data, then archive or delete; delete only after transfer is confirmed because untransferred data is deleted and unrecoverable after 20 days.
- ## Suspend, archive or delete: which one to use. Decision table.
- ## Before the last day. Inventory owned Drive files, calendars, groups, shared drives, admin roles; check for Vault litigation hold; pick the data owner (usually the manager).
- ## Last day: cut access. Suspend the user; reset sign-in and revoke tokens (verify exact current Admin console wording in the help pages before writing; GitLab runbook lists OAuth tokens and app passwords); remove from groups.
- ## Transfer Drive and Calendar ownership. Steps, permissions required (Data Transfer privilege), 36-hour transfer limit, no transfers to external accounts, transfer does not change who has access. Suspend the owner first.
- ## Email: forwarding, delegation or keeping the address. Verify the Gmail options on Google's pages (not yet opened). Address reassignment to another managed user within 20 days (may take up to 24 hours).
- ## What deletion removes and what it leaves. Table.
- ## Edge cases. Litigation hold, failed transfer, non-super admins, group calendars, brand accounts and Play apps, annual vs flexible billing.
- ## Day 1 to day 30 timeline. Short table.
- ## Tracking it so nothing is missed. Product fit, see below.
- ## FAQs (last): Should I suspend or delete? Can I recover a deleted user? How long until the email address can be reused? What happens to Drive files the user owned? Can I transfer data of a user on litigation hold? Does deleting a user save license cost?

## Sources (writer must re-open each and re-confirm before citing)
Confirmed by me this run:
1. Google, Delete or remove a user from your organization: https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization (old URL https://support.google.com/a/answer/33314 301-redirects here; cite the new one). Supports: untransferred data is deleted; deleted user's data is unrecoverable; Drive files and calendars kept 20 days, restore within 20 days; shared drive files and files owned by others are not deleted (others' files move to owners' My Drive after 20 days); address reassignable to another managed user within 20 days (up to 24 hours), 30 days wait for unmanaged personal account; can't transfer or delete a user on litigation hold, Vault admin must lift it (up to 48 hours); super admin can transfer some data during deletion, other admins must transfer first; failed transfer stops deletion; suspend blocks access, archive keeps data with Archived User license; Annual/Fixed-Term plan deleting a user doesn't reduce billing; page advises against deleting to block access or save licenses.
2. Microsoft is not needed for this post.
Seen in search results but NOT opened yet (writer must open and confirm; if unconfirmed, drop the claim):
3. https://knowledge.workspace.google.com/admin/drive/transfer-drive-files-to-a-new-owner-as-an-admin : 36-hour transfer limit, Data Transfer privilege, no external-user transfers, suspend owner first, transfers do not change access.
4. https://knowledge.workspace.google.com/admin/getting-started/options-to-preserve-former-employee-data : options (transfer, Takeout, archive, Vault).
5. https://knowledge.workspace.google.com/admin/getting-started/transfer-data-between-google-workspace-accounts : which data types transfer.
6. Optional worked example: https://handbook.gitlab.com/handbook/security/corporate/automation/google-workspace/deprovisioning (label as one company's process).
Note: my attempt at the "suspend a user" help page URL (guessed) returned 404. Find the real suspend page via Google search and confirm what suspend does to sign-in, email and billing. Google's delete page says it does not cover billing for suspended users, so do not claim suspended users are free or billed unless a page says so. One search result said a group-calendar deletion behavior was due to change in early 2026; confirm current behavior or omit.

## Internal links (slugs exist in src/data/posts.ts)
- /blog/it-offboarding-checklist (parent checklist; this post is the Google-specific deep dive)
- /blog/remove-employee-access-saas-applications
- /blog/employee-offboarding-checklist
- /blog/employee-offboarding-compliance-records-audit-trails (audit trail of who suspended/transferred what)
- /blog/employee-offboarding-workflow (optional)

## Product fit (only from agents/product-facts.md)
One short, natural mention near the end. OffboardSet tracks access revocation per tool: Google Drive is a preset in the tool list (Starter+); each tool gets a status of pending, revoked or not applicable, with who did it, when and a note, plus tasks with owners and deadlines counted back from the last working day. Use the words "track and confirm". Do NOT say OffboardSet connects to Google Workspace, suspends accounts, transfers Drive files or automates anything in Google. Do not claim a "Google Workspace" preset: only "Google Drive" and "Google Meet" are named presets. Pricing or plan limits only if relevant, link /pricing. Sign-up link allowed.

## Risk note
- Not legal, but the litigation hold and retention points touch legal territory: state facts only as Google documents them, add "check with counsel for retention duties", and do not state legal retention periods.
- Admin console menu paths change often; describe the action and cite the help page rather than inventing exact click paths.
- No competitor claims needed. No statistics needed; if any are used they need a source.
- Credit the brand only; no personal names.

## What could make this pick wrong
- Microsoft 365 may be the stronger audience at 50-500 person companies; I have no data on the audience split. Check `agents/state/gsc/latest.json` for any Google vs Microsoft query hints.
- The Google help page is itself a strong ranking result, and big IT vendors cover this topic; the win depends on the decision table and edge-case content actually being better.
- If a later check of the unopened pages contradicts a detail (36-hour limit, billing), the post loses some edge; shrink scope rather than guess.
- If email templates (b01) have lower competition than I assume, it could be cheaper to win. I did not research b01's SERP.
