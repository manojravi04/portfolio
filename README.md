# Portfolio

Personal portfolio of Manoj Ravichandran: a single static page built with React, TypeScript, Vite and plain CSS.

**Status:** in development. The layout is in place with placeholder images.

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
```

## Structure

- `src/App.tsx`: page content and layout
- `src/styles/tokens.css`: colors, spacing and font
- `src/styles/global.css`: base styles and components
- `public/`: files served as they are
