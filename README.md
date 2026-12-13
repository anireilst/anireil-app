# Anireil App Website

Официальный сайт Android-приложения Anireil.

## Direction

The website uses an editorial, warm, light-first visual identity rather than copying the Android app's dark-violet interface. The visual language is built around warm paper, forest-ink typography, orange accents, expressive spacing, asymmetrical layouts, and the Rostik pixel cat.

## Development

The site is intentionally static HTML, CSS, and JavaScript. It has no runtime server and does not connect directly to MongoDB. Public download links and release metadata must only be added when a verified release build and distribution flow exist.

See [PROJECT.md](PROJECT.md) for architecture, design decisions, and the implementation checklist.

## Local preview

Open `index.html` in a browser, or run any static development server from the repository root.

## Deployment

A GitHub Actions workflow will publish the static site through GitHub Pages after Pages is enabled for this repository.
