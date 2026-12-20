# Anees Portfolio

A Next.js portfolio with Home, Projects, and Contact pages.

## Project structure

```text
src/
  app/
    contact/page.tsx
    projects/page.tsx
    globals.css
    layout.tsx
    page.tsx
  components/
    home-hero.tsx
    home-hero.module.css
    whatido.tsx
    whatido.module.css
    tools-i-work-with.tsx
    tools-i-work-with.module.css
    about-me.tsx
    about-me.module.css
    site-footer.tsx
    site-header.tsx
  data/
    projects.ts
```

- Add or update project entries in `src/data/projects.ts`.
- The home hero, What I Do, toolkit, About Me, and shared site navigation/footer live in `src/components/`.
- Each route lives in its own folder under `src/app/`.
- Update the placeholder email in `src/app/contact/page.tsx`.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run lint
npm run build
```
