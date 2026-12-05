# Ghostlight — Codegeist 2026 entry

Status: Submitted — Devpost showed “Project submitted!” on December 5, 2026. Production version 2.2.0 was deployed; the currently public video remains an edited partial walkthrough with missing-success-footage disclosure. A replacement complete demo and fresh judge-site installation check are still needed.

Category: Apps for Software Teams

Elevator pitch: Turn Jira incident context into practical rehearsals, actionable follow-up issues, and Confluence postmortems—so software teams learn before the next outage.

## Inspiration

Incident lessons often live across Jira work and Confluence documentation. Ghostlight brings that context into a rehearsal and turns the discussion back into tracked work and shared learning.

## What it does

A facilitator selects a Jira incident, reviews its context, and starts a timeboxed exercise. They record observations, decisions and communication while the source incident remains unchanged. On completion, they save the postmortem, create follow-up Jira issues, and publish the timeline and findings to Confluence.

## Technology requirement

The new implementation uses Atlassian Forge global-page modules, Custom UI, Forge bridge/resolvers, KVS persistence and Jira/Confluence APIs using the signed-in user's permissions. manifest.yml defines the modules, resource and scopes. The public static app alone does not meet this requirement. Production version 2.2.0 was deployed; the app is installed in Jira and Confluence, and Forge lint passes. Live issue inspection, exercise persistence, timeline, review, Jira follow-up creation and Confluence publication were verified on the official demo site. A both-product production judge installation link is generated and saved in the Devpost draft.

## Existing-work disclosure

Ghostlight began as a standalone Kiroween project in November 2026. This entry rebuilds the relevant workflow as a distinct Forge implementation during Codegeist's submission period. Existing artwork/styles and concept are disclosed. The Forge backend, user-isolated persistence, Jira context and write integration, and Confluence publishing are newly authored for this version. Codegeist rules allow projects rebuilt on Forge during the submission period. The earlier Kiro contribution applies to the standalone version; no Kiro authorship is claimed for this Forge code.

## Testing evidence

12 Forge tests pass (rechecked December 6, 2026), including SDK resolver wiring and trusted server principal handling; the Custom UI bundles successfully. 14 original app tests pass. On November 29, 2026, the production app read seeded Jira issue ITS-6264, saved a rehearsal and decision/review, created actual follow-up ITS-6265 and published actual Confluence page 3244034. Cross-user and permission-revocation cases are covered by injected tests, not a live second-account test. Distribution is enabled for Jira and Confluence.

## Required outstanding artifacts

- Replace the existing public partial walkthrough with footage of the complete successful workflow.
- Verify the distribution installation on a fresh authorized Jira/Confluence test site.
- Confirm any edited public story continues to match the demonstrated behavior.

Submitted project: https://devpost.com/software/ghostlight-hdvam9

Current public video: https://youtu.be/qcA7YpGwEJI

Official rules require a publicly visible YouTube video: https://codegeist2026.devpost.com/rules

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

Production version 2.1.0 is installed on `one-atlas-stha.atlassian.net` in both products. The earlier CDN DNS issue was resolved after the account owner changed browser DNS settings. Live testing then revealed and fixed SDK default-import interoperability; the actual exported resolver helper is now regression tested. The site expires February 27, 2027. No payment method was added. The both-product distribution link, story and judge setup instructions are saved in Devpost. The two entrant survey answers were saved (learning: A lot; Forge reuse: Likely). A public partial walkthrough was added and the entry was submitted December 5. The video needs complete success footage; fresh-site installation remains unverified.
