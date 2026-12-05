# Ghostlight for Atlassian — Codegeist 2026

This is a separate Forge implementation of Ghostlight, targeting **Apps for Software Teams**. The GitHub Pages app is the original Kiroween edition; it is not a Forge installation or a substitute for the required Codegeist installation link.

## Implemented

- Native Jira and Confluence global-page modules with bundled Custom UI.
- Read an accessible Jira issue's summary, description, status, priority, assignee, related issue links and update time as the signed-in user.
- Start a timeboxed rehearsal with a snapshot of issue context; source issue stays unchanged.
- Persist private exercise records in Forge KVS, keyed by a hash of the server-supplied account ID. Payloads cannot choose their owner.
- Capture timestamped observations, decisions, communication, and saved postmortem notes.
- After completion, explicitly create real follow-up Jira issues in the source project, using available non-subtask issue types.
- Explicitly publish an escaped postmortem into a chosen accessible Confluence space. Recorded page IDs prevent ordinary repeat publication.

## Current validation status

UI bundle builds successfully. Twelve Forge tests pass (rechecked December 6, 2026). Fourteen original application tests passed during the earlier standalone validation. Forge tests cover lifecycle, account isolation, revoked source permissions, completion gates, issue types, escaping, partial-write reporting and real SDK resolver wiring.

Production version 2.2.0 was deployed on December 4–5, 2026; the app is installed in Jira and Confluence. On November 29, 2026 the live app read seeded issue ITS-6264, persisted a rehearsal/timeline/review, created follow-up ITS-6265 and published Confluence page 3244034. Cross-user and revoked-permission cases are covered by injected tests, not live second-user testing. Public distribution is enabled for Jira and Confluence. Devpost displayed “Project submitted!” on December 5, 2026. The public video is an edited partial walkthrough; complete success footage and a fresh judge-site installation check remain outstanding.

## Local build

Use a supported Node release (the installed official Forge CLI 16 requires Node ^22.23.4, ^24.22.1, or >=26.12.1). From this folder:

```sh
npm ci
npm test
npm run build
```

The Custom UI requires Forge bridge context. Opening build output directly in a browser intentionally reports connection failure; there is no fallback mock environment pretending to be a live installation.

## Register and deploy

Install the official `@forge/cli` and follow Atlassian's authentication instructions. Keep credentials out of source and chat. The account owner should create/manage API credentials and enter the token directly into the local `forge login` prompt. A development site with Jira and Confluence is needed for the full workflow.

```sh
forge login
forge register
forge lint
forge deploy --environment development
forge install --environment development --product jira --site YOUR-SITE.atlassian.net
forge install --environment development --product confluence --site YOUR-SITE.atlassian.net
```

Check current CLI help if prompted for a developer space. Installation requests the scopes in manifest.yml; review and consent as the site owner. Never install into a real work site without its owner's authorization. Use a development site and non-sensitive incident data for the demo.

After live verification:

```sh
forge deploy --environment production
```

In the developer console, enable app sharing/distribution and copy the actual production installation link. Configure access according to Atlassian's sharing instructions. Provide that link and both-product installation instructions to judges. Keep the app functional through February 3, 2027, 5 PM Pacific, the judging end.

Official references:
- https://developer.atlassian.com/platform/forge/getting-started/
- https://developer.atlassian.com/platform/forge/cli-reference/login/
- https://developer.atlassian.com/platform/forge/distribute-your-apps/
- https://codegeist2026.devpost.com/rules

## Live acceptance walkthrough

1. On a test site, create a Jira project with a Task issue type and a source issue describing an outage. Use only test data.
2. Open Apps → Ghostlight in Jira, inspect the issue by key, and verify the returned fields match Jira.
3. Start an exercise; capture a decision, save summary and root cause, refresh, and reopen the exercise.
4. Complete it. Load issue types, create one follow-up and verify its summary, description, label and source project in Jira.
5. Load Confluence spaces and choose a test space. Publish the postmortem, open the page and verify the full timeline and follow-up keys.
6. Click publish again and verify a second page is not created for a recorded page ID.
7. Sign in as a different user: the first user's private exercises must not be listed or retrievable.
8. Revoke access to the source issue and verify get/update operations fail.

## Limitations

No AI model, Rovo, MCP or Teamwork Graph integration is claimed. No source-issue modification is performed. Context fields may be absent if Jira fields are hidden. Listing shows up to 100 exercises and up to 100 Confluence spaces. Use a single editing tab per exercise: storage updates use last-write-wins and are not collaborative transactions. There is no automatic cleanup/deletion flow yet. KVS retains data until app lifecycle cleanup or an authorized administrator removes it.

API writes are not automatically retried. Jira/Confluence may succeed before persisting a local reference fails; the error includes the created identifier and warns against retrying. Simultaneous publication from multiple tabs can create duplicates. Review the destination and use one editor.

Issue creation currently supports standard projects whose additional required fields have defaults or are not required. Complex field configurations need custom field controls before production rollout. Issue types and spaces are limited to the first API page. Confluence functionality requires the app and the user to have the necessary cross-product access on the same site; this must be verified during installation.

All app data remains within Forge storage and Atlassian APIs. No external egress, API tokens or customer data are embedded in Custom UI. Requests use asUser so product permissions apply.

## Deployment update — November 29, 2026

Registered app: 9375a2c9-92c1-4725-abf6-a195e379fba7. `forge lint` passes. Version 2.0.0 deployed to development; production was version 2.1.0 at this verification date (subsequently updated to 2.2.0). Production installed successfully in both Jira and Confluence on the official demo site `one-atlas-stha.atlassian.net` (expires February 27, 2027). No payment method was added.

Installed Jira app: https://one-atlas-stha.atlassian.net/jira/apps/9375a2c9-92c1-4725-abf6-a195e379fba7/6df4125d-a4db-4cd5-ae95-eeb1a032c2df

Installed Confluence app: https://one-atlas-stha.atlassian.net/wiki/apps/9375a2c9-92c1-4725-abf6-a195e379fba7/6df4125d-a4db-4cd5-ae95-eeb1a032c2df/ghostlight

Live acceptance testing succeeded for Jira context, exercise persistence, timeline/review, follow-up creation and Confluence publishing. The earlier CDN DNS failure was resolved. The live SDK import failure was corrected and regression tested. Distribution is enabled for Jira and Confluence. The actual signed both-product installation link is saved in the Devpost story and private judge field. Installed-site URLs above still require access to the demo site; use the distribution link to install on another site.

## Submission and verification update — December 6, 2026

- Devpost confirmed submission on December 5: https://devpost.com/software/ghostlight-hdvam9
- Current public video: https://youtu.be/qcA7YpGwEJI — edited partial walkthrough with incomplete-success-footage disclosure.
- Twelve Forge tests pass, the Custom UI bundles, and the official Forge lint check reports no issues on December 6.
- Version 2.2.0 adds a 30-second UI request timeout. A timed-out write may still succeed; check the exercise and destination product before repeating it.
- The existing live site opened as connected on December 6. A new incident inspection stalled in the existing browser session; no new successful write or fresh-site installation is claimed from that attempt.
- See [JUDGING_GUIDE.md](JUDGING_GUIDE.md) for installation and a reproducible walkthrough.

Submission success does not certify eligibility or complete functional demonstration. Keep the current disclosure until replacement footage shows the real successful workflow.
