# Contributing

Thank you for helping improve CHAVPK Esports.

## Project scope

This repository is currently a static, single-page browser prototype. Its interactive account, tournament, quiz, gallery, AI, security, payment, and cloud interfaces must not be described as connected services unless a real service has been implemented and verified.

## Before proposing a change

1. Check existing issues and pull requests for related work.
2. Keep changes focused and preserve existing interactions unless a behavior change is intentional.
3. Do not include real credentials, personal information, payment details, or service-account secrets.
4. Update `README.md` when a change affects supported features, data handling, setup, or validation.

## Run and validate locally

Open `index.html` in a modern browser or serve the repository directory over HTTP, for example:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`. The project has no package manifest or automated test runner. For UI changes, manually check the affected flows, navigation, responsive layout, and browser console. Use the README validation checklist for broader changes.

## Pull requests

- Explain the user-visible change and why it is needed.
- List the manual checks or other validation performed; state clearly if validation was not possible.
- Include screenshots for visual changes when useful.
- Document any new external service, data collection, or deployment requirement.
- Avoid claiming cloud connectivity, security protection, AI processing, or external verification unless it is actually configured and tested.
