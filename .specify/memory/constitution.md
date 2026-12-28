<!--
Sync Impact Report
- Version change: 1.0.0 -> 1.1.0 (MINOR: expanded design guidance and a new
  deployment section)
- Modified principles: I. User-Friendly Design -> I. User-Friendly Design
  (mobile-first across mobile, tablet, laptop, and desktop tiers);
  VII. Technology -> VII. Technology (Vercel-compatible build and GitHub-based
  deployment required)
- Added sections: Deployment & Verification (Vercel-compatible production build,
  GitHub repository integration, post-deployment verification, rollback)
- Removed sections: none
- Templates requiring updates:
  - ✅ .specify/templates/plan-template.md - deployment target field, mobile-first
    gate, and Deployment & Verification gate added
  - ✅ .specify/templates/spec-template.md - mobile-first and deployment scope
    notes added
  - ✅ .specify/templates/tasks-template.md - Vercel, GitHub, and post-deployment
    verification tasks added
  - ✅ opencode.md - Code Standards reference aligned to the new requirements
  - ✅ .opencode/command/*.md - verified: no agent-only naming in generic guidance
  - ⚠ .specify/scripts/bash/create-phr.sh - absent in this PowerShell-based repo;
    PHR recorded via agent-native fallback instead
- Follow-up TODOs: none. Ratification remains 2026-12-21; last amended 2026-12-21.
-->

# Food Ordering & Delivery Website Constitution

## Core Principles

### I. User-Friendly Design

The UI MUST be clean, modern, and mobile-first, designed for mobile, tablet,
laptop, and desktop viewports. Layouts MUST remain usable from 320px to 1920px
without horizontal scrolling and MUST scale up progressively from the mobile
layout. Interactive controls MUST expose visible focus states and accessible
labels, with WCAG 2.1 AA as the baseline. The path from home page to checkout
MUST be reachable within three navigation steps on every viewport tier.

Rationale: A mobile-first interface serves the largest audience first and
reduces cart abandonment across every device.

### II. Customer Experience

Users MUST be able to browse items, search dishes, view current prices, and add
or remove cart items without first authenticating. Search MUST match dish names
and descriptions and MUST show an explicit empty state when no dish matches.
Prices MUST be shown in one canonical currency and MUST equal the amount charged
at checkout. The cart MUST display line-item totals and a grand total before any
payment step.

Rationale: Transparent discovery and pricing prevent checkout surprises and
build customer trust.

### III. User Authentication

The system MUST support registration, login, logout, and profile management.
Passwords MUST be stored only as salted hashes produced by an adaptive hashing
algorithm; plaintext or reversible storage is forbidden. Session tokens MUST
expire after a defined idle timeout and MUST be invalidated on logout. A user
MUST be able to read and update only their own profile, enforced server-side.

Rationale: Accounts enable saved addresses and order history; strong
authentication prevents account takeover.

### IV. Food Ordering

An order MUST contain at least one item, a selected delivery address, and a
selected payment method before submission. Taxes and totals MUST be recomputed
on the server at checkout; client-submitted totals MUST be ignored. Order
placement MUST be idempotent so a retried request cannot create duplicate
charges. Customers MUST be able to select or save delivery addresses and choose
from the supported payment methods.

Rationale: Server-side recalculation and idempotency prevent price tampering,
duplicate orders, and duplicate charges.

### V. Order Tracking

Each order MUST carry exactly one status from Pending, Preparing, Out for
Delivery, or Delivered. Transitions MUST follow that sequence, MUST be recorded
with a timestamp, and invalid transitions MUST be rejected. Customers MUST be
able to view the current status and status history of their own orders only.
Status views MUST NOT expose staff notes or another customer's data.

Rationale: One explicit state machine keeps customer and admin views consistent
and makes progress visible without leaking internal data.

### VI. Admin Dashboard

Admin users MUST be able to create, update, and disable food items and
categories, edit prices, and review all customer orders. Every admin-only
operation MUST verify the admin role on the server. Catalog or price changes
MUST NOT retroactively alter the price of an already-placed order. Every admin
mutation MUST be attributable to an admin identity in an audit log.

Rationale: Centralized management keeps the catalog accurate while preserving
order integrity and accountability.

### VII. Technology

The implementation MUST use a modern, maintainable, scalable stack with a clear
frontend/backend boundary. Runtime and framework versions MUST be recorded in
the plan and kept identical across environments. Persistence MUST sit behind a
service layer; UI components and route handlers MUST NOT issue storage queries
directly. Configuration and secrets MUST be supplied by environment
configuration and MUST NOT be committed to source control. The stack MUST
produce a Vercel-compatible production build from the project's GitHub
repository.

Rationale: Clear boundaries and reproducible environments let the system scale,
remain maintainable as contributors change, and deploy predictably.

### VIII. Code Quality

Code MUST be modular, reusable, and documented at module and public-function
boundaries. Each module MUST have one documented responsibility, and business
rules MUST live in the service layer rather than UI components. Linting,
formatting, and type checks MUST pass with zero errors before merge.

Rationale: Consistent structure lowers review cost and makes behavior predictable
as the codebase grows.

### IX. Security

All input MUST be validated at the request boundary and again before
persistence; invalid input MUST be rejected with a non-revealing error.
Authentication and authorization MUST be enforced server-side on every
protected endpoint. Secrets, payment credentials, and personal data MUST NOT
appear in logs, error messages, or client responses. All deployed environments
MUST serve traffic over HTTPS.

Rationale: Ordering handles addresses and payment data, so layered validation
limits exposure and breach impact.

### X. Testing

Every important feature MUST have automated tests covering its acceptance
scenarios before the feature is marked complete. Regression tests MUST be
written before a bug fix and MUST fail against the unfixed code. Pricing,
order-status transitions, authentication and authorization boundaries, and
admin mutations MUST each have dedicated automated coverage. The full suite
MUST pass in CI before merge and before deployment.

Rationale: Pricing and order defects cost money directly; automated verification
is the only dependable gate at this velocity.

## Additional Constraints

Third-party payment and delivery providers MUST be integrated behind adapters,
so a provider can be replaced without changing order business rules. Customer
personal data MUST be retained only while the account is active and MUST be
deletable on request. The service MUST return a clear, actionable message for
unavailable catalog items, invalid delivery addresses, and declined payments.
Response time MUST stay under 2.5s at p95 for page loads on broadband.

## Deployment & Verification

The production build MUST complete successfully on Vercel with the pinned
runtime versions, and no build-time secrets MUST be embedded in client
artifacts. The GitHub repository MUST be the single source of truth for code and
deployment configuration; commits to the designated deployment branch MUST
trigger a Vercel build. Every production deployment MUST be verified with a
post-deployment smoke check on the live URL that loads the site, completes the
browse-to-checkout path, and confirms all four viewport tiers (mobile, tablet,
laptop, desktop) render without horizontal scrolling or console errors. A
failed build or failed smoke check MUST block promotion and MUST be rolled back
using the documented rollback step.

## Development Workflow & Quality Gates

Work MUST be specified in a feature specification before implementation begins.
Each feature MUST produce a plan with a passing Constitution Check and a task
list before code is written. Changes MUST be reviewed by at least one other
contributor, and the author MUST NOT approve their own change. CI MUST run
linting, formatting, type checks, and the full test suite; a failing gate MUST
block merge. A change is done only when its acceptance scenarios pass, its tests
are updated, its documentation is updated, and it contains no unresolved TODOs.
Every deployment MUST have a documented rollback step.

## Governance

This constitution is the authoritative source for project decisions; any
conflicting practice is void. Amendments MUST include a written rationale, the
exact sections changed, and a migration plan, and MUST take effect only after
review by the project owner. Versioning MUST follow Semantic Versioning: MAJOR
for removed or redefined principles or incompatible governance changes, MINOR
for new principles or sections or materially expanded guidance, and PATCH for
clarifications and wording fixes. Every review MUST verify compliance with all
ten principles and the Deployment & Verification section, and the plan's
Constitution Check MUST be completed with any failure recorded in Complexity
Tracking. Exceptions MUST be temporary, carry an expiry date, and be approved in
review; permanent deviations MUST be handled by amendment. Runtime development
guidance lives in `opencode.md`.

**Version**: 1.1.0 | **Ratified**: 2026-12-21 | **Last Amended**: 2026-12-21
