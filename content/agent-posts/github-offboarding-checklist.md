---
slug: github-offboarding-checklist
title: "GitHub Offboarding Checklist: Remove a Developer and Close the Gaps"
seo_title: "GitHub Offboarding Checklist for Developers"
description: "A step-by-step GitHub offboarding checklist for IT and engineering managers: remove the member, then catch tokens, deploy keys, forks and licences."
excerpt: "Removing someone from your GitHub organization is only step one. Here is the sequence, plus the gaps that removal does not close."
tag: Security
icon: key
date: "Dec 10, 2026"
primary_keyword: github offboarding checklist
review: none
qa_verdict: pass
qa_notes: Verified all figures (180-day retention, 100 MB/10 min export, three-month restore, 1-hour app tokens) and claims against the seven GitHub docs; softened an unsourced GitHub Apps claim, clarified step references, added SCIM plan note; product claims match product-facts.md.
sources:
  - https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
  - https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
  - https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository
  - https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
  - https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
  - https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
  - https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change
---

To offboard a developer from GitHub, first work out how their membership is managed (manually, through your identity provider, or as a managed account). Then transfer anything they own, remove them on the last day, and clean up what removal leaves behind: classic tokens, deploy keys, licence counts and forks. Finish by checking the audit log.

This checklist follows [GitHub's own offboarding guidance](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) but puts the steps in the order you will actually do them. GitHub's documentation is split across many pages, and plan matters: some features below need GitHub Enterprise Cloud. The details reflect the docs as last checked in December 2026, so confirm against the linked pages before you act.

## Before the last day: ownership and handoff

Do these while the person is still around to answer questions. After removal, you cannot ask them where things live.

1. **Transfer organization ownership.** GitHub's [job change guidance](https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change) says a departing organization owner must transfer ownership before leaving. Make sure at least one other owner exists.
2. **Move repositories others depend on.** If the person owns a repository under their personal account that the team uses, the same guide says to transfer it. Anything living only in a personal account is not company property you can manage.
3. **List the automation tied to them.** Ask which scripts, integrations or deploy setups run with credentials they created. You will use this list in Steps 3 and 4 below.
4. **Capture the knowledge.** Open pull requests, half-finished branches and "how this repo deploys" notes belong in writing. Our [knowledge transfer template](/blog/knowledge-transfer-template) covers what to collect.

Note that the personal GitHub account of an employee belongs to them. According to the same [GitHub guide](https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change), personal account access continues after leaving an organization unless the account is a managed user account. Offboarding means removing their access to your resources, not deleting their account.

## Step 1: Identify how membership is managed

How you remove someone depends on how they got in. Check this first, because acting in the wrong place either does nothing or gets overwritten.

| Membership model | How to offboard | Source |
| --- | --- | --- |
| Manual membership (no SCIM) | Remove from the organization in the People page | [GitHub docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) |
| SCIM-managed membership | Remove the user from the GitHub app and linked groups in your identity provider | [GitHub docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) |
| Enterprise Managed Users (EMU) | Suspend by removing the user from the GitHub app in the identity provider; the managed account cannot be fully removed | [GitHub docs](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) |
| Personal accounts in an enterprise | Remove the user from the enterprise in the UI or API | [GitHub docs](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) |
| Outside collaborator (contractor) | Remove from each repository, or from all repositories in the organization; they cannot be removed at enterprise level | [GitHub docs](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository) |

The manual steps in the removal docs only apply when SCIM does not manage membership (GitHub's SCIM note on that page is for Enterprise Cloud). If you use SCIM and remove someone by hand, the identity provider remains the source of truth, so fix it there.

If you are not sure which model you have, ask whoever administers your identity provider. For contractors specifically, our [contractor offboarding guide](/blog/contractor-seasonal-worker-offboarding) covers the wider process.

## Step 2: Remove the person

For manual membership, GitHub's [removal steps](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) are: open your organization, go to People, select the member, and choose Remove from organization. For SCIM or EMU, do it in the identity provider and confirm the change reached GitHub.

Do this at the agreed moment on the last day, in step with your other system removals. Our [IT offboarding checklist](/blog/it-offboarding-checklist) shows where GitHub fits in the order of operations.

What removal does cover, per the [enterprise offboarding page](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding):

- Personal access tokens, SSH keys and app authorizations stop working for the enterprise's resources.
- Their commits, issues, pull requests and comments stay in your repositories.
- If you re-add the person later, that access returns.

Two caveats from the same page. First, removing someone from every organization is not always enough: organization owners and billing managers, and the unaffiliated users policy, can leave residual access, so check the enterprise level too. Second, personal-account users can still sign in to other GitHub resources unrelated to your organization.

## Step 3: Tokens, keys and app authorizations

This is where most gaps live. GitHub says that PATs, SSH keys and app authorizations stop working for enterprise resources after offboarding, but the organization-level token documentation adds a limit you need to know.

According to the [token review page](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization):

- Only organization owners can review and revoke tokens.
- The review interface covers **fine-grained** personal access tokens only.
- **Classic** personal access tokens can still access organization resources until they expire, unless the organization restricts them.
- Revoking a token does not remove SSH keys that the token created.

So the practical checklist is:

1. As an owner, open the personal access token review for the organization and revoke any fine-grained tokens the person created.
2. Check whether your organization restricts classic tokens. If it does not, the person's classic token may keep working until it expires. Do not assume removal revoked it.
3. Ask the person (before the last day) to list the SSH keys and tokens they created for company use.
4. Rotate any credential for a shared service that the person knew or created.

## Step 4: Deploy keys, machine users and automation

A deploy key is tied to the repository, not to a person. [GitHub documents](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) that a deploy key stays active even if the user who created it is removed from the repository. That means a key created by a departing developer keeps granting access until someone deletes it.

Audit every repository the person administered:

- List the deploy keys on each repository and identify who created and uses each one.
- Replace keys you cannot account for, and delete the old ones.
- Check any machine user accounts the person set up. A machine user is a regular account used for automation, so its credentials need an owner and a rotation plan.

The same deploy keys page describes GitHub App installation tokens, which expire after one hour. Where it fits, an app can be a better home for automation than a credential created by one employee, because the credential is not a person's key. That page does not cover deletion steps, so follow the current repository settings in your own organization.

## Step 5: Forks and local copies

Removal affects copies of your code in specific ways. Per the [removal documentation](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization):

- The person loses their private forks of your organization's private repositories.
- They may still have local copies on their machines. GitHub states the organization owner is responsible for making sure the person does not keep confidential information.
- A fork that lives in another organization keeps that organization's access controls, so removal from yours does not govern it.

For outside collaborators, [GitHub says](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository) forks of private repositories are deleted and local clones remain.

Local clones are a policy question, not a settings page. Cover them in the exit conversation and in your device return process, and see our [hardware return guide](/blog/employee-hardware-return-process) for company laptops.

## Step 6: Licences and billing

Removing a member does not automatically reduce a volume licence count, according to the [removal docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization). The enterprise page adds that licence use stops after offboarding, but billing may not reflect that until the next cycle. For outside collaborators, the licence count is likewise not automatically reduced.

Put a reminder on someone in finance or IT to check the seat count after each departure. This is easy to forget because nothing breaks.

## Step 7: Verify with the audit log

Within a week of the last day, confirm the removal and look for anything odd. Per the [audit log documentation](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization):

| Detail | What GitHub says |
| --- | --- |
| Who can view it | Only organization owners |
| Retention | Events from the last 180 days |
| Default view | Only the past three months; use the `created` qualifier for older events |
| Filters | Operation, repository, actor, action, time of action and country; no free-text search |
| Export | JSON or CSV, with a hard limit of 100 MB compressed or 10 minutes of processing |
| API | GraphQL and REST for organizations on GitHub Enterprise Cloud |

Filter by the departed person as the actor and review the last weeks of activity: unusual clones, new keys or token creation, and changes to repository settings. Export the results if you need a record. Because the default view hides older events and retention is finite, run the check promptly and export what you want to keep.

## Restoring access if you removed the wrong person

It happens. The [removal docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) say membership data is kept for three months. If you re-invite the person within that window, their data and private forks can be restored. After that window, assume you start fresh.

## Tracking GitHub alongside every other tool

GitHub is one line in a long list. The person also has email, chat, cloud consoles and a password manager, and each needs an owner and a confirmation. Our guide to [removing access across SaaS applications](/blog/remove-employee-access-saas-applications) covers the wider list, and the same dependency thinking applies to [Google Workspace](/blog/google-workspace-offboarding-checklist) and [Microsoft 365](/blog/microsoft-365-offboarding-checklist).

OffboardSet can help with the tracking side. On the Starter plan and above, you keep a list of your tools (GitHub is one of the presets) and mark each one pending, revoked or not applicable for every departure, with who did it, when, and a note. The access-revocation score follows from that. To be clear, it is a tracker: you still remove the person in GitHub or your identity provider, and OffboardSet does not connect to GitHub or disable accounts. See [pricing](/pricing) for plans. It also lets you build role-based checklists with owners and deadlines counted back from the last working day, which suits the "before the last day" steps above. The general process is in our [employee offboarding checklist](/blog/employee-offboarding-checklist).

## FAQs

### How do I remove someone from a GitHub organization?

If membership is managed manually, an owner opens the organization, goes to People, selects the member and chooses Remove from organization, per [GitHub's docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization). If you use SCIM, remove the user from the GitHub app and linked groups in your identity provider instead. For managed accounts, suspend through the identity provider. Then work through tokens, keys and licences, because removal alone does not cover them.

### Does removing someone revoke their personal access tokens?

Not reliably. GitHub says tokens stop working for enterprise resources after offboarding, but its [token review page](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization) says classic tokens can access organization resources until they expire unless the organization restricts them. The review interface covers fine-grained tokens only. Revoke what you can, restrict classic tokens, and verify instead of assuming.

### What about outside collaborators and contractors?

They are handled separately. [GitHub says](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) outside collaborators cannot be removed at the enterprise level, so you remove them per repository, or from all repositories in the organization. Forks of private repositories are deleted, local clones remain, and the licence count does not drop automatically. Put contractor end dates on a calendar.

### Do deploy keys stop working when the person leaves?

No. A deploy key is tied to the repository, not to a person, and [GitHub documents](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) that it stays active even if the user who created it is removed. List the deploy keys on each repository the person administered, replace any you cannot account for, and consider GitHub Apps for automation.

### Can I restore a removed member?

Yes, within a window. [GitHub keeps membership data for three months](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization), and re-inviting the person in that time restores their data and private forks. Re-adding someone at the enterprise level also brings back their access, per the [offboarding page](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding).
