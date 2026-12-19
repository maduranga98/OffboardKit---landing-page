---
slug: okta-entra-idp-offboarding-checklist
title: "Identity Provider Offboarding Checklist: Okta and Entra ID Steps for Leavers"
seo_title: "IdP Offboarding Checklist: Okta and Entra"
description: "An identity provider offboarding checklist for IT admins: Okta suspend vs deactivate, Entra disable vs delete, what the IdP cannot end, and a day plan."
excerpt: "Disabling a user in Okta or Entra ID does not close every door. Here is what each state does, what stays open, and how to track the apps your IdP cannot reach."
tag: Security
icon: shield
date: "Dec 19, 2026"
primary_keyword: identity provider offboarding checklist
review: none
qa_verdict: pass
qa_notes: Re-fetched all 5 vendor pages; fixed unsourced reversibility cells in the state table, softened the Universal Logout claim to match the page's condition, and removed an inference about group-derived assignments. All internal links resolve; product statements match product-facts.
sources:
  - https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm
  - https://help.okta.com/oie/en-us/Content/topics/users-groups-profiles/usgp-end-user-states.htm
  - https://help.okta.com/oie/en-us/content/topics/apps/universal-logout-amfa.htm
  - https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
  - https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works
---

Do the identity provider first. Clear the leaver's sessions, then disable the account (suspend or deactivate in Okta, turn off "Account enabled" in Entra ID), then confirm that each connected app actually lost access. Finally, track every app the IdP cannot reach, such as direct logins and API tokens. The IdP is the first step, not the whole offboarding.

This guide covers Okta and Microsoft Entra ID as described in each vendor's documentation in December 2026. Admin menus change, so treat click paths as a guide and check your own console. Where the documentation is silent, we say so. For Microsoft 365 mailbox, OneDrive and license steps, see our [Microsoft 365 offboarding checklist](/blog/microsoft-365-offboarding-checklist). This post stays at the identity and app-provisioning layer.

## Before you start: what your IdP actually controls

Three questions decide how much work is left after you disable the account.

1. **Which apps sign in through the IdP?** Single sign-on apps depend on the IdP. Apps with their own local passwords do not.
2. **Which apps are provisioned?** Provisioning (usually SCIM) means the IdP creates, updates and disables the account inside the app. Without it, the app account can survive after the IdP account is gone.
3. **Who has the right role?** In Entra ID, [the User Administrator role can revoke access for non-admin users, and the Privileged Authentication Administrator role is needed for admins](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). Check this before the last day, not during it.

Write the answers down as three lists: SSO only, SSO plus provisioning, and outside the IdP. The third list is where most leftover access hides. Our guide to [removing employee access from SaaS applications](/blog/remove-employee-access-saas-applications) covers how to find those apps.

## Suspend, deactivate or delete: what each state does

The words differ between vendors, and the effects differ more than the words suggest. The table below keeps each fact tied to the page that states it.

| | Okta suspend | Okta deactivate | Entra disable | Entra delete |
| --- | --- | --- | --- | --- |
| Access to apps | [User cannot access apps, the Admin Console or the dashboard](https://help.okta.com/oie/en-us/Content/topics/users-groups-profiles/usgp-end-user-states.htm) | [Deactivated users lose access to assigned apps](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm) | User cannot get new tokens after sessions are revoked; see the timing section below | Soft-delete behaves like disable for provisioning; see the downstream section |
| App assignments | [Kept](https://help.okta.com/oie/en-us/Content/topics/users-groups-profiles/usgp-end-user-states.htm) | [Removed](https://help.okta.com/oie/en-us/Content/topics/users-groups-profiles/usgp-end-user-states.htm) | Not stated as removed | Not stated |
| Group membership | Not stated on the pages reviewed | [Users are not removed from any groups](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm) | Not stated | Not stated |
| Reversibility | [Profile stays editable](https://help.okta.com/oie/en-us/Content/topics/users-groups-profiles/usgp-end-user-states.htm); assignments are kept | [Reactivation may require reassigning some apps](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm) | Not stated on the pages reviewed | [Permanent deletion 30 days after soft-delete, or earlier if done manually](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works) |

Two details are easy to miss.

- In Okta, [suspension keeps app assignments and admin roles](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm). A suspended account with an admin role is blocked, but the role is still attached. If you plan to bring the person back, that is useful. If they are leaving for good, deactivate.
- In Okta, [a deactivated user's password is permanently deleted](https://help.okta.com/oie/en-us/Content/topics/users-groups-profiles/usgp-end-user-states.htm). That is one more reason to treat deactivation as the real exit state.

Our recommendation: suspend only when the person might return within days (a disputed dismissal, a leave that turned into a resignation). For a confirmed leaver, deactivate in Okta and disable in Entra on the last working day.

## Okta steps

Do these in order. Okta labels and menus vary by release.

1. **End Privileged Access first if you use it.** [Okta says Privileged Access must be ended before deactivating a user](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm).
2. **Clear user sessions.** In the Admin Console, [go to Directory, People, select the user, then More Actions, Clear user sessions](https://help.okta.com/oie/en-us/content/topics/apps/universal-logout-amfa.htm). Tick the option to include logout-enabled apps and Okta API tokens if it is offered. That option invokes Universal Logout. [The page says the action clears active IdP sessions and revokes refresh and access tokens](https://help.okta.com/oie/en-us/content/topics/apps/universal-logout-amfa.htm), and it describes this for the case where "keep me signed in" is not selected.
3. **Deactivate the user.** Okta describes the result as [a move from Active to Deactivated](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm).
4. **Allow for the background task.** [Deactivation runs as a background task, and large batches can take significant time](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm). Check the user's final status instead of assuming it finished.
5. **Delete later, if ever.** [Users must be deactivated before they can be deleted, and deletion cannot be undone](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm). Okta also notes that technical and billing contacts cannot be deleted, so reassign those roles for any leaver who holds them.

Important limit: the Universal Logout page we reviewed does not say that sessions inside downstream apps end, and it points to a separate page for supported apps. Do not assume that clearing sessions or deactivating in Okta closes a session the app already issued. Check the apps you care most about, or end the session in the app itself.

## Entra ID steps

These steps are specific to the identity layer. Password reset, sign-out, mailbox and license handling for Microsoft 365 are in the [Microsoft 365 checklist](/blog/microsoft-365-offboarding-checklist).

1. **Disable the account.** In the admin center, [go to Entra ID, Users, All users, select the user, edit Account status, clear Account enabled, and save](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access).
2. **Revoke sessions.** [Use Revoke sessions on the user's Overview page](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). Scripting fans can use [the Graph PowerShell command Revoke-MgUserSignInSession](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access).
3. **Handle hybrid accounts in Active Directory.** For a synced account, [disable it in on-premises AD and reset the password twice, or once if you are sure the account is not compromised](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access).
4. **Deal with devices.** Microsoft notes that [an Intune wipe needs the device to be online](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access), so a laptop in a drawer will not wipe until it connects.
5. **Do not hard-delete yet.** Keep the account in the disabled or soft-deleted state until you have checked downstream apps. The next section explains why.

## What happens downstream: provisioning behavior

If an app is provisioned from Entra ID, the account state you choose decides what the app receives. Microsoft's provisioning documentation says:

| Event in Entra ID | What the target app receives |
| --- | --- |
| [User is disabled, soft-deleted, unassigned from the app, or falls out of scope](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works) | A disable update (SCIM active=false) |
| [Hard delete, which is 30 days after soft-delete](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works) | A DELETE request |
| [Manual permanent delete](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works) | A DELETE request, sent earlier |
| [Unassigned from the app](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works) | A disable, after which the user is no longer managed, so no later delete follows |

The practical effect: after a normal disable, downstream accounts may sit disabled for about a month before any delete arrives. That may be fine, but if the app bills per active or provisioned user, or you need the record gone, handle it in the app. [Gallery apps can differ, and some receive a delete instead of a disable](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works), so read the behavior for your specific apps.

Other edge cases from the same page:

- [Nested groups cannot be provisioned, only immediate members](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works). If access came through a nested group, check what the app actually sees.
- [Losing membership in a dynamic group counts as a deprovisioning event](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works). An attribute change in HR data can remove access in a way nobody scheduled.
- [Errors are retried and appear in the provisioning logs](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works). Look there when an app still shows an active account. [A quarantined job drops to one cycle a day and is disabled after four weeks](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works), so a long-broken connector can quietly skip your leaver.

### Timing: when does access actually stop

Microsoft is direct that disabling an account does not end everything at once.

- [Access tokens last one hour by default](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). After revocation the user cannot get new tokens, but apps that rely on a valid access token lose access when it expires.
- [Entra cannot directly revoke a session token that an application issued](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). The app may never send the user back to Entra while its own token is valid.
- [Entra app provisioning typically runs automatically every 20 to 40 minutes](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access), so a provisioned app may lag behind the disable.
- [Continuous access evaluation applies to apps that support it](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). It does not help apps that do not.
- Apps where people sign in directly with a local password are outside Entra's control entirely.

The same logic applies to Okta. The documentation we reviewed confirms Okta-side effects (access to assigned apps lost, assignments removed on deactivation), not what an already-open session in a third-party app does. Treat the sensitive apps as needing their own check.

## Apps the IdP cannot reach

[Microsoft's guidance is to automate provisioning and deprovisioning where you can, and to keep a manual process for apps that cannot be provisioned](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). That manual process needs a list and an owner. Typical gaps:

- SaaS tools on a free or lower tier without SSO or SCIM
- Apps where the leaver created a local login before SSO was rolled out
- Personal access tokens and API keys, which sit outside user sessions
- Shared logins, which no IdP rotation will change. See [shared accounts and service credentials](/blog/shared-accounts-and-service-credentials-offboarding)
- Vendor portals, domain registrars and ad accounts owned by one person

For GitHub or Atlassian, the IdP-first rule has product-specific wrinkles. Our [Atlassian offboarding checklist](/blog/atlassian-offboarding-checklist) and [GitHub offboarding checklist](/blog/github-offboarding-checklist) show how those two handle it.

This is where a tracker earns its place. OffboardSet is an access-revocation tracker, not automation. Each company keeps a list of its own tools, and for every departure each tool is marked pending, revoked or not applicable, with who revoked it, when, and a note. It does not connect to your apps or disable accounts, so someone still removes the access. What it gives you is one place to confirm that they did. The tracker is available from the Starter plan; see [pricing](/pricing).

## Day-by-day sequence and owners

| When | Step | Owner |
| --- | --- | --- |
| Before the last day | Confirm admin role holders, list SSO, provisioned and outside-IdP apps, end Okta Privileged Access if used | IT admin |
| Before the last day | Check the leaver for technical or billing contact roles and reassign them | IT admin |
| Last day, at exit | Clear sessions, then suspend, deactivate or disable in the IdP; revoke sessions; hybrid AD disable and password reset | IT admin |
| Last day, after | Confirm the Okta background task finished; check provisioning logs for errors | IT admin |
| Day 1 to 2 | Work through the outside-IdP list: local logins, tokens, shared credentials, marking each in your tracker | App owners |
| Day 1 to 2 | Check one or two sensitive apps for any live session | IT admin |
| Week 1 | Mailbox, files and licenses handled per your productivity suite checklist | IT admin and manager |
| Day 30 or later | Delete only if policy allows; note the downstream delete that follows a hard delete | IT admin |
| Close | Keep the record of who revoked what and when; see [access review and audit evidence](/blog/offboarding-access-review-audit-evidence) | HR and IT |

## Mistakes that leave access open

- **Assuming deactivation ends every app session.** The Okta pages we reviewed describe Okta-side effects. The Entra documentation says app-issued session tokens are outside its reach. Verify instead of assuming.
- **Suspending instead of deactivating a confirmed leaver.** [Suspension keeps app assignments and admin roles](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm).
- **Deleting the Entra user straight away.** A rushed hard delete skips the review window, and the downstream DELETE then goes out with no chance to export or reassign data.
- **Unassigning the user from one app and calling it done.** In Entra, [an unassigned user is disabled in the app and then no longer managed](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works), so nothing later cleans up the account.
- **Forgetting the leaver's admin role or technical contact status.** Okta will not let you [delete technical and billing contacts](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm).
- **Trusting a silent provisioning job.** Check logs for errors and quarantine status, as described above.
- **Skipping the record.** If an auditor or manager asks later who removed what, "the IdP handled it" is not evidence.

## FAQs

### What is the difference between suspend and deactivate in Okta?

Suspended users cannot access apps, the Admin Console or the dashboard, but [their app assignments are unaffected and the profile stays editable](https://help.okta.com/oie/en-us/Content/topics/users-groups-profiles/usgp-end-user-states.htm). Deactivation [removes app assignments and permanently deletes the password](https://help.okta.com/oie/en-us/Content/topics/users-groups-profiles/usgp-end-user-states.htm). Reactivating a deactivated user may mean reassigning some apps. Use suspend for temporary holds and deactivate for confirmed leavers.

### Does disabling a user in Entra ID log them out immediately?

Not fully. After you revoke sessions, the user cannot get new tokens, but [access-token apps lose access only when the token expires, and the default lifetime is one hour](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). Microsoft also says Entra cannot directly revoke a session token issued by an application. Apps that support continuous access evaluation can react faster.

### How long until connected apps lose access?

It depends on the app. Entra provisioning [typically runs every 20 to 40 minutes](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access), and the app then receives a disable update. An app that issued its own session token, or one that uses local logins, can keep working until that session ends or someone removes the account by hand. Test your most sensitive apps instead of relying on a general number.

### Should I delete the account on the last day?

Usually no. In Okta, [deletion cannot be undone and requires deactivation first](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm). In Entra, a hard delete [sends a DELETE to provisioned apps](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works), and it happens automatically 30 days after soft-delete. Disable first, check downstream apps, and delete when your retention policy says you can.

### Does deactivating a user in Okta remove their group memberships?

No, according to Okta's documentation: [deactivated users are not removed from any groups](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm). Okta says app assignments are removed on deactivation, but if you use groups for other purposes, such as distribution or policy, clean those up separately. To record each of those cleanups, you can [start a free trial of OffboardSet](https://app.offboardset.com/signup) on the Starter or Growth plan.
