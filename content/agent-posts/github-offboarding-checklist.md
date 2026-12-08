---
slug: github-offboarding-checklist
title: "GitHub Offboarding Checklist: Remove Access, Tokens and Keys"
seo_title: "GitHub Offboarding Checklist for Admins"
description: "A step-by-step GitHub offboarding checklist for admins: remove the member, revoke tokens, audit deploy keys and secrets, and record the proof."
excerpt: "Removing someone from your GitHub organization is only the first step. Use this checklist to cover tokens, deploy keys, secrets, the audit log and billing."
tag: Security
icon: key
date: "Dec 8, 2026"
primary_keyword: github offboarding checklist
review: none
qa_verdict: pass
qa_notes: Verified token and restore claims against GitHub docs; corrected restore wording (requires re-inviting within three months) in body, Day 30 row and FAQ; labeled the contractor-risk sentence as our judgment.
sources:
  - https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
  - https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
  - https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
  - https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
  - https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
  - https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository
  - https://docs.github.com/en/organizations/granting-access-to-your-organization-with-saml-single-sign-on/viewing-and-managing-a-members-saml-access-to-your-organization
  - https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
  - https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change
---

To offboard someone from GitHub, remove them from the organization (or suspend them in your identity provider), revoke their SAML sessions and tokens, audit repository-level access, deploy keys and secrets, review the audit log, and record what you did. Removal alone is not enough: [GitHub notes](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) that removing a user from all organizations is often insufficient on its own.

This guide is written for IT admins and engineering leads. Menu labels and retention periods below are as of December 2026, and GitHub changes its interface, so check the linked pages if a label looks different. Some features, such as SAML single sign-on and Enterprise Managed Users, need GitHub Enterprise Cloud.

## Before you start: know your account model

The right steps depend on how your company uses GitHub. Work out which of these three setups you have, because the first step differs.

| Setup | How the person signs in | How you remove them |
| --- | --- | --- |
| Personal accounts in an organization | Their own personal GitHub account | Remove from the organization (and the enterprise, if you have one) |
| Personal accounts with SAML SSO | Personal account linked to your identity provider | Remove membership, then revoke the SAML identity, sessions and credentials |
| Enterprise Managed Users | An account your company controls | Suspend through the identity provider |

For Enterprise Managed Users, [GitHub states](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) that you suspend the user through your identity provider, and that a managed user cannot be fully removed from the enterprise. For personal accounts, the same page says to remove the person from the enterprise, and to remove outside collaborators repository by repository.

Also confirm two things before the last day:

1. Who the other organization owners are. The audit log is only available to owners, per the [audit log documentation](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization), so you need an owner available to run the review.
2. Whether the leaver is an owner themselves. GitHub's [guidance for people changing jobs](https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change) says an owner must transfer ownership before leaving, and that the repositories teammates need should be transferred too.

## Step 1: Remove or suspend the member

If membership is managed by SCIM or your identity provider, do the removal there. GitHub's [removal guide](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) says to use the identity provider in that case.

For manual removal, the same page describes going to the organization's People list, selecting the person and choosing to remove them from the organization.

What removal does, per that page:

- The person loses their private forks of your organization's private repositories.
- They may still keep local copies and forks in other organizations.
- Invitations they sent that are still pending are canceled.
- Membership data is saved for three months. You can restore it, including private forks they owned, if you invite the person to rejoin the organization within that time.

The local copy point matters. Removal cuts off future access, but it does not reach into a laptop or personal machine. That is a policy and hardware question, which the [employee hardware return process](/blog/employee-hardware-return-process) covers.

One more catch from the [enterprise offboarding page](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding): users who are removed from organizations but not from the enterprise stay "unaffiliated" and can keep enterprise roles and Copilot licenses. If you run an enterprise, check that level too.

## Step 2: Revoke SAML sessions and credential authorizations

If your organization uses SAML single sign-on, there is an extra layer. GitHub's [SAML access page](https://docs.github.com/en/organizations/granting-access-to-your-organization-with-saml-single-sign-on/viewing-and-managing-a-members-saml-access-to-your-organization) lists what can be revoked for a member: the linked identity, active SAML sessions and authorized credentials such as personal access tokens and SSH keys.

Two cautions from that page:

- Revoking a credential authorization removes only the SAML authorization. It does not delete the token or the key.
- In organizations that use SCIM, revoking the linked identity removes SCIM metadata, so the identity provider can no longer deprovision that user. In that case, revoke through the identity provider instead.

The page also notes that revoking removes team membership that was mapped from the identity provider. Do this after you have noted which teams the person was in, because you may need that list to reassign work.

## Step 3: Tokens, fine-grained first, then the classic gap

Personal access tokens are the item most checklists skip. GitHub's page on [reviewing and revoking personal access tokens](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization) draws a clear line:

- **Fine-grained tokens:** organization owners can review and revoke them from the organization settings under personal access tokens, in the active tokens list.
- **Classic tokens:** the same page says owners cannot view or revoke them there. They keep their access until they expire, unless the organization has a policy restricting classic tokens.

Also from that page: after you revoke a fine-grained token, SSH keys that the token created still work. So revoking a token is not the same as removing the keys it made.

There is a counterweight. The enterprise offboarding page says a removed user's personal access tokens, SSH keys and app authorizations can no longer access enterprise or organization resources, and that access returns if the person is added back. So for a clean removal the tokens stop working against your resources. In our judgment, the practical risk is a person who is still a member of the organization (for example, a contractor you moved to another status), or a leaver you later re-add.

What to do:

1. Revoke every active fine-grained token the person created for your organization.
2. Check your organization's policy on classic tokens and restrict them if your plan allows it.
3. Ask the engineering manager which automations ran under the person's personal token, and move them to a service identity before the last day.

That third step is the one that causes outages. A script that quietly authenticated as the leaver will fail the moment they are removed.

## Step 4: Outside collaborators and repository-level access

Outside collaborators are not organization members, so removing a member does not cover them. GitHub's page on [removing an outside collaborator](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository) says you can remove them from all repositories through the People page and its outside collaborators tab. It adds that private forks are deleted, local clones are kept, and the license count does not downgrade automatically.

If the person is a contractor or seasonal worker, this is the step that applies to them. The [contractor offboarding guide](/blog/contractor-seasonal-worker-offboarding) covers the wider process.

## Step 5: Deploy keys and Actions secrets

These two are not tied to a person, which is exactly why they survive.

**Deploy keys.** GitHub's [deploy keys documentation](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) describes a deploy key as attached to a repository rather than a personal account. It is not tied to the user and does not depend on organization membership, and it grants access to a single repository. If the leaver added a deploy key, it keeps working after they are gone. List the deploy keys on each repository they administered and remove any that are no longer needed.

**Actions secrets.** Secrets can live at the repository, environment and organization level, per the [Actions secrets documentation](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions). Organization owners create organization secrets. That page does not give guidance on rotating secrets when someone leaves, so treat the next point as our recommendation, not GitHub's.

Our recommendation: make a list of every secret and key the person could have read or created, such as cloud credentials, package registry tokens and signing keys. Rotate the ones that grant real access, starting with production. Anyone who could create or edit a workflow could in principle have read a secret that workflow used, so scope the list by what they could reach, not by what you know they touched.

## Step 6: Transfer ownership

Before the last day, move anything that only the leaver controls:

- Repositories they own personally that the team depends on.
- Any organization owner role, so at least one other owner remains.
- GitHub Apps, OAuth apps and automation that they registered.
- Open pull requests and issues that need a new assignee.

The enterprise offboarding page notes that commits, issues and pull requests stay in your organization's repositories after a user leaves, so history is preserved. The [job change guide](https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change) also says a personal account stays with the person unless it is a managed account. Remind them to remove your company email from it.

## Step 7: Review the audit log

Once access is gone, check what the person did recently. GitHub's [audit log page](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization) says you can filter by the `actor:` qualifier with a GitHub username. The log covers 180 days, the web view defaults to three months, and only organization owners can access it.

Look for:

- Repositories created or transferred in the final weeks.
- New deploy keys, tokens or collaborators added.
- Changes to secrets or workflow settings.
- Large changes to visibility or permissions.

Export or screenshot anything you need, since the window is finite. For wider retention thinking, see [employee offboarding compliance records and audit trails](/blog/employee-offboarding-compliance-records-audit-trails).

## Step 8: Licenses and billing

Removing a member does not always lower the bill right away. GitHub's removal page says volume license billing does not reduce automatically. The enterprise page says licenses stop being consumed, but billing may lag until the next cycle. Check your billing page after removal rather than assuming the seat is gone, and do the same after removing outside collaborators, since their license count also does not downgrade automatically.

## What survives removing someone from the organization

Use this table as the review list in your final check. It is drawn from the sources above.

| Item | Still there after removal? | What to do |
| --- | --- | --- |
| Deploy keys | Yes, they belong to the repository | Audit each repo and remove unneeded keys |
| Repository, environment and org secrets | Yes, they are stored in GitHub | Rotate what the person could reach (our recommendation) |
| Classic personal access tokens | Owners cannot view or revoke them in the org UI | Restrict by policy, and rely on removal plus expiry |
| Fine-grained tokens | Visible and revocable by owners | Revoke from the active tokens list |
| SSH keys created by a token | Still work after the token is revoked | Check and remove keys |
| Local clones and forks in other orgs | Yes | Handle through policy and device return |
| Outside collaborator access | Separate removal | Remove from all repositories |
| SCIM-linked identity | Depends on your setup | Manage through the identity provider |
| Billing seat | May lag | Check the next invoice |

## A day-by-day sequence with owners

| When | Task | Owner |
| --- | --- | --- |
| Before last day | Identify automations using the leaver's token, move them to a service identity | Engineering manager |
| Before last day | Transfer repositories, app registrations and any owner role | Organization owner |
| Last day | Remove or suspend the member (via the identity provider if SCIM is on) | IT admin |
| Last day | Revoke SAML sessions and credentials, revoke fine-grained tokens | Organization owner |
| Last day | Remove outside collaborator access if the person was a contractor | Organization owner |
| Day 1 | Audit deploy keys and rotate secrets they could reach | Engineering manager and IT admin |
| Day 1 to 7 | Review the audit log by `actor:` and note anything unusual | Organization owner |
| Day 30 | Check the bill, and confirm nobody needs the removal reversed (membership data is saved for three months, so the restore window is still open) | IT admin |

The timing is our suggestion, not a GitHub requirement. Move earlier for anyone leaving on bad terms, and keep the same steps for everyone else so the process is consistent.

## How to prove it was done

A checklist only helps if you can show it was finished. For each departure, record which step was done, by whom, when, and a note on anything skipped or not applicable. That record answers the question an auditor or a new manager will ask later: was this person's GitHub access removed, and when?

OffboardSet is a tracker for this. GitHub is one of the preset tools in the list, and for each departure every tool gets a status of pending, revoked or not applicable, with who revoked it, when, and a note. On Starter and above, overdue alerts and a time-stamped audit trail help you see what is still open. To be clear, the steps above are done by an admin in GitHub. OffboardSet does not connect to GitHub or disable accounts. It helps you track and confirm the work. See [pricing](/pricing) for plans, and the [employee offboarding checklist](/blog/employee-offboarding-checklist) for the full process around IT access. For other tools, use the [SaaS access removal guide](/blog/remove-employee-access-saas-applications), and for the wider IT scope see the [IT offboarding checklist](/blog/it-offboarding-checklist).

## FAQs

### Is removing someone from the GitHub organization enough?

No. Removal ends their membership, but deploy keys, secrets, outside collaborator access and enterprise-level roles can remain. [GitHub says](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) removing a user from all organizations is often not sufficient by itself. Work through tokens, repository-level access, secrets and the audit log as well, then record the result so you can show it was completed.

### Do personal access tokens stop working when a member is removed?

Per GitHub's [offboarding page](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding), a removed user's tokens, SSH keys and app authorizations can no longer access your enterprise or organization resources, but access returns if they are re-added. Owners can revoke fine-grained tokens directly. [Classic tokens cannot be revoked](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization) in the organization UI.

### What happens to deploy keys when the employee who added them leaves?

Nothing automatically. A [deploy key](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) is attached to a repository, not to the person, and it is not linked to organization membership. It keeps working until someone deletes it. Review the deploy keys on every repository the leaver administered and remove any you cannot account for or no longer need.

### How long can I restore a removed member's data?

GitHub's [removal documentation](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) says membership data is saved for three months, as of December 2026, and that you can restore it if you invite the person to rejoin the organization within that time. Check that page before relying on it, since retention periods can change.

### Can I delete an Enterprise Managed User account?

Not fully. GitHub states that a managed user [cannot be fully removed](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) from the enterprise. The documented route is to suspend the user through your identity provider, which cuts access while keeping the account record in place.
