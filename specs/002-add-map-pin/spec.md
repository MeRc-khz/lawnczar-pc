# Feature Specification: Add Map Pin

**Feature Branch**: `002-add-map-pin`  
**Created**: 2026-03-10  
**Status**: Draft  
**Input**: User description: "add a pin - when a user click add in the sidebar the app should go into add mode allowing the user to drop a marker on the map the user should then be ask to add a title and description via and form component overlay"

## Clarifications
### Session 2026-03-10
- Q: Should the "Add" button and pin placement capability be restricted to logged-in users only? → A: Authenticated users only (Operator role).
- Q: When should the new pin be persisted to the database? → A: Delayed: Only save to the database after the user clicks "Save" in the form overlay.
- Q: Which backend storage should be used for the new pins? → A: Firebase Firestore.
- Q: Should the app perform reverse geocoding for dropped pins? → A: No, capture Latitude and Longitude only.
- Q: Should pins have customizable visuals during creation? → A: Yes, users MUST be able to choose both an icon and a color from a preset list.
- Q: How to handle concurrent additions at the same location? → A: Allow both; collisions are rare and Firestore handles simultaneous writes.
- Q: Should the pin be draggable before saving? → A: Yes, allow fine-tuning of the location after the initial drop but before the form is saved.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Drop a Pin with Details (Priority: P1)

As an **authenticated operator**, I want to click an 'Add' button and then click a location on the map to record a new estate sale with its title and description.

**Why this priority**: Core functionality for the application's data entry.

**Independent Test**: Authenticated user clicks 'Add', map shows 'Add Mode', user clicks map, form appears, user enters 'Sale A' and 'Big sale', clicks save, and the pin appears on the map.

**Acceptance Scenarios**:

1. **Given** the user is authenticated and the application is open, **When** the user clicks the 'Add' button in the navigation sidebar, **Then** the application enters 'Add Mode' with visual feedback (e.g., cursor change).
2. **Given** the app is in 'Add Mode', **When** the user clicks a specific location on the map, **Then** a marker is temporarily placed and a form overlay appears.
3. **Given** the form overlay is visible, **When** the user enters a title and description and clicks 'Save', **Then** the pin is permanently saved to the database and displayed on the map, and the form closes.

---

### User Story 2 - Cancel Pin Placement (Priority: P2)

As an **authenticated operator**, I want to be able to exit 'Add Mode' or cancel the form if I clicked the button by mistake.

**Why this priority**: Essential for user experience to prevent accidental data entry or getting stuck in a mode.

**Independent Test**: User enters 'Add Mode', then clicks a 'Cancel' button or presses 'Escape', and the app returns to normal navigation mode.

**Acceptance Scenarios**:

1. **Given** the app is in 'Add Mode', **When** the user clicks a 'Cancel' button (or presses Escape), **Then** the app exits 'Add Mode' and no marker is placed and no data is saved.
2. **Given** the form overlay is visible, **When** the user clicks 'Cancel' in the form, **Then** the form closes, the temporary marker is removed, and no data is saved.

---

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide clear visual feedback when entering 'Add Mode' (e.g., the 'Add' button highlights, and the map cursor changes to a crosshair or pin icon).
- **FR-002**: The 'Add' button in the sidebar MUST toggle the 'Add Mode' state and MUST only be accessible to authenticated users.
- **FR-003**: In 'Add Mode', the first click on the map MUST capture the coordinates (Latitude and Longitude) and trigger the data entry form.
- **FR-004**: The data entry form MUST be presented as an overlay (modal) that dims the background.
- **FR-005**: The form MUST include fields for 'Title' (Required), 'Description' (Optional), 'Icon' (Required, preset selection), and 'Color' (Required, preset selection).
- **FR-006**: Saving the form MUST persist the new location to Firebase Firestore only after a successful form submission.
- **FR-007**: System MUST automatically exit 'Add Mode' after a pin is successfully saved or canceled.
- **FR-008**: UI components MUST be implemented as Native Web Components (extending `LawnCzarComponent`).
- **FR-009**: While the data entry form is open, the temporary marker MUST be draggable on the map to allow precise coordinate adjustment.

### Key Entities *(include if feature involves data)*

- **Sale Location**: Represents the geographic point and metadata for a sale.
  - Attributes: ID, Latitude, Longitude, Title, Description, Icon, Color, Timestamp (Address is explicitly out of scope for this iteration).

## Edge Cases & Error Handling

- **EC-001**: Concurrent additions at the same or near-identical coordinates are permitted; the system will display all saved pins.
- **EC-002**: If the Firestore connection is lost during save, the system SHOULD retry once and then notify the user with an error message.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can complete the process from clicking 'Add' to saving a new pin in under 15 seconds.
- **SC-002**: 100% of saved pins are immediately visible on the map without a manual refresh.
- **SC-003**: The 'Add Mode' visual state is distinguishable by 100% of users during testing.
- **SC-004**: Form validation prevents submission of pins without a title 100% of the time.
