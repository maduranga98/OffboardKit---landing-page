---
slug: github-offboarding-checklist
title: "GitHub Offboarding Checklist: Remove Access and Clean Up What Lingers"
seo_title: "GitHub Offboarding Checklist for Admins"
description: "A GitHub offboarding checklist for org owners and IT: remove the member, then handle tokens, deploy keys, secrets and seats that removal leaves behind."
excerpt: "Removing someone from your GitHub organization is only step one. Here is the sequence, plus the tokens, keys and secrets that stay active afterward."
tag: Checklist
icon: key
date: "Dec 10, 2026"
primary_keyword: github offboarding checklist
review: none
qa_verdict: pass
qa_notes: All 8 GitHub sources re-opened and matched; reworded the SSH-key action row (unsupported claim that member removal cuts token-created SSH keys) as a labeled recommendation and linked the local-copies statement to its actual source page; body is about 2,400 words.
sources:
  - https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
  - https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
  - https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
  - https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization
  - https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
  - https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
  - https://docs.github.com/en/organizations/managing-organization-settings/transferring-organization-ownership
  - https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change
---

To offboard someone from GitHub, remove them from your organization on their last day (through your identity provider if it manages membership), then clean up what removal does not touch: classic personal access tokens, deploy keys, machine-user credentials, secrets they knew, and the paid seat. Do the inventory before they leave, so nothing depends on their account.

This is a general operations guide, not legal advice. It covers GitHub.com organizations. Where a fact applies only to GitHub Enterprise Cloud, it is labeled that way. It does not cover GitHub Enterprise Server. GitHub changes its menus and policies, so each step links to the page that describes it.

## Which offboarding path applies

Your first step depends on how people got into your organization. Check this before the last day, because the wrong first step wastes time or leaves the account active.

| Setup | Plan scope | First step on the last day | Source |
| --- | --- | --- | --- |
| Personal accounts, members added by invitation | Any organization | Remove the member from the organization on the People page | [Removing a member](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) |
| Membership managed by SCIM through your identity provider | Enterprise Cloud | Remove the user from the GitHub application in the identity provider, and from any linked IdP groups that grant team access. Do not use the manual steps | [Removing a member](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) |
| Enterprise Managed Users (EMU) | Enterprise Cloud | Suspend the account by removing the user from the GitHub app in the identity provider. The managed account cannot be removed from the enterprise completely | [User offboarding](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) |
| Outside collaborators | Enterprise Cloud | Remove them from each repository. They cannot be removed at the enterprise level | [User offboarding](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) |

On the People page of an Enterprise Cloud organization, check the member type. GitHub says that if it shows "Managed by IdP groups", you remove the person from the linked IdP groups instead of using the manual removal.

One consequence for personal accounts: the person's GitHub account is theirs. Per GitHub, with personal accounts the user [can still sign in and use other GitHub resources](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) after offboarding, because single sign-on only covers enterprise and organization resources. You are removing access to your resources, not deleting their account.

## Before the last day: inventory what the person owns

Removal is quick. The risk is in things that quietly depend on one person. Ask the engineering manager and the person to list the following, ideally a week before the last day.

- **Organization owner or billing manager roles.** If the leaver is the only owner, GitHub says to [give another member the owner role before they leave](https://docs.github.com/en/organizations/managing-organization-settings/transferring-organization-ownership). Confirm the new owner can reach organization settings.
- **Payment details.** Per the same page, removing yourself from the organization does not update the billing information on file. A new owner or billing manager has to replace it.
- **Repositories they own personally** that the company still needs. Transfer them to the organization.
- **Deploy keys** they added, and which servers hold the private keys.
- **Machine users** (automation-only accounts) they created, and who holds those credentials.
- **Actions secrets** they could read or set. GitHub's [secrets page](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions) says repository secrets need write access, organization repository environment secrets need admin access, and organization secrets are created by organization owners.
- **Personal access tokens** used in scripts, CI jobs or integrations.
- **Pending work:** open pull requests, branches with unmerged work, and issues assigned to them.

Put the answers in one list with a named new owner for each item. That list is the real checklist. The rest of this guide is how to act on it.

### Ask the leaver to help

GitHub publishes [guidance for people changing jobs](https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change). Use the part that applies to your policy, and ask the person to:

1. Transfer organization ownership to someone else first, if they are an owner, then remove themselves.
2. Remove themselves as a collaborator on others' repositories and stop watching work repositories.
3. Transfer work repositories that others still need.
4. Delete work-related forks and local copies of work repositories.

Treat this as a request, not a control. [GitHub's removal page](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) notes that a removed member may keep local copies of private forks, and that you are responsible for making sure they delete confidential information and intellectual property.

## Last day: remove the member

For personal-account membership, the manual steps from [GitHub's removal page](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) are:

1. Open your profile picture menu, then Organizations, then your organization.
2. Click People.
3. Select the member or members to remove.
4. Use the selected-members dropdown and choose Remove from organization.
5. Review the list and click Remove members.

For SCIM or EMU setups on Enterprise Cloud, do the removal in the identity provider instead, as described in the table above.

What GitHub says happens next, per the same page:

- The person loses access to private forks of your organization's private repositories. They may keep local copies but cannot sync them.
- Private repositories forked into other organizations are controlled by those organizations, so a former member can keep access through an explicit fork.
- Unaccepted invitations the person sent are canceled.
- Membership data and private forks they owned are kept for three months. If you reinvite them within that window, you can restore them.
- Enterprise Cloud only: if the person still belongs to another organization in the same enterprise, they keep access to internal repositories in the organization they left.

Commits, issues, pull requests and comments stay in your repositories. GitHub states this for Enterprise Cloud offboarding, and notes that with EMU the username is obfuscated.

On Enterprise Cloud, removing someone from every organization is often not enough. Per [GitHub's offboarding concept page](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding), people with the enterprise owner or billing manager role keep that role, and on enterprises that allow unaffiliated users, a person can stay in the enterprise as an unaffiliated user. Unaffiliated users cannot access internal repositories, but they keep enterprise roles and Copilot licenses granted directly by the enterprise. Check the enterprise People page after removal.

## What removal does not revoke

This is the section most checklists skip. Use it as a second pass after removal.

| Item | What GitHub documents | Action |
| --- | --- | --- |
| Classic personal access tokens | Owners cannot view or revoke classic tokens in the organization token UI. Unless the organization restricts them, a classic token can access organization resources until it expires ([source](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization)) | Restrict classic tokens by policy, or confirm the person's account no longer has organization access. On Enterprise Cloud, GitHub states tokens and SSH keys cannot reach enterprise resources after offboarding |
| SSH keys created by a token | Keep working after the token is revoked or restricted ([source](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization)) | Our recommendation, not GitHub's: ask the person which SSH keys they created through tokens, and review the keys on the shared repositories |
| Deploy keys | Tied to the repository, not a user. Removing the person who created one does not revoke it, and deploy keys have no expiry ([source](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys)) | List deploy keys per repository and delete the ones whose purpose is unknown |
| Machine-user accounts | Separate GitHub accounts used only for automation ([source](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys)) | Move credential ownership to a team mailbox or named owner |
| Secrets the person knew | The secrets page gives no offboarding or rotation guidance | Our recommendation, not GitHub's: rotate any secret the person could read, set, or copy |
| Paid seat | With volume license billing, removal does not automatically reduce the paid license count ([source](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization)) | Follow the billing downgrade steps |
| Local copies of private forks | A former member may keep them but cannot sync ([source](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization)) | Ask for deletion, and remind them of confidentiality obligations |

## Personal access tokens: classic versus fine-grained

GitHub treats the two token types differently, and owners have far more control over one of them.

- **Fine-grained tokens:** owners can view the ones that can access organization resources and revoke that access. The creator gets an email when you revoke. By default, fine-grained tokens need an owner's approval before they can reach the organization.
- **Classic tokens:** not visible or revocable by owners in that interface. They have no expiration requirement by default.

Per [GitHub's token policy page](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/setting-a-personal-access-token-policy-for-your-organization), owners can restrict or allow each token type for the organization and set a maximum lifetime for each. The default maximum for fine-grained tokens is 366 days. Tokens that exceed the lifetime limit are blocked from the organization, not revoked or disabled. The setting lives in organization Settings, under Personal access tokens.

Two practical points follow. First, a restriction on classic tokens is the control you have in an organization, so decide that policy once, not during each departure. Second, a blocked token and a revoked token are not the same, so do not record a blocked token as revoked.

GitHub's docs reviewed for this article do not say what happens to a person's tokens when they are removed from an organization outside Enterprise Cloud. Do not assume they are cleaned up. Check the token policy instead.

## Deploy keys, machine users and Actions secrets

Deploy keys are read-only unless someone selected Allow write access when adding them. [GitHub notes](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) that a write-enabled deploy key can do what an organization member with admin access can do. That makes forgotten write keys worth a look.

A sensible audit order:

1. Open each repository the person administered and review Deploy keys.
2. Delete any key nobody can name an owner or purpose for, and replace the ones in use.
3. List machine users and check who holds their credentials. Add them to the offboarding list if the leaver did.
4. Review organization and repository secrets the person could manage, then rotate the ones they could read.

For long-lived cloud credentials, GitHub's secrets page points to OpenID Connect as a way to authenticate to a supporting cloud provider [without storing long-lived secrets](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions). If a departure exposes how many such secrets you carry, that is a reason to look at it. Rotation itself is your decision, not a GitHub requirement.

## Seats, billing and unaffiliated users

- **Volume license billing:** removal does not reduce the paid count automatically. Follow the billing downgrade steps.
- **Enterprise Cloud:** offboarded users stop consuming licenses, including Copilot, though the change [may not appear on your bill until the next billing cycle](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding).
- **Payment method:** if the leaver set up billing, confirm a billing manager or new owner replaced the payment details.

## Day 1 to day 30 sequence

| When | Action | Owner |
| --- | --- | --- |
| One week before | Inventory owner roles, repositories, deploy keys, machine users, secrets, tokens. Name a new owner for each | Engineering manager and IT |
| Last day | Remove the member, or suspend through the identity provider. Remove outside-collaborator access per repository | IT or org owner |
| Day 1 | Confirm the person no longer appears in organization People or teams. Check enterprise roles and unaffiliated status on Enterprise Cloud | IT |
| Days 1 to 7 | Reassign open pull requests and issues. Review deploy keys and machine users on the list | Engineering manager |
| Days 1 to 7 | Rotate secrets the person could read. Confirm token policy covers classic tokens | IT and security |
| Day 30 | Check the seat count and the next invoice. The three-month restore window is still open, so confirm nobody needs to reinstate the account | Finance and IT |

## Tracking the revocation across your tools

GitHub is one of many systems on a departure. The part teams lose is proof that each one was handled, by whom and when. [OffboardSet](/) includes an access revocation tracker on Starter and above: you list your tools, and for each departure every tool gets a status of pending, revoked or not applicable, with who did it, when, and a note. GitHub is one of the preset tool names. OffboardSet does not connect to GitHub or remove anyone for you. IT still does the removal. The tracker records and confirms it. See [pricing](/pricing) for plans.

For the HR side, tasks with owners and deadlines counted back from the last working day make the handoff to IT explicit instead of an email thread. For the wider picture, see the [IT offboarding checklist](/blog/it-offboarding-checklist), the guide to [removing employee access from SaaS applications](/blog/remove-employee-access-saas-applications), and the [general employee offboarding checklist](/blog/employee-offboarding-checklist). The same pattern applies to [Google Workspace](/blog/google-workspace-offboarding-checklist) and [Microsoft 365](/blog/microsoft-365-offboarding-checklist). Laptops are a separate task, covered in the [hardware return process](/blog/employee-hardware-return-process).

## FAQs

### Does removing a user delete their commits?

No. Commits, issues, pull requests and comments stay in organization-owned repositories, per [GitHub's Enterprise Cloud offboarding page](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding). With Enterprise Managed Users, the username is obfuscated. Removal ends their access to your organization. It does not rewrite your history, and that is usually what you want for audit and blame.

### Can the person still sign in to GitHub after removal?

It depends on the account type. With personal accounts, yes: the person can still sign in and use other GitHub resources, because SSO only covers enterprise and organization resources, per [GitHub](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding). With Enterprise Managed Users on Enterprise Cloud, the account is suspended through the identity provider.

### What if the only organization owner leaves?

Do not let it happen without a handoff. GitHub says a sole owner should [give another member the owner role before leaving](https://docs.github.com/en/organizations/managing-organization-settings/transferring-organization-ownership), and make sure that person can reach organization settings. Removing yourself also does not update billing details on file, so have the new owner or a billing manager replace them.

### How long can I restore a removed member?

Three months, per [GitHub's removal page](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization). Membership data and private forks the person owned are kept for that time. If you reinvite them inside the window, you can restore that data. After it, assume it is gone.

### How do I handle contractors and outside collaborators?

Outside collaborators are not removed by removing a member. On Enterprise Cloud they cannot be removed in enterprise settings, so [remove them from each repository](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding). Add them to your offboarding list at the start of the engagement, not the end, so you know which repositories to check.
