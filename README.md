# CHAVPK Esports

CHAVPK Esports is currently a single-file browser prototype. The interface contains interactive demonstrations, but this repository does not include an application server, a hosted database, deployment configuration, or an automated test suite.

## Run locally

Serve this folder over HTTP (for example, `python -m http.server 8000`) and visit `http://localhost:8000`. Opening `index.html` directly also runs the local prototype, but Firebase mode requires HTTP(S) so the browser can load JavaScript modules. An internet connection is needed for the Tailwind CDN, Three.js, Google Fonts, Firebase SDK (when configured), and the optional exchange-rate request.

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
| Account and enterprise screens | With no Firebase config, sign-up/sign-in use a temporary in-memory demo account. With Firebase configured, Firebase Authentication handles email/password accounts and Cloud Firestore streams each signed-in user's `users/{uid}` profile in real time. Other enterprise screens remain demos. |
| Cloud activity panel | The activity log is browser-local localStorage data, not a real-time database or blockchain. “Refresh” updates demo indicators; it does not contact a cloud server. |
| Contact form | The form is a local preview only. It does not send or encrypt a message. Use the published contact details instead. |

## Data and privacy

The page stores quiz scores, interaction counts, and activity-log entries in localStorage. Anyone with access to the browser profile can inspect or change that data. In local demo mode, account details and passwords are held only in page memory. On startup, the app removes the older `chvpk_auth_user` and `chvpk_auth_users` localStorage entries that could contain demo credentials. In Firebase mode, passwords are sent to Firebase Authentication and are not written to this app's localStorage or Firestore profile document. Do not enter real passwords while Firebase is unconfigured; do not enter identity or payment details in this prototype. The page does not provide compliance guarantees.

The optional exchange-rate request sends a request to the public API when invoked. Other displayed cloud, security, payment, and performance claims are not measurements of deployed services.

## Real-time database and cloud status

There is **no Firebase project configured yet**, so the checked-in app currently runs its local authentication demo. Firebase integration scaffolding is included:

- Firebase Authentication handles email/password sign-up, sign-in, and sign-out when configured.
- Cloud Firestore stores only the signed-in user's profile at `users/{uid}`. An `onSnapshot` listener updates the UI when that profile changes.
- `firestore.rules` restricts profile access to its owner and denies access to all other documents.
- Quiz scores, activity records, tournament registrations, and media are **not** synced to Firebase; they remain sample/local behavior.

The optional exchange-rate fetch contacts a public API, but it is not a database or authentication service.

## Enable Firebase Authentication and Firestore

1. Create a Firebase project and register a Web app in the Firebase console.
2. Enable **Authentication → Email/Password** and create a Cloud Firestore database.
3. Copy the Web app's `apiKey`, `authDomain`, `projectId`, and `appId` into `firebase-config.js`. These are public client identifiers, not service-account credentials; restrict the API key to the intended APIs/referrers and never put an Admin SDK key in the browser.
4. From the project folder, deploy the included owner-only rules with `firebase deploy --only firestore:rules --project YOUR_FIREBASE_PROJECT_ID` using the Firebase CLI. Review `firestore.rules` before deployment; do not replace them with public read/write rules.
5. Add the deployed site's domain under Firebase Authentication's authorized domains and serve the app over HTTP(S).
6. Open the account dialog, create an account using a test email, then sign in. Confirm the cloud status shows **Firebase Profile Live**. To verify the real-time listener, update that user's `users/{uid}` profile in the Firebase console and confirm the signed-in UI reflects the change.

Until a real project is configured and these steps succeed, no Firebase authentication or database connection is active. The app must show **Local Demo • Cloud Not Configured**. Firebase Web SDK modules are loaded from Google's CDN only when all required config values are present.

Before syncing additional records, define:

1. The provider and hosting environment.
2. Which records need cross-user real-time updates and who may read/write each record.
3. Authentication and authorization, including protection against client-side role changes.
4. Data retention/deletion, consent, and treatment of personal or financial information.
5. Storage limits, upload validation, rate limits, monitoring, and recovery procedures.

## Repository guidance

- See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, validation, and pull request expectations.
- See [SECURITY.md](SECURITY.md) for the project's limitations and private vulnerability reporting guidance.
- GitHub issue forms and the pull request checklist are available under `.github/`.

## Validation

There is no package manifest or test runner in this repository. For a basic regression check after editing:

1. Open the page in a current desktop and mobile-sized browser viewport.
2. Confirm navigation, drawer tabs, quiz reset/answers, tournament filters, globe filters, gallery filters, meme preview/download, and currency conversion. Voice input should either capture recognized speech or clearly report unsupported/denied microphone access without inserting a fake transcript.
3. Without Firebase config, confirm sign-in uses a temporary demo profile and Quick Demo identifies itself as local. With a test Firebase project configured, verify sign-up, sign-in, sign-out, and profile updates between two clients.
4. Confirm enterprise, security, payment, SQL, and contact demonstrations do not report real verification, scanning, transfer, query execution, or delivery.
5. Inspect the browser console for runtime errors and verify that no demo action claims a cloud connection.
