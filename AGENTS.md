# Assignment 1 Development Guidelines

Auto-generated from all feature plans. Last updated: 2026-12-21

## Active Technologies

- TypeScript 5.x on Node.js 22.x + Next.js 16 (App Router, React 19), Tailwind
  CSS, Better Auth, Drizzle ORM, Neon Postgres, Vitest, Playwright
  (001-food-ordering-delivery)

## Project Structure

```text
src/
├── app/            # storefront, admin, and api route handlers
├── components/     # accessible UI primitives and feature components
├── lib/            # auth, db, services, validation, config
└── types/
tests/
├── unit/
├── integration/
└── e2e/
```

## Commands

pnpm install; pnpm lint; pnpm typecheck; pnpm test:unit; pnpm test:e2e;
pnpm build; pnpm db:migrate

## Code Style

TypeScript strict mode with ESLint. Keep route handlers thin; business rules
belong in `src/lib/services/`, persistence in `src/lib/db/`, and validation in
`src/lib/validation/`. Mobile-first styling, accessible labels and focus states.

## Recent Changes

- 001-food-ordering-delivery: Added TypeScript 5.x on Node.js 22.x, Next.js 16
  App Router, Tailwind CSS, Better Auth, Drizzle ORM, Neon Postgres, Vitest, and
  Playwright.

<!-- MANUAL ADDITIONS START -->
<!-- MANUAL ADDITIONS END -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
