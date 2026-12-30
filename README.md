# Portfolio

Personal portfolio of Manoj Ravichandran: a single static page built with React, TypeScript, Vite and plain CSS.

**Status:** ready for review, not yet published.

## Develop

Requires Node.js 22.13 or newer.

```sh
npm ci
npm run dev
```

## Check and build

```sh
npm run lint
npm run build    # typechecks, then writes the site to dist/
npm run preview  # serves dist/ locally
npm test         # builds, then runs browser tests in Chrome, Firefox and WebKit (Safari's engine)
```

The tests use your installed Chrome. Install the other two once with `npx playwright install firefox webkit`.

## Deploy

Every push and pull request runs the checks in `.github/workflows/site.yml`. When the repository is public, pushes to `main` that pass are also published to GitHub Pages at <https://manojravi04.github.io/portfolio/>.

One-time setup: make the repository public, then under Settings > Pages set the source to **GitHub Actions** and rerun the workflow.

If the address changes, update the `og:` links in `index.html`.

## Structure

- `src/App.tsx`: page layout, introduction and contact links
- `src/components/ProjectIndex.tsx`: interactive project index
- `src/data/`: projects and experience. Edit these to change the content
- `src/styles/tokens.css`: colors, spacing and font
- `src/styles/global.css`: base styles and components
- `public/`: files served as they are. Replace `resume.pdf` to update the resume, and leave the phone number out. `social.png` is the link preview image
- `tests/`: Playwright browser tests
