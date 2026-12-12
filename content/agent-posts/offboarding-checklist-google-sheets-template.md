---
slug: offboarding-checklist-google-sheets-template
title: "Offboarding Checklist in Google Sheets: Columns, Formulas and Limits"
seo_title: "Offboarding Checklist in Google Sheets"
description: "Build an offboarding checklist in Google Sheets with owners, due dates from the last day, dropdown statuses and overdue flags, plus where it stops working."
excerpt: "A column-by-column design for an offboarding tracker in Google Sheets, with the formulas written out and an honest list of where a spreadsheet breaks down."
tag: Checklist
icon: clipboard
date: "Dec 11, 2026"
primary_keyword: offboarding checklist google sheets
review: none
qa_verdict: pass
qa_notes: All six Google help sources opened and match; formulas checked for syntax; removed unsupported "thirty minutes" estimate; added "Starter plan and up" to the access revocation claim; Basic $10 / 10 employees / 1 template confirmed against product-facts and plans.ts.
sources:
  - https://support.google.com/docs/answer/186103
  - https://support.google.com/docs/answer/1218656
  - https://support.google.com/docs/answer/14099459
  - https://support.google.com/docs/answer/190843
  - https://support.google.com/docs/answer/91588
  - https://support.google.com/docs/table/25273
---

A Google Sheets offboarding checklist works if every task has an owner, a due date counted back from the last working day, a dropdown status and one named person who checks it daily. It stops working when you need automatic reminders, approvals or proof of who did what. This guide gives you the columns, the formulas and the limits.

You can build everything below from the tables on this page. There is no file to download, so nothing to request access to. For the full list of tasks to put in the rows, use the [employee offboarding checklist](/blog/employee-offboarding-checklist) and paste what applies to your company.

## What a working offboarding sheet needs

Most template galleries hand you a list of tasks and stop there. A list is not a tracker. A sheet that people actually use has five things:

1. **One owner per task.** A name or role in a single cell, never "HR/IT".
2. **Due dates that move with the last day.** Dates are calculated from one cell, so changing the last working day updates every row.
3. **Statuses from a fixed list.** A dropdown, not free text, so you can count and filter.
4. **A visible overdue signal.** Color or a flag that needs no one to read every row.
5. **A person who watches it.** A sheet has no way to nag anyone, so somebody must open it on a schedule.

If you cannot commit to the fifth item, no formula will save the process. The [employee offboarding workflow](/blog/employee-offboarding-workflow) post covers how to assign owners and deadlines in more detail.

## Set up the columns

Put the leaver's name and last working day in a small block at the top. In the examples below, the last working day sits in cell `B1`, the header row is row 4 and tasks start on row 5.

| Column | Header | What goes in it | Notes |
| --- | --- | --- | --- |
| A | Task | Plain-language action | One action per row |
| B | Phase | Before, Last day, After | Lets you filter by stage |
| C | Owner | HR, Manager, IT, Finance or Employee | Use the same spelling every time |
| D | Due offset (days) | A whole number, for example `-5` or `0` or `7` | Negative means before the last day |
| E | Due date | `=$B$1+D5` | Fill down the column |
| F | Status | Dropdown | Not started, In progress, Done, Blocked, Not applicable |
| G | Done by | Name of the person who finished it | Typed by hand |
| H | Done date | Date finished | Typed by hand, or `Ctrl+;` for today |
| I | Evidence or note | Ticket number, link or one line | Where proof lives |

The key idea is column D. Instead of typing a date on each row, you store how many days before or after the last day the task is due. A laptop return might be `0`, an exit interview `-2`, a final payroll check `5`. When the leaver's date changes, you change `B1` and nothing else.

### Formulas to add

These use standard Sheets functions. Adjust the row numbers to match your sheet.

| Purpose | Formula | Where it goes |
| --- | --- | --- |
| Due date from last day | `=$B$1+D5` | E5, fill down |
| Overdue flag | `=IF(AND(F5<>"Done",F5<>"Not applicable",E5<TODAY()),"OVERDUE","")` | A spare column J, fill down |
| Percent complete | `=COUNTIF(F5:F60,"Done")/(COUNTA(A5:A60)-COUNTIF(F5:F60,"Not applicable"))` | A cell near the top, for example `B2` |
| Open tasks for one owner | `=COUNTIFS(C5:C60,"IT",F5:F60,"<>Done",F5:F60,"<>Not applicable")` | A summary block |

Format the percent cell as a percentage. If every task is marked not applicable the percent formula divides by zero, so wrap it in `IFERROR(...,0)` if that can happen. Test each formula on a dummy leaver before you use the sheet on a real one. Google lists `COUNTIF`, `COUNTIFS`, `TODAY` and `IFERROR` in its [function list](https://support.google.com/docs/table/25273).

## The rows: tasks by owner and phase

Split the rows by who does the work. That makes it obvious when one function is carrying everything and lets each owner filter to their own tasks.

| Owner | Example tasks | Typical offset |
| --- | --- | --- |
| HR | Confirm last day, send final pay and benefits information, schedule exit interview | -10 to +7 |
| Manager | Hand over work, reassign customers and projects, announce the departure | -10 to 0 |
| IT | Collect equipment, review account access, forward or archive email | -2 to +2 |
| Finance | Final expenses, company card, payroll cut-off | -5 to +7 |
| Employee | Return equipment and badges, complete handover notes | -3 to 0 |

These offsets are starting points, not rules. Set them to match your own notice periods and payroll calendar. Do not copy the whole checklist into one sheet and call it done: keep the task list short enough that people read it. The [employee offboarding checklist](/blog/employee-offboarding-checklist) has the long version, and the [knowledge transfer template](/blog/knowledge-transfer-template) covers the handover rows in depth.

## Make the statuses reliable

A status column only helps if the values are consistent. Free text produces "done", "Done.", "finished" and "yes", and then your COUNTIF misses half of them.

1. Select column F from row 5 down.
2. Add a dropdown with your five status values.
3. Under advanced options, leave invalid data on rejection rather than a warning.

Google's [dropdown help page](https://support.google.com/docs/answer/186103) says that data entered in a cell that does not match an item on the list is rejected, and that "Show a warning" under Advanced options is the setting you choose if you want people to enter other items. Keep the strict default for the status column.

Two more habits make the sheet easier to scan:

- **Freeze the header row** so the column names stay visible when you scroll.
- **Use conditional formatting with a custom formula.** For example, apply `=AND($F5<>"Done",$F5<>"Not applicable",$E5<TODAY())` to the task range and give it a red fill. Overdue rows then stand out without anyone running a filter.

Remember that `TODAY()` recalculates when the sheet is opened or edited, so the color is only as current as the last time someone looked.

## Add an access-revocation block

Account access is the part of offboarding where a missed row costs the most, and a generic task like "remove system access" hides the detail. Give access its own block, either below the main table or on a second tab, with one row per tool.

| Column | Header | Values |
| --- | --- | --- |
| A | Tool | Email, chat, code host, CRM, finance system, shared drives |
| B | Status | Pending, Revoked, Not applicable |
| C | Revoked by | Name of the person who removed access |
| D | Date | When it was removed |
| E | Note | Ticket link, or why it does not apply |

Use a dropdown on the status column here too. "Not applicable" matters: it tells the next reader that someone checked the tool and found no account, rather than skipping it. A count of rows still marked Pending is a quick signal for whether access is closed out. The [guide to removing employee access from SaaS applications](/blog/remove-employee-access-saas-applications) explains how to build the tool list and what tends to get missed.

## Control who can edit

An offboarding sheet often holds sensitive details: reasons for leaving, pay information, exit feedback. Decide who sees it before you fill it in.

**One tab per leaver or one master sheet?** A tab per leaver keeps each exit self-contained and lets you share one file with the right people. A single master sheet with one row per leaver and task is easier to total but hard to read once several people are leaving at once. Either way, avoid putting exit interview content in the same file the whole IT team can open.

**Protect the structure.** Use Data, then Protect sheets and ranges, to lock the header, the formulas in columns E and J, and the summary block. Google's [protection help page](https://support.google.com/docs/answer/1218656) describes two modes: "Show a warning" only prompts the editor to confirm, and "Restrict who can edit" limits editing to people you choose.

Do not treat this as access control. The same page says protection "shouldn't be used as a security measure" and notes that people can still print, copy, paste and export protected content. Control sharing at the file level and give viewers view-only access where they do not need to tick boxes.

## Get reminders without extra software

A sheet cannot chase people on its own. You have three realistic options.

- **Notification settings.** Google's [notification settings page](https://support.google.com/docs/answer/91588) describes setting up email for yourself, either a daily digest or right away, when changes are made or a form is submitted. These notify you about edits. They are not deadline reminders, and per that page you can only set them up for yourself.
- **Conditional notifications.** Google's [conditional notifications page](https://support.google.com/docs/answer/14099459) says the feature is only available to certain work or school accounts, does not support group email addresses or non-Google recipients such as Outlook and Yahoo, and that you should contact your administrator if you cannot find the option. Check whether your account has it and whether it can express a rule that fits your overdue column before you rely on it.
- **A scheduled script.** Apps Script can send email on a timer. It is an option for a technical owner, but it is code that someone must maintain, so it is outside the scope of this guide.

The simplest working reminder is a person: block ten minutes each morning to filter the overdue column and message the owners directly.

## Where a spreadsheet breaks down

This table lists the limits that matter and ties each to what Google says about the tool.

| Problem | Why it happens | What to do |
| --- | --- | --- |
| Reminders are weak | Standard notifications cover edits for you only, and conditional notifications are limited by account type and recipient ([Google](https://support.google.com/docs/answer/14099459)) | Assign a daily checker, or accept the manual step |
| Locks are not security | Google says protection is not a security measure ([Google](https://support.google.com/docs/answer/1218656)) | Limit file sharing, keep sensitive content elsewhere |
| History is incomplete | Google says some changes might not show up in the edit history, including added or deleted rows and columns, formatting and formula-driven changes ([Google](https://support.google.com/docs/answer/190843)) | Use the Done by, Done date and Note columns as your record |
| Reviewing history needs edit rights | Google says you need permission to edit a file to browse earlier versions ([Google](https://support.google.com/docs/answer/190843)) | Plan who needs that access for audits |
| No roll-up across leavers | One sheet per leaver means no single view of who is overdue | Build a summary tab, or accept manual counts |
| No approvals | A dropdown can say Done but cannot require a manager to sign off | Add a sign-off column and agree who fills it |

The history point matters most for proof. If you may need to show who completed a step and when, do not rely on version history alone. Fill the Done by and Done date columns every time, and see the post on [offboarding compliance records and audit trails](/blog/employee-offboarding-compliance-records-audit-trails) for what a defensible record looks like.

## When to move to software

There is no magic number. The rule below is a judgment call, not a statistic, so adjust it for your company.

| Question | If yes, a sheet is getting strained |
| --- | --- |
| Do you often have more than one person leaving at the same time? | You need a roll-up view, not several tabs |
| Do you keep more than one checklist (for example, by role or location)? | You are maintaining copies by hand |
| Do tasks need approval, not just a tick? | A dropdown cannot enforce sign-off |
| Might you need to show who did what, and when? | Edit history has gaps, and typed names can be wrong |
| Do overdue tasks get missed unless someone checks? | Reminders are not built in |

If you answered yes to two or more, price the alternative. OffboardSet is offboarding software built only for the exit process, with role-based checklists made from templates, owners, and deadlines counted back from the last working day. It also has overdue alerts and a time-stamped audit trail. Its access revocation feature (Starter plan and up) is a tracker: each tool gets a status of pending, revoked or not applicable, with who revoked it, when, and a note, so you track and confirm removal rather than having the product disable accounts. Plans are on the [pricing page](/pricing). Basic is $10 a month for up to 10 employees with one template.

If you answered no to most, stay on the sheet. It is free, flexible and good enough for a small team with a steady process. Compare the options in the [best employee offboarding software](/blog/best-employee-offboarding-software) guide if you want a wider view.

## FAQs

### Is there a free Google Sheets offboarding template?

Many free templates exist, but most are generic task lists. You can build a better one yourself using the column table above: task, phase, owner, due offset, due date, status, done by, done date and note. Add the dropdown and the overdue formula, then copy the file for each leaver so the original stays clean.

### How do I make due dates update from the last day?

Store the last working day in one cell, such as `B1`, and put a whole-number offset in each row, negative for before the last day and positive for after. The due date is then `=$B$1+D5`, filled down. Change the date in `B1` and every due date recalculates. Format the due date column as a date.

### Can Sheets email me when a task is overdue?

Not by default. Google's standard notification settings alert you to edits or form submissions, per [Google's notification help](https://support.google.com/docs/answer/91588). Conditional notifications exist but are limited to certain work or school accounts and individual Google recipients, per [Google](https://support.google.com/docs/answer/14099459). Otherwise use a script or a daily manual check.

### Can I use Excel instead?

Yes. The structure is the same: an offset column, a due date formula, a status dropdown and a conditional format for overdue rows. Excel has its own versions of the functions used here, so check the syntax in its help before copying a formula across. The main difference is sharing and permissions, which depend on how your company stores and shares files.

### How do I keep a record of who ticked what?

Do not rely on version history alone. Google says some changes might not show up in the [edit history](https://support.google.com/docs/answer/190843), and you need edit permission to browse earlier versions. Require the Done by, Done date and Evidence columns on every completed row, and protect those columns from accidental edits after the task is closed.
