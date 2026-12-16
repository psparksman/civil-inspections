# Civil Inspections Tools

Site inspection web app for Kehoe Myers Consulting Engineers (KMCE). It replaces the manual Word site visit reports and runs on a phone, a Samsung Galaxy Tab or an office PC.

**App address:** https://psparksman.github.io/civil-inspections/

Current version: **0.2.3** (16 December 2026). Trial stage, not yet rolled out to staff.

## What it does

- Inspection types: Pavement (proof roll), Services, Reinforced Concrete, QUU Services, General Inspection and Non-Conformance.
- Check items with tick, cross or N/A, notes, photos, and highlight or pin markup on the project drawings.
- Works on site without signal. Everything is saved on the device and uploads by itself when signal returns.
- Files go to the project folder on OneDrive: photos, marked-up plans, the Word and PDF report, and a line in the project's Site Visit Record.
- Reports are produced from the KMCE Word templates, with the next S.V.R. number given when a report is issued.

There is no database and no server. This repository holds the app files only. No inspection data, photos or project documents are stored here.

## Using it

1. Open the app address in Chrome or Edge. On a phone or tablet choose **Install app** or **Add to Home screen**.
2. Follow the **Getting started** card: add your name, sign in with your Microsoft account, choose the OneDrive folder that holds the project folders.
3. **Help** (bottom of the home screen) explains a site visit from start to finish.

## Files

| File or folder | Purpose |
|---|---|
| `index.html` | The whole app: screens, styles and code in one file |
| `sw.js` | Keeps the app working without signal and tells devices when an update is ready |
| `config.js` | Microsoft sign-in settings (the client ID is public by design, not a password) |
| `manifest.webmanifest`, `icon-*.png` | Name and icon when installed |
| `fonts/` | Inter font, bundled so it works without signal |
| `templates/` | KMCE Word report layouts with fill-in markers |
| `vendor/` | Third-party libraries: MSAL (Microsoft sign-in), JSZip, PDF.js |

These files are built from source kept outside this repository. Edit the source and rebuild rather than editing `index.html` here.

## Updating

- Always update `sw.js` together with `index.html`. A changed `sw.js` is what makes devices show "An update is ready".
- Do not replace `config.js` with an empty one.
- GitHub Pages publishes from the `main` branch about a minute after a change.

## Ownership

Proprietary to Kehoe Myers Consulting Engineers Pty Ltd. The app and report templates are published here only so the app can be hosted. They are not licensed for reuse.

Third-party libraries in `vendor/` and the Inter font in `fonts/` remain under their own open-source licences (MSAL: MIT, JSZip: MIT, PDF.js: Apache 2.0, Inter: SIL Open Font License).
