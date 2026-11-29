# OffboardSet product facts (the only source for product claims)

Source of truth is the live site code: `src/data/plans.ts` and `src/data/faqs.ts`. If a fact is not here, do not claim it. Add a question to `agents/state/questions-for-human.md` instead.

## What it is

Employee offboarding software built only for the exit process. It works alongside the HRIS a company already uses. Flat company-based pricing, no per-seat fees.

## Plans (monthly price, employee limit)

| Plan | Price | Employees | HR/manager users |
| --- | --- | --- | --- |
| Basic | $10 | up to 10 | 1 |
| Starter | $29 | up to 50 | 3 |
| Growth | $79 | up to 200 | 10 |
| Business | $199 | up to 500 | 25 |
| Enterprise | custom | 500+ | unlimited |

Annual billing gets two months free. Starter and Growth have a 14-day free trial with no credit card. 30-day money-back guarantee on annual plans.

## Capabilities you may mention

- Role-based offboarding checklists from templates, tasks with owners and deadlines counted back from the last working day (Basic: 1 template; Starter: 5; Growth+: unlimited with multi-step approvals)
- Knowledge transfer capture, all six item types (Starter+); AI knowledge-gap detection and AI handoff briefs (Growth+)
- Exit interviews (basic on Starter; AI sentiment, theme and risk analysis on Growth+)
- Access revocation is a **tracker**, not automation (Starter+; verified in the product code). Each company keeps a list of its own tools (chosen during setup from presets such as Slack, Microsoft Teams, Google Meet, Notion, Confluence, Google Drive, GitHub, GitLab, Linear, Jira, AWS, Figma, Adobe CC, QuickBooks, Expensify, HubSpot, Salesforce; Growth+ can add custom systems). For every departure each tool gets a status (pending, revoked, not applicable) with who revoked it, when, and a note, and the offboarding's access-revocation score follows. OffboardSet does **not** connect to those apps' APIs or disable accounts automatically. Say "track and confirm", never "automatically revoke" or "deprovision".
- Overdue alerts and a time-stamped audit trail (as described on the site)
- Asset tracking (basic on Starter) and equipment return tracking
- Alumni portal, job board and boomerang hire pipeline (Growth+)
- A Slack webhook URL setting exists (Growth+) and custom webhooks with HMAC-SHA256 are listed for Business. Do not describe what messages Slack receives; that behavior is unconfirmed.
- Analytics with CSV/PDF export (Growth+); compliance audit export PDF (Business)
- Enterprise: HRIS integrations (BambooHR, Workday, Rippling, ADP), SSO/SAML, white-label portal

## Do not claim

- The phrase "10 integrations" or any claim of live connections to Slack, GitHub, Google Workspace, Microsoft 365 or other apps. The product tracks access removal; it has no app connections that revoke access.
- SOC 2, HIPAA, GDPR certification, uptime SLAs or similar compliance badges. Confirmed by the owner (Nov 29, 2026): none of these are verified.
- Any competitor price. The single "~$1,600/mo Rippling" homepage figure is unverified; never repeat or extend it.
- Customer counts, customer names, results or testimonials
- Features not listed above

## Links the posts may use

`/` home, `/pricing`, `/exit-interview-software`, `/blog`, `/blog/<slug>` for any existing post. Sign-up link: https://app.offboardset.com/signup

## Voice

Plain, direct and practical, written for HR managers, People Ops and IT admins at 50-500 person companies in the US, UK and Australia. Answer first, then explain. Short sentences, specific steps, no hype. US spelling unless a post is about the UK or Australia. OffboardSet is mentioned where it genuinely helps the reader, in one or two natural places per post, never as the opening.
