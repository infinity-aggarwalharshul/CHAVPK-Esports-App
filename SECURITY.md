# Security Policy

## Current project limitations

CHAVPK Esports is a browser prototype, not a production service. No Firebase project is currently configured. The optional Firebase integration uses client-side Firebase Authentication and owner-scoped Firestore profile documents when a project is configured; it does not provide application-server authorization or security monitoring. Quiz scores, interaction counts, and activity entries may be stored in browser `localStorage`, which users can inspect or modify. Without Firebase configuration, demo sign-up details are kept only in page memory and are not real authentication. Do not enter identity documents, payment details, or other sensitive information.

## Reporting a vulnerability

Please do not publish credentials, personal information, or actionable vulnerability details in a public issue.

If GitHub's private vulnerability reporting is enabled for this repository, use the repository's **Security → Report a vulnerability** flow. Otherwise, contact the repository maintainers privately through the contact method listed on the repository owner's GitHub profile. Include a concise description, affected file or feature, impact, and steps to reproduce in a safe test environment. Allow maintainers reasonable time to investigate before public disclosure.

There is no guaranteed response time or service-level commitment for this prototype.
