---
slug: github-offboarding-checklist
title: "GitHub Offboarding Checklist: Remove Access Without Missing Tokens or Keys"
seo_title: "GitHub Offboarding Checklist for Admins"
description: "A step-by-step GitHub offboarding checklist for org owners: remove the member, review tokens, deploy keys and secrets, and record what you did."
excerpt: "Removing someone from your GitHub organization is only step one. Here is the ordered checklist, plus a table of what survives removal."
tag: Checklist
icon: shield
date: "Dec 6, 2026"
primary_keyword: github offboarding checklist
review: none
qa_verdict: pass
qa_notes: Checked all 7 GitHub docs. Fixed machine-user wording, removed unsupported personal-account claims (now labeled as not covered), narrowed the Owner filter menu claim. Classic-token, Actions-secret, 3-month and 180-day statements match sources or are labeled judgment.
sources:
  - https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
  - https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens
  - https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization
  - https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
  - https://docs.github.com/en/organizations/granting-access-to-your-organization-with-saml-single-sign-on/viewing-and-managing-a-members-saml-access-to-your-organization
  - https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
  - https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
---

To offboard someone from GitHub, remove them from your organization (in your identity provider first, if it manages membership), review their tokens and keys, rotate anything shared, then record what you did. Removal alone is not enough: per [GitHub's deploy key docs](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys), deploy keys are not tied to membership and stay active, and local clones stay on their machines.

This guide covers organization-level steps as of December 2026. GitHub Enterprise Cloud and managed-user setups can differ, so check your own settings. Where something is our judgment rather than GitHub guidance, we say so.

## Before you start

Answer four questions first. They decide the order of the work.

1. **Who is an organization owner?** Only owners can do most of the steps below. If the leaver is the only owner, promote a second owner before anything else.
2. **Is membership managed by SCIM or SSO?** If yes, you remove the person in the identity provider, not in GitHub. [GitHub's removal page](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) says to remove the user in the IdP application and linked groups in that case.
3. **Does anything need to be handed over or preserved?** Think open pull requests, repositories they own, and secrets they set up. Do the handover before removal, not after.
4. **Is the person a member or an outside collaborator?** Contractors are often collaborators on specific repositories. The steps are similar, but check each repository they can reach. Our [IT offboarding checklist](/blog/it-offboarding-checklist) covers the wider picture.

## Step 1: Hand over what they own

Do this before the last day, while the person can still answer questions.

- **Owner role:** confirm at least one other owner exists.
- **Repositories and teams:** make sure every repository they were the main contact for has a named replacement.
- **Open pull requests and branches:** reassign reviews, and ask the person to push or close unfinished work.
- **Secrets they set up:** list Actions secrets, deploy keys and integrations they created. You will use this list in Step 5.
- **Knowledge:** a short handoff note on how the repositories build and deploy is worth more than any permission change.

## Step 2: Remove them from the organization

If you manage membership manually, an owner removes the member from the organization. If SCIM or your IdP manages it, remove them there.

What GitHub says happens, from the [removal docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization):

- The person loses access to private forks of the organization's private repositories. They may keep local copies but cannot sync them.
- Forks in other organizations are controlled by those organizations.
- Pending invitations they sent are canceled.
- Membership data is saved for three months. If you re-invite them within that period, their data and private forks are restored.

Removing a member is an organization action. GitHub's removal page does not describe deleting the person's personal account, and you should not expect to control it. It is theirs.

## Step 3: Revoke SAML sessions and credentials (SSO only)

If your organization uses SAML single sign-on, an owner can, per [GitHub's SAML access page](https://docs.github.com/en/organizations/granting-access-to-your-organization-with-saml-single-sign-on/viewing-and-managing-a-members-saml-access-to-your-organization):

- Revoke the linked SSO identity.
- Revoke active SAML sessions.
- Revoke authorized credentials (a personal access token or SSH key).

Read the caveat carefully. Revoking removes only the SAML authorization. The token or key still exists. With SCIM, do the revocation through the IdP. Team sync removes teams mapped to IdP groups.

## Step 4: Review personal access tokens

Personal access tokens (PATs) are where offboarding gaps hide, because there are two kinds and owners can only manage one.

Per [GitHub's token docs](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens), tokens are tied to the user who created them and become inactive if that user loses access to the resource. GitHub recommends fine-grained tokens over classic ones, and classic tokens reach all repositories the user can access.

| Token type | Can an owner see and revoke it in the org UI? | Notes |
| --- | --- | --- |
| Fine-grained PAT | Yes | Owners can list and revoke them |
| Classic PAT | No | Not visible in the owner UI |

For fine-grained tokens, the [owner review page](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization) lets owners open the organization's Settings, then Personal access tokens, then Active tokens, and revoke one or many. The Owner filter appears in the bulk revoke flow. Labels can change, so check your own screen.

For classic tokens, GitHub says that unless you restrict them, any classic token can access organization resources until it expires. The docs say owners can restrict classic tokens, and restricted requests get a 403. Our judgment: if you have not restricted classic tokens, do it as part of offboarding hygiene, since you cannot list them. The docs do not say what removal does to a classic token beyond the "inactive if the user loses access" rule, so do not assume it.

## Step 5: Deploy keys, machine users and Actions secrets

This is the step most checklists skip.

**Deploy keys.** A deploy key attaches to a repository, not a personal account. [GitHub states](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) it is not linked to organization membership, so it stays active when the person leaves. Review the deploy keys on each repository they worked on and delete any you cannot account for.

**Machine users.** GitHub describes machine users as accounts used for automation, and notes their keys, like deploy keys, are usually not protected by a passphrase. If the leaver created or controlled one, change who controls it and rotate its credentials.

**Actions secrets.** [GitHub's secrets page](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions) explains who can manage repository, environment and organization secrets. It does not say secrets are tied to a user, and it does not give rotation advice. Our recommendation, and it is judgment only: if the person could read or set production secrets, rotate them. Rotation is cheap compared with wondering later whether a copy exists.

## Step 6: Licenses and billing

Check the seat count. On volume licensing, the [removal docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) say the paid license count does not automatically downgrade. Someone in finance or IT needs to adjust it, or you keep paying for an empty seat.

## Step 7: Check the audit log

Use the [organization audit log](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization) to confirm removals and to look at the person's recent activity. GitHub says it covers the last 180 days, the web UI shows three months by default, and entries can be exported as JSON or CSV. Entries show the actor, affected user, repository, action, country and time.

Two uses: confirm your own removal events appear, and scan the leaver's final weeks for anything unusual, such as new tokens, new keys or large clones. Interpreting that is a judgment call for your security lead.

## What survives removal

| Item | Survives removal? | Source or basis |
| --- | --- | --- |
| Deploy keys | Yes, stay active | [Deploy key docs](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) |
| Fine-grained PATs | Owner can revoke | [Owner review page](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization) |
| Classic PATs | Not visible to owners; restrict them | Same page; behavior after removal not documented |
| Local clones | Yes, but cannot sync private forks | [Removal docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) |
| Forks in other organizations | Yes, controlled by those organizations | Removal docs |
| Actions secrets | Not documented as user-tied | Rotate anyway (our judgment) |
| Their personal account | Not covered by the removal docs; you do not control it | Our judgment |

Local clones are why [hardware return](/blog/employee-hardware-return-process) belongs on the same checklist. A laptop with a full clone is also a copy of your code.

## Day-by-day sequence and owners

This is a suggested schedule, our judgment rather than GitHub guidance. Adjust it to your risk level.

| When | Task | Owner |
| --- | --- | --- |
| Notice given | Name a second owner if needed; list repos, secrets and keys the person controls | Engineering manager |
| Notice given | Start handover and handoff note | Engineering manager |
| Last day | Remove in IdP, or remove from the organization | IT admin |
| Last day | Revoke SAML sessions and credentials (SSO) | IT admin |
| Last day | Revoke fine-grained PATs; restrict classic tokens | IT admin |
| Last day | Confirm the exit is logged | HR |
| Day 1 | Review and delete deploy keys; rotate shared secrets | IT admin |
| Day 1 | Adjust license count | IT admin or finance |
| Day 30 | Audit log review; confirm nothing re-appeared | IT admin |
| Day 30 | Decide whether to let the three-month reinstatement window lapse | Engineering manager |

Order matters. Identity provider first if it manages membership, then organization removal, then credentials, then shared secrets. Our judgment on why: rotating shared secrets last means you know the account is already gone, so nothing the person could still reach is left holding the old values.

## How to prove it was done

When someone asks later whether a developer's access was fully removed, "we think so" is a weak answer. Record who removed what and when: organization removal, token review, deploy key review, secret rotation, license change. For more on what to keep, see our post on [offboarding compliance records and audit trails](/blog/employee-offboarding-compliance-records-audit-trails).

OffboardSet can help with the tracking part. Each company keeps a list of its tools, and GitHub is one of the presets. For every departure, each tool gets a status of pending, revoked or not applicable, with who revoked it, when, and a note. Access revocation tracking is available from the Starter plan, and see [pricing](/pricing) for details. To be clear, OffboardSet tracks and confirms. It does not connect to GitHub or remove anyone. An owner still does the work in GitHub.

For the wider process, see the [IT offboarding checklist](/blog/it-offboarding-checklist), the guide to [removing employee access from SaaS applications](/blog/remove-employee-access-saas-applications) and the [full employee offboarding checklist](/blog/employee-offboarding-checklist). The same series covers [Google Workspace](/blog/google-workspace-offboarding-checklist) and [Microsoft 365](/blog/microsoft-365-offboarding-checklist).

## FAQs

### Does removing someone from a GitHub organization delete their account?

No, removal is an organization action, and the person's personal GitHub account is theirs, not yours. Per [GitHub's removal docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization), they lose access to private forks of your private repositories, they cannot sync any local copies, and pending invitations they sent are canceled. The docs do not describe account deletion, so do not plan around it.

### Can I get a removed member back, and how long is their data kept?

Yes. GitHub saves membership data for three months after removal. If you re-invite the person within that period, their data and private forks are restored, according to the [removal docs](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization). After that window, treat them as a brand new invitation. Decide whether you want the window open for a departing developer.

### Do deploy keys stop working when the person who added them leaves?

No. [GitHub's documentation](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) says a deploy key attaches to the repository, not a personal account, and is not linked to organization membership, so it stays active. Review the deploy keys on every repository the person touched and delete any you cannot explain.

### Can an org owner revoke a classic personal access token?

Not in the owner UI. Per [GitHub's review page](https://docs.github.com/en/organizations/managing-programmatic-access-to-your-organization/reviewing-and-revoking-personal-access-tokens-in-your-organization), owners can only view and revoke fine-grained tokens there. Unless restricted, a classic token can access organization resources until it expires. Owners can restrict classic tokens, and restricted requests return a 403. If you use SSO, you can also revoke SAML authorization for a credential.

### Do I stop paying for the seat automatically?

Not necessarily. For volume license billing, GitHub says the paid license count does not automatically downgrade after you remove a member. Check the billing settings after removal and adjust the count, or you may keep paying for a seat nobody uses. Put it on the checklist with an owner and a date so it does not get forgotten.
