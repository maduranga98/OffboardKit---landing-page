---
slug: atlassian-offboarding-checklist
title: "Atlassian Offboarding Checklist: Jira and Confluence Access for Leavers"
seo_title: "Atlassian Offboarding Checklist (Jira)"
description: "An Atlassian offboarding checklist for admins: deactivate vs delete, IdP-first rules, app access removal and a day-by-day plan for Jira and Confluence."
excerpt: "Deactivate, remove, suspend or delete? A step-by-step Atlassian offboarding checklist for Jira and Confluence admins, with a decision table and owners for each step."
tag: Checklist
icon: key
date: "Dec 14, 2026"
primary_keyword: atlassian offboarding checklist
review: none
qa_verdict: pass
qa_notes: Verified all five Atlassian sources; removed unsupported billing claim for Remove user, narrowed the unmanaged-account citation, softened an unsourced menu-renaming claim and corrected who edits personal data in Confluence page text.
sources:
  - https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts
  - https://support.atlassian.com/user-management/docs/delete-a-managed-account/
  - https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/
  - https://support.atlassian.com/user-management/docs/remove-product-access-for-users/
  - https://support.atlassian.com/user-management/docs/remove-or-suspend-a-user/
---

On the last working day, deactivate the leaver's managed Atlassian account (through your identity provider if it provisions users), after removing any admin roles. [Deactivation cuts access to Jira, Confluence and other Atlassian account services, keeps personal data, and can be reversed](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts). Delete the account only later, because deletion becomes permanent after a 14-day grace period.

This guide covers Atlassian Cloud as described in Atlassian's support documentation as of December 2026. Admin menus and roles can change, so treat click paths as a guide and confirm them in your own admin area. Where Atlassian's documentation is silent, we say so and label the advice as our recommendation.

## Before you start: roles, account type and your identity provider

Three checks decide which steps apply to you.

1. **Your role.** [Deactivating or deleting a managed account needs the organization admin role](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts). Removing access to a single app can also be done by a user access admin (for the app they administer), a unit admin (for apps in their units) or, in the original user management experience, a site admin, according to [Atlassian's remove product access page](https://support.atlassian.com/user-management/docs/remove-product-access-for-users/).
2. **Managed or unmanaged.** Only accounts managed by your organization can be permanently deleted. For accounts your organization does not manage, Atlassian points you to suspending the user's access instead, as described on the [deactivate or delete page](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts). The [remove or suspend page](https://support.atlassian.com/user-management/docs/remove-or-suspend-a-user/) only says that permanent deletion is limited to managed accounts.
3. **Identity provider.** If your identity provider provisions users, [Atlassian says to deactivate the user there instead](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts). Doing it only in Atlassian Administration can leave your IdP and Atlassian out of step.

Write the answer to all three on the offboarding ticket before the leaver's last week. It takes two minutes and prevents the most common stall on the day.

## Step 1: Hand over what they own while the account is still active

Do this first, while the person can still answer questions. Atlassian's pages we reviewed explain what happens to accounts and personal data. They do not describe what happens to Jira issue assignments, saved filters, dashboards or automation rules owned by a leaver. So the list below is our recommendation, not an Atlassian statement.

- Reassign open Jira issues the person is assigned to or reporting on.
- Check saved filters and dashboards the person built that other teams rely on, and move or copy them to a shared owner.
- Review automation rules the person created, and any scheduled jobs that use their name.
- Transfer ownership of Confluence spaces and key pages, and note where their personal space content should go.
- Ask the manager to list anything in either tool that only the leaver understands, and capture it in a handoff note.

The [Confluence documentation](https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/) is clear on one point that makes this handover worthwhile. Deactivating or deleting does not remove pages, blog posts, comments or files, so the content stays, but nobody has been told who owns it.

If your team does broader knowledge capture, our [employee offboarding checklist](/blog/employee-offboarding-checklist) covers the non-IT side of the handover.

## Step 2: Choose the right action

Atlassian documents five different actions across several pages. None of them tells you which one to use for a leaver. This table joins them up, using only what those pages state.

| Action | What it does | Reversible | Billing | Personal data and Atlassian account |
| --- | --- | --- | --- | --- |
| Remove access to one app | Removes the user from all groups that give access to that app | Add them back to a group | Not stated on the page | Account and other app access unchanged |
| Suspend access | Temporarily cuts access to your organization and its apps | Yes, roles and groups come back on restore | Stops while suspended | Atlassian account not deleted |
| Remove user | Removes them from your organization and apps | Only by re-inviting, with roles and groups reassigned | Not stated on the page | Atlassian account not deleted; some content in your organization is deleted |
| Deactivate account (managed) | Closes the Atlassian account temporarily | Yes, an org admin can reactivate | Stops, resumes on reactivation | Personal data kept |
| Delete account (managed) | Permanently closes the account | No, only cancellable within 14 days | Stops | Personal data removed within 30 days, with exceptions |

Sources: [remove product access](https://support.atlassian.com/user-management/docs/remove-product-access-for-users/), [remove or suspend a user](https://support.atlassian.com/user-management/docs/remove-or-suspend-a-user/), [deactivate or delete managed accounts](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts) and [delete a managed account](https://support.atlassian.com/user-management/docs/delete-a-managed-account/).

For most leavers at a company that manages its own domain, the answer is deactivate on the last day. Deleting is the follow-up, once your retention window has passed.

## Step 3: Deactivate the account

For a managed account, an organization admin does the following, per [Atlassian's steps](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts).

1. In Atlassian Administration, select your organization.
2. Go to Directory, then Users.
3. Use the Account type filter and select Managed accounts.
4. Select the user, open the more actions menu and choose Deactivate account.
5. Follow the prompts.

If your IdP provisions users, skip these steps and deactivate the user in the IdP.

What happens next, according to the same page:

- The account loses access to Atlassian account services immediately. The person cannot use it to reach apps in any organization, submit Atlassian Support tickets, post in the Community, or view license and order information.
- The account name shows "(Deactivated)".
- Billing stops for this account.
- Personal data associated with the account is not deleted.
- The user is emailed that the account was deactivated and can only be reactivated by an admin.
- If the account is linked to an Opsgenie account, that account is deactivated too and you receive an email confirming it.

Because deactivation covers access in any organization, check one thing before you click. If the leaver is a contractor who also works with another client through the same Atlassian account, the account is theirs in a different sense. Atlassian's documentation describes managed accounts, which your organization controls, so confirm the account type first.

To bring someone back, an org admin goes to Directory, Users, filters to Managed accounts, selects the user and chooses Reactivate account. Access returns immediately and billing resumes.

## Removing access to one app only

Sometimes the person stays in the company but moves off Jira, or you want to cut Confluence first and finish the rest later. For that, [Atlassian's remove product access page](https://support.atlassian.com/user-management/docs/remove-product-access-for-users/) gives this path: Directory, Users, select the user, open the Apps tab, open more actions for the app and choose Remove access.

Three traps appear in that documentation.

- **Group-based access.** Remove access removes the user from all groups that give access to that app. If you manage access by group, check that the group change matches what you intended.
- **Default groups.** You cannot remove a group from an app, or app access from a group, while it is a default group for one of the app's roles. Make it non-default first, and if it is the only default group for a role, assign another default group.
- **Admin roles first.** If a user gets app access through a group that also grants an admin role, such as an organization admin or site admin group, remove the admin role before removing app access. Only organization admins can remove app access from an organization admin.

The third trap matters for IT leavers. A departing admin is the person most likely to hold these roles, and a stalled removal on the last day is a poor time to learn that.

## Suspend or remove a user from the organization

Two other options sit between app removal and deactivation. [Atlassian's remove or suspend page](https://support.atlassian.com/user-management/docs/remove-or-suspend-a-user/) describes them.

- **Suspend access** is temporary. When you restore access, the person's previous roles and group memberships come back automatically. This suits long leave or a disputed exit where you may need to reverse the decision.
- **Remove user** is for someone who should no longer be in your organization. To bring them back you must re-invite them and reassign roles and groups. Atlassian also notes that removal deletes some of their content in your organization, so read its list of what is lost before you use it on someone whose work you still need.

Neither action permanently deletes the Atlassian account. Atlassian states that billing stops while access is suspended; the page does not say the same for removal. For a leaver on a managed account, deactivation is usually the cleaner choice, because it keeps roles and group membership while access is closed, a point made on the [delete a managed account page](https://support.atlassian.com/user-management/docs/delete-a-managed-account/).

## If you must delete the account

Deleting is for the end of your retention window, or when a person or policy requires their personal data to go. Plan around these documented facts from [Atlassian's delete page](https://support.atlassian.com/user-management/docs/delete-a-managed-account/).

1. **Remove the user from your identity provider first.** Otherwise the Atlassian account can be recreated and the person can still log in. This is the single most expensive mistake in the whole process, because the deletion looks successful.
2. **Schedule deletion.** The org admin uses the same Directory, Users, Managed accounts path and chooses Delete account.
3. **Wait 14 days.** The account stays deactivated for 14 days for compliance, and Atlassian says this period cannot be shortened. Admins get a reminder email 10 days after scheduling.
4. **Cancel if needed.** Only an organization admin can cancel, and only within the 14 days, using Cancel deletion.
5. **After 14 days** the account is permanently deleted and its name shows as "Former user" in products. Personal data is removed from Atlassian account services within 30 days, except data Atlassian must keep for business or legal reasons, such as purchase records.

What deletion does not remove:

- Content the person created, such as pages, issues and comments.
- Personal data typed into that content.
- Profile data stored in Marketplace or custom apps.
- Non-public Loom videos.

Jira Align, Halp and Opsgenie accounts are handled separately, each with its own process. For Confluence, [Atlassian adds](https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/) that the person's personal space is archived on deletion and that personal details written into page text stay until the content or site is deleted. Per Atlassian, the user removes them by finding that content through global search and editing it, which is hard to arrange once they have left.

This article is not a guide to data-protection rights. If a deletion request comes from a person invoking a legal right, involve your privacy or legal team before deciding what to delete.

## Day-by-day sequence and owners

Use this as a starting point and adjust the timing to your notice period. The ownership split is our recommendation.

| When | Task | Owner |
| --- | --- | --- |
| Two weeks before | Confirm account type (managed or not) and whether an IdP provisions the user | IT or Atlassian org admin |
| One week before | List owned Jira filters, dashboards, automation rules, Confluence spaces and key pages | Manager |
| Three days before | Reassign open issues and move shared filters and dashboards; name new space owners | Manager, with Jira or Confluence admin |
| Three days before | Check for admin roles and default-group membership; remove admin role first | Org admin |
| Last working day | Deactivate the account (in the IdP if it provisions users); note the time | Org admin |
| Same day | Check Opsgenie and other linked products for the same person | Org admin |
| Within a week | Review issues, pages and automation for anything still pointing at the leaver | Jira or Confluence admin |
| After retention window | Remove from IdP, then delete if policy says so; set a reminder for day 10 | Org admin, with HR approval |

## Mistakes that leave access open

- Deactivating in Atlassian when an IdP provisions users, then finding the account active again after the next sync. Atlassian's own advice is to deactivate in the IdP.
- Deleting before removing the person from the IdP, which can recreate the account.
- Trying to remove app access while the person still holds an admin role through a group.
- Treating removal of Jira as removal of everything. Opsgenie, Jira Align and Halp have their own accounts and steps.
- Assuming deletion cleans up content and personal details typed into pages and issues. It does not.
- Forgetting the 10-day reminder and the 14-day window, so nobody notices a wrong deletion until it can no longer be cancelled.

For the same exercise across other tools, see our [IT offboarding checklist](/blog/it-offboarding-checklist) and the guide to [removing employee access from SaaS applications](/blog/remove-employee-access-saas-applications). Sibling guides cover [Slack](/blog/slack-offboarding-checklist) and [GitHub](/blog/github-offboarding-checklist), and the problem of [shared accounts and service credentials](/blog/shared-accounts-and-service-credentials-offboarding) applies to Atlassian service users too.

## Proving it was done

Deactivation happens inside Atlassian Administration or your IdP. Whoever owns offboarding still needs a record that it happened, when, and by whom. A shared spreadsheet works for a handful of leavers, and gets fragile after that.

OffboardSet is built to track and confirm this step, not to perform it. In the Starter plan and above, each company keeps a list of its own tools, and Jira and Confluence are among the presets you can pick during setup. For every departure, each tool gets a status of pending, revoked or not applicable, with who revoked it, when, and a note. OffboardSet does not connect to Atlassian or disable accounts. Your admin still does the deactivation, then marks it done. You can see the plans on the [pricing page](/pricing).

## FAQs

### Should I deactivate or delete an Atlassian account when someone leaves?

Deactivate first. Deactivation stops access and billing, keeps personal data and can be reversed by an org admin. Deletion is permanent after a 14-day grace period, and Atlassian says that period cannot be shortened. Delete later, when your retention policy allows it, and remove the person from your identity provider before you do.

### Does deactivating remove access to Jira and Confluence?

Yes. According to [Atlassian](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts), the account loses access to Atlassian account services immediately, including apps in any organization. [The Confluence documentation](https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/) confirms that both deactivating and deleting cut off Confluence access right away. Check linked products like Opsgenie separately.

### Can a deactivated Atlassian account be reactivated?

Yes. An organization admin goes to Directory, Users, filters to Managed accounts, selects the user and chooses Reactivate account. Per [Atlassian](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts), access is restored immediately and billing for the account resumes. A deleted account cannot be reactivated, though deletion can be cancelled by an org admin within 14 days.

### Why did the account come back after I deleted it?

Probably because the person was still in your identity provider. [Atlassian warns](https://support.atlassian.com/user-management/docs/delete-a-managed-account/) that if you do not remove the user from the IdP before deleting, the Atlassian account can be recreated and the user can still log in. Remove them from the IdP first, then delete.

### What happens to pages and issues when an account is deleted?

They stay. [Atlassian states](https://support.atlassian.com/user-management/docs/delete-a-managed-account/) that content the user created, including pages, issues and comments, is not deleted, and the author shows as "Former user". Personal data typed into that content also remains until the content or site is deleted. In Confluence, the person's personal space is archived.
