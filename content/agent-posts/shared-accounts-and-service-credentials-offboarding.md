---
slug: shared-accounts-and-service-credentials-offboarding
title: "Shared Accounts and Service Credentials: How to Offboard Them Safely"
seo_title: "Shared Account Offboarding: Rotate Credentials"
description: "How IT and HR admins find, rotate and hand over shared logins, API keys and service accounts when an employee leaves, without causing an outage."
excerpt: "Disabling a leaver's own account does not touch the shared logins, keys and service accounts they knew. Here is how to list, rotate and prove it, step by step."
tag: Security
icon: key
date: "Dec 11, 2026"
primary_keyword: shared accounts offboarding
review: none
qa_verdict: pass
qa_notes: Opened all 6 sources and confirmed every vendor claim and quote; internal slugs exist; product section matches product-facts (tracker, Starter+/Growth+, no integrations). No text changes needed.
sources:
  - https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html
  - https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
  - https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html
  - https://docs.cloud.google.com/iam/docs/key-rotation
  - https://support.1password.com/offboarding/
  - https://bitwarden.com/resources/it-offboarding-checklist.md
---

Disabling a leaver's own account does not stop any shared login, API key or service account they knew, because those work for anyone holding the secret. List everything they could use when notice is given, rotate it on or before the last day (immediately for an involuntary exit), swap in new keys before deleting old ones, and record who did what.

This guide covers the credentials that sit outside a person's own identity: shared logins, vendor portals, root accounts, cloud keys, service accounts and CI secrets. Vendor details reflect documentation as of December 2026, and each step links to the page it comes from. For the full access sweep, see the [IT offboarding checklist](/blog/it-offboarding-checklist).

## Why disabling their account is not enough

When you suspend someone in your identity provider, you remove what is tied to them: their sign-in, their sessions, their licenses. A shared credential is not tied to them. It is a secret that several people know, so it keeps working after they leave.

Bitwarden makes the same point in its offboarding guidance: a shared login such as a vendor portal password [stays valid until the password rotates](https://bitwarden.com/resources/it-offboarding-checklist.md). That is vendor guidance, not a standard, but the logic is simple. Long-lived keys behave the same way. AWS [recommends updating IAM user access keys](https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html) when needed, "such as when an employee leaves your company".

Three kinds of credential survive a normal account shutdown:

- **Secrets the person could read**, such as shared passwords, vendor portal logins and recovery codes.
- **Secrets the person created**, such as access keys, tokens and service account keys, which often sit in scripts and CI settings.
- **Identities the person owned**, such as a service account, a root account email or a vendor account registered to their mailbox.

## Step 1: Build the "what did they know" list at notice

Do this when notice is given, not on the last day. The leaver can still answer questions, and you have time to schedule rotations in a quiet window. Bitwarden's guidance also says to [identify shared logins before departure and schedule their rotation](https://bitwarden.com/resources/it-offboarding-checklist.md).

Pull the list from these places:

1. **Password manager reports.** Check which vaults, collections or folders the person could open. 1Password tells admins that for Owners or Administrators, [assume they accessed every password in the vaults they can manage](https://support.1password.com/offboarding/). Its business usage report can help you prioritize.
2. **Admin roles.** List every console where they held an owner, admin or billing role, including cloud accounts, domain registrars, DNS, payment tools and ad accounts.
3. **Keys and secrets they created.** Check cloud consoles for keys created under their name, CI and CD secret stores, and automation that runs under a personal token.
4. **Vendor portals.** Include portals registered to their email address, since a password reset goes to their mailbox.
5. **Ask them and their manager.** A short written "what do you log in to that others also use" question catches what reports miss.

If you have no password manager, this step is slower, but the method is the same: interview, then search the places above. Treat anything you cannot rule out as needing rotation.

## Credential types at a glance

Not every credential needs the same treatment. Use this table to decide.

| Credential type | How to find it | What to do | Who owns it afterward | What can break |
| --- | --- | --- | --- | --- |
| Shared human login (tool or social account) | Vault reports, collections, interview | Change the password, reset MFA if shared | Named team owner | Anyone with the old password, including integrations |
| Vendor portal login | Vault, finance and IT lists, mailbox search | Change password, move the account email to a group mailbox | Function owner (finance, IT) | Password resets sent to the leaver's inbox |
| Root or owner account | Cloud and domain account settings | Move recovery email to a group address, rotate password and MFA | Two or more named admins | Locked-out recovery if one person held everything |
| Cloud access key (IAM user) | Console key list, "Access key age" and last-used data | Create new, update consumers, deactivate old, delete later | Service or team owner | Any script still using the old key |
| Service account key | Cloud console, key inventory | Same sequence, or replace with a keyless method | Team that runs the workload | Jobs and apps using the old key |
| API token or secret in CI | CI settings, repo secrets, config files | Issue a new token from a shared or service identity, update, revoke old | Platform or engineering lead | Pipelines that fail on the next run |

## Step 2: Rotate shared passwords and take over ownership

For shared human logins, the sequence is short.

1. Move ownership first. Make sure a named person on the team holds the account, so rotation does not strand it.
2. Change the password in the vault, then check any integration or script that used the old one.
3. Reset MFA if the second factor was a shared device or authenticator the leaver had.
4. Update the account email or recovery contact if it points at the leaver.
5. Record the rotation (see the evidence section below).

1Password's offboarding page breaks the process into four steps: [move data, suspend access, change shared passwords, then remove the team member](https://support.1password.com/offboarding/). The order matters. It also warns that deleting an account [permanently removes items saved in an Employee vault, with no way to recover them](https://support.1password.com/offboarding/), so move anything the business needs before you remove the person. That is that vendor's behavior for its own product, so check how your own tool handles deletion.

If you provision accounts through an identity provider, 1Password says to deprovision there first. Do not delete in the vault and leave the identity provider entry active.

## Step 3: Rotate cloud and service account keys without an outage

The risk with keys is not rotating them. It is deleting the old one while something still depends on it. AWS and Google Cloud both document a sequence that avoids that.

### AWS IAM user access keys

AWS's procedure, [as documented for IAM users](https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html), runs like this:

1. While the first key is still active, create a second access key.
2. Update all applications and tools to use the new key.
3. Check the **Last used** information for the old key. AWS suggests waiting several days and then checking for any use.
4. Deactivate the old key instead of deleting it, even if it shows no use.
5. Confirm applications work on the new key. If something breaks, reactivate the old key and update that application.
6. After a period long enough to be sure, delete the old key.

To find keys worth reviewing, AWS notes you can add an **Access key age** column to the IAM users table. The same page lists CLI commands for each step (`create-access-key`, `get-access-key-last-used`, `update-access-key`, `delete-access-key`).

### Google Cloud service account keys

Google Cloud documents [five steps](https://docs.cloud.google.com/iam/docs/key-rotation): find the keys due for replacement, create new keys for the same service accounts, replace them in every application, disable the replaced keys and monitor, then delete them. Its guidance is to rotate routinely at least every 90 days, and [immediately if a key may be compromised](https://docs.cloud.google.com/iam/docs/key-rotation). A leaver who held a key is a reasonable trigger to treat it as possibly exposed, though that judgment is yours.

### Timing

Our recommendation, not a vendor rule: for a planned exit, create the new credentials before the last day and finish the swap by it. For an involuntary exit, rotate the credentials the person could reach straight away, accept a short disruption, and tidy afterward. The deactivate-then-delete pause is what lets you recover quickly if a hidden consumer fails.

## Step 4: Service accounts and bots, who owns them now

A service account created by a leaver is easy to forget, because nobody logs in as it. Bitwarden's guidance says to [transfer ownership of any service accounts the person controlled](https://bitwarden.com/resources/it-offboarding-checklist.md) on the separation day.

For each one, answer three questions:

- **Who runs the workload?** That team owns the account now, in writing.
- **Is the person's own key separate?** A personal access key or token under the leaver's identity is a different credential from the service account's key. Revoke the personal one and rotate the shared one.
- **Does it need a key at all?** If the answer is no, retire the key (see the next section).

For GitHub specifically, deploy keys and Actions secrets have their own handling in our [GitHub offboarding checklist](/blog/github-offboarding-checklist), and Slack tokens and apps are covered in the [Slack offboarding checklist](/blog/slack-offboarding-checklist).

## Fix the cause so the next exit needs no rotation

Rotation treats the symptom. The sources below point at the cause, which is secrets tied to individuals. These are recommendations from vendor documentation, so adapt them to your setup.

- **Group mailbox for root accounts.** AWS says to use an email address managed by the business that forwards to a group, which reduces response delays [even if individuals have left the business](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html). It also says no one person should have both the recovery inbox and the phone number.
- **Roles instead of long-lived keys.** AWS recommends that human users use federation and temporary credentials, and that [workloads use IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) where possible. A role has no password or access key to hand over.
- **Regular cleanup.** AWS also recommends you [regularly review and remove unused credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html), using last-accessed information.
- **No shared root keys.** AWS advises against creating access keys for the root user and against sharing root credentials except where there is a strict business need, as set out in its [root user guidance](https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html).

Related: when a vendor, not an employee, leaves, the same rotation applies. See the [IT vendor offboarding checklist](/blog/it-vendor-offboarding-checklist).

## A day-by-day sequence

The timings are our suggested defaults. Adjust them to your risk and the person's access.

| When | Action | Owner |
| --- | --- | --- |
| Notice given | Build the "what did they know" list; name a new owner for each item | IT admin with the manager |
| Before last day | Create new keys and tokens; update consumers; schedule password rotations | Credential owners |
| Last day | Change shared passwords; deactivate old keys; suspend personal accounts; move account emails | IT admin |
| Involuntary exit | Do the last-day steps immediately, with a manager and IT on the call | IT admin and HR |
| +7 days | Confirm nothing is failing; check old keys' last-used data; delete deactivated keys | Credential owners |
| +30 days | Review for anything missed; close out the record | IT admin |

The +7 and +30 checkpoints echo the follow-up pattern in Bitwarden's guidance, which suggests [validating in the week after departure and scheduling a 30-day review](https://bitwarden.com/resources/it-offboarding-checklist.md).

## Proving it was done

An exit is only closed when you can say which credentials were rotated, by whom and when. Record that without storing the secrets themselves: the system name, the credential type, the person who rotated it, the date and a short note.

OffboardSet's access revocation tracker (Starter plan and up) is built for that record. Each company keeps a list of its own tools, and for every departure each tool is marked pending, revoked or not applicable, with who did it, when, and a note. Growth and above can add custom systems, which suits entries like "shared vendor portal" or "CI secrets". It is a tracker: you do the rotation, then track and confirm it there. It does not connect to AWS or a password manager. For why an audit trail matters, see [records and audit trails in offboarding](/blog/employee-offboarding-compliance-records-audit-trails). Plans are on the [pricing page](/pricing).

## FAQs

### Do I need to change shared passwords when someone leaves?

Yes, for any shared password they could see. Their own account being disabled does not change the shared secret, so it still works for anyone who knows it. Vendor guidance from [1Password](https://support.1password.com/offboarding/) and [Bitwarden](https://bitwarden.com/resources/it-offboarding-checklist.md) both list changing shared passwords as an offboarding step. If you cannot tell what they could see, rotate more rather than less.

### How soon should shared credentials be rotated?

Our recommendation is on or before the last day for planned exits, and immediately for involuntary ones. Bitwarden's guidance says to rotate on the day of departure. Neither AWS nor Google Cloud sets an exit deadline in the pages cited here. Google does say to rotate a possibly compromised service account key [immediately](https://docs.cloud.google.com/iam/docs/key-rotation).

### How do I rotate an API key or service account key without breaking production?

Create the new key while the old one still works, update every consumer, then deactivate the old key and watch for failures before deleting it. AWS and Google Cloud both document this order. Checking [last-used data](https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html) on the old key helps you spot a consumer you missed, and reactivating it is your rollback.

### What if we have no password manager and do not know what they knew?

Start with interviews and admin role lists, then check cloud consoles, CI secret stores and vendor portals tied to their email. Where you cannot rule a credential out, rotate it. Then adopt a password manager or secret store so the next list takes minutes. The [access removal guide for SaaS apps](/blog/remove-employee-access-saas-applications) helps with the app inventory.

### Who should own a service account when its creator leaves?

The team that runs the workload it serves, named in writing, with a second person as backup. Bitwarden's guidance says to [transfer ownership of service accounts](https://bitwarden.com/resources/it-offboarding-checklist.md) the person controlled. Treat the owner as responsible for rotation and for retiring the key if a role or other keyless option can replace it.
