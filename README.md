# nandhag29.github.io

Personal site for Nandha Gopikannan, built with [Astro](https://astro.build) and
[Tailwind CSS](https://tailwindcss.com), deployed to GitHub Pages.

The design is modelled on the **March 2025** version of
[jonasiw.nl](https://github.com/jonasiwnl/jonasiw.nl) (commit `8215e47`) — the
grey light/dark theme with a header nav and a sun/moon toggle. Not the original
dark-navy design, and not the later cream/Lora one.

Typography uses [Akt](https://fonts.google.com/specimen/Akt) by Dmitry Grenev, a
variable sans (weight axis 100–900) under the SIL Open Font License, self-hosted
from `public/font/`.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command             | Action                                          |
| ------------------- | ----------------------------------------------- |
| `npm install`       | Installs dependencies                           |
| `npm run dev`       | Starts the local dev server at `localhost:4321` |
| `npm run build`     | Builds the production site to `./dist/`         |
| `npm run preview`   | Previews the build locally, before deploying    |
| `npm run astro ...` | Run CLI commands like `astro add`, `astro check` |

Requires Node.js 22.12.0 or later (Astro 7).

## Pages

| Route         | File                       | Contents                                     |
| ------------- | -------------------------- | -------------------------------------------- |
| `/`           | `src/pages/index.astro`    | About Me — intro prose + contact             |
| `/experience` | `src/pages/experience.astro` | Experience, Education, and Projects, stacked |

Everything except the about page lives on `/experience`, split into three
`<h2>` sections. The header nav in `src/components/Header.astro` has a single
`Experience` item; the about page is reached by clicking your name. Nav labels
can be swapped for short forms on mobile via paired `hidden md:block` /
`block md:hidden` spans.

## Project Structure

```
/
├── public/
│   ├── favicon.png
│   └── font/
│       ├── Akt-latin.woff2
│       ├── Akt-latin-ext.woff2
│       └── OFL.txt                 # SIL Open Font License, required
└── src/
    ├── components/
    │   ├── Header.astro            # Name + nav + theme toggle
    │   ├── ToggleTheme.astro       # Sun/moon sliding toggle
    │   ├── Sun.astro / Moon.astro  # Toggle icons
    │   ├── ExperienceEntry.astro   # One role: text box + stack column
    │   └── ContactCard.astro       # Email + LinkedIn/GitHub icons
    ├── layouts/
    │   └── Layout.astro            # Shell, theme vars, pre-paint theme script
    ├── pages/
    │   ├── index.astro             # About Me
    │   └── experience.astro        # Experience + Education + Projects
    └── styles/
        └── index.css               # Akt, 800px column, .text-box
```

## Adding content

All three sections are in `src/pages/experience.astro`.

**An experience** — add an object to the `experiences` array, newest first. Each
renders via `ExperienceEntry.astro`. There's a commented-out example in the array.

**A project** — copy the commented block in the Projects section.

**Coursework** — one `<p>+ </p>` line per course in the Education section.

## Theming

Two themes, toggled by the sun/moon button in the header. The choice persists
in `localStorage` and falls back to your OS `prefers-color-scheme`. An inline
script in `Layout.astro` sets `data-theme` before first paint, so there's no
flash.

| Token           | Dark (default)   | Light          |
| --------------- | ---------------- | -------------- |
| `--p-color`     | `#bebebe`        | `#33343e`      |
| `--pa-color`    | `#838080`        | `#5a5d66`      |
| `--h2-color`    | `#dadada`        | `#181926`      |
| `--card-color`  | `#45474f`        | `#84858d`      |
| background      | `#111217`        | `#bebebe`      |

Variables are defined at the bottom of `src/layouts/Layout.astro`.

Note: the two toggle icons carry hard-coded `fill` values (`#bebebe` on the sun,
`#111217` on the moon). That works because only one icon is visible at a time,
and each is drawn against the background it contrasts with. If you change the
backgrounds, update those fills in `Sun.astro` / `Moon.astro`.

## Responsiveness

The original stacked a fixed 80%-wide text box beside a 15% "stack" column,
which is unreadable on a phone. Below 768px both go full width. The header nav
shortens its labels. Visually identical on desktop.

## Deploying

Push to `main` (or `site_update`). The workflow in
`.github/workflows/deploy.yml` builds and publishes to GitHub Pages. Make sure
**Settings → Pages → Source** is set to **GitHub Actions**.

## About

The previous static-HTML version of this site is kept in `legacy/` and is no
longer published.
