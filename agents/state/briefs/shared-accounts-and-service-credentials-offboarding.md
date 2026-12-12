# Brief: shared-accounts-and-service-credentials-offboarding (backlog b16)

Date: 2026-12-11. Review level: none (not legal). Type: how-to.

## Candidate comparison (judgment only; no keyword tool, no volume data)
| | b06 Manager checklist | b10 Google Sheets tracker | b16 Shared accounts and credentials |
| --- | --- | --- | --- |
| Buyer intent | Medium. Line managers rarely buy; HR reader is served by existing generic checklist | Medium-high at the "outgrowing a spreadsheet" moment, but the query is a template-download query | High. IT/HR admin with a live security gap; the "disabled their account but the shared login still works" problem |
| Primary sources | Weak. Only university HR PDFs and vendor ebooks; no official body | Partial. Only support.google.com/docs/answer/78413 (conditional formatting) verified; dropdown, protection and notification pages not confirmed (the notification URL I tried 404ed) | Good. AWS IAM docs, Google Cloud IAM docs, 1Password support all opened and quoted below |
| Overlap with our posts | High with `employee-offboarding-checklist`, `employee-offboarding-process`, `knowledge-transfer-template` | Medium with `employee-offboarding-checklist`; we cannot ship a downloadable sheet | Medium-low: `it-offboarding-checklist` has a short shared-credentials section; this goes deep per credential type |
| Competition (my judgment) | Crowded: universities, BambooHR, Deel, Lattice, ClickUp | Crowded: Asana, Smartsheet, Template.net, Spreadsheet Daddy, Etsy; winners offer a file | Moderate: password manager vendors (Bitwarden, 1Password, LastPass, Proton) plus generic checklists with one line on it |
| Information gain | Low | Medium (honest limits), but unsourced | High: decision table per credential type, rotate-without-outage sequence, owner handover before exit |
| Effort | Medium | Medium (needs another source pass; promo risk) | Medium |
| Product fit | Strong (role-based checklists) | Strongest, but reads as a sales page | Genuine: tracker proves each shared credential was rotated and by whom |

Pick: b16. Runner-up: b10, but only if a source pass on Google Sheets help pages (data validation, protected ranges, notification rules) is done first and the post gives column specs rather than promising a file. Last: b06 (no primary sources; would be a rewording of existing posts).

## Overlap check
- No existing post or agent post targets this. Neighbours: `it-offboarding-checklist` (a "Shared Credentials, API Keys, and Admin Access Checklist" section, tool-agnostic), `remove-employee-access-saas-applications`, `it-vendor-offboarding-checklist` (rotating when a vendor leaves, not an employee), `github-offboarding-checklist` (agent post; GitHub deploy keys and tokens). Link, do not repeat. Do not duplicate GitHub, Slack, Google, Microsoft detail.

## Keywords
- Primary: shared accounts offboarding
- Variants: change shared passwords when employee leaves; rotate shared credentials employee offboarding; service account offboarding; api keys when employee leaves
- Intent: admin how-to plus decision aid. Winning format: ordered steps and a table by credential type.
- Who ranks and what they miss (from one search, snippets only; I did not open them, do not cite them): password manager vendors (1Password, LastPass, Bitwarden, Proton) say rotate within a day and use vault reports; generic checklists give a bullet. They skip: how to find shared credentials when there is no vault, how to rotate keys without causing an outage, who owns a service account after its creator leaves, and that disabling the person's own account does not touch shared logins.

## Information-gain angle
1. Credential-type decision table: shared human logins, vendor portal logins, root/owner accounts, cloud access keys, service account keys, API tokens in CI. For each: how to find it, what to do, who owns it, what breaks.
2. Rotate without an outage: create new, update consumers, check last-used, deactivate, wait, delete (AWS and Google Cloud both document this sequence).
3. Replace the root cause: group email for root accounts, roles/temporary credentials instead of long-lived keys, so the next departure needs no rotation.
4. Pre-exit step: build the "what did they know" list at notice time, not on the last day.
5. Evidence: record who rotated what and when without storing secrets.

## Proposed outline
Direct answer (30-80 words): disabling a person's account does not stop shared logins, keys or service accounts they knew; list them at notice, rotate on or before the last day (immediately for involuntary exits), swap in new keys before deleting old ones, and record who did what.
1. Why disabling their account is not enough (shared logins and long-lived keys work for anyone who has them)
2. Step 1: Build the "what did they know" list at notice (vault reports, admin roles, CI secrets, vendor portals, owner email accounts)
3. Credential types at a glance (decision table)
4. Step 2: Rotate shared passwords and take over ownership (password manager route; admins treated as having seen everything in vaults they manage)
5. Step 3: Rotate cloud access keys and service account keys without an outage (AWS and Google Cloud sequences)
6. Step 4: Service accounts and bots, who owns them now (reassign; note the person's own keys are separate)
7. Fix the cause: group mailboxes, roles over keys, secret manager (label as recommendation)
8. Sequence by day with owners (notice, last day, +7, +30), table
9. Proving it was done (tracker; product fit)
10. FAQs (last)

## FAQs (candidates)
- Do I need to change shared passwords when someone leaves?
- How soon should shared credentials be rotated?
- How do I rotate an API key or service account key without breaking production?
- What if we have no password manager and do not know what they knew?
- Who should own a service account when its creator leaves?
- Is deleting the employee's password manager account safe? (1Password: deleting an account permanently removes items in the Employee vault)

## Sources (all opened 2026-12-11; re-verify at write time; label "as of December 2026")
1. https://docs.aws.amazon.com/IAM/latest/UserGuide/id-credentials-access-keys-update.html
   - AWS recommends updating IAM user access keys "when needed, such as when an employee leaves your company".
   - Sequence: create a second key while the first is active, update applications, check Last used on the old key, deactivate (not delete) the old key, confirm apps work, reactivate if something breaks, delete later. Console: IAM > Users > Security credentials > Access keys. CLI: create-access-key, get-access-key-last-used, update-access-key, delete-access-key. "Access key age" column helps find old keys.
2. https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
   - Human users should use federation and temporary credentials; workloads should use IAM roles; "Regularly review and remove unused users, roles, permissions, policies, and credentials" using last-accessed information.
3. https://docs.aws.amazon.com/IAM/latest/UserGuide/root-user-best-practices.html
   - Use a group email address for root user credentials; the page says this reduces delay "even if individuals ... have left the business". Do not share root password, MFA or access keys except with strict business need. Do not create root access keys. No one person should hold both the recovery email and the phone number.
4. https://docs.cloud.google.com/iam/docs/key-rotation (cloud.google.com/iam/docs/key-rotation 301-redirects here)
   - Five steps: identify keys, create new keys for the same service accounts, replace in all applications, disable replaced keys and monitor, delete replaced keys. Rotate "at least every 90 days" and "immediately" if possibly compromised. Prefers more secure alternatives to keys. Says not to use Google Cloud Secret Manager to store and rotate service account keys. Do not state a numeric key limit; the page gives none.
5. https://support.1password.com/offboarding/
   - Four steps: move data, suspend access, change shared passwords, remove the team member. Deleting an account permanently removes Employee vault items with no recovery. Admin should change passwords and tokens shared with the person; for Owners/Administrators, "assume they accessed every password in the vaults they can manage". Business usage report can help prioritise. If SCIM/automated provisioning is used, deprovision in the identity provider first. Cite as vendor guidance for its own product only.
6. https://bitwarden.com/resources/it-offboarding-checklist.md (vendor guidance, secondary)
   - Shared logins keep working when one person's account is disabled; rotate every shared password the person had access to on the day of departure; identify shared logins and schedule rotation before departure; revoke API keys, PATs, deploy keys, certificates; transfer service accounts they controlled; validate in the following week; 30-day review. Use as corroboration, labelled as a vendor's recommendation, not a standard.

Not verified, so exclude: any NIST control text (the CPRT page I opened did not show PS-4; if wanted, open the SP 800-53 PDF first), Azure/Entra service principal rotation, LastPass and Proton claims (search summary only), the "within 24 hours" figure (Proton, unopened), any breach statistic.

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/it-offboarding-checklist`
- `/blog/remove-employee-access-saas-applications`
- `/blog/it-vendor-offboarding-checklist`
- `/blog/employee-offboarding-compliance-records-audit-trails`
- Optional: `/blog/github-offboarding-checklist`, `/blog/slack-offboarding-checklist` (agent posts; confirm they are in the generated file before linking)

## Product fit (only from `agents/product-facts.md`)
- Natural spot: "Proving it was done". OffboardSet is an access-revocation tracker (Starter+): each company lists its tools (setup presets include AWS, GitHub, Slack etc.; Growth+ can add custom systems, which suits "shared vendor portal" and "CI secrets" rows), each departure gets pending/revoked/not applicable with who, when and a note, plus overdue alerts and a time-stamped audit trail. Say "track and confirm". It does not rotate keys or connect to AWS or password managers.
- Optional: role-based checklist templates with tasks, owners and deadlines counted back from the last working day (rotation task due on last day).
- One or two mentions, not in the opening. At most one link to `/pricing` or https://app.offboardset.com/signup.

## Do not claim
- Any automation, integration, rotation or vault connection by OffboardSet; no mention of what the Slack webhook sends.
- SOC 2, GDPR, HIPAA, uptime, customers, results, competitor prices.
- Any statistic (cost of breach, share of ex-employees with access, "within 24 hours" as a standard) without a linked source. Rotation timing is the post's own recommendation unless a source above says otherwise; label it.
- That AWS or Google require rotation on exit; say AWS "recommends" updating keys when an employee leaves.
- A key-count limit for Google service accounts, or exact console labels beyond those quoted.
- Facts from password manager competitors beyond their own product behaviour; no product comparisons.

## Risks
- Legal: low. Avoid retention and law claims; keep evidence advice to "record who, what, when; do not store secrets".
- Facts rot: add "as of December 2026" and link to vendor pages.
- Competitor facts: 1Password and Bitwarden are password managers, not offboarding competitors; cite narrowly and neutrally.
- Scope creep into GitHub/Slack/Google detail; link out instead.
- Run `npm run agents:check`; watch the weekly cap.

## What would make this pick wrong
- GSC or a human says Sheets-template queries have real demand (I had no keyword data).
- The existing `it-offboarding-checklist` already ranks for this intent, making a deep dive cannibalizing; check GSC before drafting.
