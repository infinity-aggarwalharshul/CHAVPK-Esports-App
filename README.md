# CHAVPK Esports

CHAVPK Esports is currently a single-file browser prototype. The interface contains interactive demonstrations, but this repository does not include an application server, a hosted database, deployment configuration, or an automated test suite.

## Run locally

Open `index.html` in a modern browser, or serve this folder over HTTP (for example, `python -m http.server 8000`) and visit `http://localhost:8000`. An internet connection is needed for the Tailwind CDN, Three.js, Google Fonts, and the optional exchange-rate request.

## Feature inventory

| Area | Current behavior |
| --- | --- |
| Navigation and content | Home, tournament, quiz, globe, gallery, AI demo, currency, blog, scholar, founder, and contact sections are rendered from `index.html`. |
| Tournament cards | Static sample events; registration only records a local demo activity. No tournament service or live bracket is connected. |
| Quiz and leaderboard | Quiz questions run in the browser. Scores are stored in localStorage and are not shared across users or devices. |
| Reflex game and globe | Canvas/WebGL-style visual interactions run in the browser. Globe entries and locations are bundled sample data, not live feeds. |
| Gallery and meme studio | Sample media and selected files can be previewed in the browser; local caption templates can be applied to memes and downloaded. Selected files are held for the current page session only, are not uploaded to storage, and are not durably saved by the app. |
| AI and security screens | Responses, caption suggestions, and checks are local demonstrations. There is no hosted AI model, malware scan, dark-web lookup, Safe Browsing integration, or device protection. |
| Currency converter | The “Sync Now” action fetches fiat exchange rates from `open.er-api.com`. CHC and crypto values are sample values; the animated rate changes are simulated, not market data. |
| Account and enterprise screens | Sign-up/sign-in only simulate a temporary page-session account. Profiles and demo passwords stay in JavaScript memory and disappear on reload; there is no identity provider. ID-card, email/OTP, founder, payroll, payment, and SQL screens are not connected to services. |
| Cloud activity panel | The activity log is browser-local localStorage data, not a real-time database or blockchain. “Refresh” updates demo indicators; it does not contact a cloud server. |
| Contact form | The form is a local preview only. It does not send or encrypt a message. Use the published contact details instead. |

## Data and privacy

The page stores quiz scores, interaction counts, and activity-log entries in localStorage. Anyone with access to the browser profile can inspect or change that data. Demo sign-up details and passwords are held only in page memory for the current session; they are not saved to localStorage or sent to a service. On startup, the app removes the older `chvpk_auth_user` and `chvpk_auth_users` localStorage entries that could contain demo credentials. Do not enter real passwords, Aadhaar/PAN details, bank information, or other sensitive information. The page does not provide production authentication, encryption, consent management, or legal compliance guarantees.

The optional exchange-rate request sends a request to the public API when invoked. Other displayed cloud, security, payment, and performance claims are not measurements of deployed services.

## Real-time database and cloud status

There is **no real-time database or authentication provider** configured in this repository. The source does not include Firebase, Supabase, Appwrite, PocketBase, or another database/auth SDK, server endpoint, WebSocket client, or realtime subscription. The only persisted app state is browser `localStorage`; it is not a shared database and does not authenticate users. Authentication UI is a temporary in-page demo. The optional exchange-rate fetch contacts a public API, but it is not a database or authentication service.

A genuine multi-user real-time service cannot be enabled by editing this static page alone: it needs a selected provider, a provisioned project, authentication, restrictive database/storage rules, and deployment configuration. Do not place service-account credentials or privileged API secrets in browser code.

Before connecting a backend, define:

1. The provider and hosting environment.
2. Which records need cross-user real-time updates and who may read/write each record.
3. Authentication and authorization, including protection against client-side role changes.
4. Data retention/deletion, consent, and treatment of personal or financial information.
5. Storage limits, upload validation, rate limits, monitoring, and recovery procedures.

Until that work is completed and deployed, the UI intentionally reports **Cloud Not Configured** and local-only status.

## Repository guidance

- See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, validation, and pull request expectations.
- See [SECURITY.md](SECURITY.md) for the project's limitations and private vulnerability reporting guidance.
- GitHub issue forms and the pull request checklist are available under `.github/`.

## Validation

There is no package manifest or test runner in this repository. For a basic regression check after editing:

1. Open the page in a current desktop and mobile-sized browser viewport.
2. Confirm navigation, drawer tabs, quiz reset/answers, tournament filters, globe filters, gallery filters, meme preview/download, and currency conversion.
3. Confirm account sign-in rejects unknown credentials and that the Quick Demo action identifies itself as a local demo.
4. Confirm enterprise, security, payment, SQL, and contact demonstrations do not report real verification, scanning, transfer, query execution, or delivery.
5. Inspect the browser console for runtime errors and verify that no demo action claims a cloud connection.
