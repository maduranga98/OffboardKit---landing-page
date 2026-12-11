---
slug: slack-offboarding-checklist
title: "Slack Offboarding Checklist: Deactivate Accounts and Fix Broken Apps"
seo_title: "Slack Offboarding Checklist for Admins"
description: "A Slack offboarding checklist for admins: hand over apps, deactivate the account, then fix the bots and integrations that deactivation leaves behind."
excerpt: "Deactivating a Slack account is one click, but apps, bots and tokens are where offboarding goes wrong. A step-by-step checklist with owners and a day-by-day plan."
tag: Checklist
icon: message
date: "Dec 8, 2026"
primary_keyword: slack offboarding checklist
review: none
qa_verdict: pass
qa_notes: Checked all three Slack help pages (Dec 8, 2026); Enterprise deactivation now verified (signs out of all workspaces, removes from org), made Enterprise click path match the source; product claims match product-facts.md; no duplicate topic; sibling posts exist.
sources:
  - https://slack.com/help/articles/204475027-Deactivate-a-members-account
  - https://slack.com/help/articles/360000446446-Manage-deactivated-members-apps-and-integrations
  - https://slack.com/help/articles/7887743766291-Manage-deactivated-internal-apps
---

Deactivate the departing person's Slack account at the end of their last working day, or at the moment of an involuntary exit, and do it after you have moved ownership of any apps they built or installed. [Deactivation removes them from every channel and signs them out, but keeps their messages](https://slack.com/help/articles/204475027-Deactivate-a-members-account). Afterward, check the deactivated apps list, because their installed apps and API tokens are affected.

Everything below reflects Slack's help center as of December 2026. Slack changes plan names and menu labels, so treat the click paths as a guide and confirm them in your admin area.

## Before you deactivate: roles, plan type and the Primary Owner

Who can deactivate an account depends on your plan and on the role of the person leaving. [Slack's documentation](https://slack.com/help/articles/204475027-Deactivate-a-members-account) lays out the following.

| Plan | Who can deactivate | Notes |
| --- | --- | --- |
| Free, Pro, Business+ | Workspace Admins can deactivate members and guests. Workspace Owners can also deactivate Admins. The Primary Owner can also deactivate Owners. | Nobody can deactivate the Primary Owner until ownership is transferred. |
| Enterprise | Org Admins and Org Owners at the organization level. Members with the Security Admin or Users Admin system role can deactivate anyone except the Org Primary Owner. | Deactivation happens at org level. "Remove from workspace" is a different action. |

Two practical points follow from that.

1. **Find out who holds the right role before the exit date.** If the person leaving is an Admin or Owner, you need someone more senior to deactivate them. Do not discover that at 5 pm on their last day.
2. **If the person leaving is the Primary Owner, transfer ownership first.** Slack says no one can deactivate a Primary Owner until they transfer ownership to someone else. Plan this as its own task with its own owner.

Also decide in advance who is allowed to ask for the deactivation. In most companies HR or the manager requests it, and IT or a Slack admin carries it out. Writing that down once avoids the "I thought you were doing it" gap. Our [IT offboarding checklist](/blog/it-offboarding-checklist) covers that split across all systems.

## Step 1: Hand over what they own while the account is still active

This is the step generic checklists skip. Deactivation is easy to reverse, but things that quietly stop working are hard to trace back to a deactivated person. Spend time on handover before you touch the account.

Ask the departing person, or their manager, to list:

- **Channels they own or manage.** Make sure each important channel has another owner, so it does not end up with nobody able to manage it.
- **Apps and integrations they installed.** Anything they added to the workspace, whether a third-party app or a custom one, is tied to their account.
- **Internal apps they built or collaborate on.** Check how many collaborators each app has. If every collaborator is deactivated, [an owner or app manager has to add themselves as a collaborator](https://slack.com/help/articles/7887743766291-Manage-deactivated-internal-apps) before the app can be reinstalled. Collaborators manage the app's settings in Slack, but [they do not get access to the underlying code or hosting platform](https://slack.com/help/articles/7887743766291-Manage-deactivated-internal-apps), so arrange that separately.
- **Bots, slash commands and incoming webhooks that other teams rely on.** These behave differently from regular apps, as the next sections explain.
- **Standing tasks.** Recurring reminders, support rotations or on-call duties that live in Slack channels and need a new person.

Where you can, ask the person to add a replacement as a collaborator or co-owner while they are still active. It is faster than recovering later. If the exit is involuntary and there is no time, move straight to the deactivation step and run the app cleanup in Step 3 the same day.

For the wider picture of what else a departing person can still reach, see [how to remove employee access to SaaS applications](/blog/remove-employee-access-saas-applications).

## Step 2: Deactivate the account

The path depends on your plan, per [Slack's deactivation guide](https://slack.com/help/articles/204475027-Deactivate-a-members-account).

**Free, Pro and Business+ workspaces**

1. Click **Admin** in the sidebar.
2. Select **Workspace settings**, then **People**.
3. Click the three-dot icon next to the person.
4. Select **Deactivate account**.

**Enterprise**

1. Click your organization name in the sidebar, hover over **Tools & settings** and select **Organization settings**.
2. Go to **People**, then **Members**.
3. Check the box next to the person and click **Deactivate** above the list.

On Enterprise, deactivating removes the person from the org and all its workspaces. The workspace-level **Remove from workspace** option does not do that, which is covered in a later section.

Before you click, confirm two things: the date and time of the exit, and that the handover in Step 1 is done. After that, record who deactivated the account and when. You will want that record later, and [audit trails matter for compliance](/blog/employee-offboarding-compliance-records-audit-trails).

## What deactivation does and does not do

Use this table to set expectations with managers, who often assume deactivation wipes the person from Slack. All rows come from [Slack's deactivation guide](https://slack.com/help/articles/204475027-Deactivate-a-members-account) and its [deactivated apps page](https://slack.com/help/articles/360000446446-Manage-deactivated-members-apps-and-integrations).

| Question | What happens |
| --- | --- |
| Is the person notified? | No. |
| Are their messages and files deleted? | No. They are kept. |
| Are they removed from channels? | Yes, from all channels. |
| Can they still sign in? | No. They are signed out on all devices and cannot sign back in. |
| Is their profile information removed? | No. Name, display name and photo stay. Only a Primary Owner can request deletion. |
| Can it be undone? | Yes. An account can be reactivated. |
| What about apps they installed? | They are generally deactivated. Some may be fully deactivated if they need member-specific permissions. |
| What about their API tokens? | Revoked. User-specific permissions they granted stop working. |
| What about bot users, slash commands and incoming webhooks? | They stay active. |

Two rows deserve emphasis. First, because bots, slash commands and incoming webhooks stay active, deactivating a person does not shut off everything they set up. If a webhook posts into a channel using a link only the leaver knew, it keeps working. Review those on purpose rather than assuming they are gone.

Second, because installed apps are generally deactivated and tokens are revoked, some integrations will break on the day you deactivate. That is why the next step exists.

This guide does not cover legal holds or retention obligations. If you might need the person's Slack data for a dispute or an investigation, check with your counsel and your plan's export options before you act.

## Step 3: Fix broken apps and integrations after deactivation

Within a day of deactivating, open the deactivated apps and integrations list. [Slack says Workspace Owners, and members with permission to manage apps, can find it at my.slack.com/apps/manage/deactivated](https://slack.com/help/articles/360000446446-Manage-deactivated-members-apps-and-integrations).

For each item:

1. Select it and click **View**.
2. Decide whether the app is still needed. If not, leave it deactivated and note that in your records.
3. If it is needed, reinstall it under an owner who is staying. For apps, click **Install** and reconfigure. For integrations, click **Enable**.
4. **Update any code that uses a bot token.** Slack states that reactivating a bot integration regenerates its token, so the old token stops working. Anything that references the old one, such as a script or a CI job, must be updated.

A few apps are exempt. [Slack keeps a preserved list](https://slack.com/help/articles/360000446446-Manage-deactivated-members-apps-and-integrations) of apps that keep running regardless of the installer's status. It includes Datadog, Jenkins CI, CircleCI, Email and Giphy, among others. Slack says it plans to add more over time, so check the current list rather than relying on memory.

For internal apps with no active collaborator, follow the path Slack describes. In the admin area, open **Apps & workflows**, then **Internal Apps**, find the app and choose **Add myself as a collaborator**. [On Business+, this requires that an approved export request covering all channels and conversations exists for your workspace](https://slack.com/help/articles/7887743766291-Manage-deactivated-internal-apps). Because that condition is easy to trip over, do not leave internal app ownership until after the person has gone.

## Deactivate, remove from workspace and leaving: not the same thing

Three terms get mixed up, and the difference matters most on Enterprise.

- **Deactivate** ends the person's access and sign-in. On Enterprise, it happens at org level and removes them from the org and all workspaces.
- **Remove from workspace** (Enterprise) takes the person out of one workspace. [They stay in the org](https://slack.com/help/articles/204475027-Deactivate-a-members-account), so this is not offboarding for someone who is leaving the company.
- **Leaving a channel or workspace on their own** is a choice the person makes. It does not close the account.

If someone is leaving the company and you are on Enterprise, use the org-level deactivation. Using "Remove from workspace" and moving on is a common way to leave an active account behind.

## A day-by-day sequence with owners

Adjust the timings to your company, but keep the order. Handover comes first, deactivation on the last day, and app cleanup right after.

| When | Task | Owner |
| --- | --- | --- |
| Notice given | Confirm who has the role to deactivate; if the leaver is an Admin, Owner or Primary Owner, plan the transfer | IT or Slack admin |
| 1 to 2 weeks before | List channels, apps, bots, webhooks and internal apps the person owns | Manager with the leaver |
| 1 week before | Add replacement owners and collaborators while the account is active | Manager and IT |
| Last working day | Deactivate the account at the agreed time | IT or Slack admin |
| Same day | Open the deactivated apps list and reinstall or retire each item | Workspace Owner or app manager |
| Same day | Update tokens in scripts and tools that used a bot token | App owner |
| Within a week | Re-check channel ownership and webhooks that still post | Manager |
| Close of ticket | Record who did each step and when | HR or IT |

For an involuntary exit, collapse the first rows. Deactivate at the time of the conversation, then run the app cleanup immediately. The rest of the timeline can follow the same day. The general approach for different exit types is in our [employee offboarding checklist](/blog/employee-offboarding-checklist), and remote staff add their own steps in [offboarding remote employees](/blog/offboarding-remote-employees).

If you also run Google or Microsoft accounts, handle those in the same window. See the [Google Workspace offboarding checklist](/blog/google-workspace-offboarding-checklist) and the [Microsoft 365 offboarding checklist](/blog/microsoft-365-offboarding-checklist).

## Mistakes that break things

- **Deactivating before handing over apps.** Integrations stop, and nobody knows why.
- **Assuming bots and webhooks stopped.** Slack says bot users, slash commands and incoming webhooks stay active after deactivation.
- **Forgetting token updates.** Reactivating a bot integration gives it a new token, and old references stop working.
- **Choosing "Remove from workspace" on Enterprise.** The person stays in the org.
- **Leaving the Primary Owner for last.** Ownership has to be transferred before anyone can deactivate them.
- **Skipping the record.** If an auditor or manager asks later, "I think IT did it" is not an answer.

## Proving it was done

A Slack deactivation is only one of several access removals per departure. The usual failure is not that nobody deactivates Slack. It is that nobody can show, later, who did what and when across every tool.

OffboardSet is an offboarding tracker built for this part. Each company lists its own tools during setup, and Slack is one of the presets. For each departure, every tool gets a status of pending, revoked or not applicable, with who revoked it, when, and a note. Overdue alerts and a time-stamped audit trail are included, and access tracking is available from the Starter plan, which you can see on the [pricing page](/pricing). OffboardSet tracks and confirms the work; it does not connect to Slack or deactivate accounts. Your admin still does that in Slack.

Whatever tool you use, the habit is the same: one named owner per step, a deadline counted back from the last working day, and a confirmation recorded when the step is done.

## FAQs

### Does deactivating a Slack account delete their messages?

No. [Slack states that messages and files are not deleted when an account is deactivated](https://slack.com/help/articles/204475027-Deactivate-a-members-account). The person is removed from all channels and signed out, but their past messages stay visible. Profile details such as name and photo also stay, and only a Primary Owner can request their deletion. If you have retention or legal hold questions, check with counsel.

### Is the person notified when I deactivate them?

No, Slack does not notify the person. They are signed out on all devices and cannot sign back in, so they will notice when they try to use Slack. For that reason, agree the timing with HR or the manager first, and make sure any conversation about the exit happens before or at the time you deactivate.

### Can I reactivate a deactivated account?

Yes. [Slack says a deactivation can be reversed](https://slack.com/help/articles/204475027-Deactivate-a-members-account) using its separate reactivation process. This is useful if you deactivated the wrong person or the exit date changes. Reactivating a person is not the same as reactivating their apps, which you handle on the deactivated apps and integrations page.

### What happens to apps and bots the person installed?

[Installed apps are generally deactivated, and API tokens are revoked](https://slack.com/help/articles/360000446446-Manage-deactivated-members-apps-and-integrations). Bot users, slash commands and incoming webhooks stay active. A Workspace Owner or app manager can review the list at my.slack.com/apps/manage/deactivated and reinstall what you still need. Reactivated bots get new tokens, so update any code that used the old one.

### Can I deactivate the Primary Owner?

Not directly. [Slack says no one can deactivate a Primary Owner](https://slack.com/help/articles/204475027-Deactivate-a-members-account) until they transfer ownership to someone else. If the Primary Owner is leaving, transfer ownership as part of the handover step, and then deactivate the account as normal. On Enterprise, the same rule applies to the Org Primary Owner.
