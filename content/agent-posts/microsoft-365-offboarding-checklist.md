---
slug: microsoft-365-offboarding-checklist
title: "Microsoft 365 Offboarding Checklist: Steps in the Right Order"
seo_title: "Microsoft 365 Offboarding Checklist"
description: "A Microsoft 365 offboarding checklist in the right order, with owners, a timeline and the traps that cause lost mail, files and forwarding."
excerpt: "Block, preserve, hand over, unlicense, then delete. A Microsoft 365 offboarding checklist with owners, a timeline and the order-of-operations traps."
tag: Security
icon: shield
date: "Dec 2, 2026"
primary_keyword: microsoft 365 offboarding checklist
review: none
qa_verdict: pass
qa_notes: All 9 sources opened live; 24-hour block, 30-day OneDrive, 93-day recycle bin, 7-day reminder, 30-minute, 60-minute and 3-hour session timings confirmed. Fixed an uncited legal-counsel claim on step 2, removed an unsupported rationale and "work profile" claim in step 3, clarified a confusing timeline row, softened a license-cost claim, and added the Starter+ scope to the tracker claim.
sources:
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-2
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-3
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-4
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-5
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-6
  - https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-7
  - https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion
---

Secure the account first: reset the password, sign out of all sessions, then block sign-in. Next preserve the mailbox and OneDrive for whoever takes over, wipe mobile devices, and remove the license. Delete the account last, and only if you are not using mail forwarding or a shared mailbox, because both need the account to stay. Order matters because early deletion loses data.

This guide follows the sequence in [Microsoft's former-employee guidance](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee), then adds what that guidance leaves out: who owns each step, a timeline, and a table showing what blocking, unlicensing and deleting each do and do not do. Microsoft changes admin center labels and timings from time to time, so check the linked pages if a screen looks different from what is described here.

## Before the last day: what to prepare

Most Microsoft 365 offboarding mistakes are made in a hurry on the last afternoon. Do this groundwork while the person is still working.

- **Name who takes over.** Decide who needs the mailbox, who needs the OneDrive files, and whether the address should forward or become a shared mailbox. This is a manager and HR decision, not an IT guess.
- **Set up the OneDrive handover path.** Microsoft's retention guidance says that when a user is deleted, their manager gets access to the OneDrive by default, with a secondary owner used if there is no manager, and a reminder email goes out [seven days before the access window ends](https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion). A missing manager record means the notice goes nowhere useful, so confirm both fields are filled in.
- **Check for holds.** If the person is under a litigation hold, in-place hold or eDiscovery matter, ask legal counsel before touching the mailbox. Microsoft's [step 6 page](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-6) says all holds must be removed before a license is removed, and whether to release one is not an IT call.
- **List meetings, rooms and shared resources.** Meetings the person organized, and room or equipment bookings tied to them, need cleaning up later.
- **Check the role of the person doing the work.** Microsoft's step pages name roles such as User Administrator, Helpdesk Administrator and License Administrator for different tasks. Make sure the right admin is available on the day.
- **Agree the exit time.** If the exit is sensitive, the password reset and block should happen at the moment the conversation ends, not hours later.

## Block, delete or unlicense: what each action does

Admins often treat these three as interchangeable. They are not. The table below summarizes what Microsoft's documentation says about each.

| Action | What it does | What it does not do |
| --- | --- | --- |
| Reset password and sign out of all sessions | Ends active sessions and forces a new sign-in | [Does not take effect instantly everywhere](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1); access tokens can outlast the reset for about an hour |
| Block sign-in | Stops the user signing in; keeps the account, mailbox and files | [Can take up to 24 hours](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1) to apply everywhere; does not start any retention clock |
| Remove the license | Starts a 30-day hold on the user's data, then content other than SharePoint documents is [permanently deleted](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-6) | Does not delete the account; OneDrive stays [accessible if the account is kept](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-5) |
| Delete the account | Makes the account inactive for [about 30 days](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-7), after which it is permanently deleted; starts the OneDrive retention clock | Breaks mail forwarding and shared mailboxes that depend on the account |

Two points in that table catch people out. First, the OneDrive retention clock starts only when the user is deleted from Entra ID, and [blocking or unlicensing does not start it](https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion). Second, Microsoft's step 6 page says that [removing a license starts a 30-day clock on mailbox content](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-6), so unlicensing is not a harmless "park it for later" move. If you want to keep mail, save it or convert it before you unlicense.

## The checklist in order

Use this as the working list. The owner column is a suggestion; adjust it to your company.

| Step | Task | Suggested owner |
| --- | --- | --- |
| 1 | Reset password, sign out of all sessions, block sign-in | IT admin |
| 2 | Save mailbox contents, check holds | IT admin, with legal if a hold applies |
| 3 | Wipe and block mobile devices | IT admin |
| 4 | Forward email or convert to a shared mailbox | IT admin, manager decides |
| 5 | Hand over OneDrive and Outlook data | Manager, IT admin |
| 6 | Remove the license | IT admin |
| 7 | Delete the account, last | IT admin |

### Step 1: Reset password, sign out all sessions, block sign-in

Do these three in order. Microsoft's step 1 page says to reset the password, then select [sign out of all sessions](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1), and then block sign-in. The reason for the order is timing. Blocking sign-in can take up to 24 hours to apply, and access tokens can keep working for around an hour, so a block alone leaves a gap. Outlook on the web may also keep working until the user refreshes or switches tiles.

For a faster cutoff, Microsoft's page points to the Revoke-MgUserSignInSession PowerShell command for immediate sign-out. It also describes toggles in the Exchange admin center for Outlook desktop, EWS, ActiveSync, IMAP, POP3 and Outlook on the web, which let you shut individual mail protocols off. Microsoft's step 7 page adds expected delays: [within about 30 minutes](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-7) when you terminate a mail session in the Exchange admin center or PowerShell, about 60 minutes in the Entra admin center, and three hours or more for changes made on-premises.

### Step 2: Save mailbox contents and check holds

Microsoft describes two ways to keep a mailbox. One is to place a litigation or in-place hold before the account is deleted, which suits companies with litigation risk and a technically strong IT team. The other is to add the mailbox to desktop Outlook and [export it to a .pst file](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-2). If a hold exists, it affects every later step: Microsoft's step 6 page says you must [remove all holds before removing a license](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-6). Whether a hold should be placed or released is a question for legal counsel.

### Step 3: Wipe and block the mobile device

If the person had a business phone, use the Exchange admin center to wipe and block the device. Microsoft's step 3 page describes choosing an option such as [Account Only Remote Wipe Device](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-3), then selecting Block access. If you manage devices with Basic Mobility and Security, the same page points to a separate wipe path.

### Step 4: Forward email or convert to a shared mailbox

Pick one, based on what the team needs.

- **Forwarding** sends only new mail to the person taking over. Old mail stays in the original mailbox.
- **Shared mailbox** keeps old mail and the calendar available to several people. Microsoft says it needs [no license while it is under 50 GB](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-4), and a license above that.

Either way, Microsoft is explicit: [do not delete the account](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-4), because it anchors the forwarding or shared mailbox. Inactive mailboxes kept for compliance reasons cannot be forwarded or converted. Also cancel the leaver's meetings now. Room and equipment bookings stay blocked until the meetings that hold them are canceled.

### Step 5: Hand over OneDrive and Outlook data

If you remove the license but keep the account, [you can give yourself access to the OneDrive](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-5). If you delete the account, you have 30 days by default to get at the files, and if the account is not restored in that time the content is deleted. Microsoft's step 5 page walks through creating a link to the files in the admin center, then downloading, moving or copying them to the new owner's OneDrive or a shared library. One gotcha it notes: when you move or copy documents with version history, only the latest version comes across.

You can also add the new owner as a site collection administrator of the former employee's OneDrive. Remove your own admin access when you no longer need it.

The retention window is configurable. Microsoft's SharePoint documentation says the default of 30 days can be changed with the `Set-SPOTenant -OrphanedPersonalSitesRetentionPeriod` setting, and that [after the window the files move to the site collection recycle bin for 93 days](https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion). Retention policies and eDiscovery holds take precedence over those defaults.

### Step 6: Remove the license

Only after the mailbox and files are safe, clear the license on the user's Licenses and Apps tab. Microsoft's step 6 page adds two side effects worth knowing. If your company uses Teams phone numbers through PSTN, [removing the license releases the number](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-6), and anyone in a call queue should be removed from that queue. You can also reduce the subscription quantity under billing if you are not hiring a replacement yet.

### Step 7: Delete the account, last

Delete only when you have saved what you need and are not relying on forwarding or a shared mailbox. Microsoft says the account stays [inactive for about 30 days](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-7) and can be restored in that period. Make a note of the restore deadline on the offboarding record, because nobody will remember it.

## A timeline you can copy

Microsoft's guidance is a sequence, not a schedule. This timeline is our suggested way to turn it into dates. The 30-day and 93-day figures come from the sources above; the other timings are suggestions.

| When | Task | Owner |
| --- | --- | --- |
| Before the last day | Confirm manager and secondary OneDrive owner, check holds, decide forwarding or shared mailbox | HR, manager, IT |
| Last day, at exit | Reset password, sign out all sessions, block sign-in, wipe mobile | IT |
| Last day, same day | Collect laptop and other [hardware](/blog/employee-hardware-return-process) | IT, manager |
| Day 1 | Confirm sign-in is blocked everywhere, set forwarding or convert to shared mailbox, cancel meetings | IT |
| Within the first week | Move OneDrive files to the new owner, export mail if needed | Manager, IT |
| After handover is confirmed | Verify nothing else is needed, remove the license, then delete the account if you are not using forwarding or a shared mailbox | IT |
| After deletion | Watch the 30-day restore window and the OneDrive recycle bin period | IT |

## Hybrid environments (on-premises Active Directory)

If your accounts sync from a local Active Directory, the rules change at deletion. Microsoft says you must [delete and restore those accounts in local Active Directory](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-7), not in the Microsoft 365 admin center. The same page warns that a change made only in the cloud can be overwritten by Microsoft Entra Connect, so when speed matters, make the change in both places.

## What a Microsoft 365 checklist does not cover

Microsoft 365 is one set of accounts. The same person probably also has logins in a chat tool, a code host, a CRM, a finance app and a password manager, plus a laptop, badge and phone. None of that is handled by the steps above.

- For the broader technical list, use the [IT offboarding checklist](/blog/it-offboarding-checklist).
- For the app-by-app sweep, see [how to remove employee access to SaaS applications](/blog/remove-employee-access-saas-applications).
- For the full HR side, start from the [employee offboarding checklist](/blog/employee-offboarding-checklist) and the [offboarding workflow](/blog/employee-offboarding-workflow).

## Tracking each step to completion

A checklist only helps if you can prove it was finished. In practice the failure is rarely that nobody knew the steps. It is that step 4 was done, step 6 was done early, and nobody wrote down which.

OffboardSet is employee offboarding software built for the exit process, and it works alongside your HRIS. Its access revocation feature (Starter plan and above) is a tracker, not automation. Each company keeps its own list of tools, and for every departure each tool gets a status of pending, revoked or not applicable, with who revoked it, when, and a note. Microsoft 365 is not one of the listed presets, but a company can keep its own tool list, and custom systems can be added on the Growth plan and above. OffboardSet does not connect to Microsoft 365 or disable accounts for you, so your admin still does the work in the Microsoft admin centers. It records that it was done. Role-based checklists carry owners and deadlines counted back from the last working day. See [pricing](/pricing) for plans, including a 14-day free trial on Starter and Growth with no credit card.

## FAQs

### Should I delete or just block a departing user?

Block first for every departure, because it stops sign-in without losing anything. Delete only after you have saved the mailbox and files and confirmed you are not using forwarding or a shared mailbox, since both need the account to exist, according to [Microsoft](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-7). A blocked account keeps its license until you remove it, so block immediately and delete once the handover is complete.

### How long does blocking sign-in take?

Microsoft's step 1 page says [blocking sign-in can take up to 24 hours](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-1) to apply everywhere. That is why it advises resetting the password and signing the user out of all sessions first. For an immediate sign-out, it points to the Revoke-MgUserSignInSession PowerShell command. Access tokens can also keep working for about an hour after a reset, so plan for a short gap.

### What happens to OneDrive when I delete a user?

By default the files are kept for 30 days, and the manager gets access, or a secondary owner if there is no manager, according to [Microsoft's SharePoint retention guidance](https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion). The retention clock starts when the user is deleted from Entra ID, not when you block or unlicense them. After that, files sit in the site collection recycle bin for 93 days. Holds and retention policies take precedence.

### Do I need a license for a shared mailbox?

Not while the mailbox is under 50 GB. Microsoft says a [shared mailbox smaller than 50 GB needs no license](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-4), and a larger one does. Keep the original account in place, because deleting it removes the anchor for the shared mailbox. Inactive mailboxes held for compliance reasons cannot be converted to shared mailboxes at all.

### Can I restore a deleted user?

Yes, within the window. Microsoft says a deleted account stays [inactive for about 30 days](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee-step-7) before permanent deletion, and a OneDrive is lost if the account is not restored in its retention period. If your accounts sync from on-premises Active Directory, you restore them there, not in the Microsoft 365 admin center. This article is general IT guidance, not legal advice on retention duties.
