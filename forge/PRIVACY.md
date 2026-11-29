# Ghostlight privacy notice

Updated November 29, 2026. Ghostlight is an independent hackathon prototype maintained by RAM VERMA.

## Data handled

At your request, the app reads Jira issue context: key, summary, description, project, status, priority, assignee display name, related issue links and update time. It stores the issue snapshot, exercise title and timing, notes, timeline, completion state and references to created issues/pages in Atlassian Forge KVS. Records are associated with a hash derived from the authenticated account ID and are scoped to that app installation and account. A hash is a pseudonymous identifier, not anonymous data.

The app uses the signed-in user's Jira and Confluence permissions. Explicit actions can create Jira follow-up issues and Confluence pages. Those artifacts inherit the destination product's access permissions and may be visible to other members of your site. The app rechecks source issue access before opening or updating a saved exercise.

## Storage and sharing

The implementation sends app data only to Atlassian product APIs and Forge storage; it has no configured external data egress, advertising or third-party analytics. Atlassian processes platform data under its own applicable policies. Backend logs record operation and error type rather than incident bodies. Do not enter credentials or sensitive production information into this prototype.

## Retention and requests

Exercise records remain until authorized administrative deletion or Atlassian app lifecycle cleanup; there is currently no in-app deletion control or automatic retention expiry. Created Jira issues and Confluence pages are separate artifacts managed through their respective products. Removing the app does not automatically remove those product artifacts.

For support or privacy requests, open an issue at https://github.com/ramvtdl1-tech/ghostlight/issues with only a general description. GitHub issues are public: do not include tokens, incident details, account identifiers or other private data. Request a private follow-up channel before providing details needed to investigate a data request. No particular response time or production service availability is promised.
