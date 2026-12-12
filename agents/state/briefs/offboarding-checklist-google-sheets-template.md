# Brief: offboarding-checklist-google-sheets-template (backlog b10)

Date: 2026-12-12. Review level: none (not legal). Type: template / how-to.

## Candidate comparison (judgment, no volume data)
| | b06 Manager checklist | b10 Google Sheets template | b16 Shared accounts |
| --- | --- | --- | --- |
| Buyer intent | Medium: reader is a manager, not the buyer; HR may forward it | Highest: the reader already runs offboarding in a spreadsheet and is the most likely to hit its limits | Medium-high: IT/security admin, but a how-to task, not a tooling search |
| Overlap | High with `employee-offboarding-checklist` (roles) and `knowledge-transfer-template` | None. Hand-written posts mention spreadsheets only in passing | Partial with `it-offboarding-checklist`, which already mentions shared credentials |
| Official sources | None; universities and vendors only, so mostly opinion | Google Sheets help pages, opened and verified (below) | Weak: 1Password verified; Bitwarden, LastPass not opened; per-tool docs not yet checked |
| Effort | Low, but weak information gain | Low-medium | Medium-high (many vendor passes) |
| Product fit | Weak | Strong: tracker, owners, deadlines from last day, overdue alerts, audit trail | Moderate: tracker only, easy to overclaim |

Pick: b10. Runner-up: b16 (best information gain, needs a source pass). Third: b06 (crowded, no primary sources, duplicates an existing post).

## GSC check (agents/state/gsc/latest.json, 2026-11-13 to 12-10)
14 clicks, 9,597 impressions. No query on any of the three topics. Only generic "offboarding checklist" and "it offboarding checklist" appear, landing on `employee-offboarding-checklist`. So the pick rests on judgment, not data.

## Overlap check
No post in `src/data/posts.ts` or `content/agent-posts/` targets Sheets or a spreadsheet tracker. `employee-offboarding-checklist` is the generic list; this post is a build guide. Link, do not repeat the list.

## Keywords
- Primary: offboarding checklist google sheets
- Variants: offboarding tracker spreadsheet; employee offboarding checklist template google sheets; employee exit checklist spreadsheet; offboarding checklist excel
- Competition (my judgment, from one search, pages not opened, do not cite): mostly template galleries and software vendors (Template.net, Spreadsheet Daddy, Asana, Zapier, Process Street, Smartsheet, a paid Etsy workbook). Many are just a downloadable list. Few explain how to make the sheet work (owners, deadlines, alerts) or where it fails.

## Intent and what wins
Dominant intent: template (user wants a sheet to copy). Winning format: a visible column layout plus checklist rows. Competitors give the list, not the mechanics.

## Information-gain angle
1. A tested column schema in a pipe table the reader can paste: Task, Phase, Owner role, Due offset (days from last working day), Due date (formula = last day + offset), Status (dropdown), Done by, Done on, Evidence/note. Include sample rows for HR, manager, IT, finance.
2. One departure per tab vs one row per task per person: a decision table, with why a master sheet breaks (copies drift).
3. Make it work with Sheets features, each cited: checkbox/custom values, dropdown status, protected ranges for the template tab, conditional notifications for status changes.
4. Honest "where it breaks" section: conditional notifications are only for certain work/school accounts, can be delayed or combined, miss TODAY()-driven changes while the file is closed, send only to individual Google addresses (no groups); protection "shouldn't be used as a security measure" and hiding is not protection; the sheet holds no per-tool access status unless you build one; no overdue alert unless someone opens it.
5. Decision rule for moving to software: concrete triggers (more than one exit at a time, several owners, need proof of who did what and when). Sheets is fine for very small teams; say so.

## Proposed outline
Direct answer (30-80 words): a Sheets offboarding tracker works if each task has an owner, a due date counted back from the last working day, a status dropdown, and a record of who completed it. Below is the column layout, the formulas and the checklist rows. It stops working when several exits overlap or you need proof of completion.
1. What a working offboarding sheet needs (five fields)
2. The column layout (table to copy)
3. The checklist rows by phase and owner (table: HR, manager, IT, finance), linking out to the existing checklists rather than repeating them
4. Set it up in Sheets: due-date formula, status dropdown, checkboxes, conditional formatting for overdue
5. One tab per departure or one master sheet (decision table)
6. Add alerts and protect the template (conditional notifications, protected ranges) and their limits
7. Add an access-revocation block (per-tool status: pending, revoked, not applicable; who; when; note)
8. Where a spreadsheet breaks down (list, tied to section 6 limits)
9. When to move to software (decision table), OffboardSet mention here
10. FAQs (last)

## FAQs (candidates)
- Is there a free offboarding checklist for Google Sheets?
- How do I make due dates count back from the last working day?
- Can Google Sheets email me when a task is marked done?
- Should I use one sheet per employee?
- Is a spreadsheet enough for offboarding?
- Who should be able to edit the checklist?

## Sources (opened 2026-12-12; re-verify at write time, label "as of December 2026")
1. https://support.google.com/docs/answer/7684717 (checkboxes)
   - Insert > Checkbox; checkboxes work with charts, filters, pivot tables and functions; Data > Data validation > Criteria Checkbox > Use custom cell values (e.g. Yes/No).
2. https://support.google.com/docs/answer/186103 (in-cell dropdown)
   - Only seen in search snippet, NOT opened. Open it before citing; used for status dropdown.
3. https://support.google.com/docs/answer/14099459 (conditional notifications)
   - Only certain work or school accounts; Tools > Conditional notifications > Add rule; recipients must be individual Gmail/Workspace addresses (no groups, no non-Google); delay and consolidation possible; undone changes may not notify; IMPORTRANGE/Connected Sheets changes do not trigger; TODAY() changes while closed may be missed; sent on behalf of the user who set up or last edited the rule; trigger history kept 30 days. The page states no rule cap, so do not claim "10 rules" (that came from a blog snippet).
4. https://support.google.com/docs/answer/1218656 and https://support.google.com/docs/answer/144687 (protect sheets/ranges)
   - Seen in search snippets only, NOT opened. Open before citing: Data > Protect sheets and ranges; "Except certain cells"; hiding a sheet is not protection; not for security.
5. Conditional formatting and date formulas: no source opened. Either find the Google help page (conditional formatting) or describe formulas as our own suggestion, not a Google claim.

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/employee-offboarding-checklist`
- `/blog/employee-offboarding-workflow`
- `/blog/remove-employee-access-saas-applications`
- `/blog/knowledge-transfer-template`
- `/blog/best-employee-offboarding-software` (software comparison, once)
- Optional: `/blog/employee-offboarding-compliance-records-audit-trails`

## Product fit (only from `agents/product-facts.md`)
- Section 9 only, plus one line in the access block. OffboardSet: role-based checklists from templates, tasks with owners and deadlines counted back from last working day (Basic 1 template, Starter 5, Growth+ unlimited), per-tool access status (pending, revoked, not applicable) with who, when and note (Starter+), overdue alerts, time-stamped audit trail. Say "track and confirm".
- Pricing may be mentioned once with `/pricing` (Basic $10, up to 10 employees; Starter $29 with 14-day trial, no card). Sign-up link at most once.

## Do not claim
- That OffboardSet revokes or deprovisions access, or connects to Google Workspace or any app.
- Any statistic on spreadsheet error rates or missed tasks without a linked source.
- A downloadable template or Google Sheets link unless a human supplies one. Ask in `questions-for-human.md`: can we publish a view-only Sheet copy link? Without one, the post must give the table to build it.
- SOC 2/GDPR/HIPAA, customers, results, competitor prices.

## Risks
- Legal: none; avoid retention or records-law claims.
- Competitor facts: none; do not cite competitor pages.
- Search intent mismatch: people searching "template" may want a download. Mitigate with a paste-ready table and optional shared copy from a human.
- Facts rot: Sheets menus and notification availability change; add an "as of" date.
- Existing hand-written content.ts (line 651) says software "triggers access revocation automatically". That conflicts with product-facts.md. Agents cannot edit it; flag for a human. The new post must not repeat it.
- Run `npm run agents:check`; watch the weekly cap.

## What would make this pick wrong
- Searchers for "google sheets" want a one-click download and bounce from a build guide. Keyword data (none available) or a later GSC read could show that.
- Sheets-based readers are too small-team to ever buy (Basic at $10 covers up to 10 employees; low revenue per conversion).
- A human says shared-credential security (b16) is a stronger buyer signal for IT admins, since the existing admin posts (Google, Microsoft, Slack, GitHub) are the audience that is already ranking-adjacent.
- Sections 2 to 4 of the sources are not fully verified; if the dropdown and protection pages say something different, those sections shrink.
