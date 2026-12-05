# Ghostlight — judge setup and walkthrough

## Install the Forge edition

Use the **production installation link in the Devpost submission**. The GitHub Pages website is a separate local-storage edition and cannot substitute for this installation.

1. Sign in as an administrator of an authorized Atlassian test site with **Jira and Confluence on the same site**.
2. Open the submission's installation link and install Ghostlight for both products. Review the displayed permissions before consenting.
3. Use an account with read access to the source Jira issue, permission to create issues in its project, and permission to create pages in a Confluence space.
4. Open Jira → Apps → Ghostlight. The connection message should state that exercise records are stored in Forge.

No external API key, AI service, payment method, or custom backend configuration is required by the app. Product subscription and Forge usage terms remain those of Atlassian.

## Prepare test data

Create or choose a non-sensitive Jira issue in a project with a standard Task issue type. Avoid projects requiring extra creation fields without defaults: this prototype does not render custom required fields. Ensure there is a Confluence space where the signed-in user can create pages.

Suggested source issue: **Mobile synchronization fails after release**. In the original demo site the source is `ITS-6264`; judges should use an issue key from their own installation.

## Reproduce the complete workflow

1. Choose **New exercise**, enter the source issue key, and select **Inspect Jira context**. Compare the returned summary/status/priority with Jira.
2. Enter **Mobile Sync Recovery Demo**, choose a timebox and begin the rehearsal.
3. Add a decision: **Check connectivity and compare the last working release before deciding whether to roll back.**
4. Save impact notes: **Rehearsal scenario: mobile users may be unable to synchronize recent changes.** Save root-cause notes: **Hypothesis: a recent release or network failure interrupted synchronization; validate before declaring a cause.**
5. Refresh/reopen the exercise and verify the decision and notes persisted. Complete the exercise.
6. Load available issue types, choose Task and create one clearly labeled demo follow-up: **[Ghostlight demo] Validate mobile sync recovery**. Acceptance criteria: **Reproduce on the current release; compare with the last working release; document connectivity checks and recovery results.**
7. Open the resulting real Jira issue. Check its key, source project, summary and description.
8. Load Confluence spaces, choose a writable test space, and publish once. Open the actual page and verify the saved summary, hypothesis, timeline and follow-up reference.
9. Reopen the same exercise and verify its saved Jira and Confluence references. The source issue is not edited by the rehearsal.

## Existing acceptance evidence

On November 29, 2026 the original installation read `ITS-6264`, persisted the exercise, created `ITS-6265` and published Confluence page `3244034`. Those identifiers belong to that test site; they are not fixtures to use on a judge's own site.

On December 6, 2026 all 12 Forge tests passed; the UI bundled and Forge lint reported no issues. Cross-user and revoked-permission checks use injected test dependencies; a fresh second-account installation has not yet been verified.

## If a request stalls

Reload Ghostlight from the Jira Apps menu after checking connectivity. Version 2.2.0 releases the UI after a 30-second request timeout. For a write timeout, **do not immediately repeat the action**: check the exercise and real Jira/Confluence destination first, because the server action may still finish. Error messages after partial storage failure include the created artifact identifier.

## Prototype boundaries

Use one editing tab per exercise. Records are private to the current Atlassian account and app installation. There is no shared live editing, automatic retention UI, AI/Rovo/MCP/Teamwork Graph integration, or support for every Jira custom-field configuration. Lists use limited pagination.

## Demo video status

The currently submitted public video is an edited partial walkthrough, with missing successful-action footage disclosed. Do not treat a filled form or a narration claim as proof of successful creation. A replacement should show the actual saved records and resulting Jira issue and Confluence page, remain under five minutes, and be publicly visible on YouTube.
