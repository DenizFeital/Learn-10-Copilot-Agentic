# Instructions for Copilot in this repository

## Pull request descriptions
- Always structure PR descriptions using the sections in `.github/pull_request_template.md`.
- Always fill in the "Risk level" and "How to roll back".

## Risk-based workflow (plan vs. execute)
- LOW risk (docs, questions JSON, styling, small fixes): plan and implement in the same PR.
- HIGH risk (anything under `.github/workflows/`, `.github/CODEOWNERS`, security, deployment):
  - Do NOT implement in the first pass.
  - Open the PR with the "Plan" section only, describing every file you would create or change, and stop.
  - Only implement after a human comments "@copilot plan approved, implement".

## General rules
- Never modify or delete `1.txt`.
- Plain HTML, CSS and JavaScript only; no frameworks or build step.