# Research: Add Map Pin

This document outlines the technical decisions and patterns for implementing the Map Pin feature.

## Decision: Firebase Firestore Integration
**Rationale**: The project is migrating to Firebase. `src/services/firebase.js` already exports the Firestore instance (`db`).
**Pattern**:
- Use `collection(db, 'sales')` to reference the sales collection.
- Use `addDoc` for persisting new pins.
- Use `serverTimestamp()` for the `Timestamp` field.

## Decision: Leaflet "Add Mode" Implementation
**Rationale**: Leaflet provides native event listeners and marker draggability.
**Pattern**:
- **Cursor**: `this.#map.getContainer().style.cursor = 'crosshair'` to signify Add Mode.
- **Click Capture**: Use `this.#map.on('click', handler)` to capture coordinates.
- **Draggability**: Create the temporary marker with `{ draggable: true }`. Listen for `dragend` to update the form's coordinates.
- **State Management**: The `map.js` service will maintain a `isAddMode` flag.

## Decision: UI Component Architecture
**Rationale**: Project constitution mandates Native Web Components.
**Pattern**:
- **SaleForm (`sale-form.js`)**: Extends `LawnCzarComponent`. Uses a fixed-position overlay with a backdrop.
- **AddToggle (`add-toggle.js`)**: A simple button that communicates with `mapService` or a central store to toggle the mode.

## Decision: State Management
**Rationale**: Coordination is needed between the Sidebar (Toggle), the Map (Mode), and the Form (Data).
**Pattern**:
- Use `src/services/store.js` (if it supports events/observables) or a simple CustomEvent system on `window` to notify components of mode changes.

## Alternatives Considered
- **Leaflet.Draw plugin**: Rejected to minimize dependencies (Constitution IV). Native Leaflet events are sufficient for single pin placement.
- **Address lookup**: Deferred per Spec clarification (manual entry or Lat/Lng only for now).
