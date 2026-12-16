---
slug: atlassian-jira-confluence-offboarding-checklist
title: "Jira and Confluence Offboarding Checklist: Deactivate, Reassign, Revoke"
seo_title: "Jira and Confluence Offboarding Checklist"
description: "A Jira and Confluence offboarding checklist for admins: reassign work, deactivate the account, revoke API tokens and know when to delete."
excerpt: "Deactivating a Jira user is not the whole job. Issues, automation rules and API tokens need their own steps. Here is the order, with a deactivate vs delete table."
tag: Checklist
icon: clipboard
date: "Dec 15, 2026"
primary_keyword: jira offboarding checklist
review: none
qa_verdict: pass
qa_notes: Re-checked all five Atlassian sources; all token, Guard Standard, Organization admin, "(Deactivated)" label and billing claims match. Fixed the deactivate column of the comparison table where Atlassian is silent (personal space, pages) and added the "(Deactivated)" label with its source. Product claims match product-facts.md; internal links exist.
sources:
  - https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/
  - https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts
  - https://support.atlassian.com/jira/kb/atlassian-api-token-key-status-of-api-tokens-keys-when-a-user-who-generated-the-token-key-has-left-the-organization/
  - https://support.atlassian.com/organization-administration/docs/revoke-user-api-tokens
  - https://support.atlassian.com/organization-administration/docs/understand-user-api-tokens
---

To offboard someone from Jira and Confluence Cloud, reassign their issues, filters and automation rules first, then deactivate their managed account on the last day. Deactivation is reversible and stops billing. Revoke their API tokens as a separate step, because deactivation may not do it. Delete the account only when you need their personal data permanently removed.

This guide covers Atlassian Cloud as of December 2026. Atlassian renames plans and menu labels from time to time, so check the linked vendor pages before you act. It does not cover Data Center, Bitbucket or Trello.

## Deactivate or delete: which one and when

Both actions cut off access straight away and stop billing, according to [Atlassian's comparison of deactivated and deleted accounts](https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/). The differences are about reversibility and personal data.

| | Deactivate | Delete |
| --- | --- | --- |
| Access to Atlassian apps | Lost immediately | Lost immediately |
| Billing | Stops | Stops |
| Reversible | Yes, an admin can reactivate at any time | No, the account cannot be reactivated |
| Personal data | Kept | Permanently deleted from account services |
| Name in Confluence | Shows a "(Deactivated)" label | Replaced by "Former user" |
| Confluence personal space | Not stated by Atlassian | Archived |
| Pages, comments, files | Not stated by Atlassian | Not deleted |

Sources for the table: [Atlassian's comparison](https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/) and the [deactivation instructions](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts), which describe the "(Deactivated)" label. We found no Atlassian statement on how long an account may stay deactivated.

Atlassian describes both options and does not rank them. Our recommendation is to deactivate on the last day and delete later, only if you need it. Deactivation gives you a safety net: if you missed an automation or a page owner, you can reactivate and fix it. Deletion cannot be undone.

Two limits apply. Only [managed accounts can be deactivated or deleted](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts). For an account your organization does not manage, Atlassian says to suspend the user's access instead. And a deactivated user loses app access in every organization they belong to, so check that the person is not also a contractor or admin elsewhere in your setup.

## Step 1: Before the last day, inventory what they own

Do this when notice is given, not on the final afternoon. Make a list of everything tied to the person's account.

- Issues assigned to them, open and in progress
- Saved filters and dashboards other people rely on
- Automation rules they created or own
- Projects or components where they are the lead
- Confluence spaces, pages and a personal space
- API tokens, and any script or integration that uses them
- Admin roles and group memberships

Ask the person and their manager what is missing from the list. A short call usually finds the Slack bot or the nightly script that nobody wrote down. If they leave notes for the team, the [knowledge transfer template](/blog/knowledge-transfer-template) is a good place to collect where those things live.

## Step 2: Reassign work and ownership

This is where most Jira cleanups go wrong, and it is mostly practice rather than vendor documentation. Community threads report that issues stay assigned to a deactivated user and that automation rules owned by a deactivated user can keep running while some of their actions fail. We could not find an official Atlassian page that confirms either behavior, so treat this as community-reported and test it on a non-critical project in your own site before relying on it.

A safe approach is to reassign before you deactivate:

1. Run a JQL search such as `assignee = "Leaver Name" AND resolution = Unresolved` and review the results with the manager.
2. Use bulk change to move the issues to the right person or back to the team queue.
3. Check filters and dashboards the person owns and move ownership to a shared or team account where your permissions allow it.
4. Open each automation rule they own, change the owner and check which account runs the actions.
5. Change project and component leads, and any default assignee set to them.
6. Run the JQL search again to confirm nothing is left.

If you wait until after deactivation, the same search still works, but some pickers in the interface may not offer a deactivated user as a source. Doing the work first avoids that problem.

## Step 3: Deactivate the managed account

Per [Atlassian's admin instructions](https://support.atlassian.com/jira-cloud-administration/docs/deactivate-or-delete-managed-accounts), an organization admin on any Cloud plan does this:

1. Open Atlassian Administration and select your organization.
2. Go to Directory, then Users.
3. Filter by managed accounts and find the person.
4. Open the more actions menu and choose Deactivate account.

If an identity provider provisions the user, deactivate them in the identity provider instead. Atlassian also offers a Deactivate a user API for scripted flows. After deactivation the account shows as "(Deactivated)" and billing stops. Reactivating restores access immediately and restarts billing.

Time it to the last working day, or the moment employment ends if the exit is sudden. For a Google or Microsoft identity provider, the same-day sequence is covered in our [IT offboarding checklist](/blog/it-offboarding-checklist).

## Step 4: Revoke API tokens separately

This is the step most checklists skip. Atlassian's knowledge base article on [API tokens after a user leaves](https://support.atlassian.com/jira/kb/atlassian-api-token-key-status-of-api-tokens-keys-when-a-user-who-generated-the-token-key-has-left-the-organization/) says tokens stop working once the account is deleted from the site. It also says that deactivating a user, or removing them from a directory sync, does not automatically remove their site or product access, and that tokens keep working while site access remains.

That sits awkwardly beside the deactivation page, which says a deactivated account loses access to apps immediately. We cannot reconcile the two from the documentation alone. The practical answer is to not rely on deactivation: revoke the tokens explicitly, then test.

Revoking from the admin side has requirements:

- You need the Organization admin role and Atlassian Guard Standard, per [Atlassian's token revocation page](https://support.atlassian.com/organization-administration/docs/revoke-user-api-tokens).
- In Atlassian Administration, go to Insights, then API token activity, and choose Revoke for the token or tokens.
- Revocation is permanent and cannot be undone.
- [Admins can see](https://support.atlassian.com/organization-administration/docs/understand-user-api-tokens) active tokens with their created, expiry and last-used dates, with the same role and plan requirements.

Before you revoke or delete, search your automation rules for "Send web request" actions and check your scripts and integrations for the leaver's token. Revoking a token that a live integration depends on will break it. The better fix is to move that integration to a service account and a token the company owns, as described in our post on [shared accounts and service credentials](/blog/shared-accounts-and-service-credentials-offboarding).

If you do not have Guard Standard, your options are the ones Atlassian lists: remove site or product access, suspend the account or delete it. Atlassian also notes that API keys created in the admin portal belong to the organization, so revoke any key that a departing admin could access.

## Step 5: Handle the Confluence personal space and content

Keep Confluence to one pass. From [Atlassian's page](https://support.atlassian.com/confluence-cloud/docs/what-happens-when-an-account-is-deactivated-vs-deleted/), these facts matter:

- Pages, comments and files are not deleted when an account is deleted.
- A deleted user's name becomes "Former user" throughout Confluence.
- Their personal space is archived on deletion.
- Personal data written into page content stays there until the content or the site is deleted, and it has to be edited by hand.

So before the last day, look through the personal space. Move anything the team still needs into a team space, and ask the manager which pages should be archived. If your company has a policy on personal data in documents, apply it to those pages manually, because deleting the account will not do it for you.

## Step 6: When to delete the account

Delete when you have a reason to remove personal data from Atlassian account services, and not before the team has had time to find missing items. Atlassian states that deletion permanently removes personal data from account services and cannot be reversed. We have no confirmed figure for any deletion grace period, so do not plan around one.

A sensible pattern is to deactivate on day zero and set a reminder for a review about 30 days later. This is our own convention, not an Atlassian rule. At the review, confirm nothing broke, then decide whether to leave the account deactivated or delete it.

## Sequence by day, with owners

| When | Action | Owner |
| --- | --- | --- |
| On notice | Inventory issues, filters, automation rules, spaces, tokens | Jira admin and manager |
| Before the last day | Reassign issues, filters, rules, project leads | Manager, with admin |
| Before the last day | Move Confluence content that the team needs | Manager |
| Last day | Deactivate the managed account | Organization admin |
| Last day | Revoke API tokens, after checking automations | Organization admin |
| Last day | Confirm the JQL search for the leaver returns nothing open | Jira admin |
| About 30 days later | Review, then keep deactivated or delete | Jira admin |

## Recording it

An admin can finish every step above and still be unable to prove it later. Keep a record for each departure with the tool, the status, who did it and when.

OffboardSet has an access revocation tracker for this on the Starter plan and above. Jira and Confluence are among the preset tools you can pick during setup. For each departure, each tool is marked pending, revoked or not applicable, with who revoked it, when, and a note. It tracks and confirms the work. It does not connect to Atlassian or deactivate accounts for you, so the admin still does the steps above. The role-based checklists also let you set the "reassign issues" task due before the last working day. See [pricing](/pricing) for plan details, and our guide to [removing access across SaaS applications](/blog/remove-employee-access-saas-applications) for the wider list.

## FAQs

### Should I deactivate or delete a Jira user when they leave?

Deactivate first. Atlassian says both actions end access and stop billing, but only deactivation can be reversed and keeps personal data. Deletion permanently removes personal data from account services and cannot be undone. Atlassian does not rank them, so this is our recommendation: deactivate on the last day, then delete later if you need to.

### Do issues assigned to a deactivated user get reassigned?

We found no official Atlassian page that says so. Community reports say issues stay assigned to the deactivated account, so reassign them yourself with a JQL search and bulk change before you deactivate. Because this is community-reported, test the behavior on a non-critical project in your own site before you depend on it either way.

### Do the leaver's API tokens stop working when I deactivate them?

Do not assume so. Atlassian's knowledge base says deactivation does not automatically remove site or product access, and tokens keep working while that access remains. Tokens stop once the account is deleted. To revoke them while keeping the account, an Organization admin with Atlassian Guard Standard can revoke them under Insights. Verify on your site.

### Does deactivating a user stop Atlassian billing?

Yes. Atlassian says it stops billing your organization for a deactivated account, and billing restarts if you reactivate it. Deleting also stops billing. Check your own invoice after the next billing cycle to confirm that the seat is no longer counted, since plan details can differ.

### What happens to their Confluence pages?

The pages stay. Atlassian says deleting an account does not delete pages, comments or files. The author name becomes "Former user", and the personal space is archived. Any personal data typed into page content remains until you edit it by hand or delete the content or site.

<!-- Moved 2026-12-16 by Entrepreneur: duplicate of atlassian-offboarding-checklist (same intent, shorter). Not a fact-check failure; removed to avoid keyword cannibalization. -->
