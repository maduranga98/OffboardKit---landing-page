---
slug: github-offboarding-checklist
title: "GitHub Offboarding Checklist: Remove a Departing Developer Safely"
seo_title: "GitHub Offboarding Checklist for Developers"
description: "A step-by-step GitHub offboarding checklist for org owners and IT: remove members, sweep tokens and deploy keys, hand over repos, and reclaim the seat."
excerpt: "Removing someone from your GitHub organization is only the first step. Here is the ordered checklist, plus what removal does not cover."
tag: Security
icon: key
date: "Dec 7, 2026"
primary_keyword: github offboarding checklist
review: none
qa_verdict: pass
qa_notes: Verified all claims against live GitHub docs. Fixed outside-collaborator EMU cell (GitHub states the exception generally), added the PAT-created deploy key exception to the SSO list, softened one unsourced rationale in Step 1, and reworded the license sentence to match the source. Product claims match product-facts.md.
sources:
  - https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
  - https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
  - https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
  - https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
  - https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/respond-to-incidents/revoke-authorizations-or-tokens
  - https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change
---

To offboard a developer from GitHub, remove them where membership is managed: your identity provider if you use SCIM or Enterprise Managed Users, otherwise the organization's People page. Then sweep tokens and deploy keys, hand over repositories they owned, and reclaim the seat. Removal alone does not recall local copies or delete deploy keys. This guide is current as of December 2026.

## Before you start: personal accounts vs Enterprise Managed Users

"Offboarding" means different things depending on how your company uses GitHub. [GitHub's offboarding guide](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) splits it in two.

| | Personal accounts | Enterprise Managed Users (EMU) |
| --- | --- | --- |
| Who owns the account | The person | Your company, through your identity provider |
| How to offboard | Remove the user from the enterprise or organization in GitHub (UI or API) | Suspend the account by removing the user from the GitHub app in your identity provider |
| Can the account be fully removed | The person keeps their personal account | No, a managed account cannot be removed from the enterprise completely |
| Outside collaborators | Removed from each repository, not in enterprise settings | Same: GitHub lists them as an exception that must be removed from each repository |
| Can they still sign in to GitHub | Yes, for general GitHub use | No, not to the managed account |

Two practical consequences follow. First, you never delete a departing employee's personal GitHub account. It belongs to them, and you only remove their access to your resources. Second, if you use EMU, the identity provider is the source of truth, so the offboarding starts there.

Check also who holds elevated roles. GitHub notes that a user with the enterprise owner or enterprise billing manager role [remains in the enterprise with that role](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) even after losing organization access. Removing someone from every organization is not enough if they hold one of those roles.

Which plan are you on? Several steps below depend on it. Fine-grained token review is available to organization owners. Revoking SSO authorizations needs Enterprise Cloud with EMU or SAML SSO. Deleting keys and tokens in bulk needs EMU. Each step says what it requires.

If the departure involves a dispute, an investigation or a legal hold, talk to your counsel before deleting anything. This guide covers access, not evidence preservation.

## Step 1: Transfer anything only they owned

Do this before you remove them, so nothing is left depending on an account that no longer has access.

1. **Owner role.** If the person is an organization owner, make sure at least one other owner exists. GitHub's [guidance for people leaving a job](https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change) tells organization owners to transfer ownership to another person before removing themselves.
2. **Repositories.** Move repositories that the person owns personally but that colleagues still need. The same guide says to transfer repositories others may need to continue working on.
3. **Automation tied to their account.** List workflows, scripts, webhooks and integrations that authenticate as this person. If a deploy script runs on their personal token, it stops working the moment that token is revoked, so give it a service identity before you revoke.
4. **Pending work.** Open pull requests and review requests should be reassigned. Their commits, issues, pull requests and comments stay in organization-owned repositories, so history is not lost ([GitHub](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding)).

## Step 2: Remove them

**If you use SCIM or Enterprise Managed Users:** remove the user from the GitHub application in your identity provider, and from any linked groups. [GitHub's removal page](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) says to do it there rather than only in GitHub when membership is managed by the identity provider.

**If membership is managed in GitHub:** open the organization, go to People, select the member, use the selected-members dropdown to remove them from the organization, review the list and confirm. Menu labels change, so follow the current docs if yours look different.

**Outside collaborators** are removed repository by repository. They do not appear in the enterprise settings removal flow.

A few details worth knowing:

- Unaccepted invitations the person sent are canceled and will not be accessible ([GitHub](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization)). If they invited a contractor who has not accepted yet, re-send that invite from another owner.
- Removed members lose access to private forks of your organization's private repositories, but forks held by other organizations may keep granting access.
- If you remove someone by mistake, their membership data is saved for three months, and re-inviting them within that time can restore it ([GitHub](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization)).

## What removal does and does not do

This is where most checklists stop too early. Based on GitHub's documentation:

| Item | After removal |
| --- | --- |
| Personal access tokens, SSH keys, app authorizations | Can no longer be used to reach your enterprise and organization resources. Access returns if the user is re-added ([GitHub](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding)) |
| Commits, issues, pull requests, comments | Retained in organization-owned repositories |
| Private forks of your private repos | Access lost for the removed member |
| Local clones on their devices | Not recalled. They may keep local copies but cannot sync them with your repositories |
| Deploy keys | Still active. A deploy key is tied to the repository, not the user who added it ([GitHub](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys)) |
| Classic personal access tokens | Not visible or manageable in the organization token UI (see Step 3) |
| Enterprise owner or billing manager role | Stays until you remove the role |
| Seat or license | May not drop on your bill until the next billing cycle |

The row about tokens is worth reading twice. Because a removed member's tokens can no longer reach your resources, removal covers the common case. The risk sits in credentials that are not tied to a person's membership, which is the next step.

## Step 3: Sweep credentials

Treat this as a sweep, not a single action. Do it the same day as removal.

### Fine-grained personal access tokens

Organization owners can [view all fine-grained personal access tokens](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization) that can access organization resources. As of December 2026 the path is Organization, Settings, then Personal access tokens, then Active tokens. You can filter by owner, repository or permissions, select the tokens and revoke them in bulk.

Know what revoking does not do. SSH keys created by the token keep working, and the token can still read public resources in the organization. The token's creator is emailed.

### Classic personal access tokens

Owners cannot manage classic tokens in that interface. Unless your organization restricts them, [a classic token can access organization resources until it expires](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization). So a classic token is the credential you cannot see from the organization side. For a removed member, GitHub documents that their tokens stop reaching your resources, so confirm the removal actually completed. As general advice, consider restricting classic tokens at the organization level.

### Deploy keys

A deploy key attaches to the repository rather than a personal account. [GitHub states](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) that it stays active when the person who added it is gone, and that deploy keys have no expiry date. Open each repository the person administered, review Deploy keys, and delete any you cannot match to a current system. The person may have copied the private half to a laptop or a CI server, which is why you rotate, not just delete.

### SSO authorizations on Enterprise Cloud

If you use EMU or SAML SSO, enterprise and organization owners can revoke SSO authorizations for credentials. Read the limits before you start ([GitHub](https://docs.github.com/en/enterprise-cloud@latest/admin/managing-iam/respond-to-incidents/revoke-authorizations-or-tokens)):

- Revoked SSO authorizations cannot be re-authorized, so affected users must create new credentials.
- Deleting keys and tokens in bulk is available to EMU only, and it runs asynchronously in batches.
- Bulk actions are likely to break automations, so GitHub suggests reserving them for major incidents.
- GitHub App installation tokens, and the Actions `GITHUB_TOKEN` are not affected. Deploy keys are generally unaffected too, but one created with a personal access token or OAuth app token is deleted when that token is deleted.

For one departing developer, targeted review is usually safer than a bulk action.

### Secrets they knew

GitHub's pages we reviewed do not say what happens to Actions secrets when their creator leaves. As general advice rather than a GitHub rule, rotate any secret the person could have created or seen: cloud keys, registry tokens, signing keys and webhook secrets.

## Step 4: Private forks and local copies

Removal cuts off syncing but cannot erase what is on a personal machine. GitHub says former members cannot sync local copies with your repositories, and the organization remains responsible for [making sure confidential information is deleted](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization).

What you can do:

1. Send the person GitHub's [guide for leaving a job](https://docs.github.com/en/account-and-profile/how-tos/account-settings/prepare-for-job-change). It covers deleting work-related forks and local copies and removing the company email address from their account.
2. Ask for written confirmation that forks and clones are deleted.
3. For company-owned laptops, wipe or reimage the device as part of the [hardware return process](/blog/employee-hardware-return-process).
4. If you suspect misuse, ask counsel what enforcement is available. That is outside what this checklist can answer.

## Step 5: Seats and billing

Check that you stop paying for a seat you no longer use. When you offboard through the enterprise, the user stops consuming enterprise and Copilot licenses, but [the change may not show on your bill until the next billing cycle](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding). With volume license billing, [the paid license count does not automatically downgrade](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization), so a billing admin has to reduce it.

## Day-by-day sequence and owners

| When | Task | Owner |
| --- | --- | --- |
| Before last day | List repos, automations and elevated roles the person holds | Engineering manager |
| Before last day | Transfer owner role, repos and automation to named people | Engineering manager and org owner |
| Last day | Remove from identity provider or organization; remove outside-collaborator access per repo | IT or org owner |
| Last day | Review and revoke fine-grained tokens; review deploy keys; rotate shared secrets | IT or org owner |
| Day 1 | Confirm the person no longer appears in People and check enterprise roles | IT or org owner |
| Day 1 | Send the leaving guide and request written deletion confirmation | Manager or HR |
| Next billing cycle | Confirm the seat dropped; reduce volume licenses if needed | Billing admin |
| About 30 days | Re-check for failed automations and orphaned deploy keys | IT or org owner |

For the wider picture beyond GitHub, see the [IT offboarding checklist](/blog/it-offboarding-checklist) and the guide to [removing employee access across SaaS applications](/blog/remove-employee-access-saas-applications).

## Mistakes that leave access open

- Removing the person from one organization when they belong to several.
- Forgetting an enterprise owner or billing manager role.
- Assuming classic tokens appear in the organization token list.
- Leaving deploy keys in place because "they belong to the repo."
- Revoking everything in bulk and breaking a production pipeline owned by that person.
- Never confirming the seat count dropped.
- Treating a departure as done once the identity provider account is disabled, without checking GitHub itself.

## How to prove it was done

Auditors, security reviewers and the next manager will ask whether access was actually removed, when and by whom. A screenshot in a chat thread is not a record.

This is where a tracker helps. In OffboardSet, GitHub is a preset in your company's tool list. For each departure, each tool gets a status of pending, revoked or not applicable, with who revoked it, when, and a note. The steps themselves are done by an org owner in GitHub; OffboardSet does not connect to GitHub or remove anything. It tracks and confirms. Overdue alerts and a time-stamped audit trail are described on the [pricing page](/pricing). For the wider records angle, see [compliance records and audit trails](/blog/employee-offboarding-compliance-records-audit-trails) and the general [employee offboarding checklist](/blog/employee-offboarding-checklist).

## FAQs

### Do I delete a departing employee's GitHub account?

No. A personal account belongs to the person, so you remove their membership in your organization or enterprise instead. With Enterprise Managed Users, the account belongs to your company but still cannot be removed entirely. You [suspend it by removing the user from the GitHub app in your identity provider](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding), and it shows as suspended on the People page.

### Does removing someone revoke their tokens and SSH keys?

Their personal access tokens, SSH keys and app authorizations can no longer be used to access your enterprise and organization resources, and access returns if you re-add the user ([GitHub](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding)). Their personal account still exists and they can sign in to GitHub generally. Credentials not tied to membership, such as deploy keys, are unaffected.

### Can I see classic personal access tokens in my organization?

Not in the organization token interface. Owners can view and revoke fine-grained tokens there, but classic tokens are not managed in that UI. Unless you restrict them, a classic token can [access organization resources until it expires](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization). Restricting classic tokens is a sensible extra control.

### Do deploy keys stop working when the person leaves?

No. GitHub says a deploy key [is tied to the repository, not the specific user](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys), so it stays active after the person who added it loses access. Deploy keys also have no expiry date. Review each repository's deploy keys, delete ones you cannot account for, and rotate any key the person could have copied.

### Can I restore a removed member?

Yes, within a window. GitHub saves a removed member's membership data for three months, and [re-inviting them in that time can restore it](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization). Revoked SSO authorizations are different: they cannot be re-authorized, so the person must issue new credentials.
