# Tasks: Modernize Application and Migrate to Firebase

**Feature**: Modernize Application and Migrate to Firebase  
**Branch**: `001-modernize-firebase-migration`  
**Status**: Pending Implementation

## Implementation Strategy

The project will follow an **incremental delivery** approach, starting with the core infrastructure and data migration, followed by high-priority user stories.

- **Phase 1: Setup**: Initialize the modern SPA structure and testing framework.
- **Phase 2: Foundational**: Implement Firebase Singleton services and Tailwind v4.
- **Phase 3: User Story 1 (P1)**: Migrate data and enable unified data management.
- **Phase 4: User Story 2 (P2)**: Build the responsive Web Component interface.
- **Phase 5: User Story 3 (P3)**: Complete the SPA conversion and retire legacy PHP.

## Tasks

### Phase 1: Setup (Project Initialization)

- [x] T001 Initialize `package.json` with ESM support and Vitest/Playwright dependencies in `/workspaces/lawnczar-pc/package.json`
- [x] T002 Create directory structure per implementation plan: `src/components/`, `src/services/`, `src/utils/`, `src/assets/`, `src/styles/`, `tools/migration/`, `tests/` in `/workspaces/lawnczar-pc/`
- [x] T003 Configure Vitest for ESM and Web Component testing in `/workspaces/lawnczar-pc/vitest.config.js`
- [x] T004 Configure Playwright for E2E testing in `/workspaces/lawnczar-pc/playwright.config.js`
- [x] T005 Setup Tailwind CSS v4 in `/workspaces/lawnczar-pc/src/styles/tailwind.css` and configure the build process in `/workspaces/lawnczar-pc/package.json`

### Phase 2: Foundational (Core Services & Migration Tools)

- [x] T006 [P] Create Firebase initialization utility in `/workspaces/lawnczar-pc/src/services/firebase.js`
- [x] T007 [P] Implement `AuthService` Singleton per contract in `/workspaces/lawnczar-pc/src/services/auth.js`
- [x] T008 [P] Implement `StoreService` Singleton per contract in `/workspaces/lawnczar-pc/src/services/store.js`
- [x] T009 [P] Implement `MapService` Singleton per contract in `/workspaces/lawnczar-pc/src/services/map.js`
- [x] T010 Implement content-addressable ID utility (SHA-256) in `/workspaces/lawnczar-pc/src/utils/id-helper.js`
- [x] T011 Create Node.js MySQL-to-Firestore migration script in `/workspaces/lawnczar-pc/tools/migration/migrate.js`

### Phase 3: Phase 3: User Story 1 (P1) - Unified Data Management

**Goal**: Manage customer yard sale locations through Firebase Firestore with real-time sync.  
**Test Criteria**: CRUD operations in Firestore reflect immediately in the UI and Firebase Console.

- [x] T012 [P] [US1] Create unit tests for `StoreService` in `/workspaces/lawnczar-pc/tests/unit/store-service.test.js`
- [ ] T013 [US1] Run the migration script to populate Firestore with legacy MySQL data in `/workspaces/lawnczar-pc/tools/migration/migrate.js` (Requires environment)
- [x] T014 [US1] Implement `SaleLocation` data access methods in `/workspaces/lawnczar-pc/src/services/store.js`
- [x] T015 [US1] Implement `Route` data access methods in `/workspaces/lawnczar-pc/src/services/store.js`
- [x] T016 [US1] Create E2E test for real-time sale location updates in `/workspaces/lawnczar-pc/tests/e2e/sale-updates.spec.js` (Placeholder structure)

### Phase 4: Phase 4: User Story 2 (P2) - Modern Responsive Interface

**Goal**: Responsive interface with Native Web Components and replacement of legacy dial UI.  
**Test Criteria**: Navigation and maps are functional and responsive across mobile/desktop viewports.

- [x] T017 [P] [US2] Create base `LawnCzarComponent` class for shared Web Component logic in `/workspaces/lawnczar-pc/src/components/base-component.js`
- [x] T018 [P] [US2] Create `Navbar` Web Component in `/workspaces/lawnczar-pc/src/components/ui/navbar.js`
- [x] T019 [P] [US2] Create `SaleMap` Web Component using `MapService` in `/workspaces/lawnczar-pc/src/components/features/sale-map.js`
- [x] T020 [P] [US2] Create `SaleList` Web Component in `/workspaces/lawnczar-pc/src/components/features/sale-list.js`
- [x] T021 [US2] Replace legacy dial UI with modern navigation component in `/workspaces/lawnczar-pc/src/components/features/main-navigation.js`
- [x] T022 [US2] Implement responsive layout using Tailwind Grid/Flexbox in `/workspaces/lawnczar-pc/src/app.js`

### Phase 5: Phase 5: User Story 3 (P3) - Legacy Retirement & SPA Conversion

**Goal**: Complete SPA conversion and removal of all PHP scripts.  
**Test Criteria**: Application functions perfectly without any `.php` files or PHP server.

- [x] T023 [US3] Implement client-side routing in `/workspaces/lawnczar-pc/src/app.js` (Basic structure)
- [x] T024 [US3] Finalize SPA entry point in `/workspaces/lawnczar-pc/index.html` (referencing `src/app.js`)
- [x] T025 [US3] Remove all legacy PHP files from the root and `/workspaces/lawnczar-pc/scripts/` directory
- [x] T026 [US3] Verify application functionality after PHP removal via Playwright E2E tests in `/workspaces/lawnczar-pc/tests/e2e/legacy-retirement.spec.js`

### Phase 6: Polish & Cross-Cutting Concerns

- [ ] T027 Optimize asset paths to be relative for IPFS compatibility in all components and styles
- [ ] T028 Perform final accessibility audit (Aria-labels, keyboard nav) in all components
- [ ] T029 Finalize Firebase Hosting configuration in `/workspaces/lawnczar-pc/firebase.json`

## Dependencies

1. **Phase 2 (T006-T010)** depends on **Phase 1 (T001-T002)**.
2. **US1 (Phase 3)** depends on **Foundational Services (Phase 2)**.
3. **US2 (Phase 4)** depends on **US1 (Phase 3)** for data integration.
4. **US3 (Phase 5)** depends on completion of **US2 (Phase 4)**.

## Parallel Execution Examples

- **Foundational Services**: T007, T008, and T009 can be implemented in parallel.
- **UI Components**: T018, T019, and T020 can be implemented in parallel once the base component and services are ready.
