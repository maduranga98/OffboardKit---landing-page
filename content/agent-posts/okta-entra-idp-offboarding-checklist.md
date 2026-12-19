---
slug: okta-entra-idp-offboarding-checklist
title: "Identity Provider Offboarding Checklist for Okta and Entra ID"
seo_title: "Identity Provider Offboarding Checklist"
description: "An identity provider offboarding checklist for Okta and Entra ID: what to disable first, what stays open afterwards and how to confirm each app lost access"
excerpt: "Disable the leaver in Okta or Entra ID first, then check every app. A side-by-side checklist of what the identity provider cuts off and what it leaves open."
tag: Checklist
icon: key
date: "Dec 19, 2026"
primary_keyword: identity provider offboarding checklist
review: none
qa_verdict: pass
qa_notes: Re-opened all six sources; all claims matched. Softened an unsupported "most IT offboarding plans" line and clarified Okta's 30-day Customer Data timing (after deletion). Internal slugs and product statements verified.
sources:
  - https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm
  - https://help.okta.com/en-us/content/topics/provisioning/lcm/lcm-deprovision-user.htm
  - https://help.okta.com/en-us/Content/Topics/Provisioning/lcm/lcm-automatic-deactivate.htm
  - https://help.okta.com/en-us/content/topics/security/slo/session-revoke.htm
  - https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
  - https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works
---

Disable the leaver's account in your identity provider first, end their sessions, then check that every connected app received the deprovision signal. In Okta you deactivate the user. In Entra ID you clear "Account enabled" and revoke sessions. The provider cannot end sessions and tokens that an app issued itself, so each app still needs a check.

This guide describes Okta and Microsoft Entra ID as documented as of December 2026. Menu names, token lifetimes and provisioning timings change, so confirm click paths in your own admin console. Where a vendor page is silent on a behavior, we say so instead of guessing.

## Why start in the identity provider, and what that does not cover

If your company uses single sign-on, the identity provider (IdP) sits in front of most business apps. Disabling one account there blocks new sign-ins to every app that relies on it. That is why we put the IdP first, and why the [Atlassian](/blog/atlassian-offboarding-checklist) and [GitHub](/blog/github-offboarding-checklist) checklists tell admins to act in the IdP when it provisions users.

The IdP is not the whole job, though. Four gaps matter:

- **Sessions an app already issued.** Microsoft states that after an application issues its own session token, [the app controls access and Entra ID cannot directly revoke that token](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access).
- **Apps that allow direct sign-in.** Microsoft notes that deprovisioning is especially useful for apps that use session tokens or [let users sign in directly without an Entra or Windows Server AD token](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). A password the person set in the app still exists.
- **Apps with no automatic deprovisioning.** Microsoft recommends a process for [apps that need manual deprovisioning](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access).
- **Shared logins and service credentials.** These are not tied to the person's IdP account at all. See [shared accounts and service credentials](/blog/shared-accounts-and-service-credentials-offboarding).

Treat the IdP step as the front door being locked. The rest of this checklist is walking the building.

## Before you start: roles, hybrid setups and which Okta you run

Answer four questions on the offboarding ticket before the last week.

1. **Who has the right role?** In Entra ID, [User Administrator can disable non-admin users, and Privileged Authentication Administrator is needed for admin accounts](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). Disabling registered devices needs at least Cloud Device Administrator. Check Okta admin permissions in your own org the same way.
2. **Is the account admin-level?** Admin leavers need a different admin to act, and a second person to confirm.
3. **Do you run a hybrid directory?** If on-premises Active Directory syncs to Entra ID, [Microsoft recommends disabling the user in Active Directory and resetting the password twice](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access), or once if you can safely assume the account is not compromised. Disabling only in the cloud can leave the on-premises account working.
4. **Which Okta engine is it?** Okta documents some provisioning settings in Classic Engine articles and others for Identity Engine, and labels can differ. Open the page that matches your org before following a click path.

## Okta: deactivate, clear sessions, check app deprovisioning

Okta's own wording matters here, so the steps below stick to what its pages say.

1. **Deactivate the user.** The manual path is [Directory, People, select the user, More Actions, Deactivate](https://help.okta.com/en-us/content/topics/provisioning/lcm/lcm-deprovision-user.htm).
2. **Know what that does.** According to Okta, [deactivated users can no longer access their assigned apps, Okta sessions are stopped and admin roles are revoked](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm). Okta also deprovisions the user from assigned apps if deprovisioning is enabled, except for apps that are inactive, private, system or deprecated.
3. **Clear sessions if you need to.** The [Clear User Sessions action signs the user out of Okta sessions on all devices and browsers](https://help.okta.com/en-us/content/topics/security/slo/session-revoke.htm). That page does not say what happens to sessions inside the apps themselves, so verify those separately.
4. **Check the per-app setting.** In the Classic Engine article, [the "Deactivate Users" option under an app's Provisioning settings deactivates the external account when the user is unassigned or their Okta account is deactivated](https://help.okta.com/en-us/Content/Topics/Provisioning/lcm/lcm-automatic-deactivate.htm). It is a setting you enable per app, so an app that never had it switched on will not clean itself up.
5. **Expect a delay.** Okta runs deactivation as a [background task whose completion time depends on how many users are affected](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm). Do not tick the box when you click the button. Tick it when you have seen the result.

### The Okta group trap

Okta states that deactivating a user [does not remove them from groups](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm). Okta also notes that reactivation may require reassigning some apps, and reactivating a user in the provisioning guide [reassigns their previous integrations](https://help.okta.com/en-us/content/topics/provisioning/lcm/lcm-deprovision-user.htm). Our recommendation, not an Okta statement: if group membership drives app assignment, remove the leaver from groups too. Then an accidental reactivation does not quietly restore access.

## Entra ID: disable, revoke sessions, handle the hybrid case

For a cloud-only Entra environment, Microsoft's steps are:

1. Sign in to the Entra admin center with an account that has the right role.
2. Go to **Users**, then **All users**, and select the person.
3. Under **Account status**, choose **Edit**, clear **Account enabled** and save.
4. On the user's **Overview** page, select **Revoke sessions**.

All four steps are on [Microsoft's revoke access page](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). The same page gives a PowerShell route for repeatable or bulk work: `Update-MgUser` with `-AccountEnabled:$false`, then `Revoke-MgUserSignInSession`, then disabling the user's registered devices.

Two points people miss:

- **Revoking refresh tokens is not the same as ending access instantly.** After the steps above, Microsoft says the user cannot get new tokens for apps tied to Entra ID. Apps using access tokens lose access [when the access token expires, and by default those last 1 hour](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access).
- **Continuous access evaluation helps only for apps that support it.** Microsoft says CAE lets admins revoke session and access tokens for [CAE-capable applications](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). Check which of your apps that covers instead of assuming all of them do.

For company laptops, Microsoft points to Intune: [managed devices can be reset and managed-app data can be wiped, but the device must be online for the action to trigger](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access). Offline devices keep local data. For mailbox, OneDrive and license steps, use the [Microsoft 365 offboarding checklist](/blog/microsoft-365-offboarding-checklist) instead of repeating them here.

## Okta and Entra ID side by side

| Question | Okta | Entra ID |
| --- | --- | --- |
| Main action | Deactivate the user | Clear Account enabled (disable) |
| End provider sessions | Deactivation stops Okta sessions; Clear User Sessions signs out of Okta on all devices and browsers | Revoke sessions on the user's Overview page |
| How apps are told | Deprovisioning to assigned apps, if enabled for the app | Provisioning (SCIM) disables the user in the target app |
| Timing | Background task; time varies with volume | Provisioning typically runs every 20-40 minutes |
| Groups | Memberships are not removed | Provisioning follows scope; nested groups are not read |
| Reversal | Reactivation possible; some apps may need reassigning | Soft-deleted users can be restored for 30 days before hard delete |
| Admin-role leavers | Admin roles are revoked on deactivation | Needs Privileged Authentication Administrator to disable |

Sources: the [Okta deactivation page](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm), the [Okta session page](https://help.okta.com/en-us/content/topics/security/slo/session-revoke.htm), Microsoft's [revoke access page](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access) and [how provisioning works](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works).

## What each step cuts, and when

This is the table most guides skip. It shows what a leaver can still do after the IdP step.

| Layer | Status after the IdP step | What to do |
| --- | --- | --- |
| New sign-in through SSO | Blocked | Nothing more |
| IdP session | Ended by revoke (Entra) or deactivate and clear sessions (Okta) | Confirm in the user's record |
| Access tokens (Entra default) | Work until expiry, 1 hour by default | Wait, or use CAE where the app supports it |
| App session cookie | Controlled by the app; the IdP cannot directly revoke it | Check the app, sign the user out there |
| SCIM or provisioned apps | Disabled on the next provisioning run | Watch provisioning logs for errors |
| Apps outside SSO | Not touched | Remove manually |
| Groups and roles | Okta keeps group memberships | Remove them deliberately |
| Company devices | Not touched by the account change | Wipe or collect via device management |

Microsoft's provisioning page explains the SCIM row. Users who are [unassigned, out of scope, disabled or soft-deleted in Entra are disabled in the target app through an update, and hard-deleted users are deleted](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works). It also describes quarantine and retries, with errors visible in the provisioning logs. A failed provisioning run is a way an app can stay open without anyone noticing, so read the logs for the leaver's apps.

One quirk from the same page: once a user is unassigned from an app, a disable is sent, and [later soft-deletes do not send a delete](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works). If you need the account removed from the app, plan that step inside the app.

## Apps the IdP does not reach

Build a list of everything the IdP cannot see. Start with the sources below.

- **Apps without SSO or provisioning.** Small tools, vendor portals and admin consoles often have local logins. Use the app's own admin page.
- **Apps with local passwords alongside SSO.** The user may be able to sign in directly, which is the case Microsoft flags above.
- **Shared and service credentials.** Rotate them, as covered in [shared accounts and service credentials](/blog/shared-accounts-and-service-credentials-offboarding).
- **Personal API tokens and keys.** These live in the app, not the IdP. Find them in each app's admin settings.
- **Admin-only consoles.** Cloud and code platforms often have separate admin roles. For a worked example, see the [GitHub checklist](/blog/github-offboarding-checklist).

For a general list to compare against, use [how to remove employee access from SaaS applications](/blog/remove-employee-access-saas-applications) and the broader [IT offboarding checklist](/blog/it-offboarding-checklist).

## Deactivate or delete

Disable first, delete later. Deactivation is reversible, and you often need the account to hand over files or read logs.

- **Okta.** Deletion is separate, needs the user to be deactivated first and, per Okta, [cannot be undone](https://help.okta.com/en-us/content/topics/users-groups-profiles/usgp-deactivate-user-account.htm). Okta starts permanent deletion of Customer Data automatically 30 days after the user is deleted.
- **Entra ID.** Disabled users stay in the directory. Soft-deleted users are [hard-deleted 30 days after soft-delete, and the app then receives a delete](https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works) if provisioning still tracks them.

Set a date to delete, write it on the ticket, and check what your own policies say about records before anything is deleted. This is an IT decision, not a legal one, but ask HR if the leaver's data might be needed.

## Day-0 sequence by owner

Use this as a starting plan and adapt it to your tools.

| Order | Step | Owner |
| --- | --- | --- |
| 1 | Confirm last working day and any early-exit risk | HR |
| 2 | Hand over files, tickets and admin duties | Manager |
| 3 | Remove admin roles; disable the account in Okta or Entra ID (hybrid: also in Active Directory) | IT admin |
| 4 | Revoke or clear sessions | IT admin |
| 5 | Wait for the provisioning run, then check each app's user list | IT admin |
| 6 | Sign the user out in apps with their own sessions; remove local logins | App owners |
| 7 | Rotate shared credentials the person knew | App owners |
| 8 | Wipe or collect devices | IT admin |
| 9 | Record the result per app | HR and IT |

For a planned departure, do steps 1 and 2 earlier and schedule step 3 for the exact hour of exit. For an urgent one, do 3 and 4 immediately and let the rest follow the same day.

## Proving it was done

"I disabled the user" is not evidence that Slack, Jira and the finance tool are closed. Keep a short record for each app: what you checked, who did it, when, and a note if something was not applicable. For what auditors tend to ask for, see [offboarding access review and audit evidence](/blog/offboarding-access-review-audit-evidence).

OffboardSet is built for this part. It tracks and confirms access removal. You list your tools, and for each departure every tool gets a status of pending, revoked or not applicable, with who marked it, when, and a note. Overdue alerts and a time-stamped audit trail show what is still open. It does not connect to Okta, Entra ID or any app and does not disable accounts, so the IdP work stays with your admins. The access tracker is on [Starter and above](/pricing).

## FAQs

### Is deactivating a user in Okta enough to remove access to every app?

No. Okta says deactivated users lose access to assigned apps and are deprovisioned where deprovisioning is enabled, but not for inactive, private, system or deprecated apps. It also runs as a background task. Apps outside SSO, local logins and shared credentials need their own checks.

### How long until a disabled Entra ID user loses access?

It depends on the app. Microsoft says apps using access tokens lose access when the token expires, 1 hour by default. Apps with their own session tokens end the session when the token expires or when they react to the synced disabled state. Entra provisioning typically runs every 20-40 minutes.

### Does disabling the user in Entra delete them from SaaS apps?

Not by default. Microsoft says users who are disabled, out of scope or soft-deleted in Entra are disabled in the target app through an update. Deletion in the app happens when the user is hard-deleted, which Entra does 30 days after soft-delete, with the unassignment caveat noted above.

### Should I delete the IdP account or just deactivate it?

Deactivate or disable first. It is reversible and keeps the account available for handover and log review. Okta deletion is permanent and cannot be undone. Delete after a date you set on the offboarding ticket, once you have confirmed that no app still depends on the account.

### What about apps that are not behind SSO?

The IdP cannot reach them. List them, assign an owner and remove the user in each app directly. Microsoft recommends a defined process for apps needing manual deprovisioning. Include shared logins and API tokens, then record the result for each one.

### Does Okta deactivation remove group memberships?

No. Okta states that deactivated users are not removed from groups. If groups assign apps, a later reactivation could restore access. Removing the leaver from groups as part of offboarding is our recommendation, not an Okta requirement.
