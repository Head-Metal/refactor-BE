---
name: pr
description: Draft a GitHub PR for upstream/develop, ask for approval, then push and publish. Use for /pr or $pr or PR creation requests.
---

# Create a pull request

1. Target `Head-Metal/refactor-BE` (`https://github.com/Head-Metal/refactor-BE`). Get the branch with `rtk git branch --show-current` and resolve the source GitHub `OWNER/REPO` from `rtk git remote get-url --push origin`. Verify `rtk git remote get-url upstream` points to the target repository before fetching. Stop if the branch or source cannot be identified, or if `upstream` is missing or points elsewhere.
2. Run `rtk git fetch upstream develop`. Inspect `rtk git log FETCH_HEAD..HEAD` and `rtk git diff FETCH_HEAD...HEAD`. Stop if there are no commits or changes to propose. Leave uncommitted changes untouched and out of the PR.
3. Write the title and body in Korean. Use `카테고리(범위): 작업명` for the title. Infer the category from the branch and commits, and the scope and task from the diff. Fill out `.github/pull_request_template.md`, keeping its sections and checklist. Link any issue the user specifies. Record verified results and mark checks that were not run. Omit co-author and Codex attribution.
4. Show the complete title, body, source and target, and ask whether to push and publish this version. Wait for explicit approval of the displayed draft. If the user gives feedback, incorporate it, show the complete revised draft, and ask again. The initial skill invocation does not count as approval. If the branch or reviewed HEAD changed before publishing, refresh the draft and request approval again.
5. After approval, return the URL of any existing open PR from the same origin repository and branch to `Head-Metal/refactor-BE:develop`. Otherwise, run `rtk git push --set-upstream origin "<branch>"` with the exact current branch name. Stop and report a failed push. Never force-push.
6. Submit the approved title and body with the GitHub connector using `Head-Metal/refactor-BE` as `repository_full_name`, `develop` as `base`, and `<origin owner>:<branch>` as `head`. If the connector is unavailable, save the body with its line breaks in a temporary file and run `rtk proxy gh pr create --repo Head-Metal/refactor-BE --base develop --head "<origin owner>:<branch>" --title "<title>" --body-file "<body file>"`.
7. Return the PR URL. If creation status is unclear, check for the same open PR before reporting the outcome.
