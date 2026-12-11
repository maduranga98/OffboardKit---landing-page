---
slug: github-offboarding-checklist
title: "GitHub Offboarding Checklist: Remove Access and What Still Survives"
seo_title: "GitHub Offboarding Checklist for Developers"
description: "A GitHub offboarding checklist for org owners and IT: remove the member, review tokens, replace deploy keys, rotate secrets, and record it."
excerpt: "Removing someone from your GitHub organization is only step one. Deploy keys, classic tokens and Actions secrets need separate handling. Here is the order."
tag: Checklist
icon: clipboard
date: "Dec 5, 2026"
primary_keyword: github offboarding checklist
review: none
qa_verdict: pass
qa_notes: All claims checked against the seven fetched GitHub docs and product-facts.md; scoped the token/SSH row to GitHub's enterprise documentation; no other claim changes needed. Own recommendations (secret rotation, key replacement) are labeled as such.
sources:
  - https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
  - https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
  - https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
  - https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
  - https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
  - https://docs.github.com/en/organizations/granting-access-to-your-organization-with-saml-single-sign-on/viewing-and-managing-a-members-saml-access-to-your-organization
  - https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository
---

To offboard a developer from GitHub, hand over their repositories and automation first, then remove them from the organization (or deprovision them in your identity provider), review and revoke their tokens, and replace any deploy keys and Actions secrets they knew. Finally, confirm the result and record it. Removal alone does not clean up everything.

This checklist is for the org owner, IT admin or engineering manager who owns access removal. It reflects GitHub's documentation as of December 2026. GitHub renames settings often, so each step links to the page that describes it. Plans differ (Free and Team, Enterprise Cloud, Enterprise Managed Users), and the steps below say which one applies.

## Before you remove anyone: take inventory

Do this before the last day, while the person can still answer questions. Removal is quick. Finding out afterward that a production deploy ran on their personal token is not.

Ask the person and their manager to list:

- **Repositories they own or are the only admin of.** Give a second admin or a team access first.
- **Automation that uses their credentials.** Scripts, CI jobs, bots and integrations that authenticate with a personal access token or a personal SSH key.
- **Deploy keys they added** to repositories, and any machine users they set up.
- **Secrets they created or saw.** Per [GitHub's secrets documentation](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions), people with write access to an organization repository can create repository secrets, environment secrets need admin access, and organization owners can create organization secrets. Anyone who could create a secret may have handled the value.
- **Owner or admin roles** at the organization level.
- **Outside access** such as guest accounts, contractor accounts or third-party apps they approved.

If you do one thing from this section, move automation off personal tokens. A workflow that depends on a departing person's credentials will break on their last day, or worse, keep working when it should not.

## Step 1: Remove the person from the organization

The path depends on how membership is managed.

**Manual membership (no SCIM).** Per [GitHub's removal guide](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization), open the organization's People page, select the member, use the selection dropdown, choose Remove from organization, then review the list and confirm.

**SCIM or Enterprise Managed Users.** Do not remove people by hand. The same guide says that if SCIM manages membership, you remove the user from the GitHub app in your identity provider and from any linked IdP groups. For Enterprise Managed Users, if the member type is "Managed by IdP groups," remove the user from the IdP groups linked to teams with access to the organization.

**Outside collaborators.** These are not members. According to [GitHub's outside collaborator page](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-outside-collaborators/removing-an-outside-collaborator-from-an-organization-repository), owners and repository admins remove an outside collaborator's access to a repository. Forks of private repositories are deleted when a collaborator is removed, but the person keeps any local clones.

Two details from the removal guide are worth knowing:

- The member's membership data is saved for three months. If you re-invite them in that window, you can restore their data and any private forks they owned.
- On Enterprise Cloud, if the person still belongs to at least one other organization in the enterprise, they keep access to repositories with internal visibility in the organization they were removed from.

## What removal does and does not revoke

This is the part most checklists blur. The table separates what GitHub documents as ending from what you still have to handle.

| Item | After removal from the org | Your action | Source |
| --- | --- | --- | --- |
| Personal access tokens, SSH keys, app authorizations | Per GitHub's enterprise documentation, can no longer be used to access the enterprise's and organizations' resources. Access returns if the user is re-added. | Review tokens (Step 2) | [GitHub user offboarding](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) |
| Classic personal access tokens | Unless the organization restricts them, can access organization resources until they expire | Restrict classic tokens at the org level; owners cannot revoke them in the token review screen | [Token review page](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization) |
| Deploy keys | Stay active, because they are tied to the repository and not to a user. No expiry date. | Find and replace them (Step 3) | [Deploy keys](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) |
| Actions secrets | Not covered by GitHub's removal pages. Values the person could see remain valid. | Rotate as a precaution (Step 3) | Our recommendation |
| Private forks of org private repos | Access lost | Confirm deletion of local copies | [Removal guide](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) |
| Local clones | May still exist, but cannot sync with your organization's repositories | Ask for deletion; you are responsible for making sure confidential material is deleted | [Removal guide](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) |
| Commits, issues, pull requests, comments | Retained in organization-owned repositories | None | [GitHub user offboarding](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) |
| Their personal GitHub account | With personal accounts, the person can still sign in and use other resources on GitHub | None. It is theirs. | [GitHub user offboarding](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) |
| Enterprise Managed Users account | The user can no longer sign in. The account is suspended, not removed, and the username is obfuscated. | None | [GitHub user offboarding](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) |

The Actions secrets row is our own advice. GitHub's secrets page does not discuss rotation on departure, so treat it as a recommended practice, not a GitHub rule.

## Step 2: Review and revoke tokens

Two kinds of tokens matter, and owners have different powers over each.

**Fine-grained personal access tokens.** Per [GitHub's token review page](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization), go to the organization's Settings, open Personal access tokens, then Active tokens. Any fine-grained token that can access your organization is listed. Open a token and click Revoke, or select several and revoke them together. The person who created the token gets an email notification.

Two catches from that page:

- A revoked fine-grained token still gets read access to public organization resources.
- SSH keys created by a revoked fine-grained token continue to work. Check for keys created through tokens as a separate item.

**Classic personal access tokens.** Organization owners can only view and revoke fine-grained tokens in that screen. Unless your organization restricts classic tokens, a classic token can access organization resources until it expires. The practical consequence is that you should restrict classic tokens in your organization policy before the next person leaves, not after.

**SAML single sign-on.** If your organization uses SAML, [GitHub's SAML access page](https://docs.github.com/en/organizations/granting-access-to-your-organization-with-saml-single-sign-on/viewing-and-managing-a-members-saml-access-to-your-organization) lets owners revoke a member's linked identity, active sessions and authorized credentials. Revoking a credential removes only its SAML authorization. The token or SSH key still exists. With SCIM, revoking the linked identity on GitHub also removes the SAML and SCIM metadata, so your identity provider can no longer deprovision that identity. In that case, do the revocation in the identity provider. GitHub records these actions in the audit log.

## Step 3: Deploy keys, machine users and Actions secrets

This is where leavers' access most often lingers, because none of it is tied to a person's membership.

1. **List deploy keys on each repository the person administered.** [GitHub states](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) that a deploy key stays active when its creator is removed, because it belongs to the repository. Deploy keys have no expiry date. Delete keys nobody can account for, and replace the rest with a new key stored by the team, not an individual.
2. **Check machine users.** GitHub notes that deploy keys and machine user keys are usually not protected by a passphrase. If the departing person set up a machine user, change its credentials and add the key to a shared password manager.
3. **List the secrets.** The GitHub CLI can list them. Use `gh secret list --env ENV_NAME` for environment secrets and `gh secret list --org ORG_NAME` for organization secrets. Organization secrets also require the `admin:org` scope, as [GitHub's secrets page](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions) explains.
4. **Rotate what the person could see.** Our recommendation is to rotate any secret the person created or had permission to read, starting with cloud credentials and deploy tokens.
5. **Reduce stored credentials.** For workflows that deploy to a cloud provider supporting OpenID Connect, GitHub says you can authenticate directly and stop storing those credentials as long-lived secrets.

## Step 4: Forks, local clones and commit history

Removal ends access to your repositories. It does not erase what a person already has on a laptop.

- **Local copies:** The removal guide says former members may still have local copies but cannot sync them, and that you are responsible for making sure confidential information is deleted. Put a written request in the exit paperwork and have the person confirm it. For company laptops, see the [hardware return process](/blog/employee-hardware-return-process).
- **Forks:** Private forks of your private repositories lose access on removal. The removal guide also notes that a removed member may keep access through forks owned by other organizations, so ask about those during the exit conversation.
- **History:** Commits, issues, pull requests and comments stay in organization-owned repositories. Do not rewrite history to hide a person. It is not needed, and it breaks everyone else's clones.

## Step 5: Licenses and billing

Removal does not always lower the bill immediately. Per the removal guide, with volume license billing the paid license count does not automatically downgrade, so you must follow the downgrade steps separately. On Enterprise Cloud, the departing user stops consuming licenses, but it may not appear on your bill until the next billing cycle, according to the [user offboarding page](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding). Put a billing check on the calendar so the seat does not quietly renew.

## Day-by-day sequence and owners

Split the work so no single person has to remember everything. Adjust the days to your notice period.

| When | Owner | Task |
| --- | --- | --- |
| Notice given | HR | Tell the engineering manager and IT the last working day |
| Within 2 days | Engineering manager | List owned repositories, automation on personal tokens, deploy keys and secrets the person touched |
| Before last day | Engineering manager | Transfer repository admin rights and move automation to team-owned credentials |
| Last day | Org owner | Remove from the org, or deprovision in the identity provider. Remove outside collaborator access if relevant. |
| Last day | Org owner | Review active fine-grained tokens, revoke linked SAML credentials if used |
| Within 3 days | Security or org owner | Delete or replace deploy keys, rotate secrets the person could see |
| Within 1 week | IT | Confirm device is returned and local clones are deleted |
| Next billing cycle | Finance or IT | Confirm the license count dropped |

For wider context, the [IT offboarding checklist](/blog/it-offboarding-checklist) covers the rest of the accounts and devices, and [removing access from SaaS applications](/blog/remove-employee-access-saas-applications) covers the tools beyond GitHub.

## How to prove it was done

Auditors, customers and your own security team may ask later whether a former developer still had access. A chat message saying "done" is weak evidence. A record is better: which tool, what was removed, who did it, when, and a note about anything that needed a separate fix, such as a rotated deploy key.

OffboardSet is built for this part. It is a tracker, not an automation tool. Each company lists its own tools (GitHub is one of the setup presets), and for every departure each tool is marked pending, revoked or not applicable, with who revoked it, when, and a note. The removal itself still happens in GitHub, done by an org owner. OffboardSet tracks and confirms it, and overdue alerts show what is still open. Access tracking starts on the Starter plan, and the details are on the [pricing page](/pricing). For why a time-stamped record matters, read [offboarding compliance records and audit trails](/blog/employee-offboarding-compliance-records-audit-trails).

## FAQs

### Does removing someone from the org revoke their personal access tokens and SSH keys?

GitHub's offboarding page says that after removal, personal access tokens, SSH keys and app authorizations can no longer be used to access your enterprise's and organizations' resources, and that access returns if the user is re-added. It does not say the keys or tokens are deleted. Review fine-grained tokens anyway, since SSH keys created by a revoked fine-grained token continue to work.

### Do deploy keys stop working when the person who added them leaves?

No. [GitHub's deploy key documentation](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) says a deploy key stays active when its creator is removed, because it is tied to the repository and not to the user. Deploy keys also have no expiry date. List the keys on every repository the person administered, then delete or replace any that are not clearly needed.

### Can an org owner revoke a departing employee's classic personal access token?

Not in the organization token review screen. GitHub says owners can only view and revoke fine-grained tokens there. Unless the organization restricts classic tokens, a classic token can access organization resources until it expires. Restrict classic tokens as a policy, and rely on removal from the organization to cut off access to your resources.

### Can I restore a removed member?

Yes, within a window. GitHub saves a removed member's membership data for three months. If you re-invite them in that time, you can restore their data and any private forks they owned. Re-adding a user on an enterprise also restores the access of their existing tokens, keys and app authorizations, so treat any re-invite as a new access review.

### What happens to their commits and pull requests?

They stay. GitHub says a user's commits, issues, pull requests and comments are retained in organization-owned repositories. With Enterprise Managed Users, the username is obfuscated. The person's personal account, if they have one, remains theirs, and they can still sign in to GitHub for non-enterprise use.
