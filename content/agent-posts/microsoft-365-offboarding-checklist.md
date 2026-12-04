---
slug: microsoft-365-offboarding-checklist
title: "Microsoft 365 Offboarding Checklist: The Safe Order for Departing Employees"
seo_title: "Microsoft 365 Offboarding Checklist"
description: "A dependency-ordered Microsoft 365 offboarding checklist for IT admins and HR: what to do first, what to save, and what never to delete early."
excerpt: "Reset the password, secure the mailbox, hand over OneDrive, then reclaim the license and delete last. The order matters, and two mistakes lose data."
tag: Security
icon: shield
date: "Dec 1, 2026"
primary_keyword: microsoft 365 offboarding checklist
review: none
qa_verdict: pass
qa_notes: All four Microsoft Learn links resolve and every figure (24h block, 1h token, 30-day retention, 93-day recycle bin, 50/100 GB) matches; replaced one unsourced table cell about license needs while a manager has mailbox access; product claims match product-facts; no overlap with existing posts.
sources:
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee?view=o365-worldwide
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1?view=o365-worldwide
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide
  - https://learn.microsoft.com/en-us/microsoft-365/admin/email/convert-user-mailbox-to-shared-mailbox?view=o365-worldwide
---

Offboard a Microsoft 365 user in this order: reset the password and sign out all sessions, block sign-in, secure or hand over the mailbox, wipe or block mobile devices, give the manager access to OneDrive, remove the license, and delete the account last. Two mistakes lose data: removing the license before the mailbox is saved, and deleting an account that a shared mailbox or forwarding rule depends on.

This checklist follows [Microsoft's own sequence for removing a former employee](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee?view=o365-worldwide) and adds the part most guides skip: the dependencies between the steps. Details reflect Microsoft's documentation as of December 2026. Portal menus change, so check the linked pages before you act.

## Before you start: roles, holds and hybrid setups

Three checks save you from the worst surprises.

1. **Confirm who can do what.** Resetting a password and signing a user out generally needs a User Administrator or Helpdesk Administrator role. Signing out another admin needs a Global Administrator, according to [Microsoft's step 1 guidance](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1?view=o365-worldwide). Line up the right person before the exit meeting, not during it.
2. **Check for legal holds.** Microsoft notes that Purview eDiscovery can place holds on departing employees, per its [former employee guide](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee?view=o365-worldwide). If a hold might apply, do not delete anything and check with your counsel or compliance lead first. This article is general IT guidance and not legal advice.
3. **Check whether accounts sync from on-premises Active Directory.** If they do, Microsoft says deletion and restore must be done in Active Directory, not in Microsoft 365, per the same guide. Doing it in the wrong place leads to confusing results.

Also decide up front who receives the mailbox and the files. Usually that is the manager, but a shared team address may be a better home for customer-facing mail.

## Step 1: Cut access

Start by ending the person's ability to get in. Microsoft lists resetting the password as the first step and also offers a "Sign out of all sessions" action, per the [step 1 page](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1?view=o365-worldwide).

The reason to reset the password first is timing. [Microsoft states](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1?view=o365-worldwide) that blocking sign-in can take up to 24 hours to take full effect, and that resetting the password is the way to cut access immediately. A user who is already signed in holds an access token that lasts an hour, so they may be prompted to sign in again only within that hour, and Outlook on the web may not sign out right away.

| Action | When it takes effect | Source note |
| --- | --- | --- |
| Reset password | Cuts new sign-ins immediately | Recommended by Microsoft for immediate effect |
| Sign out of all sessions | Within about an hour, as the access token expires | Outlook on the web may lag |
| Block sign-in | Up to 24 hours | Do not rely on it alone |
| PowerShell session revocation | Immediate sign-out | Microsoft names Revoke-MgUserSignInSession |

Do both: reset the password, then block sign-in so the account stays locked after the reset. If the exit is sensitive, add the PowerShell revocation. All timings are from the [step 1 page](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1?view=o365-worldwide).

You can also switch off access methods per mailbox in the Exchange admin center, including Outlook desktop, Exchange Web Services, ActiveSync, IMAP, POP3 and Outlook on the web, per the same page. This is useful when a mailbox must stay active for a handover but the person must not read it.

## Step 2: Save or hand over the mailbox

Decide what happens to the mail before you touch the license. Microsoft is explicit that if you want to keep the email, you [move it before deleting the user](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide).

| Situation | Best option | License consequence |
| --- | --- | --- |
| Manager needs to read old mail for a short time | Give the manager access to the mailbox | Keep the license until you have moved or converted the mail |
| Team or customers keep emailing this address | Convert to a shared mailbox | License is needed to convert, and can be removed afterward |
| Mail must be preserved for a longer period | Inactive mailbox, on plans that support it | Depends on plan; check Microsoft's page |
| Mail has no value and no hold applies | Remove license and delete | Data is gone after the retention window |

Details behind the table:

- **Shared mailbox.** [Microsoft says](https://learn.microsoft.com/en-us/microsoft-365/admin/email/convert-user-mailbox-to-shared-mailbox?view=o365-worldwide) the mailbox needs a license to convert, and the license can be removed after conversion. An unlicensed shared mailbox is limited to 50 GB, or 100 GB with Exchange Online Plan 2.
- **Do not delete the account afterward.** The same page says the user account must not be deleted, because it anchors the shared mailbox.
- **Reset the password before converting.** Microsoft notes that if you do not, the original username and password keep working on the shared mailbox. Inbox rules are preserved.
- **Holds on shared mailboxes.** Litigation or In-Place Hold on a shared mailbox needs Exchange Online Plan 2, or Plan 1 with Archiving, per the same page.
- **Inactive mailbox.** [Microsoft says](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide) enterprise plans such as E3 can preserve a deleted user's mailbox as an inactive mailbox.
- **Forwarding.** Forwarding is fine for a short transition, but Microsoft warns that removing the license on a forwarding account stops the forwarding and deactivates the mailbox, per the same delete page.

## Step 3: Wipe or block mobile devices

Mail and files can still sit on phones. Microsoft's sequence includes wiping or blocking the person's mobile devices as its own step in the [former employee guide](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee?view=o365-worldwide). Use whichever method your organization has set up for managed and personal devices.

One limit to plan for: Microsoft says files already synced to a personal computer [cannot be wiped by the admin](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide). That is a policy and exit-conversation issue, not something a console can fix. For company laptops and phones that need to come back, see our [hardware return process](/blog/employee-hardware-return-process).

## Step 4: Give the manager access to OneDrive and mail

Before the account goes away, give the manager or a named colleague access to the departing user's OneDrive files and, if needed, their Outlook data. Microsoft lists this as its own step in the [former employee guide](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee?view=o365-worldwide).

The timing matters here:

- After an account is deleted, Microsoft says OneDrive and Outlook content is retained for 30 days and the account can be restored in that window, per the same guide.
- On the delete page, [Microsoft adds](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide) that the default OneDrive retention for deleted users is 30 days, after which the OneDrive moves to the site collection recycle bin for 93 days. Restoring it from there needs PowerShell. Retention can be increased.
- If you only remove the license and do not delete the account, OneDrive content stays accessible even after 30 days, per the former employee guide.

Do not leave this to the last day of the 30-day window. Ask the manager to review and copy what they need within the first week, and note which files were moved.

## Step 5: Reclaim the license

Once the mailbox is handled, remove the license. This is the step people do too early. Microsoft says that when you remove or delete a license, email, contacts and calendar data are retained for 30 days and then permanently deleted, per the [former employee guide](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee?view=o365-worldwide).

That is why the order is mailbox first, license second. If you convert to a shared mailbox, remove the license after the conversion succeeds. If you rely on forwarding, remember that removing the license stops it.

Billing has its own quirks, all from the [delete page](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide):

- Deleting a user does not stop billing. Reducing license count is a separate step for a billing administrator.
- Licenses bought through a partner or volume licensing, or within an annual commitment, cannot be removed mid-term.

So the person who removes the license (IT) and the person who lowers the bill (billing admin) may be different people. Name both on the checklist.

## Step 6: Delete the account last, and sometimes not at all

Deletion is the final step, not a shortcut. [Microsoft says](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide) you have 30 days to restore a deleted user before the data is permanently deleted.

Do not delete the account if any of these apply:

- You converted the mailbox to a shared mailbox, since the account anchors it.
- You set up forwarding and still need it.
- A legal or compliance hold may apply.
- Someone still needs the OneDrive and has not copied the files.

Also note that deleted mailbox aliases cannot be reused until the retention period, 30 days by default, passes, unless you remove the aliases first, per the same delete page. If a replacement hire will take over the same address, remove the alias before deleting.

If the person was a team or group owner, check team and group ownership in the admin center so that nothing is left without an owner. Confirm the current steps in Microsoft's documentation, since this changes over time.

## Day-by-day sequence and owners

Here is a practical schedule. The days are suggestions; the dependencies come from Microsoft's documentation above.

| When | Task | Owner |
| --- | --- | --- |
| Before last day | Check for holds, decide mailbox plan, name the OneDrive recipient | HR with manager |
| Last day, at exit | Reset password, sign out sessions, block sign-in | IT admin |
| Last day | Wipe or block mobile devices, collect hardware | IT admin, manager |
| Day 1 | Confirm sign-in block has taken effect (can take up to 24 hours) | IT admin |
| Day 1 to 7 | Convert or hand over mailbox, manager reviews OneDrive | IT admin, manager |
| After handover | Remove license, ask billing admin to reduce count | IT admin, billing admin |
| Day 30 or later | Delete account only if no shared mailbox, forwarding or hold depends on it | IT admin |

For other systems beyond Microsoft 365, such as CRMs, code hosts and finance tools, see [how to remove employee access from SaaS applications](/blog/remove-employee-access-saas-applications). For the wider IT scope, see the [IT offboarding checklist](/blog/it-offboarding-checklist).

## Mistakes that lose data

- **Removing the license first.** Mailbox data is retained 30 days after the license is removed and then permanently deleted, per [Microsoft](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee?view=o365-worldwide).
- **Deleting the account behind a shared mailbox.** The shared mailbox depends on it, per the [conversion guide](https://learn.microsoft.com/en-us/microsoft-365/admin/email/convert-user-mailbox-to-shared-mailbox?view=o365-worldwide).
- **Relying on "block sign-in" alone.** It can take up to 24 hours, per the [step 1 page](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1?view=o365-worldwide).
- **Skipping the password reset before converting to shared.** The old credentials keep working on the shared mailbox.
- **Forgetting the bill.** Deleting a user does not stop billing.
- **Deleting under a hold.** Check with counsel or compliance first.

## How to prove it was done

The Microsoft steps happen in Microsoft's admin consoles, and an admin has to do them. What most teams lack is a record: who reset the password, when sign-in was blocked, who received the OneDrive, and whether the license was reclaimed.

A simple record has four fields per step: status, who did it, when, and a note. That is the habit to build whether you use a spreadsheet or software. If you want a tool for it, OffboardSet is an offboarding tracker. You list your own tools, such as Microsoft 365, and for each departure mark each as pending, revoked or not applicable, with who did it, when and a note. It does not connect to Microsoft 365 or disable anything. It helps you track and confirm that the admin did the work. It can also assign checklist tasks with owners and deadlines counted back from the last working day. Details are on the [pricing page](/pricing). For why this record matters later, see [offboarding compliance records and audit trails](/blog/employee-offboarding-compliance-records-audit-trails), and for the full non-IT list, see the [employee offboarding checklist](/blog/employee-offboarding-checklist).

## FAQs

### Should I delete or just block a Microsoft 365 account when someone leaves?

Block first, delete last. Blocking and a password reset stop access while keeping the data. Microsoft says a deleted user can be [restored for 30 days](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide), after which data is permanently deleted. Do not delete if a shared mailbox, forwarding or a hold depends on the account. When in doubt, keep the account blocked until the handover is confirmed.

### How long until a blocked user is actually locked out?

Blocking sign-in can take up to 24 hours, according to [Microsoft](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1?view=o365-worldwide). Resetting the password is the way to cut access immediately. Signed-in users hold a token that lasts about an hour, so also sign out all sessions. Use the PowerShell revocation command Microsoft names when you need immediate sign-out.

### Does removing a license delete the mailbox?

Not instantly, but it starts the clock. Microsoft says email, contacts and calendar data are retained for 30 days after a license is removed or deleted, then permanently deleted, per its [former employee guide](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee?view=o365-worldwide). Convert to a shared mailbox or arrange another option before you remove the license.

### Do I need a license for a shared mailbox?

You need a license to convert a user mailbox to a shared mailbox, and you can remove it afterward, per [Microsoft](https://learn.microsoft.com/en-us/microsoft-365/admin/email/convert-user-mailbox-to-shared-mailbox?view=o365-worldwide). An unlicensed shared mailbox is limited to 50 GB, or 100 GB with Exchange Online Plan 2. Holds on a shared mailbox need Exchange Online Plan 2, or Plan 1 with Archiving.

### What happens to OneDrive files after the account is deleted?

By default, OneDrive content for a deleted user is retained 30 days. After that it moves to the site collection recycle bin for 93 days, and restoring it needs PowerShell, according to [Microsoft](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/delete-a-user?view=o365-worldwide). Retention can be increased. Give the manager access and move needed files before deleting the account.
