# StoreService Contract (Singleton)

## Responsibility
Handles all data persistence and real-time synchronization with Firebase Firestore.

## Interface
- **`getLocations(callback)`**:
  - `callback` (Function): Executed with a list of `SaleLocation` objects whenever data changes.
  - Returns: `Unsubscribe` function.
- **`addLocation(location)`**:
  - `location` (Object): The `SaleLocation` object to add.
  - Returns: `Promise<ID>` or `Error`.
- **`updateLocation(id, updates)`**:
  - `id` (String): The document ID.
  - `updates` (Object): Partial `SaleLocation` object.
  - Returns: `Promise<void>` or `Error`.
- **`deleteLocation(id)`**:
  - `id` (String): The document ID.
  - Returns: `Promise<void>` or `Error`.
- **`getRoutes(callback)`**:
  - `callback` (Function): Executed with a list of `Route` objects whenever data changes.
  - Returns: `Unsubscribe` function.

## Implementation Details
- Uses Firebase Firestore SDK.
- Implements content-addressable ID generation for new records.
- Ensures all data operations are reactive via real-time listeners.
