# Ghostlight Codegeist demo — approximately 4 minutes

Record the actual Forge app and resulting Jira/Confluence artifacts. Use only seeded or non-sensitive test data. Upload the recording to YouTube as public or unlisted, without a password. Do not imply this script itself is a recording.

## 0:00–0:25 — Problem and purpose

“Incident lessons often get separated from the work that caused them. Ghostlight helps software teams practice a response using the Jira context they already have, then turn the rehearsal into tracked improvements and a shared Confluence postmortem.”

Show Apps → Ghostlight in Jira.

## 0:25–1:05 — Real Jira context

“This is a Forge app running inside Jira. I select an accessible incident and inspect its summary, status, priority and related work. These are real Jira API results, using my own permissions. The source incident is not modified.”

Enter a test issue key, inspect it, and give the exercise a clear title.

## 1:05–1:50 — Rehearsal and persisted decisions

“I start a timeboxed exercise and record a decision. Then I save the impact summary and the root-cause hypothesis. The exercise and timestamped timeline are stored in Forge KVS, scoped to my account and this installation.”

Save one timeline decision and review notes. Refresh exercise using the app control and show the saved entries.

## 1:50–2:35 — Jira follow-up

“After completing the exercise, I can turn a lesson into an actual follow-up issue. I load issue types from the source project and explicitly create a Task. This is real Jira work, with acceptance criteria and a rehearsal label.”

Create a clearly labeled demo Task. Open its actual Jira issue and show the key, summary and description.

## 2:35–3:15 — Confluence publication

“I choose a Confluence space I can write to and explicitly publish the postmortem. The real page contains the summary, root-cause notes, decision timeline and follow-up issue reference.”

Publish once and open the actual page. For an existing completed exercise, show its already recorded page instead of creating another page.

## 3:15–3:55 — Architecture and honest scope

“Ghostlight uses Forge global-page modules, Custom UI, bridge resolvers and KVS. Ownership comes from authenticated server context, and source issue access is checked again. Nine Forge tests cover lifecycle, permissions, escaping, partial-write reporting and actual SDK resolver wiring. No external AI integration is claimed. The standalone Ghostlight concept began during this competition period; this entry adds the Forge backend and Jira/Confluence workflow.”

Show forge/manifest.yml and passing tests briefly.

## 3:55–4:15 — Limits and close

“This prototype currently uses one editing tab per exercise and has limited pagination and mandatory-field support. Retention controls and collaborative updates are next. Judges can install the production app into Jira and Confluence on the same test site using the submission link.”

Stop recording before five minutes. Review the video for private data and verify the YouTube link opens without owner sign-in before adding it to Devpost.
