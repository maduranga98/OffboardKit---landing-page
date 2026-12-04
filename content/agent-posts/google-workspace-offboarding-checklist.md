---
slug: google-workspace-offboarding-checklist
title: "Google Workspace Offboarding Checklist: Suspend, Transfer, Delete"
seo_title: "Google Workspace Offboarding Checklist"
description: "A step-by-step Google Workspace offboarding checklist for admins: suspend, transfer Drive and Calendar, then archive or delete without losing data."
excerpt: "Suspend first, transfer data, then archive or delete. A Google Workspace admin runbook with decision tables and the edge cases that cause data loss."
tag: Checklist
icon: key
date: "Nov 30, 2026"
primary_keyword: google workspace offboarding checklist
review: none
qa_verdict: pass
qa_notes: Re-checked all six Google pages. 36-hour limit, Drive & Docs privilege, 20-day windows, 48-hour hold lift and suspend billing confirmed. Removed unsupported claims (Sites/Classroom, rename-before-restore, Flexible proration, Google recommendations on deleting/Archived User, archive reversibility and sign-in). Qualified suspend reversibility (admin suspensions only). Product claims match product-facts.md.
sources:
  - https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization
  - https://knowledge.workspace.google.com/admin/users/suspend-a-user-temporarily
  - https://knowledge.workspace.google.com/admin/users/restore-a-suspended-user
  - https://knowledge.workspace.google.com/admin/drive/transfer-drive-files-to-a-new-owner-as-an-admin
  - https://knowledge.workspace.google.com/admin/getting-started/options-to-preserve-former-employee-data
  - https://knowledge.workspace.google.com/admin/getting-started/transfer-data-between-google-workspace-accounts
---

To offboard a Google Workspace user, suspend the account on the last day, transfer the data you need to a colleague, then archive or delete the account. Delete only after the transfer is confirmed. Per [Google's delete guidance](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization), data you do not transfer is deleted, and the account can only be restored within 20 days.

This guide is written for the person who owns the Google Admin console. It is a general operations guide, not legal advice. Menu paths change often, so each step names the action and links to the Google page that describes it.

## Suspend, archive or delete: which one to use

These three options look similar but behave very differently. Pick one on purpose.

| | Suspend | Archive | Delete |
| --- | --- | --- | --- |
| Sign-in and access | Blocked | See Google's preserve-data page | Account removed |
| Data | Kept, not deleted | Kept in Google's systems | Deleted unless transferred |
| Reversible | Yes, an admin suspension can be restored at any time | Not covered by the pages cited here | Only within 20 days |
| Billing | Billed at the active-account rate, per Google's suspend page | Archived User license fees apply | Annual and Fixed-Term plans: no change to license count |
| Use when | Last day, while you sort out data | You must keep data long term, for example under Vault | Data is transferred or not needed |

Sources: [suspend a user](https://knowledge.workspace.google.com/admin/users/suspend-a-user-temporarily), [delete or remove a user](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization) and [options to preserve former employee data](https://knowledge.workspace.google.com/admin/getting-started/options-to-preserve-former-employee-data).

Two points in that table surprise people:

- Google says suspended accounts are [still billed at the active-account rate](https://knowledge.workspace.google.com/admin/users/suspend-a-user-temporarily), so a suspended account is not a saving.
- Google also says that on an Annual or Fixed-Term plan, [deleting a user does not reduce your license count or billing](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization). Check your own plan before promising finance any saving.

For a flat "block access now" action, suspend is the right first move. It deletes nothing, and you can reverse it.

## Before the last day

Do the inventory while the person is still around to answer questions.

1. **Pick the data owner.** Usually the manager. The new owner must be in your organization, have an active account, enough storage and Drive turned on, per [Google's Drive transfer page](https://knowledge.workspace.google.com/admin/drive/transfer-drive-files-to-a-new-owner-as-an-admin).
2. **List what the user owns.** Drive files and folders, calendars (primary and secondary), groups they created, and any Data Studio assets.
3. **Check for a Vault litigation hold.** Google states you [cannot transfer data or delete a user on litigation hold](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization). A Vault admin has to lift it first, which can take up to 48 hours. Ask your legal team or counsel about retention duties before lifting anything.
4. **Check your own admin role.** Super admins can transfer some data during deletion. Other admins must transfer data before deleting, per the same page.
5. **Ask the user to hand over personal items.** Google says users can be asked to transfer Google Play apps and Brand Account assets, and can export personal data through Takeout if you allow it.
6. **Decide what to do with email.** Options are covered below.

## Last day: cut access

1. **Suspend the user.** Suspension [temporarily blocks access to your organization's Google services](https://knowledge.workspace.google.com/admin/users/suspend-a-user-temporarily) and deletes nothing. New email and calendar invitations are blocked. Collaborators keep their access to shared documents.
2. **Suspend before you transfer files.** Google's Drive transfer page says suspending the current owner [prevents them from creating or moving content during the transfer](https://knowledge.workspace.google.com/admin/drive/transfer-drive-files-to-a-new-owner-as-an-admin).
3. **Review sign-in and security settings.** Google's suspend page does not describe password resets, token revocation or app passwords, so follow the current Google guidance on those, or your own security policy. Do not assume suspension covers them.
4. **Remove the user from groups and shared resources as your policy requires.** Google's delete page notes that groups the user created are not deleted, even if the user was the only member, so check for orphaned groups.
5. **Recover non-Google access separately.** Third-party apps that sign in with Google are not covered by these pages. See the [IT offboarding checklist](/blog/it-offboarding-checklist) and [removing access to SaaS applications](/blog/remove-employee-access-saas-applications).

## Transfer Drive and Calendar ownership

An admin can transfer a departing employee's Drive files to someone else, per [Google's data transfer page](https://knowledge.workspace.google.com/admin/getting-started/transfer-data-between-google-workspace-accounts). What to know before you start:

- **Privilege.** Google's page says you need the Drive & Docs administrator privilege. Non-admin users cannot start an admin transfer.
- **Time limit.** If a transfer takes longer than 36 hours, it is unsuccessful and stops, and you must try again.
- **Internal only.** Google does not support direct ownership transfer to or from an external account. The workarounds Google lists are copying the file or moving external files into a shared drive your organization owns.
- **Access does not change.** Transferring files does not affect who has access. The previous owner keeps edit access unless you delete their account or change permissions.
- **Trash is skipped.** Items in Trash are not transferred, and Google Maps files cannot be transferred.

All of this is on the [Drive transfer page](https://knowledge.workspace.google.com/admin/drive/transfer-drive-files-to-a-new-owner-as-an-admin). If you plan to delete the account, Google notes you can transfer files during deletion instead.

For calendars, Google's [preserve-data page](https://knowledge.workspace.google.com/admin/getting-started/options-to-preserve-former-employee-data) says calendars and events can be transferred during user deletion, and the delete page says to transfer calendars before deletion. Do this step, because secondary calendars are lost otherwise (see the table below).

## Email: forward, migrate or keep

Gmail is deleted if not transferred, per the [delete page](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization). Google lists these routes on its [preserve-data page](https://knowledge.workspace.google.com/admin/getting-started/options-to-preserve-former-employee-data):

- **Data migration service** moves email to a new or existing account.
- **Email forwarding.** After preserving any email data, you can forward a user's email to another Google Workspace address.
- **Vault export**, if you use Vault, lets you export a user's email for use outside Google Workspace.
- **Archived User license** keeps the data in Google's systems, under Vault retention and holds.

Reusing the address matters too. Per the delete page, you can reassign a deleted user's email address to another managed user within 20 days, and it may take up to 24 hours to take effect. For an unmanaged personal account, Google says to wait 30 days before reuse.

## What deletion removes and what it keeps

Source for every row: Google's [delete or remove a user](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization) page.

| Data | What happens on deletion |
| --- | --- |
| Gmail messages and attachments | Deleted if not transferred |
| Drive files the user owns | Saved for 20 days, but only accessible if you restore the user |
| Primary calendar and owned shared calendars | Retained for 20 days |
| Secondary calendars, including group calendars, and their events | Deleted with the owner |
| Shared drive files | Not deleted, because the organization owns them |
| Files owned by other people | After 20 days, moved to their owners' My Drive |
| Groups the user created | Not deleted |
| Vault holds and retention rules | Stop applying after deletion, and data can be purged immediately |

The last row is the one to read twice. Google says that data can't be recovered even if you later restore the user.

## Edge cases that stop or break an offboarding

- **Litigation hold.** You cannot transfer or delete the user until a Vault admin lifts the hold, up to 48 hours.
- **Failed transfer.** If a transfer fails during deletion, deletion stops, the account is not deleted, and the data stays unchanged. Google shows an error and says to contact support, then you can retry.
- **Super admin versus other admins.** Other admins must transfer data before deleting.
- **Restore window.** Restoring a deleted user needs to happen within 20 days, and you must do it before transferring data for that deleted user.
- **Suspended is not free.** See the billing notes above, and confirm with your reseller or Google.
- **Things only a person can move.** Google Play apps and Brand Account assets need the user to transfer them. Google's suspend page says assets owned solely by the user become unavailable.
- **Business and Essentials editions.** Google says removal there converts the account to a consumer Google Account rather than deleting it, and secondary calendars are deleted.

## A 30-day timeline

| When | Action |
| --- | --- |
| Before the last day | Inventory data, pick the data owner, check for litigation hold |
| Last day | Suspend the user, handle sign-in and security steps, remove from groups |
| Days 1 to 5 | Transfer Drive files and calendars, set up forwarding or migration |
| Before deleting | Confirm the new owner can see everything, and that no hold exists |
| Delete or archive | Delete only after transfer is confirmed, or move to an Archived User license |
| Within 20 days of deletion | Last chance to restore, reassign the address or transfer data |

The exact day numbers are your own policy. Google fixes the 20-day restore window, the 36-hour transfer limit and the 48-hour hold lift, and nothing else here.

## Tracking it so nothing is missed

The risk in this runbook is a skipped step: deleting before a transfer, or forgetting a hold. Keep a record of who did each step and when. For an audit trail view, see [offboarding compliance records and audit trails](/blog/employee-offboarding-compliance-records-audit-trails), and for the wider list see the [employee offboarding checklist](/blog/employee-offboarding-checklist).

OffboardSet can help you track and confirm this work. On Starter and above, each tool on your list, including Google Drive, gets a status of pending, revoked or not applicable, with who did it, when and a note. Tasks have owners and deadlines counted back from the last working day. OffboardSet does not act inside Google. You still do the steps in the Admin console. See [pricing](/pricing) for plans.

## FAQs

### Should I suspend or delete a departing employee?

Suspend first. It blocks access and deletes nothing, and you can restore the user at any time, per [Google](https://knowledge.workspace.google.com/admin/users/suspend-a-user-temporarily). Delete later, once data is transferred and you no longer need the account. If you need to keep data long term, Google's preserve-data page lists an Archived User license as an option.

### Can I recover a deleted user?

Yes, for 20 days. Google says you can [restore a deleted user within 20 days](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization), which also brings back non-transferred Gmail, Drive files and calendars. After that window the data is gone. Vault holds and retention rules stop applying on deletion, and data purged then cannot be recovered.

### How long until the email address can be reused?

You can reassign it to another managed user within 20 days of deletion, and Google says this may take up to 24 hours. For an unmanaged personal account, Google says you must wait 30 days. Both points are on its [delete page](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization).

### What happens to Drive files the user owned?

If you do not transfer them, they are saved for 20 days but are only accessible if you restore the user. Shared drive files are not deleted, because the organization owns them. Files owned by other people move to their owners' My Drive after 20 days, per [Google](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization).

### Does deleting a user save license cost?

Not necessarily. On an Annual or Fixed-Term plan, Google says [deleting a user does not reduce your license count or billing](https://knowledge.workspace.google.com/admin/users/delete-or-remove-a-user-from-your-organization). Check your plan and talk to your reseller before assuming a saving.
