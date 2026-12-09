---
slug: github-offboarding-checklist
title: "GitHub Offboarding Checklist: Remove a Leaver Safely, Step by Step"
seo_title: "GitHub Offboarding Checklist for Admins"
description: "A GitHub offboarding checklist for owners: remove or suspend the account, then handle deploy keys, secrets, forks and licenses the leaver still touches."
excerpt: "Removing someone from your GitHub org is only step one. A checklist covering account types, what stops, what does not, and who owns each step."
tag: Security
icon: key
date: "Dec 9, 2026"
primary_keyword: github offboarding checklist
review: none
qa_verdict: pass
qa_notes: Re-fetched all four GitHub sources and confirmed claims; replaced unsourced team-vs-org claim with sourced IdP-group guidance, reworded machine-user passage as our recommendation, removed unsourced contractor generalization.
sources:
  - https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization
  - https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding
  - https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys
  - https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions
---

To offboard someone from GitHub, remove them from your organization (or suspend them through your identity provider if you use Enterprise Managed Users). Then handle what is not tied to the person: deploy keys, machine-user accounts and shared secrets. Finally, confirm the result, check licenses and record who did what and when. Removal alone does not finish the job.

This guide is for the org owner or IT lead who has to close out a developer's access. It reflects GitHub's documentation as of December 2026. GitHub changes its interface and plans often, so each claim names its scope and links to the page that supports it.

## Before you start: know which kind of account setup you have

The right steps depend on how people join your GitHub organization. Check this first, because it decides whether you act in GitHub or in your identity provider (IdP).

| Setup | How you offboard | What happens to the account |
| --- | --- | --- |
| Personal accounts, manual membership | Remove the person from the organization in GitHub | The person keeps their own GitHub account |
| Personal accounts with SCIM or an IdP | Remove them from the GitHub app and linked groups in the IdP | The person keeps their own GitHub account |
| Enterprise Managed Users (EMU), GitHub Enterprise Cloud | Suspend by removing them from the GitHub app in the IdP | The account is suspended, not deleted |

Per [GitHub's removal guide](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization), if membership is managed through SCIM or an IdP, you remove the user from the GitHub app in the IdP and from any linked IdP groups instead of using the People page. For EMU, check the member type first. If it says "Managed by IdP groups", remove the user from those linked groups.

Also decide who does what. GitHub steps are done by an organization owner inside GitHub. Revoking access in other tools is a different task for a different owner, which is why a single tracked checklist helps (more on that near the end).

## Step 1: Remove or suspend the account

For a manually managed organization, [GitHub documents these steps](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization):

1. Open your profile picture menu and choose Organizations.
2. Open the organization, then People.
3. Select the member or members to remove.
4. Use the dropdown on the selected members and choose Remove from organization.
5. Review the list and confirm with Remove members.

For an Enterprise Managed Users setup on GitHub Enterprise Cloud, you suspend the account through the IdP. The user then shows as suspended on the enterprise People page. GitHub is explicit that ["it is not possible to remove a managed user account from the enterprise completely"](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding), so do not wait for the account to disappear.

Two side effects to know about from the same removal guide: pending invitations the removed member sent are canceled, and the person loses access to private forks of your organization's private repositories.

Do this on the person's last day, at the time access should end, not at the end of the week. If your offboarding checklist counts tasks back from the last working day, put this near the top.

## What stops working and what does not

This is where most offboarding gaps live. The table separates what GitHub documents as ending from what is not tied to the person and keeps working.

| Item | Stops when you remove or suspend? | Source or note |
| --- | --- | --- |
| Access to private and internal resources of the enterprise and its orgs | Yes, on GitHub Enterprise Cloud | [GitHub offboarding concepts](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) |
| Personal access tokens, SSH keys and app authorizations, for enterprise and org resources | Yes, on GitHub Enterprise Cloud, per GitHub | Same page. Re-adding the user restores them |
| Pending invitations they sent | Yes, they are canceled | [Removal guide](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) |
| The person's own GitHub account (personal accounts) | No. They can still sign in and use GitHub generally | GitHub offboarding concepts |
| Commits, issues, pull requests, comments | No. They remain in org-owned repositories | GitHub offboarding concepts |
| Deploy keys | No. A deploy key belongs to the repository, not a person | [Deploy keys docs](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) |
| Local clones on their laptop | No. They cannot sync them, but may keep the copies | Removal guide |
| Forks in other organizations | No. Those organizations control them | Removal guide |
| Secrets they knew | No. Nothing about removal changes a secret value | Our reasoning, see Step 3 |

The token and key behavior comes from the Enterprise Cloud documentation. We did not find equivalent wording for other plans, so if you are on Free or Team, verify token and key behavior yourself rather than assuming it matches.

## Step 2: Check team, collaborator and enterprise access

Removing the person from the organization is not always the same as removing every path to your code. Work through these.

- **Teams and IdP groups.** If a member's type shows "Managed by IdP groups", GitHub says to remove the user from the linked IdP groups, as the [removal guide](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) describes. After removal, check the People page and your team lists to confirm the person is gone.
- **Outside collaborators.** On personal-account enterprises, GitHub says outside collaborators are the exception: they must be [removed from each repository separately](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding). Check your contractor list against each repository.
- **Internal repositories in other orgs.** If the person still belongs to another organization in your enterprise, they keep access to internal-visibility repositories in the organization they left, per the [removal guide](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization).
- **Unaffiliated members.** GitHub notes that removing someone from every organization is often not enough. A personal-account user is removed from the enterprise only if the enterprise uses personal accounts, the unaffiliated users policy is disabled, and the user holds no enterprise owner or billing manager role. Otherwise they remain, as an owner or billing manager, or as an unaffiliated user.
- **Enterprise roles.** Unaffiliated users lose access to internal repositories but keep enterprise roles and directly granted Copilot licenses. Check the enterprise People page, not just the org.

If the leaver was an owner or billing manager, treat that as its own task: reassign the role before or alongside removal.

## Step 3: Deploy keys, machine users and shared secrets

This step is where "we removed them" and "they have no access" part ways.

**Deploy keys.** A deploy key is attached to a repository, and [GitHub documents](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) that it stays active if the person who created it leaves. Review each repository's deploy keys and delete any the leaver added that you do not need. Replace the ones you do need with a key you generate and store properly.

**Machine users.** GitHub's deploy keys page describes a machine user as an account created for automation that no human uses directly. That page does not say what happens to a machine user when its creator leaves. As our recommendation, not GitHub guidance: if the leaver set one up, confirm who holds its credentials and recovery email, and move them to a team-owned mailbox.

**Secrets.** GitHub's documentation on [using secrets in GitHub Actions](https://docs.github.com/en/actions/security-for-github-actions/security-guides/using-secrets-in-github-actions) describes who can manage them: write access for repository secrets, admin access for environment secrets, and organization owners for organization secrets, with an access policy that limits which repositories can use an org secret. That page does not cover rotation or departing users, so what follows is our recommendation, not GitHub guidance.

Ask one question per secret: could the leaver have read this value? If the answer is yes or maybe, rotate it. Start with these:

1. Cloud and deployment credentials stored as organization secrets.
2. Repository and environment secrets in repos the person could administer.
3. Credentials the person pasted into shared docs, chats or local `.env` files.
4. Webhook signing secrets and third-party API keys used in CI.

Record the rotation date next to the person's name. It is the item most often skipped, because nothing in the GitHub removal flow prompts for it.

## Step 4: Forks, local copies and ex-employee reminders

You cannot reach into someone's laptop. GitHub says a removed member [may keep local copies but cannot sync them with your repositories, and that you are responsible for making sure former members delete confidential information and intellectual property](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization).

Practical ways to meet that responsibility, as our suggestion:

- Send a short written reminder on the last day that company code and data must be deleted from personal devices and accounts.
- Include forks the person created in their own personal account or in other organizations, since forks in other organizations are controlled by those organizations.
- Return and wipe company laptops through your normal hardware process. See our [employee hardware return guide](/blog/employee-hardware-return-process).
- Ask for a short written confirmation, and file it with the offboarding record.

## Step 5: Licenses and billing

Removing a member does not always change your bill. For volume-license billing, [GitHub says removal does not automatically reduce the paid license count](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization). To pay for fewer licenses, follow GitHub's plan downgrade steps.

On Enterprise Cloud, the removed user stops consuming enterprise licenses, including GitHub Enterprise and Copilot, but [the change may not show up on the bill until the next billing cycle](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding). Add a calendar reminder to compare the invoice with your seat list after the next cycle.

## Restoring access and the three-month window

GitHub keeps a removed member's membership data for three months. If you reinvite them within that window, [you can restore their data and any private forks they owned](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization).

This cuts both ways. It helps if you removed the wrong person or a contractor returns. It also means you should not treat removal as the point where every trace is gone. For EMU on Enterprise Cloud, GitHub says re-adding the user restores their tokens, keys and app authorizations, so a reinstated person needs a deliberate access review, not a quiet re-add.

## A day-by-day sequence with owners

Use this as a starting template. Adjust days to your own policy.

| When | Task | Owner |
| --- | --- | --- |
| Before last day | Identify account type, owner or billing manager roles, and outside-collaborator access | Org owner |
| Before last day | List repos, deploy keys and machine users the person created | Engineering lead |
| Last day | Remove from org, or suspend via IdP | Org owner |
| Last day | Check teams, outside-collaborator access and other enterprise orgs | Org owner |
| Last day | Send the delete-local-copies reminder | HR or manager |
| Day 1 | Rotate secrets the person could read, replace their deploy keys | Engineering lead |
| Day 1 | Reassign any machine-user credentials and recovery email | Engineering lead |
| Next billing cycle | Compare seats and invoice, reduce licenses if needed | Finance or org owner |

For the wider IT picture beyond GitHub, pair this with our [IT offboarding checklist](/blog/it-offboarding-checklist) and the guide to [removing employee access from SaaS applications](/blog/remove-employee-access-saas-applications).

## How to prove it was done

Auditors and your own security team will ask the same questions: who removed the account, when, and what happened to the secrets? GitHub will not hold your internal checklist. You need a record outside it.

OffboardSet can serve as that record. Its access-revocation tracker (Starter plan and above) lets you list your own tools, GitHub included, and mark each one pending, revoked or not applicable for every departure, with who did it, when, and a note. Overdue alerts and an audit trail show what is still open. To be clear, OffboardSet does not connect to GitHub or remove anyone for you. An org owner does the GitHub work, then you track and confirm it. Role-based checklist templates let you assign owners and deadlines counted back from the last working day. See [pricing](/pricing) for plan details.

For more on keeping that evidence, read about [records and audit trails in offboarding](/blog/employee-offboarding-compliance-records-audit-trails) and the general [employee offboarding checklist](/blog/employee-offboarding-checklist).

## FAQs

### Does removing someone from the org delete their GitHub account?

No, not for personal accounts. The person keeps their own GitHub account and can still use GitHub generally, as [GitHub's offboarding documentation](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding) explains. With Enterprise Managed Users, the account is suspended through the identity provider, and GitHub says a managed user account cannot be removed from the enterprise completely. Their commits, issues and pull requests stay in your repositories either way.

### Do their personal access tokens and SSH keys stop working?

On GitHub Enterprise Cloud, GitHub says personal access tokens, SSH keys and app authorizations stop working for enterprise and organization resources once the user is removed or suspended, per its [offboarding concepts page](https://docs.github.com/en/enterprise-cloud@latest/admin/concepts/identity-and-access-management/user-offboarding). We did not verify the same behavior on other plans. Check your plan's documentation, and still review deploy keys and secrets, which are separate.

### Do deploy keys stop when the person leaves?

No. [GitHub's deploy key documentation](https://docs.github.com/en/authentication/connecting-to-github-with-ssh/managing-deploy-keys) says a deploy key is attached to the repository, not to a person, and stays active if its creator is removed. Review the deploy keys on every repository the leaver administered, delete the ones you do not need, and replace the rest with keys your team controls.

### Can I restore a removed member?

Yes, within a window. GitHub keeps membership data for three months, and [reinviting the person in that time restores their data and any private forks they owned](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization). After that, treat them as a new member. If you reinstate someone, review their access deliberately instead of restoring everything by default.

### Does removing a member reduce my GitHub bill?

Not automatically on volume-license billing. [GitHub states](https://docs.github.com/en/organizations/managing-membership-in-your-organization/removing-a-member-from-your-organization) that removal does not reduce the paid license count, and you must follow the plan downgrade steps. On Enterprise Cloud, license use stops but the bill may only change at the next billing cycle. Compare the invoice with your seat list after that cycle.
