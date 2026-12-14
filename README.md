# Playground: From Screen to Field

A lightweight, responsive, mobile-ready football web application designed to get players off screens and onto real-world pitches.

## Structure

- `index.html` — Main landing screen with the colorful underlined **Playground — from screen to field** logo, the interactive 4-round **Football Position Finder** (with mini-pitch & 6 famous player portraits), and three linked football hubs (**Rules of Football**, **World-Class Techniques**, **Global Football Happenings**).
- `rules.html` — Official Laws of the Game explained simply with category filters and an interactive **"You Make the Call!"** mini referee quiz.
- `techniques.html` — 12 world-class techniques used by famous players, filterable by skill category with difficulty badges, field drills, and a persistent **My Field Practice Plan** tracker.
- `happenings.html` — Recent global-scale football happenings (2026 FIFA World Cup, UEFA Champions League, Ballon d'Or, Women's Champions League, Copa Libertadores, and FIFA Intercontinental Cup) plus a 2026 Global Honors Board.
- `students.html`, `parents.html`, `institutions.html` — Original role preview pages preserved in the repository.
- `css/styles.css` — Shared responsive design system with app-style mobile bottom navigation.
- `js/app.js` & `js/position-quiz.js` — Zero-dependency vanilla JavaScript powering the Position Finder, player portrait cards, hub filters, referee quiz, and practice plan tracker.
- `assets/logo.svg` & `assets/favicon.svg` — Vector logo and icon assets.
- `manifest.webmanifest` — Progressive Web App (PWA) manifest for home-screen installation and future mobile packaging.

## Run Locally

Open `index.html` directly in any browser, or serve locally:

```bash
python3 -m http.server 8765
```

Then visit `http://localhost:8765`.
