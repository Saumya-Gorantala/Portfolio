# Saumya Gorantala — Portfolio

A personal portfolio website built with React, Vite, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations and scrolling**: Framer Motion, GSAP, and Lenis
- **UI**: Embla for the project carousel and Radix UI for notifications

## Getting Started

```bash
# Install dependencies
npm ci

# Start the development server
npm run dev

# Build for production
npm run build

# Check source quality
npm run lint
npm run typecheck
```

## Source layout

- `src/pages` contains the homepage and the fallback route.
- `src/components` contains portfolio sections, visual effects, and shared UI.
- `src/lib` contains project and experience data, résumé URLs, and navigation utilities.
- `src/index.css` and `tailwind.config.ts` define the dark palette, shared styles, and responsive layout.

## Deployment

The GitHub Pages workflow builds the site using the configured Pages base path. To reproduce a repository subpath build locally, run `BASE_URL=/Portfolio/ npm run build`.
