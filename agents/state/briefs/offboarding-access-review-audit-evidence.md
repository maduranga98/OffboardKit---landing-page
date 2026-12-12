# Brief: offboarding-access-review-audit-evidence (backlog b17)

Date: 2026-12-12. Review level: none (not legal; no statute claims). Type: guide / how-to.

## Candidate comparison (my judgment; no keyword tool, no volume data)
| | b15 Engineers checklist | b17 Access removal evidence | b01 Comms plan (emails) |
| --- | --- | --- | --- |
| Buyer intent | Medium-high (IT/eng leads) | High: the reader is being asked by an auditor, customer security questionnaire or CISO to prove removal; tracker fits directly | Medium; HR reader, but template-seekers rarely buy |
| Overlap with our posts | Heavy: `github-offboarding-checklist` (GitHub), `shared-accounts-and-service-credentials-offboarding` (AWS/GCP keys, rotation, root), `it-offboarding-checklist`. Remaining unique ground (SSH on hosts, kubectl, DBs, on-call) has no official source I opened | Moderate with `employee-offboarding-compliance-records-audit-trails` (generic governance, no per-system proof, no log windows). Distinct if per-system and retention-focused | Low |
| Primary sources | Duplicates b16 sources | Good: four vendor pages opened, with concrete retention numbers | None official; opinion |
| Competition (judgment) | Crowded (StrongDM, Delinea, Manifestly, Reintech, Cloud Academy) | Moderate; mostly compliance-automation vendors (Vanta, JumpCloud, Probo, etc.) who sell automation and are vague on log expiry | Crowded, template pages |
| Effort | Medium | Medium | Medium, sourceless |

Pick: b17. Runner-up: b15, only if it is rescoped to what b05/b16 do not cover (SSH/host access, Kubernetes, databases, on-call) and a source pass finds official docs for those; otherwise drop as a rewording. b01: park (no official sources, lost before).

## Overlap check
- `employee-offboarding-compliance-records-audit-trails` (hand-written, content.ts) covers: what records to keep, audit trail fields, segregation of duties, exceptions, retention schedule (generic, no per-system detail, no log retention windows, no "what to export and when"). This post must NOT repeat that; link to it and go system by system. Do not discuss legal retention periods.
- Neighbours to link, not repeat: `remove-employee-access-saas-applications`, `it-offboarding-checklist`, `employee-offboarding-policy-template`, agent posts `google-workspace-offboarding-checklist`, `microsoft-365-offboarding-checklist`, `github-offboarding-checklist`, `shared-accounts-and-service-credentials-offboarding` (confirm in generated file before linking).

## Keywords
- Primary: offboarding access review evidence
- Variants: evidence of access removal when employee leaves; terminated user access removal evidence; offboarding audit evidence; access revocation log employee; how to prove employee access was revoked
- Intent: how-to plus decision aid ("what proof, from which system, before it expires"). Winning format: table per system plus a per-leaver evidence pack list.

## Who ranks and what they miss (search-result summaries only; I did not open competitor pages; do not cite them)
- Compliance-automation and IAM vendors (JumpCloud, Vanta, Creately, Probo, Torii and others) and some blogs: say auditors sample leavers, want trigger plus action plus proof the account was closed, and attribution of who removed access and when. A closed ticket alone is described as weak.
- Reported as common failure points: missing logs or screenshots, no manager sign-off, SSO-only offboarding leaving app-level access.
- They miss (in my judgment): that the underlying logs expire (the evidence you did not capture is gone), exact "where do I click and what does it show" per system, evidence for non-SSO tools, and a minimal evidence pack small teams can actually keep. Many state a "one business day" target; that is vendor example text, not a standard. Do not repeat it as a rule.

## Information-gain angle
1. Log-expiry table: the same fact (access removed) is provable only for a limited window per system, so capture at removal time. Sourced numbers: Entra audit logs 7 days (Free) / 30 days (P1, P2); Google Workspace admin log events 6 months, admins cannot change or delete; AWS CloudTrail event history 90 days of management events per Region; GitHub org audit log 180 days.
2. Evidence per system: what to export, who can pull it, format (AWS credential report CSV, GitHub audit log JSON/CSV, Google admin log CSV/Sheets export, Entra audit log with old/new values).
3. Minimum "evidence pack" per leaver: trigger (HR notice, date), per-system action, actor, timestamp, reference to log/export (never secrets), exceptions with approver.
4. Distinguish evidence of removal (action happened) from evidence of non-use after removal (last-used dates, sign-in logs). AWS credential report gives last-used dates for passwords/keys.
5. Periodic review vs per-leaver proof: tie leaver evidence back to a periodic access review (cadence is the company's own policy; label any "quarterly" talk as common practice from vendor blogs, or omit).
6. Honest limits: credential report only covers IAM-managed credentials, first two access keys per user, not service-specific credentials; Entra logs separate from M365 Unified Audit Log.

## Proposed outline
Direct answer (30-80 words): proof of removal is a record of who removed which access, when, and where to see it, captured per system before logs expire; keep a small evidence pack per leaver, pull exports on the last day, and track exceptions.
1. What counts as evidence of access removal (action record vs non-use proof; ticket alone is weak; no secrets in the record)
2. Log windows decide how fast you must capture (table: system, what it shows, retention, export route) with "as of December 2026"
3. Evidence by system (short H3s: Entra/Microsoft 365, Google Workspace, GitHub, AWS; link out to full checklists for steps)
4. SaaS tools with no central log (screenshot or admin-page export, who captured, timestamp; link to SaaS removal post)
5. The per-leaver evidence pack (table of fields and example references)
6. Sequence by day with owners (notice, last day, +7, +30 recheck of last-used)
7. Exceptions and what to do when logs are already gone (record the gap, approver, compensating control; do not backfill)
8. Tying leaver evidence to periodic access reviews (company-defined cadence; short)
9. Tracking it in OffboardSet (product fit, 1-2 sentences)
10. FAQs (last)

## FAQ candidates
- What evidence proves an employee's access was removed?
- How long do Microsoft Entra, Google Workspace, AWS and GitHub keep the logs I would need?
- Is a closed ticket enough evidence?
- What if the log window has already passed?
- Can I show an auditor the AWS credential report?
- Should evidence include passwords or keys? (No; reference IDs and timestamps only)

## Sources (all opened 2026-12-12; re-verify at write time; label "as of December 2026")
1. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention
   - Audit logs retention: Free 7 days, P1 30 days, P2 30 days; sign-ins same. Can archive longer via Azure Monitor to a storage account. Entra logs are separate from the Microsoft 365 Unified Audit Log (UAL retention is managed through Purview Audit). Retention changes not retroactive.
2. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-audit-logs
   - Audit logs capture changes to applications, groups, users and licenses; entries show date/time, service, category, activity name, status, actor/target, and old/new values where applicable; "Entries in the audit logs are system generated and can't be changed or deleted."
3. https://knowledge.workspace.google.com/admin/reports/data-retention-and-lag-times (older copy support.google.com/a/answer/7061566)
   - Admin log events data retained 6 months; "Administrators cannot delete log event data or change the length of time that the data is available for." Search-result summary adds most log events appear within minutes; I confirmed only the retention facts on the page.
4. https://knowledge.workspace.google.com/admin/reports/admin-log-events (support.google.com/a/answer/4579579 301-redirects here)
   - Log shows Actor (email of user who performed the action), Event, Date and time; filter by date, event, actor, IP, resource; export to Sheets or CSV, up to 100,000 rows (30 million with security investigation tool). Page itself states no retention; use source 3.
5. https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html
   - Event history: "viewable, searchable, downloadable, and immutable record of the past 90 days of management events in an AWS Region"; can identify who or what took which action, on what, and when; trails to S3 and CloudTrail Lake for longer retention (Lake up to about 10 years or 7 years depending on pricing option). Do not mention the S3 data-event pricing notice.
6. https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_getting-report.html
   - Credential report (CSV) lists users and credential status incl. passwords, access keys, MFA devices; last used date/region/service; "You can use credential reports to assist in your auditing and compliance efforts"; can be given to an external auditor; generated as often as every four hours; only IAM-managed credentials, first two access keys per user, excluding service-specific credentials (use ListAccessKeys / ListServiceSpecificCredentials).
7. https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_finding-unused.html
   - "when users leave your organization ... find the credentials that they were using and ensure that they are no longer operational"; at minimum change the password or deactivate access keys; console columns "Console last sign-in" and "Access key last used"; get-access-key-last-used returns LastUsedDate, Region, ServiceName.
8. https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/reviewing-the-audit-log-for-your-organization
   - Org audit log shows actor, action, affected user, repository, country, date/time; owners only; covers last 180 days (web view defaults to three months; use `created` qualifier for older); export JSON or CSV, capped at 100 MB compressed / 10 minutes.
9. https://docs.github.com/en/organizations/keeping-your-organization-secure/managing-security-settings-for-your-organization/audit-log-events-for-your-organization
   - Event `org.remove_member`: "A member was removed from an organization, either manually or due to a two-factor authentication requirement." Also `org.revoke_sso_session`, `org.revoke_external_identity`, `oauth_application.revoke_tokens`. I did not find a personal access token revoke event in the first 100k characters (page is ~258k); do not claim one exists.

Not verified, exclude: NIST SP 800-53 PS-4 wording (only secondary copies seen; official csrc pages did not render; open the SP 800-53 Rev 5 PDF first if wanted), AICPA/SOC 2 criteria text (not opened), ISO 27001 text, any "within one business day" or "quarterly" requirement, Okta/Slack/Jira log retention, any breach statistic. Auditor-expectation statements come only from vendor blogs I did not open; either omit or attribute generally as "vendor guidance".

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/employee-offboarding-compliance-records-audit-trails` (required, positioned as the policy-level companion)
- `/blog/remove-employee-access-saas-applications`
- `/blog/it-offboarding-checklist`
- `/blog/employee-offboarding-policy-template`
- Optional agent posts: `/blog/microsoft-365-offboarding-checklist`, `/blog/google-workspace-offboarding-checklist`, `/blog/github-offboarding-checklist`, `/blog/shared-accounts-and-service-credentials-offboarding`

## Product fit (only from `agents/product-facts.md`)
- Natural spot: the evidence pack and exceptions sections. OffboardSet is an access-revocation tracker (Starter+): per departure each tool gets pending / revoked / not applicable with who revoked it, when and a note, with an access-revocation score; overdue alerts and a time-stamped audit trail; compliance audit export PDF (Business). Say "track and confirm" and "record who, when and a note"; link the system's own log or export in the note field is a suggested practice, not a feature claim.
- Tools list is per company; presets include Google Drive, Slack, GitHub, AWS, etc.; Growth+ can add custom systems (suits tools with no central log).
- Product does not pull logs, connect to AWS/Entra/Google/GitHub, or revoke access.
- One or two mentions, not in the opening; at most one link to `/pricing` or https://app.offboardset.com/signup.

## Do not claim
- SOC 2, GDPR, HIPAA or any certification; that OffboardSet "makes you audit-ready" or "passes audits"; any automation or log collection.
- That any auditor or law requires a specific timeframe or cadence; no statistics.
- Competitor facts or prices (no competitor named).
- Exact log retention for other tools, or that retention figures apply to all licenses/plans (Google and AWS text refers to default/event history; Entra depends on license; Purview/E5 can extend).

## Risks
- Legal: low. Keep it to evidence practice; no retention-period or privacy-law advice. Link the existing post for retention governance and say records need legal/privacy input.
- Compliance-adjacent wording invites overclaiming; keep "evidence helps you answer an auditor" modest.
- Facts rot (retention windows change): date-stamp "as of December 2026" and link vendor pages.
- Cannibalization of the audit-trails post: keep this system-by-system, link up, do not restate record lists. Check GSC for that URL before drafting if available.
- Run `npm run agents:check`; watch the weekly cap.
