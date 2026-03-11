# MapService Add-Mode Contract (Extension)

## Responsibility
Extends `MapService` to handle interactive pin placement.

## Interface
- **`toggleAddMode(enabled)`**:
  - `enabled` (Boolean): True to enter Add Mode, false to exit.
  - Action: Changes cursor, enables/disables map click listener.
  - Returns: `void`.
- **`setTemporaryMarker(latlng, options)`**:
  - `latlng` (Object): `{ lat, lng }`.
  - `options` (Object): `{ draggable: true, icon: ..., color: ... }`.
  - Action: Places or moves a single temporary marker.
  - Returns: `MarkerInstance`.
- **`removeTemporaryMarker()`**:
  - Action: Removes the temporary marker from the map.
  - Returns: `void`.

## Events
- **`map-click`**: Emitted when the user clicks the map in Add Mode.
  - Detail: `{ lat, lng }`.
- **`marker-drag-end`**: Emitted when the temporary marker is dropped.
  - Detail: `{ lat, lng }`.
