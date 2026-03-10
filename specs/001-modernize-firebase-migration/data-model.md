# Data Model: Modernize Application and Migrate to Firebase

## Entities

### 1. SaleLocation
Represents a customer yard sale location.
- **Document ID**: Content hash (SHA-256) of address and date.
- **Fields**:
  - `address` (String): The physical address.
  - `coordinates` (GeoPoint): Latitude and longitude.
  - `date` (Timestamp): The scheduled date of the sale.
  - `items` (Array of Strings): List of items available for sale.
  - `status` (Enum: `active`, `completed`, `cancelled`): Current state of the sale.
  - `createdBy` (String): UID of the user who created the record.
  - `lastUpdated` (Timestamp): Server timestamp of the last modification.
- **Validation**:
  - `address` MUST NOT be empty.
  - `coordinates` MUST be valid latitude (-90 to 90) and longitude (-180 to 180).

### 2. User
Represents an authenticated user within the system.
- **Document ID**: Firebase Auth UID.
- **Fields**:
  - `email` (String): The user's email address.
  - `role` (Enum: `admin`, `field_agent`): User's permission level.
  - `displayName` (String): User's profile name.
  - `createdAt` (Timestamp): Account creation time.
- **Validation**:
  - `email` MUST be a valid email format.

### 3. Route
A curated collection of yard sale locations for a specific trip.
- **Document ID**: Content hash of name and ordered location IDs.
- **Fields**:
  - `name` (String): Name of the route (e.g., "Saturday Morning Run").
  - `locationIds` (Array of Strings): Ordered list of `SaleLocation` IDs.
  - `assignedTo` (String): UID of the user responsible for the route.
  - `isActive` (Boolean): Current status of the route.
- **Relationships**:
  - One-to-Many: A `Route` contains many `SaleLocation` IDs.

## Data Lifecycle & Transitions
- **Creation**: `SaleLocation` is created by an admin or user.
- **Update**: Location status can be updated in real-time.
- **Archival**: Completed sales are moved to an archive collection after 30 days (managed by Firestore TTL or a Cloud Function).

## IPFS Compatibility Note
- All entity IDs are derived from content where possible.
- All relationships use these content-addressable IDs to facilitate deterministic mapping in a decentralized environment.
