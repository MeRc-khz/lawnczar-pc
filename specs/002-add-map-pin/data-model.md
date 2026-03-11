# Data Model: Add Map Pin

This document defines the data structures for the Map Pin feature.

## Entities

### 1. SaleLocation (Extended)
Represents a geographic point and metadata for a yard sale.
- **Collection**: `sales`
- **Fields**:
  - `id` (String): Document ID (Firestore-generated or hash-based).
  - `coordinates` (GeoPoint): Leaflet-captured `lat` and `lng`.
  - `title` (String): User-provided name for the sale (Required).
  - `description` (String): Additional details (Optional).
  - `icon` (String): Selected icon identifier from preset list (Required).
  - `color` (String): Selected color hex or identifier from preset list (Required).
  - `createdAt` (Timestamp): Server timestamp of creation.
  - `createdBy` (String): UID of the authenticated operator.
  - `status` (String): Default to `active`.

- **Validation**:
  - `title` MUST NOT be empty.
  - `icon` and `color` MUST be selected from the predefined sets.
  - `coordinates` MUST be valid geographic points.

## Relationships
- **SaleLocation** belongs to a **User** (via `createdBy`).
- **SaleLocation** may be part of a **Route** (see 001-modernize-firebase-migration).

## State Transitions
- **Draft**: Temporary marker on the map (not persisted).
- **Active**: Saved to Firestore and visible to all authenticated users.
- **Cancelled/Deleted**: Removed from Firestore or marked as `inactive`.
