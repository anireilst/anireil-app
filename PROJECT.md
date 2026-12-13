# Anireil App Website — Project Context

Updated: 2026-12-13

## Purpose

Build the official static website for the Anireil Android application. This is a product presentation and public release-information site, not a web version of the Android app.

Repository: \`anireilst/anireil-app\`. Keep it separate from \`Anireil-Server\` and do not add website routes to the bot's Express runtime without an explicit architecture decision.

## Current visual direction

**Light editorial interface / Anireil.**

- Warm off-white page background: \`#f7f9f7\`.
- White cards and navigation surfaces.
- Dark graphite-green text: \`#1c2822\`.
- Restrained green accent: \`#287a5e\`.
- Soft sage and mint surfaces for decoration.
- Comfortable contrast and readable text sizes.
- Distinctive but calm typography, generous spacing, subtle depth and lightweight motion.
- No mascot character. Do not reintroduce one without an explicit new decision.

## Information architecture

The site is organized as tabs, not one continuous landing-page scroll:

1. Overview
2. Features
3. Battleship
4. Community
5. FAQ
6. Download

Only one tab panel is visible at a time. Tabs support mouse/touch, keyboard arrow navigation, Home/End, deep links through the URL hash, and reduced-motion preferences.

## Current product facts

Checked against the Android project documentation on 2026-12-13:

- Android client is native Kotlin + Jetpack Compose, not a WebView.
- Main destinations are Home, Games, Members/People, and Profile.
- Features include Telegram account connection, public member search/profiles, friend requests, profile customization, and Battleship versus AI or another participant.
- The Android app talks to HTTPS backend APIs. MongoDB is server-side only.
- Debug package ID: \`uz.anireil.app.debug\`.
- Reserved release package ID: \`uz.anireil.app\`.

## Public download and release flow

- The Android source repository is private, so the public website must not link to it for public downloads.
- The website repository is public and is used as the public distribution location for release attachments.
- Publish the signed release APK as an asset on a normal GitHub Release in this repository.
- The exact asset filename required by the website is \`Anireil.apk\`.
- Do not use the debug APK/package \`uz.anireil.app.debug\`.
- The website reads \`https://api.github.com/repos/anireilst/anireil-app/releases/latest\`.
- It enables the download link only when the latest stable published release contains a non-empty asset named exactly \`Anireil.apk\`.
- Drafts and prereleases are not treated as public downloads.
- If the API is unavailable, show a safe fallback and keep the APK link disabled.
- Uploads are performed by the repository owner in GitHub Releases; there is no public upload form or server-side upload endpoint.

## Technical architecture

- Static HTML, CSS, vanilla JavaScript.
- No backend runtime, database access, or secrets.
- Responsive layout for mobile and desktop.
- Semantic accessible tabs and panels.
- Keyboard navigation and \`prefers-reduced-motion\` support.
- Do not expose any debug or unverified package.
- Do not claim a release is available without a verified public release asset.
- External fonts are not required; system font fallbacks keep the page readable when offline.

## Current files

- \`index.html\`: six tab panels and shared navigation/footer.
- \`styles.css\`: light visual system, responsive layout, and restrained animations.
- \`app.js\`: accessible tab navigation, URL hash support, and GitHub Releases lookup.
- \`scripts/check-site.mjs\`: dependency-free structural, accessibility, and local-asset checks.
- \`assets/brand-mark.svg\`: Anireil brand mark.
- \`assets/og-cover.svg\`: social preview.
- \`.github/workflows/quality.yml\`: JavaScript syntax and static-site validation.
- \`.github/workflows/pages.yml\`: GitHub Pages deployment.

## Follow-up checklist

- Review the published page in a real browser at mobile and desktop widths.
- Verify the first GitHub Pages deployment and public URL.
- Publish the first signed stable release APK through the Releases workflow above.
- Confirm whether privacy/terms pages should live here or remain on the existing Anireil rules site.
- Choose a custom domain before setting canonical URLs.
