---
slug: offboarding-access-review-audit-evidence
title: "Offboarding Access Review Evidence: How to Prove Access Was Removed"
seo_title: "Offboarding Access Removal Evidence"
description: "What proof of access removal to capture per system when an employee leaves, and how long Entra, Google, AWS and GitHub logs last."
excerpt: "Proof that you removed a leaver's access has an expiry date. Here is what to capture from Entra, Google Workspace, AWS and GitHub, and when."
tag: Security
icon: shield
date: "Dec 12, 2026"
primary_keyword: offboarding access review evidence
review: none
qa_verdict: pass
qa_notes: Re-fetched all 9 vendor pages; all numbers match. Removed unsourced "portal download" Entra export route, removed unattributed "vendor guidance" and "vendor blogs" claims, confirmed internal slugs and product claims against product-facts.md.
sources:
  - https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention
  - https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-audit-logs
  - https://knowledge.workspace.google.com/admin/reports/data-retention-and-lag-times
  - https://knowledge.workspace.google.com/admin/reports/admin-log-events
  - https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html
  - https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html
  - https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_finding-unused.html
  - https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
  - https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/audit-log-events-for-your-organization
---

Evidence that a leaver's access was removed is a record of who removed which access, when they did it, and where anyone can check. Capture it per system, ideally on the last day, because the logs that prove it expire. Keep a small evidence pack per leaver: the trigger, one entry per system, the actor, the timestamp, a reference to the export, and any approved exceptions.

This guide goes system by system. It covers what each log shows, how long it lasts, and what to export before the window closes. For the policy side (which records to keep and for how long), see [offboarding compliance records and audit trails](/blog/employee-offboarding-compliance-records-audit-trails). Retention periods for HR records can have legal requirements, so get legal or privacy input before you set them. This post does not cover them.

## What counts as evidence of access removal

An auditor, a customer security questionnaire or your own security lead will usually ask the same thing: show me that this person can no longer get in, and show me who did it and when. Three kinds of proof answer that.

- **Action record.** A log entry or export showing the account was disabled, the membership removed or the key deactivated, with the actor and a timestamp. This is the core proof.
- **State snapshot.** A screenshot or export of the admin page showing the account as disabled or the user absent from the member list, with the date captured.
- **Non-use proof.** Sign-in or last-used data showing the account did not authenticate after removal. This is separate from the action record. It tells you nothing was used, not that something was closed.

A closed ticket on its own is the weakest of the three. It shows someone intended to do the work, but it does not show the system state. Treat the ticket as the trigger and the system export as the proof.

Never put passwords, tokens or keys in the evidence. Reference identifiers and timestamps only, such as an access key ID or a log event name.

## Log windows decide how fast you must capture

The same fact, "access was removed", can be proven for only a limited time in each system. After that, the best you can show is the current state. The table below lists the default windows as of December 2026. Check each vendor page before relying on a figure, because retention depends on license and plan and can change.

| System | What the log shows | Default window | Export route |
| --- | --- | --- | --- |
| [Microsoft Entra audit logs](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention) | Changes to users, groups, apps and licenses | 7 days (Free), 30 days (P1 and P2) | Archive to a storage account through Azure Monitor |
| [Google Workspace admin log events](https://knowledge.workspace.google.com/admin/reports/data-retention-and-lag-times) | Admin actions, with actor and time | 6 months | Export to Sheets or CSV |
| [AWS CloudTrail event history](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html) | Management events: who did what, on which resource, when | 90 days per Region | Download from the console |
| [GitHub organization audit log](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization) | Actor, action, affected user, repository, time | 180 days | JSON or CSV export |

Three details matter in practice.

1. **Entra's window is short on the free tier.** Seven days means a leaver processed on a Friday has audit entries that may be gone before the next month's review. Microsoft also says retention changes are not retroactive, so upgrading later does not bring back expired data. You can keep logs longer by routing them to a storage account, and Microsoft notes that some E5 and Purview licenses can retain Entra audit logs beyond the default period.
2. **CloudTrail's 90 days is per Region and covers management events.** For longer retention you create a trail that delivers events to S3, or use CloudTrail Lake. AWS documents Lake retention of up to about 7 or 10 years depending on the pricing option, and both options carry charges.
3. **Google's six months cannot be changed.** Google states administrators cannot delete log event data or change how long it is available.

None of these windows is a legal rule. They are product defaults. Your own policy decides how long you keep the exports you take from them.

## Evidence by system

Full removal steps live in the system checklists. This section covers only the proof.

### Microsoft Entra and Microsoft 365

Entra audit logs record changes to applications, groups, users and licenses. Entries include the date and time, service, category, activity name, status, actor and target, and old and new values where they apply. Microsoft states that [entries in the audit logs are system generated and cannot be changed or deleted](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-audit-logs), which makes them stronger evidence than a screenshot.

Filter on the leaver's account for the days around the last working day, and export the result. Save the sign-in log view too if you want non-use proof.

One trap: Entra logs are separate from the Microsoft 365 Unified Audit Log, whose retention is managed through Microsoft Purview Audit. If your proof sits in Exchange or SharePoint activity, you need to look in the right place. The steps for the account itself are in the [Microsoft 365 offboarding checklist](/blog/microsoft-365-offboarding-checklist).

### Google Workspace

The [admin log events page](https://knowledge.workspace.google.com/admin/reports/admin-log-events) shows the actor (the email of the person who took the action), the event, and the date and time. You can filter by date, event, actor, IP address and resource. Exports go to Google Sheets or CSV, up to 100,000 rows.

Filter on the leaver's address, export, and file the result with a note of who pulled it and when. Six months gives you more room than Entra's free tier, but a leaver who is questioned in a customer review nine months later will have no log behind them unless you exported it. Steps for suspension, transfer and deletion are in the [Google Workspace offboarding checklist](/blog/google-workspace-offboarding-checklist).

### GitHub

Organization owners can read the audit log, and no one else can. The [audit log](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization) covers the last 180 days. The web view shows the last three months by default, so use the `created` qualifier to reach older events. Exports come as JSON or CSV, and the page notes a size cap on exports.

The [event reference](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/audit-log-events-for-your-organization) lists the events to search for. `org.remove_member` records that a member was removed from an organization. `org.revoke_sso_session`, `org.revoke_external_identity` and `oauth_application.revoke_tokens` cover SSO sessions, external identities and OAuth tokens. This post does not claim a specific event for personal access tokens, so check that page for your own case. The removal steps are in the [GitHub offboarding checklist](/blog/github-offboarding-checklist).

### AWS

AWS gives you two different kinds of proof, and you want both.

For the action record, use CloudTrail event history. AWS describes it as a viewable, searchable, downloadable and immutable record of the past 90 days of management events in a Region. It identifies who or what took which action, on what, and when. Look in each Region where the leaver had permissions, and download the filtered file.

For the state of credentials, use the IAM credential report. It is a CSV listing users and the status of their passwords, access keys and MFA devices, with last-used dates. AWS says you can use it to [assist in auditing and compliance efforts](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html) and can give it to an external auditor. It can be generated as often as every four hours.

Know its limits. It covers IAM-managed credentials only, only the first two access keys per user, and not service-specific credentials. For those, AWS points to the `ListAccessKeys` and `ListServiceSpecificCredentials` calls. The [unused credentials guidance](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_finding-unused.html) tells you that when people leave, you should find the credentials they used and make sure they are no longer operational, at minimum by changing the password or deactivating access keys. It also describes the console columns "Console last sign-in" and "Access key last used". Shared and service credentials need extra care, covered in [shared accounts and service credentials offboarding](/blog/shared-accounts-and-service-credentials-offboarding).

## Tools with no central log

Many SaaS tools have no exportable audit log on the plan you pay for, or you simply have not checked. For these, build a lighter record:

1. Open the tool's admin page showing the user list or the user's status.
2. Capture the page showing the account as removed, disabled or absent. Include the date and the admin's identity if the page shows it.
3. Save it under the leaver's record with the name of the person who captured it and the time.
4. If the tool has an exportable user list, export it too.

State that this is a snapshot, not a log. An honest "screenshot taken by an administrator on the last day" is better than an inflated claim. The broader process for finding every tool is in [removing employee access to SaaS applications](/blog/remove-employee-access-saas-applications). SSO-only offboarding is a known gap. Disabling the identity provider account may leave app-level logins, API tokens or local accounts, so check each app that supports them.

## The per-leaver evidence pack

Keep one pack per leaver. A folder or a single record is enough. It should hold the same fields every time, so a sample is quick to answer.

| Field | What to record | Example reference |
| --- | --- | --- |
| Trigger | HR notice and effective date | Resignation notice date, last working day |
| System | Each tool in scope | Entra, Google Workspace, GitHub, AWS, other SaaS |
| Action | What was done | Account disabled, member removed, key deactivated |
| Actor | Who did it | Admin account or ticket assignee |
| Timestamp | When it happened | From the log, not from memory |
| Proof | Pointer to the export | File name, log event name, access key ID |
| Non-use check | Last-used or sign-in data, with date checked | Credential report row, sign-in log view |
| Exceptions | Access kept, why, who approved, until when | Mailbox delegated for 30 days, manager approval |

Do not store secrets in it. If the pack is shared with an auditor, it should be safe to hand over as is.

OffboardSet can hold this record for you in one place. Its access-revocation tracker lets each company list its own tools, and for each departure it marks every tool as pending, revoked or not applicable, with who revoked it, when, and a note. Pasting the log or export reference into the note field is a good habit. OffboardSet does not connect to your apps, pull their logs or remove access itself. It tracks and confirms what your team did. Access revocation tracking is on the Starter plan and above, and the compliance audit export PDF is on Business. See [pricing](/pricing).

## A day-by-day sequence

| When | Action | Owner |
| --- | --- | --- |
| Notice received | Record the trigger and last working day; list systems in scope | HR or People Ops |
| Last day | Remove access; export the log entries and credential report; capture snapshots for tools without logs | IT or system admin |
| Last day | Record exceptions with an approver and an end date | Manager and IT |
| About one week later | Check last-used and sign-in data for any activity after removal | IT or security |
| About one month later | Re-check, then close the pack or follow up on open exceptions | IT lead |

The week and month checks are a suggested practice, not a standard. Pick intervals your team can keep, and write them in your [offboarding policy](/blog/employee-offboarding-policy-template). The Entra window is why the first export belongs on the last day and not later.

## When the logs are already gone

If a window has passed and you did not export, do not recreate the record. Backfilled screenshots or edited tickets look worse than a gap, and they can mislead a reviewer.

Instead:

1. Record the gap plainly: which system, which date range, and why the log is unavailable.
2. Capture what still exists now, such as the current account state, with today's date.
3. Note any compensating evidence, such as a later credential report showing the key inactive, or a membership list without the user.
4. Get a named approver to sign off on the exception.
5. Change the process so the export happens on the last day next time.

The same applies when an exception is deliberate, for example an ex-employee's mailbox kept accessible to a manager. Name the access, the reason, the approver and the end date, then check it on that date.

## Tie leaver evidence to periodic access reviews

Per-leaver proof answers "was this person removed?" A periodic access review answers a different question: "does anyone have access who should not?" The two reinforce each other. If a review finds a former employee still listed, the leaver pack shows whether removal was missed or never recorded.

How often you review is your own policy decision. Quarterly is a common choice, but it is a practice and not a requirement, so choose a cadence that fits your headcount and risk. When you review, compare the current user lists against HR's list of leavers since the last review, and link each match to its evidence pack. The [IT offboarding checklist](/blog/it-offboarding-checklist) is a good starting point for the systems to compare.

## FAQs

### What evidence proves an employee's access was removed?

Combine an action record and a state check. The action record is a system log entry or export showing the actor, the action and the time. The state check is a snapshot or report showing the account disabled or absent. Add last-used or sign-in data to show no later activity. Store identifiers and timestamps, never passwords or keys.

### How long do Entra, Google Workspace, AWS and GitHub keep the logs I need?

As of December 2026, Entra audit logs are kept for [7 days on Free and 30 days on P1 and P2](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention). Google Workspace admin log events are kept for [6 months](https://knowledge.workspace.google.com/admin/reports/data-retention-and-lag-times). CloudTrail event history covers [90 days of management events per Region](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html). The GitHub organization audit log covers [180 days](https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization). Check your license, because longer retention is sometimes available.

### Is a closed ticket enough evidence?

Usually not on its own. A ticket shows a request and a status, but not the state of the system or who changed it. Use the ticket as the trigger and attach the system export or a dated snapshot. If a tool has no log, an administrator's dated screenshot with the capturer's name is a reasonable minimum.

### What if the log window has already passed?

Do not backfill. Record the gap, the system and the date range. Capture the current account state with today's date, add any compensating evidence you still have, and get a named approver to accept the exception. Then change your process so that exports happen on the last working day.

### Can I show an auditor the AWS credential report?

AWS says credential reports can help with auditing and compliance and can be provided to an external auditor. It is a snapshot of IAM-managed credentials, not a history. It covers only the first two access keys per user and excludes service-specific credentials, so pair it with CloudTrail event history for the action record.
