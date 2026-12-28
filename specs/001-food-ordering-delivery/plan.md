# Implementation Plan: Food Ordering and Delivery Website

**Branch**: `001-food-ordering-delivery` | **Date**: 2026-12-21 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-food-ordering-delivery/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.opencode/command/sp.plan.md` for the execution workflow.

## Summary

Build a single mobile-first web application where visitors browse restaurants and
dishes, search, and build a cart without signing in; registered customers place
orders with saved addresses and a payment-method choice, then track the four
statuses; admins manage the catalog and all orders. The application is delivered
as one Next.js project deployed from GitHub to Vercel, with server-side business
rules over a serverless Postgres database, Better Auth for credentials and roles,
and Playwright checks that verify the live deployment across four viewport
classes. All decisions are recorded in [research.md](./research.md).

## Technical Context

**Language/Version**: TypeScript 5.x on Node.js 22.x
**Primary Dependencies**: Next.js 16 (App Router, React 19), Tailwind CSS,
Better Auth with a Postgres adapter, Drizzle ORM, Zod, Vitest, Playwright
**Storage**: Neon serverless Postgres, accessed only through a service layer
**Testing**: Vitest for unit/service tests; Playwright for acceptance and
post-deployment smoke tests
**Target Platform**: Modern browsers (Chrome/Edge 111+, Firefox 111+, Safari
16.4+) on mobile, tablet, laptop, and desktop
**Deployment Target**: Vercel production build from the project's GitHub repository
**Project Type**: single web project (App Router UI plus route handlers in one repo)
**Performance Goals**: p95 page load under 2.5s on broadband; search results
visible within 2s for 95% of queries
**Constraints**: mobile-first 320px-1920px with no horizontal scrolling; WCAG
2.1 AA baseline; no secrets in source or client artifacts; prices recomputed
from catalog at checkout; order placement repeat-safe
**Scale/Scope**: 10,000 registered customers, 1,000 daily active users, 200
concurrent checkout sessions, 100 restaurants and 5,000 food items

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

Each gate MUST be marked PASS, FAIL, or N/A with a one-line justification. Any
FAIL MUST be moved to Complexity Tracking with a simpler alternative rejected.

- [x] I. User-Friendly Design - PASS: Tailwind mobile-first breakpoints cover
      four tiers, 320px-1920px, accessible labels/focus, three-step checkout.
- [x] II. Customer Experience - PASS: guest browse/search/cart routes exist;
      checkout derives totals from catalog prices, never client input.
- [x] III. User Authentication - PASS: Better Auth credentials provider, hashed
      passwords, role checks, ownership enforced in services.
- [x] IV. Food Ordering - PASS: item/address/payment required; server computes
      totals; idempotency key on order creation prevents duplicates.
- [x] V. Order Tracking - PASS: single status enum and transition guard in the
      order service; timestamped events scoped to the owner.
- [x] VI. Admin Dashboard - PASS: admin-only route group and service guards;
      price snapshots on orders; admin actions recorded with identity and time.
- [x] VII. Technology - PASS: one Next.js project, pinned versions, Drizzle
      service layer, environment-based configuration via Vercel environments.
- [x] VIII. Code Quality - PASS: TypeScript strict mode, ESLint, single-purpose
      modules, OpenAPI contracts under contracts/.
- [x] IX. Security - PASS: Zod validation at route and service boundaries,
      server-side authorization, secret isolation, HTTPS on Vercel.
- [x] X. Testing - PASS: Vitest units for pricing/status/authz, Playwright E2E
      for every user story, CI gate before merge and deploy.
- [x] Deployment & Verification - PASS: GitHub integration drives Vercel
      previews and production, Playwright smoke check on the live URL across
      four viewport projects, instant rollback on failure.

Post-design re-check: all 11 gates remain PASS. The chosen stack adds no
violations; no complexity exceptions are required.

## Project Structure

### Documentation (this feature)

```text
specs/001-food-ordering-delivery/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
│   └── api.openapi.yaml
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
src/
├── app/
│   ├── (storefront)/        # public restaurant, search, cart, checkout, orders
│   ├── admin/               # admin catalog and order views
│   ├── api/                 # route handlers (thin HTTP boundary)
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                  # accessible design-system primitives
│   ├── restaurant/
│   ├── cart/
│   ├── order/
│   └── admin/
├── lib/
│   ├── auth/                # Better Auth config and role helpers
│   ├── db/                  # Drizzle schema, client, migrations
│   ├── services/            # business rules (catalog, cart, order, address)
│   ├── validation/          # Zod schemas shared by routes and services
│   └── config/              # environment parsing
└── types/

tests/
├── unit/                    # Vitest service and validation tests
├── integration/             # Vitest service + database tests
└── e2e/                     # Playwright acceptance and post-deploy smoke tests
```

**Structure Decision**: Use a single Next.js web project because the UI, route
handlers, and shared validation all belong to one deployable unit on Vercel.
Business rules stay in `src/lib/services/`, route handlers stay thin, and
persistence is isolated in `src/lib/db/`. No separate backend or mobile app is
needed for this feature.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

No violations. All eleven gates PASS in both the pre-research and post-design
checks, so no exceptions or simpler-alternative rejections are required.
