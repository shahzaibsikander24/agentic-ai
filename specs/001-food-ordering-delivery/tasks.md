---

description: "Task list for Food Ordering and Delivery Website"
---

# Tasks: Food Ordering and Delivery Website

**Input**: Design documents from `/specs/001-food-ordering-delivery/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Test tasks are MANDATORY. Constitution Principle X and the feature
specification require automated acceptance tests for every user story.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/`, `tests/` at repository root
- This feature uses a single Next.js project as decided in `plan.md`

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project structure per implementation plan in `src/app/`, `src/components/`, `src/lib/`, `src/types/`, `tests/`, `docs/`
- [X] T002 Initialize pnpm project with Node 22, Next.js 16, React 19, and TypeScript 5 in `package.json` and `.nvmrc`
- [X] T003 [P] Configure Tailwind CSS mobile-first breakpoints in `src/app/globals.css` and `tailwind.config.ts`
- [X] T004 [P] Configure ESLint, TypeScript strict mode, lint/typecheck scripts in `eslint.config.mjs`, `tsconfig.json`, `package.json`
- [X] T005 [P] Add `.env.example`, `.gitignore`, and secret-exclusion rules in `.env.example` and `.gitignore`
- [X] T006 [P] Configure Vitest and Playwright with four viewport projects in `vitest.config.ts` and `playwright.config.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T007 Define Drizzle schema for Restaurant, Category, FoodItem, Account, Address, Cart, CartLine, Order, OrderLine, StatusEvent, and AdminChangeRecord in `src/lib/db/schema.ts`
- [X] T008 Configure Neon client and migration scripts in `src/lib/db/client.ts` and `package.json`
- [X] T009 Configure Better Auth with credentials provider and customer/admin roles in `src/lib/auth/index.ts`
- [X] T010 Implement shared Zod validation schemas in `src/lib/validation/index.ts`
- [X] T011 Implement result types and non-revealing error mapper in `src/lib/errors.ts`
- [X] T012 [P] Implement environment configuration parser in `src/lib/config/env.ts`
- [X] T013 [P] Implement structured logger excluding personal data in `src/lib/logging.ts`
- [X] T014 Create accessible UI primitives with focus states in `src/components/ui/`
- [X] T015 [P] Define service-layer result types in `src/types/services.ts`
- [X] T016 Create root layout and responsive application shell in `src/app/layout.tsx`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Browse Restaurants and Menus (Priority: P1) 🎯 MVP

**Goal**: Visitors see active restaurants and browse menus with prices without signing in.

**Independent Test**: Open the site as a visitor, list restaurants, open one, and read dishes and prices on a phone-sized screen without signing in.

### Tests for User Story 1 (MANDATORY) ⚠️

> **NOTE: Write regression tests FIRST and confirm they FAIL before implementation;
> acceptance tests MUST exist before the story is marked complete.**

- [X] T017 [P] [US1] Write Playwright restaurant-list and menu E2E at four viewports in `tests/e2e/restaurants.spec.ts`
- [X] T018 [P] [US1] Write Vitest active-restaurant filtering test in `tests/unit/catalog.test.ts`

### Implementation for User Story 1

- [X] T019 [US1] Implement CatalogService listActiveRestaurants and getMenu in `src/lib/services/catalog.ts`
- [X] T020 [US1] Implement GET /api/restaurants in `src/app/api/restaurants/route.ts`
- [X] T021 [US1] Implement GET menu endpoint in `src/app/api/restaurants/[restaurantId]/menu/route.ts`
- [X] T022 [US1] Build restaurant list page in `src/app/(storefront)/restaurants/page.tsx`
- [X] T023 [US1] Build menu page grouped by category in `src/app/(storefront)/restaurants/[restaurantId]/page.tsx`
- [X] T024 [US1] Add unavailable and empty-menu messaging in `src/components/restaurant/AvailabilityNotice.tsx`

**Checkpoint**: User Story 1 is fully functional and testable independently

---

## Phase 4: User Story 2 - Search Dishes (Priority: P1)

**Goal**: Visitors find dishes by name or description and see an explicit empty state.

**Independent Test**: Search a known dish name as a visitor and confirm matches with prices; search nonsense and confirm the empty state.

### Tests for User Story 2 (MANDATORY) ⚠️

- [X] T025 [P] [US2] Write Playwright search and empty-state E2E in `tests/e2e/search.spec.ts`
- [X] T026 [P] [US2] Write Vitest name/description matching test in `tests/unit/search.test.ts`

### Implementation for User Story 2

- [X] T027 [US2] Implement searchDishes service in `src/lib/services/search.ts`
- [X] T028 [US2] Implement GET /api/search/dishes in `src/app/api/search/dishes/route.ts`
- [X] T029 [US2] Build search input and results UI in `src/components/restaurant/SearchBar.tsx` and `src/app/(storefront)/search/page.tsx`

**Checkpoint**: User Story 2 is independently testable alongside User Story 1

---

## Phase 5: User Story 3 - Build a Cart (Priority: P1)

**Goal**: Visitors add, change, and remove items with correct totals without signing in.

**Independent Test**: As a visitor, add two dishes, change one quantity, remove the other, and verify totals after each step.

### Tests for User Story 3 (MANDATORY) ⚠️

- [X] T030 [P] [US3] Write Playwright cart journey E2E in `tests/e2e/cart.spec.ts`
- [X] T031 [P] [US3] Write Vitest cart-total calculation test in `tests/unit/cart.test.ts`

### Implementation for User Story 3

- [X] T032 [US3] Implement cookie-backed guest CartService with single-restaurant rule in `src/lib/services/cart.ts`
- [X] T033 [US3] Implement cart and cart-line endpoints in `src/app/api/cart/route.ts` and `src/app/api/cart/lines/[lineId]/route.ts`
- [X] T034 [US3] Build cart panel and page in `src/components/cart/CartPanel.tsx` and `src/app/(storefront)/cart/page.tsx`
- [X] T035 [US3] Add unavailable-item flagging in `src/components/cart/CartLineItem.tsx`

**Checkpoint**: User Story 3 is independently testable; guest cart works without authentication

---

## Phase 6: User Story 4 - Register, Log In, and Manage a Profile (Priority: P1)

**Goal**: Customers register, log in, update their profile, and log out with protected data.

**Independent Test**: Register, log out, log back in, update the profile, and confirm another customer cannot view it.

### Tests for User Story 4 (MANDATORY) ⚠️

- [X] T036 [P] [US4] Write Playwright register/login/profile/logout E2E in `tests/e2e/auth.spec.ts`
- [X] T037 [P] [US4] Write Vitest ownership-check test in `tests/unit/account.test.ts`

### Implementation for User Story 4

- [X] T038 [US4] Wire Better Auth request handlers in `src/app/api/auth/[...all]/route.ts`
- [X] T039 [US4] Implement profile read/update service in `src/lib/services/account.ts`
- [X] T040 [US4] Implement GET/PATCH profile endpoints in `src/app/api/account/profile/route.ts`
- [X] T041 [US4] Build login and registration pages in `src/app/(storefront)/login/page.tsx` and `src/app/(storefront)/register/page.tsx`
- [X] T042 [US4] Build profile page in `src/app/(storefront)/account/profile/page.tsx`
- [X] T043 [US4] Add protected-route middleware in `src/middleware.ts`

**Checkpoint**: User Story 4 is independently testable; account ownership is enforced

---

## Phase 7: User Story 5 - Place an Order (Priority: P1)

**Goal**: A signed-in customer confirms an order with an address and payment method at the displayed total.

**Independent Test**: Sign in with a saved address, choose an address and payment method, submit once, and confirm one order with the correct total.

### Tests for User Story 5 (MANDATORY) ⚠️

- [X] T044 [P] [US5] Write Playwright checkout and retry E2E in `tests/e2e/checkout.spec.ts`
- [X] T045 [P] [US5] Write Vitest price-recomputation and idempotency test in `tests/unit/order.test.ts`

### Implementation for User Story 5

- [X] T046 [US5] Implement OrderService.createOrder with price snapshots in `src/lib/services/order.ts`
- [X] T047 [US5] Implement POST /api/orders with Idempotency-Key header in `src/app/api/orders/route.ts`
- [X] T048 [US5] Build checkout page in `src/app/(storefront)/checkout/page.tsx`
- [X] T049 [US5] Build order confirmation page in `src/app/(storefront)/orders/[orderId]/confirmation/page.tsx`
- [X] T050 [US5] Build payment-method selection component in `src/components/order/PaymentMethodPicker.tsx`

**Checkpoint**: User Story 5 is independently testable end to end

---

## Phase 8: User Story 6 - Manage Delivery Addresses (Priority: P2)

**Goal**: Customers save, edit, delete, and select delivery addresses with a default.

**Independent Test**: Add two addresses, set a default, edit the other, remove it, and confirm checkout offers only the remaining address.

### Tests for User Story 6 (MANDATORY) ⚠️

- [X] T051 [P] [US6] Write Playwright address CRUD and default E2E in `tests/e2e/addresses.spec.ts`
- [X] T052 [P] [US6] Write Vitest address-validation test in `tests/unit/address.test.ts`

### Implementation for User Story 6

- [X] T053 [US6] Implement AddressService with single-default rule in `src/lib/services/address.ts`
- [X] T054 [US6] Implement address endpoints in `src/app/api/account/addresses/route.ts` and `src/app/api/account/addresses/[addressId]/route.ts`
- [X] T055 [US6] Build address book page in `src/app/(storefront)/account/addresses/page.tsx`
- [X] T056 [US6] Integrate address selection into checkout in `src/components/order/AddressPicker.tsx`

**Checkpoint**: User Story 6 is independently testable and checkout uses saved addresses

---

## Phase 9: User Story 7 - Track Order Status (Priority: P2)

**Goal**: Customers view their orders and the Pending-to-Delivered status history.

**Independent Test**: Place an order, view its status after each stage change, and confirm timestamps and owner-only visibility.

### Tests for User Story 7 (MANDATORY) ⚠️

- [X] T057 [P] [US7] Write Playwright tracking E2E in `tests/e2e/tracking.spec.ts`
- [X] T058 [P] [US7] Write Vitest transition-guard test in `tests/unit/status.test.ts`

### Implementation for User Story 7

- [X] T059 [US7] Implement status transition guard and event writer in `src/lib/services/order-status.ts`
- [X] T060 [US7] Implement order list and detail endpoints in `src/app/api/orders/route.ts` and `src/app/api/orders/[orderId]/route.ts`
- [X] T061 [US7] Build order history and status timeline UI in `src/app/(storefront)/orders/page.tsx` and `src/components/order/StatusTimeline.tsx`

**Checkpoint**: User Story 7 is independently testable; invalid transitions are rejected

---

## Phase 10: User Story 8 - Admin Manage the Catalog (Priority: P2)

**Goal**: Admins manage restaurants, categories, dishes, prices, and availability with attributable changes.

**Independent Test**: As admin, create a dish, change its price, disable it, and confirm customers see the change while an existing order keeps its original price.

### Tests for User Story 8 (MANDATORY) ⚠️

- [X] T062 [P] [US8] Write Playwright catalog-management E2E in `tests/e2e/admin-catalog.spec.ts`
- [X] T063 [P] [US8] Write Vitest price-snapshot isolation test in `tests/unit/admin-catalog.test.ts`

### Implementation for User Story 8

- [X] T064 [US8] Implement admin catalog service with change records in `src/lib/services/admin-catalog.ts`
- [X] T065 [US8] Implement admin catalog endpoints in `src/app/api/admin/restaurants/route.ts`, `src/app/api/admin/categories/route.ts`, and `src/app/api/admin/food-items/[itemId]/route.ts`
- [X] T066 [US8] Build admin catalog pages in `src/app/admin/catalog/page.tsx` and `src/components/admin/CatalogEditor.tsx`
- [X] T067 [US8] Add server-side admin role guard in `src/lib/auth/roles.ts`

**Checkpoint**: User Story 8 is independently testable; price changes do not rewrite placed orders

---

## Phase 11: User Story 9 - Admin Manage Orders (Priority: P2)

**Goal**: Admins review all orders and advance valid statuses.

**Independent Test**: As admin, list all orders, advance one through each valid status, and confirm the customer sees each change.

### Tests for User Story 9 (MANDATORY) ⚠️

- [X] T068 [P] [US9] Write Playwright admin order E2E in `tests/e2e/admin-orders.spec.ts`
- [X] T069 [P] [US9] Write Vitest invalid-transition rejection test in `tests/unit/admin-orders.test.ts`

### Implementation for User Story 9

- [X] T070 [US9] Implement admin order service in `src/lib/services/admin-orders.ts`
- [X] T071 [US9] Implement admin order endpoints in `src/app/api/admin/orders/route.ts` and `src/app/api/admin/orders/[orderId]/status/route.ts`
- [X] T072 [US9] Build admin orders page in `src/app/admin/orders/page.tsx`
- [X] T073 [US9] Implement change-record listing endpoint in `src/app/api/admin/change-records/route.ts`

**Checkpoint**: User Story 9 is independently testable and rejects customer access to admin views

---

## Phase 12: User Story 10 - Verify the Deployed Website (Priority: P2)

**Goal**: A site owner publishes from GitHub to Vercel and verifies the live site works.

**Independent Test**: Publish a change from GitHub, confirm the Vercel production build succeeds, and complete browse-to-checkout on the live URL across four device classes.

### Tests for User Story 10 (MANDATORY) ⚠️

- [X] T074 [P] [US10] Write post-deployment smoke spec for live browse-to-checkout at four viewports in `tests/e2e/smoke.spec.ts`

### Implementation for User Story 10

- [X] T075 [US10] Configure Vercel project and GitHub integration in `vercel.json` and `.github/workflows/ci.yml`
- [X] T076 [US10] Define environment variables per Vercel environment in `vercel.json` and `docs/deployment.md`
- [X] T077 [US10] Document production build and live smoke-check run in `docs/deployment.md`
- [X] T078 [US10] Document instant rollback steps in `docs/deployment.md`

**Checkpoint**: Deployment is repeatable and the live site is verified after release

---

## Phase 13: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T079 [P] Update documentation in `README.md` and `docs/`
- [X] T080 Code cleanup and refactoring across `src/lib/services/`
- [X] T081 [P] Additional unit tests in `tests/unit/`
- [X] T082 Performance optimization across all stories in `src/app/` and `src/lib/services/`
- [X] T083 [P] Security validation: boundary and persistence checks, server-side authorization, no secrets or personal data in logs/responses, HTTPS in `src/lib/validation/`, `src/lib/auth/`, and `src/lib/logging.ts`
- [X] T084 Verify mobile-first layout at 320px, tablet, laptop, and 1920px with accessible labels and focus states in `tests/e2e/accessibility.spec.ts`
- [X] T085 [P] Check endpoint conformance against `contracts/api.openapi.yaml`
- [X] T086 [P] Check entity and validation conformance against `specs/001-food-ordering-delivery/data-model.md`
- [X] T087 Run `specs/001-food-ordering-delivery/quickstart.md` validation and the full CI gate suite

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-12)**: All depend on Foundational phase completion
  - US4 (auth) should complete before US5 (checkout), because checkout requires a signed-in customer
  - US6 (addresses) should complete before US5 checkout integration reaches production parity, but checkout can use a minimal address form first
  - US8 (admin catalog) should complete before US10 deployment verification so admin flows can be smoke-tested
  - Otherwise stories can proceed in parallel if staffed
- **Polish (Phase 13)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: After Foundational - no dependencies on other stories
- **User Story 2 (P1)**: After Foundational - independent of US1
- **User Story 3 (P1)**: After Foundational - independent of US1 and US2
- **User Story 4 (P1)**: After Foundational - independent, but blocks US5 sign-in
- **User Story 5 (P1)**: After Foundational and US4 - core checkout path
- **User Story 6 (P2)**: After Foundational - enhances US5 checkout
- **User Story 7 (P2)**: After Foundational and US5 - needs orders to track
- **User Story 8 (P2)**: After Foundational - independent catalog management
- **User Story 9 (P2)**: After Foundational and US7 - reuses status guard
- **User Story 10 (P2)**: After all stories intended for release - verifies deployment

### Within Each User Story

- Regression tests MUST be written and FAIL before implementation; acceptance
  tests MUST exist before a story is marked complete
- Models before services
- Services before endpoints
- Core implementation before integration
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, US1, US2, US3, US4, and US8 can start in parallel
- All tests for a user story marked [P] can run in parallel
- Different user stories can be worked on in parallel by different team members

---

## Parallel Example: User Story 1

```bash
# Launch all tests for User Story 1 together:
Task: "T017 [P] [US1] Write Playwright restaurant-list and menu E2E at four viewports in tests/e2e/restaurants.spec.ts"
Task: "T018 [P] [US1] Write Vitest active-restaurant filtering test in tests/unit/catalog.test.ts"

# Then implement the service and pages:
Task: "T019 [US1] Implement CatalogService listActiveRestaurants and getMenu in src/lib/services/catalog.ts"
Task: "T020 [US1] Implement GET /api/restaurants in src/app/api/restaurants/route.ts"
```

### Other User Stories

```bash
# US2: search tests in parallel
Task: "T025 [P] [US2] Write Playwright search and empty-state E2E in tests/e2e/search.spec.ts"
Task: "T026 [P] [US2] Write Vitest name/description matching test in tests/unit/search.test.ts"

# US3: cart tests in parallel
Task: "T030 [P] [US3] Write Playwright cart journey E2E in tests/e2e/cart.spec.ts"
Task: "T031 [P] [US3] Write Vitest cart-total calculation test in tests/unit/cart.test.ts"

# US4: auth tests in parallel
Task: "T036 [P] [US4] Write Playwright register/login/profile/logout E2E in tests/e2e/auth.spec.ts"
Task: "T037 [P] [US4] Write Vitest ownership-check test in tests/unit/account.test.ts"

# US5: checkout tests in parallel
Task: "T044 [P] [US5] Write Playwright checkout and retry E2E in tests/e2e/checkout.spec.ts"
Task: "T045 [P] [US5] Write Vitest price-recomputation and idempotency test in tests/unit/order.test.ts"

# US6: address tests in parallel
Task: "T051 [P] [US6] Write Playwright address CRUD and default E2E in tests/e2e/addresses.spec.ts"
Task: "T052 [P] [US6] Write Vitest address-validation test in tests/unit/address.test.ts"

# US7: tracking tests in parallel
Task: "T057 [P] [US7] Write Playwright tracking E2E in tests/e2e/tracking.spec.ts"
Task: "T058 [P] [US7] Write Vitest transition-guard test in tests/unit/status.test.ts"

# US8: admin catalog tests in parallel
Task: "T062 [P] [US8] Write Playwright catalog-management E2E in tests/e2e/admin-catalog.spec.ts"
Task: "T063 [P] [US8] Write Vitest price-snapshot isolation test in tests/unit/admin-catalog.test.ts"

# US9: admin order tests in parallel
Task: "T068 [P] [US9] Write Playwright admin order E2E in tests/e2e/admin-orders.spec.ts"
Task: "T069 [P] [US9] Write Vitest invalid-transition rejection test in tests/unit/admin-orders.test.ts"

# US10: live deployment smoke spec
Task: "T074 [P] [US10] Write post-deployment smoke spec for live browse-to-checkout at four viewports in tests/e2e/smoke.spec.ts"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational -> Foundation ready
2. Add User Story 1 -> Test independently -> Deploy/Demo (MVP!)
3. Add User Stories 2-4 -> Test independently -> Deploy/Demo
4. Add User Story 5 -> Test independently -> Deploy/Demo (first orderable increment)
5. Add User Stories 6-10 -> Test independently -> Deploy/Demo
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Stories 1 and 2
   - Developer B: User Stories 3 and 4
   - Developer C: User Stories 8 and 9
3. Stories complete and integrate independently; US5 follows US4

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Verify tests fail before implementing
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
