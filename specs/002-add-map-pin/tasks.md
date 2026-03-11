# Tasks: Add Map Pin

**Feature Branch**: `002-add-map-pin`
**Implementation Strategy**: MVP first, focusing on US1 (authenticated pin placement) followed by US2 (cancellation and refinement).

## Phase 1: Setup

- [x] T001 Verify Firebase project access and configuration in `.env`
- [x] T002 [P] Create unit test scaffold for `tests/unit/sale-form.test.js`
- [x] T003 [P] Create E2E test scaffold for `tests/e2e/add-pin.spec.js`

## Phase 2: Foundational

- [x] T004 Extend `src/services/map.js` with `toggleAddMode(enabled)` per contract
- [x] T005 Extend `src/services/map.js` with `setTemporaryMarker(latlng, options)` per contract
- [x] T006 Extend `src/services/map.js` with `removeTemporaryMarker()` per contract
- [x] T007 Implement `map-click` event emission in `src/services/map.js` when in Add Mode
- [x] T008 Implement `marker-drag-end` event emission in `src/services/map.js` for temporary marker

## Phase 3: User Story 1 - Drop a Pin with Details (P1)

**Goal**: Authenticated users can click 'Add', click map, and save a new pin with metadata to Firestore.
**Independent Test**: Authenticated user clicks 'Add', clicks map, fills form, clicks save, and pin persists.

- [x] T009 [P] [US1] Create `<add-toggle>` component in `src/components/ui/add-toggle.js`
- [x] T010 [US1] Integrate `<add-toggle>` into `src/components/features/main-navigation.js`
- [x] T011 [P] [US1] Implement `<sale-form>` component structure in `src/components/features/sale-form.js`
- [x] T012 [US1] Implement form fields (Title, Description, Icon, Color) in `src/components/features/sale-form.js`
- [x] T013 [US1] Implement form validation (Title required) in `src/components/features/sale-form.js`
- [x] T014 [US1] Implement Firestore persistence logic in `src/components/features/sale-form.js` using `addDoc`
- [x] T015 [US1] Connect `<sale-form>` to `map-click` events to open overlay and set initial coordinates
- [x] T016 [US1] Connect `<sale-form>` to `marker-drag-end` events to update coordinate state
- [x] T017 [US1] Implement "Save" button logic and auto-exit Add Mode on success
- [x] T018 [US1] Run unit tests for `sale-form.js` in `tests/unit/sale-form.test.js`

## Phase 4: User Story 2 - Cancel Pin Placement (P2)

**Goal**: Users can exit Add Mode or cancel the form without saving data.
**Independent Test**: User enters Add Mode, clicks cancel or presses Escape, and app returns to normal mode.

- [x] T019 [US2] Implement "Cancel" button in `<sale-form>` to close overlay and remove temporary marker
- [x] T020 [US2] Implement Escape key listener in `<sale-form>` for cancellation
- [x] T021 [US2] Implement Escape key listener in `src/services/map.js` to exit Add Mode before pin drop
- [x] T022 [US2] Ensure Add Mode visual state (cursor, button highlight) is reset on cancellation

## Phase 5: Polish & Cross-Cutting Concerns

- [x] T023 [P] Add visual feedback (loading state) during Firestore save operation in `<sale-form>`
- [x] T024 Add error handling notification (EC-002) if Firestore save fails
- [x] T025 [P] Optimize Tailwind CSS v4 utility usage in new components
- [ ] T026 Execute full E2E test suite in `tests/e2e/add-pin.spec.js`
- [x] T027 Final verification of IPFS compatibility (all paths relative)

## Dependencies

- Phase 2 (Foundational) MUST be completed before Phase 3 (US1).
- US1 (Phase 3) is the MVP and is required for US2 (Phase 4) verification.

## Parallel Execution Examples

- **Story 1 Parallel**: T009 (Toggle) and T011 (Form Structure) can be developed simultaneously.
- **Cross-Phase Parallel**: T002 (Unit test scaffold) can be created alongside Phase 2 tasks.
