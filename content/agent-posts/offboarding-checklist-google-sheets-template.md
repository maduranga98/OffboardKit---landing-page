---
slug: offboarding-checklist-google-sheets-template
title: "Offboarding Checklist in Google Sheets: Columns, Formulas and Limits"
seo_title: "Offboarding Checklist in Google Sheets"
description: "Build an offboarding checklist in Google Sheets: column layout, due-date formulas, status dropdowns, alerts and where a spreadsheet stops working."
excerpt: "A paste-ready column layout, formulas and checklist rows for a Google Sheets offboarding tracker, plus an honest look at where spreadsheets break."
tag: Checklist
icon: clipboard
date: "Dec 12, 2026"
primary_keyword: offboarding checklist google sheets
review: none
qa_verdict: pass
qa_notes: Re-opened all five Google help pages and confirmed each claim (checkbox, dropdown, conditional notifications, protection, hidden sheets); formulas are labelled as our own suggestion; prices and features match product-facts.md; internal slugs exist; no overlap with existing posts. No text changes needed.
sources:
  - https://support.google.com/docs/answer/7684717
  - https://support.google.com/docs/answer/186103
  - https://support.google.com/docs/answer/14099459
  - https://support.google.com/docs/answer/1218656
  - https://support.google.com/docs/answer/144687
---

A Google Sheets offboarding checklist works when every task has an owner, a due date counted from the last working day, a status dropdown and a record of who finished it and when. This guide gives you the column layout, the formulas and the checklist rows to build it yourself. It holds up for one exit at a time. It starts to fail when exits overlap or you need proof of completion.

Menu names below are as of December 2026 and Google changes them from time to time, so check the linked help pages if a path looks different.

## What a working offboarding sheet needs

Most offboarding spreadsheets are a list of tasks with a tick box. That is a to-do list, not a tracker. A list tells you what exists. A tracker tells you who owns each task, when it is due and whether it was done. Five fields make the difference:

1. **An owner.** A role (HR, manager, IT, finance), not "the team". If nobody owns a row, nobody does it.
2. **A due date.** Counted from the last working day, so the same template works for every departure.
3. **A status.** A fixed set of values (Not started, In progress, Done, Not applicable), not free text.
4. **A completion record.** Who marked it done and on what date.
5. **A note or evidence field.** Where the confirmation lives, for example "Account suspended, ticket reference in the IT queue".

If you are still deciding what belongs on the list, start with the [employee offboarding checklist](/blog/employee-offboarding-checklist) and the [offboarding workflow](/blog/employee-offboarding-workflow). This post is about the mechanics of the sheet, not the full list of tasks.

## The column layout

Put these headers in row 1 of a tab named Template. The layout is our own suggestion, built from the five fields above.

| Column | Header | What goes in it |
| --- | --- | --- |
| A | Task | One action, written as a verb ("Collect laptop") |
| B | Phase | Before last day, Last day, After last day |
| C | Owner role | HR, Manager, IT, Finance |
| D | Due offset (days) | Days from the last working day. Negative is before, zero is the day itself, positive is after |
| E | Due date | Formula: last working day plus the offset |
| F | Status | Dropdown: Not started, In progress, Done, Not applicable |
| G | Done by | The person who completed it |
| H | Done on | The date it was completed |
| I | Evidence / note | Ticket reference, location of the confirmation or a short comment |

Keep the last working day in one cell above the table, for example B1 labeled "Last working day", and move the headers to row 3. Every due date then points at that one cell. Change the date once and the whole schedule shifts.

## Checklist rows by phase and owner

These sample rows show how offsets and owners fit together. They are examples to adapt, not a complete or legally required list. Your own policies decide what goes in.

| Task | Phase | Owner role | Offset |
| --- | --- | --- | --- |
| Confirm resignation or termination date in writing | Before last day | HR | -14 |
| Agree who covers open work and customer contacts | Before last day | Manager | -10 |
| Start a handoff document for projects and recurring tasks | Before last day | Manager | -10 |
| Schedule the exit interview | Before last day | HR | -7 |
| Schedule equipment return or prepaid shipping | Before last day | IT | -5 |
| Prepare final pay and any leave payout calculation | Before last day | Finance | -3 |
| Remove employee from shared mailboxes and distribution lists | Last day | IT | 0 |
| Disable single sign-on and email access | Last day | IT | 0 |
| Collect laptop, badge and other equipment | Last day | Manager | 0 |
| Run the exit interview | Last day | HR | 0 |
| Cancel corporate card and expense access | Last day | Finance | 0 |
| Confirm every tool in the access list is closed out | After last day | IT | 2 |
| Transfer file and mailbox ownership | After last day | IT | 3 |
| Process final pay and benefits end dates | After last day | Finance | 5 |
| File the completed checklist | After last day | HR | 7 |

For a deeper handoff section, the [knowledge transfer template](/blog/knowledge-transfer-template) covers what to capture. Final pay, notice and records rules differ by country and state, so confirm those rows with your own counsel or payroll provider before you copy them.

## Set it up in Sheets

### Due-date formula

In E4 (the first task row, with the last working day in B1) enter:

```
=$B$1+D4
```

Drag it down the column. A task with a negative offset then lands before the last day. If a row has no offset, you can leave the cell blank with `=IF(D4="","",$B$1+D4)`. These formulas are our own suggestion, not taken from Google documentation.

### Status dropdown

Select the Status column cells, then use Insert > Dropdown (or Data > Data validation > Add rule) and enter the four values. [Google's dropdown help page](https://support.google.com/docs/answer/186103) says entries that do not match the list are rejected by default, which is what you want for a tracker. It also lets you choose chip, arrow or plain-text display.

### Checkboxes

If you prefer a simple done box, use Insert > Checkbox. [Google notes](https://support.google.com/docs/answer/7684717) that checkboxes work with charts, filters, pivot tables and functions. You can also set custom cell values such as Yes and No under Data > Data validation. For this tracker we suggest the dropdown, because "Not applicable" is a real answer and a checkbox cannot say it.

### Highlight overdue rows

Select the task rows, open Format > Conditional formatting, choose "Custom formula is" and enter:

```
=AND($E4<TODAY(),$F4<>"Done",$F4<>"Not applicable")
```

Pick a red fill. Any row past its due date and not closed turns red when the file is opened. Again, this formula is our suggestion. It only recalculates when someone opens the sheet, a limit we return to below.

### Record who and when

Columns G and H are typed by hand. Ask people to enter their name and the date when they set a row to Done. A sheet has no built-in rule that forces this, so agree on it as a habit and review it.

## One tab per departure or one master sheet

The structure you choose decides how well the sheet ages.

| | One tab per departure | One master list (a row per task per person) |
| --- | --- | --- |
| Setup | Duplicate the Template tab, enter the name and last day | Add an Employee column and repeat the rows |
| Visibility across exits | Poor. You open each tab to see what is open | Good. Filter by status or owner |
| Risk | Copies drift: someone edits the Template tab or deletes a row in one copy | Sheet grows fast and filters get messy |
| Cleanup | Archive or delete the tab | Rows pile up |
| Best for | One exit at a time, a few per year | Several exits in the same month |

A practical middle path is a locked Template tab, one tab per departure copied from it, and a summary tab that lists each departure with its open-task count. The count formula, for example `=COUNTIFS('Departure 1'!F:F,"<>Done",'Departure 1'!F:F,"<>Not applicable")`, is also our own suggestion and needs a manual tab-name edit for each new person. That upkeep is the first sign the sheet is carrying more than it should.

## Alerts and protecting the template

### Conditional notifications

[Google's conditional notifications page](https://support.google.com/docs/answer/14099459) describes emails sent when a cell changes, for example when a Status becomes Done. The setup is under Tools > Conditional notifications > Add rule. The same page lists limits that matter for offboarding:

- The feature is only available to certain work or school accounts.
- Recipients must be individual Google addresses. Groups and non-Google addresses are not supported.
- Notifications can be delayed or combined.
- Changes that are undone may not notify.
- Changes pulled in through IMPORTRANGE or Connected Sheets do not trigger a rule.
- Changes driven by TODAY() while the file is closed can be missed.
- Notifications are sent on behalf of the person who created or last edited the rule.

That last point is easy to overlook. If the rule owner leaves the company, you want to know the rule still works. Note that a status-change notification tells you something was updated. It is not an overdue alert, because nothing changes in the sheet when a deadline passes.

### Protect the template

Your Template tab is the thing everyone copies, so protect it. Use Data > Protect sheets and ranges, add the Template sheet and set permissions so only a named owner can edit. [Google explains](https://support.google.com/docs/answer/1218656) that you can leave certain cells editable with "Except certain cells", which suits a copy where only Status, Done by, Done on and Note should change.

Protection has limits. Google says plainly it [should not be used as a security measure](https://support.google.com/docs/answer/144687): people can print, copy, paste, and import and export copies of a protected spreadsheet. Hiding a sheet is not protection either, because viewers can still reach it. An offboarding sheet often contains names, dates and reasons for leaving, so share it only with the few people who need it.

## Add an access-revocation block

The most expensive offboarding misses are accounts left open. A single "Disable accounts" row hides that risk, because it says nothing about which tools were checked. Add a second block, or a second tab, with one row per tool:

| Tool | Status | Closed by | Closed on | Note |
| --- | --- | --- | --- | --- |
| Email and calendar | Pending / Closed / Not applicable | | | |
| Chat | Pending / Closed / Not applicable | | | |
| Code repository | Pending / Closed / Not applicable | | | |
| Finance and expense system | Pending / Closed / Not applicable | | | |
| Shared password vault | Pending / Closed / Not applicable | | | |

Use the same dropdown technique for Status. The block gives you a visible answer to "did we close everything", but it only records what a person typed. The sheet does not connect to any of those tools. For the removal steps themselves, see [how to remove employee access to SaaS applications](/blog/remove-employee-access-saas-applications). Software built for this, including OffboardSet, keeps the same per-tool status of pending, revoked or not applicable with who, when and a note, so the record sits with the rest of the offboarding. It is a tracker to confirm removal, not something that closes accounts for you.

## Where a spreadsheet breaks down

A Sheets tracker is a reasonable choice for a very small team with the occasional exit. These are the points where it starts to hurt:

- **No overdue alert.** Conditional formatting colors a row only when someone opens the file, and the notification rules above do not fire when a date simply passes.
- **Copies drift.** Every duplicated tab is a fresh chance for a deleted row or an edited offset.
- **Weak ownership.** Notifications go to individual addresses, not groups, so a role such as "IT" cannot be notified as a team.
- **Self-reported completion.** "Done by" and "Done on" are typed text. Anyone with edit rights can change them, and the sheet does not keep a trustworthy history for you to rely on later.
- **Access status is manual.** The sheet holds only what someone entered.
- **Sharing risk.** Protection and hiding are not security, as Google states, and a copy of the sheet carries everything with it.
- **Rule owner dependency.** Notifications are sent on behalf of the person who last edited the rule.

If you also need to show later that steps were done, read the notes on [compliance records and audit trails](/blog/employee-offboarding-compliance-records-audit-trails).

## When to move to software

There is no shame in staying on a spreadsheet. Use these triggers to decide.

| Situation | Stay on Sheets | Consider software |
| --- | --- | --- |
| Exits per month | One at a time, rarely | Two or more overlapping |
| Task owners | One person runs it all | Several people across HR, IT, finance and managers |
| Proof of completion | A note is enough | You need to show who did what and when |
| Deadlines | One person remembers them | You need reminders when a task goes overdue |
| Access tracking | A handful of tools | Many tools and a per-tool record |

If you land on the right-hand side, OffboardSet is built only for the exit process. It generates role-based checklists from templates, with owners and deadlines counted back from the last working day, which is the same idea as the sheet above. It also sends overdue alerts and keeps a time-stamped audit trail. The Basic plan is $10 a month for up to 10 employees with one template, and Starter at $29 adds the per-tool access tracker and a 14-day free trial with no card. See [pricing](/pricing) for the current plans, or compare options in [best employee offboarding software](/blog/best-employee-offboarding-software).

## FAQs

### Is there a free offboarding checklist for Google Sheets?

You can build one in minutes with the column layout and sample rows above, using only free Sheets features: a dropdown for status, a date formula and conditional formatting. This article does not offer a downloadable file, so copy the tables into a new sheet and adjust the tasks to your own policies and local requirements.

### How do I make due dates count back from the last working day?

Store the last working day in one cell, give each task a day offset (negative before, positive after), and set the due date to the last day plus the offset, for example `=$B$1+D4`. Change the one date cell and every due date updates. The formula is our own suggestion rather than Google guidance.

### Can Google Sheets email me when a task is marked done?

Sometimes. [Conditional notifications](https://support.google.com/docs/answer/14099459) are limited to certain work or school accounts, go only to individual Google addresses, may be delayed or combined, and can miss changes driven by TODAY() while the file is closed. They tell you a cell changed. They do not warn you that a deadline has passed.

### Should I use one sheet per employee?

One tab per departure copied from a protected template is fine for a few exits a year. When exits overlap, a master list with an Employee column and filters is easier to review, but it grows quickly. If you spend more time maintaining tabs than finishing tasks, that is a signal to move to dedicated software.

### Is a spreadsheet enough for offboarding?

For one small team with occasional exits, yes, if every task has an owner, a due date and a status and someone reviews it. It is not enough when several exits overlap, several owners share the work, or you need reliable proof of who completed each step and when. Those are the points where a tracker built for offboarding pays off.
