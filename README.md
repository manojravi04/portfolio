# Portfolio

Personal portfolio of Manoj Ravichandran: a single static page built with React, TypeScript, Vite and plain CSS.

**Status:** in development. Images are placeholders and the resume is a draft.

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
npm test         # builds, then runs browser tests in your installed Chrome
```

## Structure

- `src/App.tsx`: page layout, introduction and contact links
- `src/components/ProjectIndex.tsx`: interactive project index
- `src/data/`: projects and experience. Edit these to change the content
- `src/styles/tokens.css`: colors, spacing and font
- `src/styles/global.css`: base styles and components
- `public/`: files served as they are. Replace `resume.pdf` to update the resume, and leave the phone number out
- `tests/`: Playwright browser tests
