# Ghostlight — Codegeist entry draft

Status: Production deployed; live Jira and Confluence workflow verified. Distribution enabled and judge link saved in Devpost; public demo video still pending; not ready for final submission.

Category: Apps for Software Teams

Elevator pitch: Turn Jira incident context into practical rehearsals, actionable follow-up issues, and Confluence postmortems—so software teams learn before the next outage.

## Inspiration

Incident lessons often live across Jira work and Confluence documentation. Ghostlight brings that context into a rehearsal and turns the discussion back into tracked work and shared learning.

## What it does

A facilitator selects a Jira incident, reviews its context, and starts a timeboxed exercise. They record observations, decisions and communication while the source incident remains unchanged. On completion, they save the postmortem, create follow-up Jira issues, and publish the timeline and findings to Confluence.

## Technology requirement

The new implementation uses Atlassian Forge global-page modules, Custom UI, Forge bridge/resolvers, KVS persistence and Jira/Confluence APIs using the signed-in user's permissions. manifest.yml defines the modules, resource and scopes. The public static app alone does not meet this requirement. Production version 2.1.0 is installed in Jira and Confluence, and Forge lint passes. Live issue inspection, exercise persistence, timeline, review, Jira follow-up creation and Confluence publication were verified on the official demo site. A both-product production judge installation link is generated and saved in the Devpost draft.

## Existing-work disclosure

Ghostlight began as a standalone Kiroween project in November 2026. This entry rebuilds the relevant workflow as a distinct Forge implementation during Codegeist's submission period. Existing artwork/styles and concept are disclosed. The Forge backend, user-isolated persistence, Jira context and write integration, and Confluence publishing are newly authored for this version. Codegeist rules allow projects rebuilt on Forge during the submission period. The earlier Kiro contribution applies to the standalone version; no Kiro authorship is claimed for this Forge code.

## Testing evidence

9 Forge tests pass, including SDK resolver wiring and trusted server principal handling; the Custom UI bundles successfully. 14 original app tests pass. On November 29, 2026, the production app read seeded Jira issue ITS-6264, saved a rehearsal and decision/review, created actual follow-up ITS-6265 and published actual Confluence page 3244034. Cross-user and permission-revocation cases are covered by injected tests, not a live second-account test. Distribution is enabled for Jira and Confluence.

## Required outstanding artifacts

- Public YouTube video under five minutes.
- Entrant review/acceptance of rules and final submission.

## Five-minute demo outline

0:00–0:25: Problem: context and incident learning are disconnected.
0:25–1:10: Inspect a real test Jira issue inside the Forge app.
1:10–2:00: Start rehearsal, record a decision and save root-cause notes.
2:00–2:50: Complete exercise, create follow-up work; open the real Jira issue.
2:50–3:40: Publish to a chosen test Confluence space; open the real page.
3:40–4:15: Explain server-derived user isolation, source permission checks, and write controls.
4:15–4:40: Show Forge manifest and tests; disclose reused standalone concept and current limits.

Do not record a mock API path as though it were a live integration.

## Deployment verification update

Production version 2.1.0 is installed on `one-atlas-stha.atlassian.net` in both products. The earlier CDN DNS issue was resolved after the account owner changed browser DNS settings. Live testing then revealed and fixed SDK default-import interoperability; the actual exported resolver helper is now regression tested. The site expires February 27, 2027. No payment method was added. The both-product distribution link, story and judge setup instructions are saved in Devpost. Public demo video, two entrant survey responses and final entrant review remain outstanding.
