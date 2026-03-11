# Quickstart: Add Map Pin

This document provides steps for local development and verification of the Map Pin feature.

## Prerequisites
- **Firebase Project**: Ensure you have access to a Firestore collection named `sales`.
- **Environment Variables**: Configure `VITE_FIREBASE_*` variables in `.env`.
- **Operator Role**: Ensure you are logged in as an "Operator" to see the "Add" toggle.

## Implementation Steps
1. **Sidebar Toggle**: Create the `<add-toggle>` component and add it to the sidebar.
2. **MapService Expansion**: Implement `toggleAddMode` and `setTemporaryMarker` in `src/services/map.js`.
3. **Form Overlay**: Create the `<sale-form>` component using `src/components/features/sale-form.js`.
4. **Data Persistence**: Update the Firestore service to handle `SaleLocation` creation.

## Local Verification
1. **Start Dev Server**: `npm run dev`.
2. **Login**: Authenticate with an operator account.
3. **Enter Add Mode**: Click the '+' (Add) button in the sidebar.
4. **Place Pin**: Click on the map; ensure a draggable marker appears and the form overlay opens.
5. **Adjust Pin**: Drag the marker; verify coordinates in the form update (optional).
6. **Save**: Fill in the title, description, icon, and color; click "Save".
7. **Confirm**: Verify the pin appears on the map and persists after refresh.

## Running Tests
- **Unit Tests**: `npx vitest tests/unit/sale-form.test.js`.
- **E2E Tests**: `npx playwright test tests/e2e/add-pin.spec.js`.
