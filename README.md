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

| Route         | File                         | Contents                                  |
| ------------- | ---------------------------- | ----------------------------------------- |
| `/`           | `src/pages/index.astro`      | About Me — intro prose + contact          |
| `/experience` | `src/pages/experience.astro` | Resume: experience, leadership, education, projects, skills |
| `/blog`       | `src/pages/blog.astro`       | Posts, from the `posts` array             |
| `/life`       | `src/pages/life.astro`       | Interests                                 |

The header nav in `src/components/Header.astro` links Experience, Blog, and
Life; the about page is reached by clicking your name. Nav labels can be swapped
for short forms on mobile via paired `hidden md:block` / `block md:hidden` spans.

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
    │   ├── Entry.astro             # One role/project: text box + stack column
    │   └── ContactCard.astro       # Email + LinkedIn/GitHub icons
    ├── layouts/
    │   └── Layout.astro            # Shell, theme vars, pre-paint theme script
    ├── pages/
    │   ├── index.astro             # About Me
    │   ├── experience.astro        # The resume
    │   ├── blog.astro              # Blog index
    │   └── life.astro              # Interests
    └── styles/
        └── index.css               # Akt, 800px column, .text-box, ul.bullets
```

## Adding content

No markup to touch anywhere — every page is driven off a data array at the top
of its file.

**A role, project, or leadership position** — add an object to `experience`,
`involvement`, or `projects` in `src/pages/experience.astro`. Only `title`,
`date`, and `bullets` are required. Omit `stack` for a full-width entry with no
sidebar, set `href` to make the title link out, `meta` for location, and `note`
for a subtitle. `Entry.astro` renders them.

**A skill group** — edit the `skills` array in the same file.

**An award** — add a string to the `awards` array.

**A blog post** — add an object to the `posts` array in `src/pages/blog.astro`
with `title` and an ISO `date` (`"2026-01-15"`, so it sorts correctly). Add
`slug` to give it its own URL. There's a commented example.

**An interest** — edit the arrays in `src/pages/life.astro`.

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
