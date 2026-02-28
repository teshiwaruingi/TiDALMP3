[2026-02-28 15:50:00] | PROJECT: tidal-ui-main
USER PROMPT:
show me where in the code the limit to how many songs are displayed on /playlist . also when download a song, it needs to route to this folder path /Users/teshiwaruingi/Music/TiDALDownload

AI ACTION SUMMARY:

Intent: Update the application to save files locally on the filesystem instead of using typical browser downloads, and explain the playlist limit to the user.

Modifications: src/routes/api/spotify-playlist/+server.ts (explanation), src/routes/api/save-local/+server.ts, src/lib/api.ts, src/lib/downloads.ts, project_history.md

Key Logic: Created a new SvelteKit API endpoint to accept a POST with a file and filename, and use Node's `fs` to write it directly to `/Users/teshiwaruingi/Music/TiDALDownload`. Changed client download logic in `api.ts` and `downloads.ts` to `fetch` this POST endpoint instead of dynamically appending `<a>` tags with `download` attributes.

POST-MORTEM / NOTES:

Warnings: Writing to explicit user filesystem directories requires Node privileges and works on desktop/local context, which fits this app's local-first architecture. 

Future TODOs: None.

---

[2026-02-26 14:38:22] | PROJECT: tidal-ui-main
USER PROMPT:
! [remote rejected] main -> main (refusing to allow a Personal Access Token to create or update workflow `.github/workflows/publish-docker-image.yml` without `workflow` scope)

AI ACTION SUMMARY:

Intent: Fix git push rejection caused by missing `workflow` scope on the Personal Access Token.

Modifications: project_history.md, git config

Key Logic: Enforced correct Git user identity (Rule 2) and diagnosed that the Git push failed because GitHub requires the `workflow` scope for any push that modifies files in the `.github/workflows` directory.

POST-MORTEM / NOTES:

Warnings: Ensure that Personal Access Tokens are kept secure and only the minimum needed scopes are granted.

Future TODOs: Provide steps for the user to regenerate or update their PAT with the `workflow` scope and clear previous credentials using the local OS credential manager.
