# Anireil App Website — Project Context

Updated: 2026-12-13

## Purpose

Build a standalone official website for the Anireil Android application. This is a product presentation and release-information site, not a web version of the Android app.

The website lives in the public repository `anireilst/anireil-app`. Keep it separate from `Anireil-Server` and do not add website routes to the bot's existing Express runtime unless an explicit architecture decision is made later.

## Reference review

The user supplied three reference websites and their open browser tabs were readable through the connected browser:

- Project Abyss — use the sense of a distinct world, atmosphere, strong hero, editorial sections, and small interactive details as inspiration.
- Lil Pets — use clear information architecture, well-sequenced explanations, helpful navigation, and scenario-based presentation.
- Edashevskaya — use expressive typography, confident headings, asymmetric composition, and proof/feature blocks.

Do not copy their layouts, graphics, wording, or brand systems. The goal is a recognizably Anireil visual identity.

## Visual direction

Working concept: **Anireil / a place to return to**.

- Dark-first editorial design aligned with the Android application's visual direction.
- Near-black green-graphite background: `#0b1110`.
- Raised charcoal / deep forest surfaces: `#141e1b` and `#1b2a24`.
- Soft mint-teal primary accent: `#72cbb0`, with a deeper teal for secondary emphasis.
- Warm muted gold: `#e7bd78` for small highlights.
- Main text: `#f0f6f1`; secondary text: `#b5c4b9`.
- Keep contrast comfortable; avoid pure-black panels and excessive neon/cyberpunk effects.
- Strong typographic scale, serif italic contrast, asymmetrical but readable sections, restrained motion.
- The website has no mascot character. Do not reintroduce one without an explicit new decision from the user.

## Current product facts

Checked against `anireilst/Anireil-Android` documentation on 2026-12-13:

- Android client is native Kotlin + Jetpack Compose, not a WebView.
- Main destinations are Home, Games, Members/People, and Profile.
- Features include Telegram account connection, public member search/profiles, friend requests, profile customization, and Battleship versus AI or another participant.
- The Android app talks to HTTPS backend APIs. MongoDB is server-side only.
- The Android repo distinguishes the stable debug package `uz.anireil.app.debug` from the reserved release package `uz.anireil.app`.

## Download and release accuracy

- Do not expose debug APKs as public downloads.
- Do not claim the public release is available until a verified release build and distribution flow exist.
- Current landing page should clearly say that the public release package is not yet published.
- Add a download link only after its exact destination is verified.
- Release information may later come from a small public metadata endpoint or GitHub Releases, once that contract is selected.

## Technical architecture

- Static HTML, CSS, and vanilla JavaScript. No app runtime, no database access, and no secret configuration in this repository.
- Responsive layout for mobile and desktop.
- Use semantic HTML, keyboard-accessible controls, reduced-motion support, and lightweight assets.
- GitHub Pages is the proposed hosting target. Enable repository Pages settings only after checking the workflow and desired custom domain.
- Do not hardcode a canonical URL or custom domain until the user chooses one.
- External font loading is optional enhancement; include robust local/system fallbacks.

## Current implementation

- `index.html`: one-page product landing page with app overview, features, Battleship, community mood, FAQ, and release status.
- `styles.css`: responsive editorial design system.
- `app.js`: mobile navigation, header state, scroll reveals, and dynamic footer year.
- `scripts/check-site.mjs`: dependency-free structural and local-asset validation.
- `.github/workflows/quality.yml`: JavaScript syntax and static-site checks on pull requests.
- `assets/`: original SVG brand and product illustrations.
- `.github/workflows/pages.yml`: GitHub Pages deployment workflow.

## Design update

On 2026-12-13, the initial light editorial concept was replaced with a dark graphite theme, then refined from violet to a restrained mint-teal accent palette. The mascot illustration and its interaction were removed; the brand should stand on its own without a character mascot.

## Remaining work

- Review page rendering in a real browser at desktop and mobile widths.
- Compare the illustrated app mockup with current app screenshots when screenshots become available; do not present the CSS mockup as a real screenshot.
- Review accessibility, broken links, and HTML/CSS/JS validity.
- Confirm the actual release process and exact download target before publishing download controls.
- Confirm whether privacy/terms pages should be hosted here or linked to existing Anireil documents.
- Choose the custom domain and set canonical metadata / sitemap if needed.
- Enable GitHub Pages in repository settings and verify the first deployment.
