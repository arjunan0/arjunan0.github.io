# Arjun P. · Personal site

This site uses Astro, Svelte, and Tailwind CSS.

## Local development

The project uses Node.js 26.15.1 LTS and pnpm 12.29.0.
pnpm installs the pinned Node.js runtime for project scripts.
From the repository root, run

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [localhost:4321](http://localhost:4321) to view the site.

## Build and preview

```sh
pnpm build
pnpm preview
```

The build runs `astro check` and generates the static site in `dist/`.
Pushes to `main` trigger the GitHub Pages workflow.
