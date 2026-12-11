# Brief: slack-offboarding-checklist (backlog b04)

Date: 2026-12-08. Review level: none (not legal). Type: how-to / checklist.

## Candidate comparison (judgment, no volume data)
| | b04 Slack | b05 GitHub | b09 Metrics |
| --- | --- | --- | --- |
| Buyer intent | High: IT/HR admin at 50-500 person firms, near-universal tool | Medium-high but narrower (engineering orgs; reader is often an engineering lead) | Medium: evaluator/analyst reader, not an admin doing a task |
| Official docs | Slack help center, opened and verified | GitHub Docs, verified for removal and fine-grained PATs; deploy keys and Actions secrets NOT verified | None exist; sources would be vendor blogs |
| Effort | Low-medium | Medium (unverified sections need extra source passes or must be cut) | Medium-high (formulas are ours; no benchmarks allowed; thin citable material) |
| Information gain | Strong: deactivation silently disables installed apps and revokes tokens, some bots stay live | Good: classic PATs cannot be revoked by owners in the UI; IdP-managed removal | Moderate: formulas and owners, but competitors cover the same list |
| Product fit | Slack is a setup preset; tracker fits | GitHub is a preset; tracker fits | Analytics export is Growth+ only; easy to overclaim |

Pick: b04. b05 next (needs deploy key / Actions secrets sources first). b09 last.

## Overlap check
No post in `src/data/posts.ts` or `content/agent-posts/` targets Slack. Generic neighbours (`it-offboarding-checklist`, `remove-employee-access-saas-applications`) are tool-agnostic, so this is a distinct vendor-specific intent. Link, do not repeat.

## Keywords
- Primary: slack offboarding checklist
- Variants: deactivate slack account employee leaves; offboard employee slack; slack deactivate vs remove from workspace; slack offboarding steps for admins
- Competition (my judgment): top results from my one search were generic multi-tool checklists (Manifestly, Chaser, Lattice, etc.) with Slack as a single line, plus IT-automation vendor pages. I did not open them, so do not cite any.

## Intent and what ranks
Dominant intent: admin how-to with an ordered checklist. Winning format: numbered steps plus a decision table. Generic checklists reduce Slack to "deactivate the account" and miss what happens next.

## Information-gain angle
1. Plan-aware steps: Free/Pro/Business+ (workspace) vs Enterprise (org level only), and who can deactivate whom.
2. "What deactivation does and does not do" table: removes from channels and signs out; no notification; messages and files kept; profile info stays; some installed apps disabled; API tokens revoked; bots, slash commands, incoming webhooks stay active.
3. The app/integration cleanup nobody lists: deactivated-apps page, reactivation, new bot tokens that need code updates, internal apps with no active collaborator, Slack-preserved app list.
4. Sequence by day with owners (HR, manager, IT admin, workspace owner), including pre-deactivation tasks (handover of channel/app ownership while the person is still active).
5. Edge cases: Primary Owner cannot be deactivated until ownership is transferred; Enterprise "remove from workspace" is not deactivation.

## Proposed outline
Direct answer (30-80 words): deactivate at the end of the last working day (or earlier for involuntary exits), after moving app ownership; deactivation removes channels and sign-in but not their messages; check deactivated apps afterward because tokens are revoked.
1. Before you deactivate: roles, plan type, Primary Owner caveat
2. Step 1: Hand over what they own while the account is active (apps, bots, internal app collaborators, shared-channel contacts)
3. Step 2: Deactivate the account (workspace vs Enterprise steps)
4. What deactivation does and does not do (table)
5. Step 3: Fix broken apps and integrations after deactivation
6. Deactivate vs remove from workspace vs leave (Enterprise nuance)
7. Day-by-day sequence and owners (table)
8. Mistakes that break things (short list)
9. Proving it was done (tracker; product fit)
10. FAQs (last)

## FAQs (candidates)
- Does deactivating a Slack account delete their messages?
- Is the person notified when I deactivate them?
- Can I reactivate a deactivated account?
- Who can deactivate a Slack account?
- What happens to apps and bots the person installed?
- Can I deactivate the Primary Owner?

## Sources (all opened 2026-12-08; re-verify at write time, label "as of December 2026")
1. https://slack.com/help/articles/204475027-Deactivate-a-members-account
   - Free/Pro/Business+: Workspace Admins deactivate members and guests; Owners also deactivate Admins; Primary Owner also deactivates Owners. Enterprise: Org Admins/Owners; Security Admin or Users Admin system role can deactivate anyone except Org Primary Owner. Nobody can deactivate a Primary Owner until ownership is transferred.
   - Steps: Admin > Workspace settings > People > three dots > Deactivate account. Enterprise: only at org level, Organization settings > People > Members > Deactivate; "Remove from workspace" leaves them in the org.
   - Effects: no notification; messages and files not deleted; removed from all channels and signed out on all devices; cannot sign back in; some apps may be disabled; profile info stays (only Primary Owner can request deletion); reversible by reactivation.
   - The page does not cover SCIM or workflows. Do not claim either from this page.
2. https://slack.com/help/articles/360000446446-Manage-deactivated-members-apps-and-integrations
   - Installed apps generally deactivate; bot users, slash commands, incoming webhooks stay active; apps needing member-specific permissions may fully deactivate; API tokens revoked. Find at my.slack.com/apps/manage/deactivated. Owners/app managers reactivate (Install for apps, Enable for integrations). Reactivated bots get new tokens, so update code. Slack-preserved app list (e.g. Datadog, Jenkins CI, CircleCI, Email, Giphy).
3. https://slack.com/help/articles/7887743766291-Manage-deactivated-internal-apps
   - If all internal app collaborators are deactivated, an owner or app manager must add themselves as collaborator (Admin > Apps & workflows > Internal Apps > Add myself as a collaborator), then install via api.slack.com/apps. Business+: only if Slack approved a request to export data from all channels and conversations. Collaborators do not get code or hosting access.

Not verified, so exclude: Workflow Builder behavior, SCIM details, data export procedure, shared-channel (Slack Connect) behavior, legacy bot rules beyond what source 2 says. If wanted, run a separate source pass first.

## Internal links (slugs verified in `src/data/posts.ts`)
- `/blog/it-offboarding-checklist`
- `/blog/remove-employee-access-saas-applications`
- `/blog/employee-offboarding-checklist`
- `/blog/employee-offboarding-compliance-records-audit-trails`
- Optionally `/blog/offboarding-remote-employees`
- Sibling agent posts once merged: `google-workspace-offboarding-checklist`, `microsoft-365-offboarding-checklist` (check they exist in `src/data/posts.ts` via generated file before linking)

## Product fit (only from `agents/product-facts.md`)
- Natural spot: the "proving it was done" section. OffboardSet is a tracker: each company lists its tools (Slack is a setup preset), each departure gets a status per tool (pending, revoked, not applicable) with who, when, and a note, plus overdue alerts and a time-stamped audit trail (Starter+). Say "track and confirm". Slack deactivation itself is done by the admin in Slack.
- Optional: role-based checklist templates with owners and deadlines counted back from last working day.
- One or two mentions, not in the opening. Link `/pricing` or https://app.offboardset.com/signup at most once.

## Do not claim
- Any Slack connection, auto-deactivation, or deprovisioning by OffboardSet. Do not describe what the Growth+ Slack webhook setting sends.
- SOC 2/GDPR/HIPAA, uptime, customers, results, competitor prices.
- Any statistic (breach cost, share of ex-employees with access) without a linked source.
- Exact UI labels beyond those quoted above; Slack changes them.
- Do not use competitor pages for facts.

## Risks
- Legal: low. Avoid retention-law claims; mention legal holds only as "check with counsel/your admin plan's export options" without detail.
- Facts rot: Slack plan names and menus change; add an "as of" date.
- Competitor facts: none.
- Run `npm run agents:check`; watch the weekly cap.

## What would make this pick wrong
- GSC or a human says GitHub or metrics queries show real demand while Slack queries show none (I had no keyword data).
- Slack's SERP is dominated by Slack's own help pages, leaving no room for a third-party post (I searched once and saw mostly generic checklists, but did not open them).
- The audience is mostly non-Slack shops (e.g. Teams-only), so the Microsoft/Google posts should be promoted instead.
