# Open questions for the human

Agents add a line here when they need a fact they must not guess (product features, integrations, claims). Answer by editing the line, then add a note in `mentor-notes.md` if it changes plans.

## Answered

- [x] Which apps are in the "access revocation across 10 integrations" on the Starter plan? **Answer (Nov 29, 2026, from the product code):** there are no app integrations. Access revocation is a per-company checklist of tools with pending / revoked / not applicable status. Articles must say "track and confirm", never "automatic revocation". Recorded in `agents/product-facts.md`.
- [x] Are the Enterprise claims (SOC 2 Type II, HIPAA, 99.9% SLA) verified? **Answer (Nov 29, 2026, from the owner):** no. Agents must not mention them.

## Open

- [ ] (human, not an agent question) The pricing page says "Access revocation (10 integrations)" and the homepage FAQ says "across 10 integrations", but the product has no integrations. Consider rewording the site copy so the articles and the site agree.
- [ ] What does the Growth-plan Slack webhook actually send (events, format)? The setting exists in the app but no sending code was found. Until answered, articles will not describe Slack notifications.

- 2026-12-12: Can we publish a view-only Google Sheet copy of the offboarding tracker from the Sheets post? (Readers may expect a download.) Also: `src/data/content.ts` line 651 claims software "triggers access revocation automatically", which conflicts with product-facts.md.
- 2026-12-15: The duplicate Dec 15 Atlassian post was moved to agents/state/rejected/ (cap and cannibalization). Restore it only if you prefer it over atlassian-offboarding-checklist.
