# MapService Contract (Singleton)

## Responsibility
Encapsulates all mapping and routing logic using Leaflet.

## Interface
- **`init(elementId, center, zoom)`**:
  - `elementId` (String): The ID of the HTML element for the map.
  - `center` (Array): [latitude, longitude].
  - `zoom` (Number): Initial zoom level.
  - Returns: `MapInstance`.
- **`addMarker(location)`**:
  - `location` (Object): A `SaleLocation` object.
  - Returns: `MarkerInstance`.
- **`clearMarkers()`**:
  - Returns: `void`.
- **`drawRoute(locations)`**:
  - `locations` (Array): Ordered list of `SaleLocation` objects.
  - Returns: `RouteInstance`.

## Implementation Details
- Uses Leaflet library.
- Manages map state (zoom, center, layers) in a private variable within the Singleton.
- Provides a high-level API for other components (like `SaleMap` Web Component) to interact with the map.
