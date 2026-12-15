# Brief: employee-offboarding-uk (backlog b07)

Date: 2026-12-13. review: legal (two or more sources including official, "not legal advice" line, human sign-off before merge).

## Keywords
- Primary: employee offboarding uk
- Variants: uk leaver process / leavers checklist uk; final pay when an employee leaves uk; P45 when employee leaves; holiday pay when leaving a job uk
- No volume or difficulty data (no keyword tool). Competition, my judgment: moderate. Ranked pages are mostly payroll/HR vendors (Employment Hero, IRIS, PayFit, RosterElf) and law-firm or immigration-adviser guides (Davidson Morris, Sprintlaw). Their UK pages are commercial and were seen via search snippets, not read in full.

## Duplicate check
- No UK-specific post in `src/data/posts.ts` or `content/agent-posts/`. `employee-offboarding-multiple-locations` is generic and `employee-termination-vs-resignation-offboarding` is not UK-law based. `content.ts` mentions UK only in Personio comparisons. Not a duplicate. Do not restate the whole generic checklist; link to it.

## Intent
Mixed how-to / checklist. The reader is a UK HR or People lead, often at a company without a dedicated payroll specialist. They want to know what must happen when someone leaves and in what order.

## Who ranks and what they miss (my reading of snippets; verify before the writer relies on this)
- Vendors cover final pay, holiday, P45, equipment, access and records as a flat list.
- Likely gaps: sequencing by day (notice to last day to after-leaving payments); the P45 edge cases (final pay falling into the next tax year, payments after the P45, the 0T code); the notice-pay variants (PILON, sick or on leave during notice); a split of who owns what (HR, payroll, line manager, IT); a clear line between legal duties and good practice (references, property, access).
- Winning format: step list plus decision table.

## Information-gain angle
"UK leaver timeline with a duty-vs-good-practice split." Every item is tagged "required by official guidance" or "good practice (not a legal duty)", with the source link. Add three edge-case tables: (1) how the reason for leaving changes notice and pay (resign / dismissal / gross misconduct / redundancy); (2) what to do when pay lands after the P45; (3) tax-year boundary (6 April). Add owner by role, and an IT/access block that is not legislation-driven and says so.

## Proposed outline
Open with a 30-80 word direct answer, plus a "not legal advice" line.
1. What UK employers must do when someone leaves: the short list of duties versus good practice.
2. Notice: statutory minimums, contract overrides, leaving early, agreeing alternatives in writing.
3. Pay during notice and PILON (table by reason for leaving).
4. Final pay: pay date, what changes it, payslip clarity, deductions.
5. Holiday: untaken statutory leave is paid on leaving, even for gross misconduct; no deducting overtaken leave unless agreed in writing beforehand.
6. P45 and HMRC reporting: when to issue it, leaving date, FPS, tax-year boundary, payments after leaving (0T, no second P45).
7. Records and personal data: no fixed UK GDPR retention period; set a schedule and justify it.
8. Non-statutory but essential: equipment, access and knowledge transfer; link to the existing posts and say plainly that these are practice, not law.
9. A UK leaver timeline by owner (HR, payroll, manager, IT).
10. Where OffboardSet fits.
11. `## FAQs` last, e.g. how long you have to issue a P45; whether you pay holiday on gross-misconduct dismissal; the notice a resigning employee must give; how long to keep records.

## Sources (opened and confirmed 2026-12-13)
| URL | Fact supported |
| --- | --- |
| https://www.gov.uk/employee-leaving/p45 | Employers must give a P45 when an employee stops working for them. With final pay in the current tax year, put the leaving date on the payroll record when you last pay them, and report it in the next FPS. If the final payment is on or after 6 April, report the leaving date in the first FPS of the new tax year. For payments after the P45 is given, use tax code 0T (S0T Scotland, C0T Wales) on a week 1/month 1 basis, report in the next FPS with the original leaving date and payroll ID, and do not issue another P45. The page did not state a deadline for issuing the P45, so do not claim one. |
| https://www.gov.uk/employee-leaving/termination-pay | Accrued holiday pay paid after leaving is an "irregular" payment, treated as a weekly payment for deductions. Payments after leaving carry the "Payment after leaving" indicator, and the employee gets written confirmation of gross amount and deductions. A taxable redundancy payment over £30,000 uses 0T (the page says National Insurance is not deducted from redundancy payments). Hold the redundancy details back unless the writer re-reads the page; they are not core to this post. |
| https://www.gov.uk/holiday-entitlement-rights/taking-holiday-before-leaving-a-job | Workers may take remaining statutory leave in notice. Payment in lieu of statutory leave is allowed only when the worker leaves. Employers must pay for untaken statutory leave even on dismissal for gross misconduct. Overtaken leave must not be deducted from final pay unless agreed beforehand in writing. |
| https://www.acas.org.uk/final-pay-when-someone-leaves-a-job | Final pay is due on the normal payday. It often differs from usual pay (holiday taken, training deductions, redundancy pay, not working notice, part-period). The payslip should show what each payment or deduction is for. The employer must give a P45; Acas defers P45 questions to HMRC. |
| https://www.acas.org.uk/final-pay-when-someone-leaves-a-job/pay-during-the-notice-period | Employees working notice are paid as normal. PILON means stopping work immediately but still being paid for the notice period; a verbal agreement should be recorded in writing. No notice entitlement on gross misconduct dismissal. Rules differ for sickness, holiday or family leave during notice. Variable-hours pay is hard to calculate, so get advice. |
| https://www.acas.org.uk/notice-periods/notice-when-resigning | Statutory minimum notice from an employee with at least 1 month's service is 1 week. The contract, written statement or policy can require longer. Alternatives should be agreed and recorded in writing. Leaving early may breach the contract, and the contract may allow deductions. Not working proper notice may affect references. |
| https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/employment/employment-practices-and-data-protection-keeping-employment-records/collecting-and-keeping-employment-records | No fixed legal time limit for keeping former workers' data. Keep it only as long as needed and be able to justify the period. Keeping data to meet a legal retention duty is not "too long". Erase or anonymise once no longer needed. A retention schedule is recommended. |

Not yet verified (writer must open before using): Acas "Holidays and final pay" page; HMRC/gov.uk record-keeping periods for payroll (needed if the post gives any retention figure; otherwise say "check HMRC guidance" and give no number); any rule on references. Acas pages show only good practice on references and returning property, so label both as practice.
Note: the gov.uk `holiday-entitlement-rights/leaving-a-job` URL returned nothing about leaving. Use the `taking-holiday-before-leaving-a-job` URL above.

## Internal links (slugs verified in posts.ts)
- `employee-offboarding-checklist` (generic HR and manager checklist)
- `employee-termination-vs-resignation-offboarding` (reason-for-leaving split)
- `it-offboarding-checklist` (access and devices)
- `employee-hardware-return-process`
- `employee-offboarding-compliance-records-audit-trails`
- Optional: `employee-offboarding-multiple-locations`; `/pricing` once.

## Product fit (agents/product-facts.md only)
- Genuine fit: tasks with owners and deadlines counted back from the last working day (Basic: 1 template; Starter: 5 templates; Growth+: unlimited), so a UK leaver template can carry the payroll, P45 and IT tasks. Also overdue alerts, a time-stamped audit trail, and access revocation as a tracker ("track and confirm", never "automatically revoke").
- One or two mentions, not at the opening. Do not claim UK-law features, payroll or P45 generation, HMRC filing, GDPR compliance or certification. The product does not do payroll and says so.

## Risk note
- Legal: yes. `review: legal`; the "not legal advice" line; human sign-off. Use only the quoted facts above. No invented thresholds, deadlines or penalties. Gov.uk and Acas are England, Wales and Scotland based, so say that Northern Ireland has separate rules and is out of scope unless a source is added (not checked).
- Reason-based pay rules (sickness during notice) are intricate; summarize in one line and link to Acas rather than paraphrasing in detail.
- Do not copy competitor wording or cite vendors for legal facts.
- Competitor facts: none needed.
- Date-sensitive: UK employment law reform is ongoing. Add "checked December 2026" and a link to the gov.uk pages. Re-verify before merge.
