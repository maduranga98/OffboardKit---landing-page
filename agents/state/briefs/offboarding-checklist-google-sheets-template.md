# Brief: offboarding-checklist-google-sheets-template (backlog b10)

Date: 2026-12-11. Review: none (not legal).

## Keywords
- Primary: offboarding checklist google sheets
- Variants: offboarding checklist template google sheets; employee offboarding tracker spreadsheet; offboarding spreadsheet template
- No volume or difficulty data (no keyword tool). Competition, my judgment: medium. Many generic template galleries, few pages that treat the Sheets build itself seriously.

## Intent
Template / how-to. The reader wants a checklist they can use today in Sheets, and a share of them are already hitting its limits. That second group is the buyer-intent segment.

## Who ranks and what they miss
Search-result review only (titles and snippets, not full page reads). Treat as indicative and re-check before writing.
- Template galleries and vendors (Spreadsheet Daddy, Template.net, Asana, Zapier, Process Street, Smartsheet, Deel, paid Etsy workbook): offer a downloadable list of tasks, usually generic.
- What they appear to skip: how to structure the sheet (owners, due dates counted back from the last day, status values), how to stop bad data entry, how to get overdue reminders, who can edit, and honest limits. No page I saw says when to stop using a spreadsheet.
- Winning format: a copyable checklist plus a column table.

## Information gain
1. A column-by-column design table (Task, Phase, Owner, Due offset in days from last working day, Due date formula, Status dropdown, Done by, Done date, Evidence or note). Formulas written out: due date = last day plus offset; overdue flag; percent complete via COUNTIF. Formulas are standard Sheets functions; the writer must state them plainly and test the syntax mentally before publishing.
2. Role-by-role split of rows (HR, manager, IT, finance, employee) and an access-revocation block with per-tool status (pending / revoked / not applicable), who, when.
3. A "where it breaks" table, each point tied to Google's own help pages (see sources): reminders limited, protection not a security measure, audit history incomplete, one sheet per leaver does not roll up.
4. A decision rule for moving to software, framed as counts the reader can check (e.g. more than one concurrent leaver, more than one template, need for proof). Do NOT invent thresholds as statistics; present as judgment.

## Proposed outline
Start with a 30-80 word direct answer: a Sheets tracker works if it has owners, dates counted back from the last day, dropdown statuses and a named person watching it; it stops working when you need reminders, approvals or proof.
- ## What a working offboarding sheet needs: five requirements in one short list.
- ## Set up the columns: the column table with the formulas.
- ## The rows: tasks by owner and phase: HR, manager, IT, finance, employee; link out to the full checklist rather than repeating it.
- ## Make the statuses reliable: dropdown validation (strict, not warning), freeze header, conditional formatting for overdue.
- ## Add an access-revocation block: tool, status, revoked by, date, note; link to SaaS access post.
- ## Control who can edit: protected ranges; one tab per leaver vs one master; privacy of exit data.
- ## Get reminders without extra software: conditional notifications and their limits; Apps Script mentioned only as an option, not walked through.
- ## Where a spreadsheet breaks down: table of problem, why (source), what to do.
- ## When to move to software: decision table; OffboardSet in one or two natural lines.
- ## FAQs: Is there a free Google Sheets offboarding template? How do I make due dates update from the last day? Can Sheets email me when a task is overdue? Can I use Excel instead? How do I keep a record of who ticked what?

## Sources (opened or confirmed this session)
| URL | Fact it supports |
| --- | --- |
| https://support.google.com/docs/answer/186103 | Dropdown lists reject values not on the list by default; under Advanced options, "Show a warning" allows other entries. |
| https://support.google.com/docs/answer/1218656 | Protect sheets and ranges: Data > Protect sheets and ranges; choose "Show a warning" (does not block) or "Restrict who can edit"; Google says protection "shouldn't be used as a security measure". |
| https://support.google.com/docs/answer/14099459 | Conditional notifications under Tools; limited to certain work or school accounts, admin may need to enable; no group addresses; no non-Google recipients such as Outlook or Yahoo. |
| https://support.google.com/docs/answer/190843 | Version history via Last edit; right-click cell > Show edit history; "Some changes might not show up in the edit history" (added or deleted rows and columns, format changes, formula-driven changes); needs edit permission to browse versions. |
| https://support.google.com/docs/answer/91588 | General notification settings (daily digest or right away), per user and per file. Found in search; open it and confirm menu wording before citing. |

Writer note: Sheets menu names change. Cite the help pages and avoid screenshots or exact click paths beyond what the pages state. No Google source was fetched for COUNTIF or date arithmetic; either cite the Google Sheets function list (https://support.google.com/docs/table/25273) after opening it, or present formulas without a citation claim.

## Internal link targets (slugs exist in src/data/posts.ts)
- employee-offboarding-checklist (full task list; do not duplicate it)
- employee-offboarding-workflow (owners and deadlines)
- remove-employee-access-saas-applications (access block)
- employee-offboarding-compliance-records-audit-trails (proof and records)
- knowledge-transfer-template (optional)
Also may link to published agent posts: google-workspace-offboarding-checklist, microsoft-365-offboarding-checklist.

## Product fit (agents/product-facts.md only)
- Role-based checklists from templates with owners and deadlines counted back from the last working day (Basic: 1 template; Starter: 5; Growth+: unlimited with multi-step approvals).
- Access revocation is a tracker: per-tool status, who revoked, when, note. Say "track and confirm"; never "automatically revoke".
- Overdue alerts and a time-stamped audit trail (as described on the site).
- Pricing facts if needed: Basic $10/mo up to 10 employees; Starter $29 and Growth $79 have a 14-day free trial, no card. Links: /pricing, signup URL in product-facts.
- Do not claim integrations, compliance badges, customer counts or competitor prices.
- Mention in the "when to move" section and once earlier at most. Not in the opening.

## Risk note
- Not legal. Avoid statements about what records the law requires; if retention comes up, link to the compliance post.
- No competitor facts needed. Do not compare to named vendors' templates beyond saying generic galleries exist.
- No stats. The "when to move" thresholds are judgment and must be labelled so.
- Sheets features vary by Workspace plan (conditional notifications). State the limit from the help page.
- Do not offer a downloadable file unless a human adds one; the post must be self-contained via tables.

## Why this won (summary)
Highest buyer intent (reader is one step from tooling), lowest effort (all sources are Google help pages already verified), clear gain over template galleries, and no overlap with existing posts.
