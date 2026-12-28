# Research: Food Ordering and Delivery Website

**Feature**: `001-food-ordering-delivery`
**Date**: 2026-12-21
**Status**: Complete - all Technical Context unknowns resolved

## 1. Application framework and runtime

- **Decision**: Next.js 16 with the App Router, React 19, TypeScript 5.x, and
  Node.js 22.x, pinned in `package.json` and `.nvmrc`.
- **Rationale**: Next.js deploys to Vercel with zero configuration and provides
  both UI routes and server route handlers in one project. The official
  installation guide confirms TypeScript, ESLint, Tailwind, and App Router are
  the recommended defaults, with Node.js 20.9 as the minimum; Node 22 gives a
  supported margin and matches current Playwright requirements.
- **Alternatives considered**: Separate React SPA plus Node API (two deployable
  units, more integration overhead); plain HTML/JS (insufficient structure for
  ten user journeys); Remix or SvelteKit (capable, but weaker Vercel default
  fit than Next.js).
- **Source**: https://nextjs.org/docs/app/getting-started/installation

## 2. UI and responsive strategy

- **Decision**: Tailwind CSS mobile-first breakpoints with a shared accessible
  component library, tested at 320px, tablet, laptop, and desktop widths.
- **Rationale**: Mobile-first utilities make the smallest layout the default and
  scale up progressively; a small set of accessible primitives centralizes
  labels, focus states, and keyboard behavior for WCAG 2.1 AA.
- **Alternatives considered**: Hand-written CSS modules (more code for four
  tiers); component libraries with heavy default styling (harder to keep the
  clean, modern look and accessible semantics under control).
- **Source**: https://nextjs.org/docs/app/getting-started/installation

## 3. Backend boundary and API style

- **Decision**: Thin Next.js route handlers under `src/app/api/` that validate
  input and delegate to services in `src/lib/services/`; REST-style endpoints
  documented with OpenAPI in `contracts/api.openapi.yaml`.
- **Rationale**: One deployable unit keeps the GitHub-to-Vercel pipeline simple,
  while the service layer keeps business rules out of UI components and route
  handlers. REST with OpenAPI gives a reviewable contract for each user action.
- **Alternatives considered**: GraphQL (extra schema/runtime complexity for a
  mostly CRUD feature); direct database calls from components (violates the
  technology and code-quality principles); separate backend service (two
  deployments and cross-service contracts for no current need).

## 4. Persistence and ORM

- **Decision**: Neon serverless Postgres with Drizzle ORM, migrations in
  `src/lib/db/`, accessed only through service functions.
- **Rationale**: Serverless Postgres fits Vercel's function model and scales to
  zero between requests; Drizzle keeps schema and queries in TypeScript so they
  can be type-checked and reviewed alongside the services. Neon is a supported
  adapter in the auth ecosystem, so accounts and application data share one
  source of truth.
- **Alternatives considered**: Embedded SQLite (does not survive Vercel's
  ephemeral filesystem across deployments); self-hosted Postgres (operational
  burden); a document store (weaker fit for orders, totals, and status
  transitions that need consistent relational rules).
- **Sources**: https://vercel.com/docs , https://authjs.dev/getting-started

## 5. Authentication and roles

- **Decision**: Better Auth with the credentials (email/password) provider,
  hashed passwords, database-backed sessions, and customer/admin roles enforced
  in services as well as route guards.
- **Rationale**: The Auth.js project has joined Better Auth, making it the
  current maintained path for TypeScript authentication. Credentials cover the
  specified register/login/profile flows without an external identity provider;
  role checks in services prevent a UI-only guard from being bypassed.
- **Alternatives considered**: Auth.js beta (now superseded by Better Auth);
  a hand-rolled session system (security risk and duplicated work); OAuth-only
  (out of scope per the spec assumptions).
- **Sources**: https://www.better-auth.com/docs/introduction ,
  https://authjs.dev/getting-started

## 6. Payment method scope

- **Decision**: Capture a payment-method choice on the order and never process
  or store payment credentials.
- **Rationale**: The specification explicitly assumes payment processing and
  credential storage are out of scope, and the constitution forbids payment
  credentials in logs, responses, or source. Storing only the chosen method
  keeps checkout testable end to end without a third-party processor.
- **Alternatives considered**: Integrated card gateway (outside the agreed
  scope, adds provider contracts and PCI obligations); no payment choice (breaks
  the order requirement that a method be selected).

## 7. Testing strategy

- **Decision**: Vitest for unit and service tests, Playwright for acceptance
  tests and post-deployment smoke checks, with projects for mobile, tablet,
  laptop, and desktop viewports, all run as CI gates.
- **Rationale**: Service tests cover pricing, status transitions, authorization,
  and admin attribution cheaply; Playwright exercises the real journeys in a
  browser and can target a live Vercel URL after deployment. Playwright's
  official setup supports TypeScript, CI workflows, and native emulation.
- **Alternatives considered**: Browser-only testing (slow, poor localization of
  business-rule failures); unit tests only (cannot verify responsive layout or
  deployed behavior).
- **Source**: https://playwright.dev/docs/intro

## 8. Deployment and verification

- **Decision**: Connect the GitHub repository to Vercel; preview deployments per
  branch, production from the designated deployment branch, environment variables
  set per Vercel environment, and a Playwright smoke run against the live URL
  before release is considered complete. Failed builds or smoke checks use
  Vercel instant rollback.
- **Rationale**: Vercel documents Git-based deployment with preview URLs for
  every branch, environment-scoped variables, Vercel CI gates for lint/typecheck/
  tests, and instant rollback. This directly satisfies the constitution's
  deployment and verification requirements.
- **Alternatives considered**: Manual CLI uploads (no traceable GitHub source);
  a separate hosting provider (no native Next.js zero-config path); promote
  without a live smoke check (violates the constitution).
- **Source**: https://vercel.com/docs

## 9. Error handling and observability

- **Decision**: Shared result/error types in services, Zod validation at both
  the route and service boundaries, non-revealing user messages, structured
  server logs without personal data, and Vercel observability for deployed
  errors and performance.
- **Rationale**: Boundary and persistence validation are constitution
  requirements; structured logs and platform observability make production
  failures diagnosable without exposing customer data.
- **Alternatives considered**: Ad-hoc try/catch in components (inconsistent
  messages and duplicated rules); logging raw requests (leaks personal data).

## 10. Performance and scale assumptions

- **Decision**: Target p95 page load below 2.5s on broadband, search results
  within 2s for 95% of queries, and capacity for 10,000 customers, 200
  concurrent checkout sessions, 100 restaurants, and 5,000 items.
- **Rationale**: These translate the constitution and spec success criteria into
  budgets the plan can check. They are planning assumptions, not contractual
  service levels.
- **Alternatives considered**: No explicit budget (cannot verify success
  criteria); much larger targets (unjustified for the current feature scope).

## Resolution summary

No `NEEDS CLARIFICATION` markers remain in the plan or specification. Gaps in
the user description were resolved with documented decisions above and with the
assumptions section of the specification (payment scope, cart scope, delivery
coverage, sign-in method, default address, availability control).
