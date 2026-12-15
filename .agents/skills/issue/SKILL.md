---
name: issue
description: Draft a Korean GitHub issue from a repository template and publish it after approval. Use for /issue or $issue or issue creation requests.
---

# Create a GitHub issue

1. Create issues in `Head-Metal/refactor-BE` (`https://github.com/Head-Metal/refactor-BE`). If the issue topic is missing, ask before publishing.
2. Read the matching template in `.github/ISSUE_TEMPLATE/`: `bug.md` for an existing defect, `feature.md` for new or expanded behavior, or `task.md` for work such as design, setup, refactoring, or documentation. Write a plain Korean title without a category, scope, or prefix. Example: `서비스 전체 도메인 DB 스키마 설계`. Write the body in Korean using the template headings and checklists. Keep template front matter out of the body.
3. Use the template's `type` (`Bug`, `Feature`, or `Task`) as the GitHub issue type. Verify it is enabled with `rtk proxy gh api orgs/Head-Metal/issue-types`. List repository labels with `rtk proxy gh label list --repo Head-Metal/refactor-BE --limit 1000 --json name,description`. Select existing labels that fit the issue and honor applicable template defaults. If none match, leave labels empty. Do not create labels or types.
4. Show the complete title, body, labels, issue type, and target repository. Ask whether to publish this version and wait for explicit approval. If the user gives feedback, incorporate it, show the complete revised draft, and ask again. The initial skill invocation does not count as approval.
5. After approval, write the approved `title`, `body`, `labels` (an array of exact label names), and `type` to a temporary UTF-8 JSON file. Submit it in one request with authenticated GitHub CLI: `rtk proxy gh api --method POST repos/Head-Metal/refactor-BE/issues --input "<payload file>"`. Check CLI access and confirm the type is available before posting. If either is blocked, explain the blocker before creating the issue.
6. Check the response for the applied labels and type and return the issue URL (`html_url`). Report any metadata that GitHub did not apply. If creation status is unclear, look for the issue in the target repository before retrying.
