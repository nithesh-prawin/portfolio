# Nitheshprawin P — Portfolio

A single-page personal portfolio for a product/data analyst: hero, career
timeline, toolkit notes, and a closing note. Plain HTML, CSS and JavaScript —
no framework, no build step, no package manager.

## Stack

- Static HTML5, one stylesheet, one script file.
- Fonts: Space Grotesk and Caveat, loaded from Google Fonts (the only external
  request).
- Motion: CSS keyframes plus a small IntersectionObserver / scroll script.
  Everything is disabled for `prefers-reduced-motion` visitors.

## Structure

```
.
├── index.html              # entire page markup
├── assets/
│   ├── css/style.css       # design tokens (:root) + all component styles
│   ├── js/main.js          # reveals, count-ups, spine progress, nav state
│   └── images/portrait.png # illustrated portrait used in the hero
├── docs/design-system.md   # design reference (tokens, type scale, rules)
├── README.md
└── .gitignore
```

`_private/` (git-ignored) may exist locally for the resume PDF and the original
portrait artwork. It is never committed or deployed.

## Run locally

Any static server works; opening `index.html` directly also works, but a server
keeps paths honest:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Updating content

- **Text, links, sections** — edit `index.html`. Sections are ordered: hero,
  `#experience` (timeline), `#skill` (sticky notes), `#hello` (closing note).
  Nav links live in `<header class="site-nav">`; if you add or remove a section,
  update the matching `<a class="nav-link">`.
- **Colours, spacing, type** — edit the tokens in `:root` at the top of
  `assets/css/style.css`. Components read from those variables only.
- **Portrait** — replace `assets/images/portrait.png`; keep the filename or
  update the `src` in the hero `<figure>`.
- **Behaviour** — edit `assets/js/main.js`. It relies on the inline
  `document.documentElement.classList.add('js')` line in `<head>`, which arms
  the reveal states before first paint. Leave it in place.

## Git

```bash
git init -b main        # only if the repo does not exist yet
git add .
git commit -m "Initial commit"
git remote add origin git@github.com:<user>/<repo>.git
git push -u origin main
```

Before the first commit, confirm the resume PDF and source artwork stay out of
the index:

```bash
git status --ignored
```

## Cloudflare Pages

Connect the repository in the Cloudflare dashboard and use:

| Setting                | Value   |
| ---------------------- | ------- |
| Framework preset       | None    |
| Build command          | *(empty)* |
| Build output directory | `/`     |
| Production branch      | `main`  |

No build step runs; Pages serves the repository root as-is. Any change pushed to
`main` redeploys automatically. For a custom domain, add it under
**Pages → Custom domains** after the first deploy.
