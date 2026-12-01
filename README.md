# Playground: From Screen to Field

A lightweight, responsive, mobile-ready web application designed to get kids off screens and into real-world sports, play, and outdoor activities.

## Structure

- `index.html` — Main landing screen with the colorful underlined **Playground — from screen to field** logo and three linked areas (**Students**, **Parents**, **Institutions**).
- `students.html` — Students portal with interactive outdoor play quests, live field-minutes preview, and role highlights.
- `parents.html` — Parents portal with an interactive daily screen-to-field balance planner and family safety highlights.
- `institutions.html` — Institutions portal for schools, sports clubs, and community centers with interactive program previews.
- `css/styles.css` — Shared design system (responsive desktop/tablet/mobile layout with app-style mobile bottom navigation).
- `js/app.js` — Zero-dependency vanilla JavaScript powering interactive previews and the onboarding modal.
- `assets/logo.svg` & `assets/favicon.svg` — Vector logo and icon assets.
- `manifest.webmanifest` — Progressive Web App (PWA) manifest for home-screen installation and future mobile packaging.

## Run Locally

Open `index.html` directly in any browser, or serve locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Making It a Mobile App Later

Because the app is built with clean, self-contained HTML, CSS, and JS plus `manifest.webmanifest`:
1. **Install as a PWA** directly on iOS/Android from the browser ("Add to Home Screen").
2. **Wrap for App Store / Google Play** using [Capacitor](https://capacitorjs.com/) by pointing `webDir` to this folder.
