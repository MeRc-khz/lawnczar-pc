# Implementation Plan: Add Map Pin

**Branch**: `002-add-map-pin` | **Date**: 2026-03-10 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/002-add-map-pin/spec.md`

## Summary

Implement a new "Add Mode" for the estate sale map, allowing authenticated operators to drop pins directly onto the map. This involves a UI toggle in the sidebar, an interactive map layer for pin placement and draggability, and a Web Component-based form for entering metadata (title, description, icon, color). Data will be persisted to Firebase Firestore.

## Technical Context

**Language/Version**: JavaScript (ESM / Node.js v20+)
**Primary Dependencies**: Firebase SDK v10+, Leaflet, Tailwind CSS v4
**Storage**: Firebase Firestore
**Testing**: Vitest (Unit), Playwright (E2E)
**Target Platform**: Modern Web Browsers, IPFS-compatible
**Project Type**: Web Application (Frontend: Native Web Components, Backend: Firebase)
**Performance Goals**: < 15s completion time (SC-001), 100% immediate visibility (SC-002)
**Constraints**: Native Web Components (FR-008), Draggable temporary marker (FR-009), Authenticated users only
**Scale/Scope**: Single pin placement workflow per session

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] **I. Clean Code**: Implementation will use `LawnCzarComponent` and service singletons.
- [x] **II. Simple UX**: Provides immediate visual feedback (cursor change, modal dimming, draggable pin).
- [x] **III. Responsive Design**: Form overlay and sidebar toggle will be responsive.
- [x] **IV. Minimal Dependencies**: Leverages existing Leaflet and Firebase; no new heavy libs.
- [x] **V. Tech Stack & Architecture**: Uses Native Web Components and Firebase service singleton.
- [x] **VI. Decentralized**: All asset paths are relative; compatible with IPFS.
- [x] **VII. Validation**: Includes Playwright E2E tests for the full user journey.

## Project Structure

### Documentation (this feature)

```text
specs/002-add-map-pin/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output (generated via /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── components/
│   ├── features/
│   │   └── sale-form.js        # New: Sale data entry form (Web Component)
│   └── ui/
│       └── add-toggle.js       # New: Sidebar toggle button (Web Component)
├── services/
│   ├── firebase.js             # Existing: Update for Firestore writes
│   ├── map.js                  # Existing: Update for Add Mode and marker handling
│   └── store.js                # Existing: Update for local state management
└── styles/
    └── tailwind.css            # Existing: Global styles

tests/
├── e2e/
│   └── add-pin.spec.js         # New: Playwright E2E test
└── unit/
    └── sale-form.test.js       # New: Vitest unit test
```

**Structure Decision**: The feature follows the existing `src/` structure, adding a new feature component (`sale-form.js`) and updating core services (`map.js`, `store.js`, `firebase.js`) to support the new workflow.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| None | N/A | N/A |
