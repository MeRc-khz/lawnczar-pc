# Implementation Research: Modernize Application and Migrate to Firebase

## Overview
This research aims to resolve the technical unknowns identified during the initial implementation planning for the Lawn Czar modernization project.

## Key Findings

### 1. Testing Strategy for Native Web Components & ESM
- **Decision**: Adopt **Vitest** for unit and service-level testing, and **Playwright** for end-to-end (E2E) validation.
- **Rationale**: Vitest provides a fast, modern testing runner that natively supports ESM and is compatible with browser-like environments through `jsdom` or `happy-dom`. Playwright ensures that complex interactions (Map markers, real-time sync) are verified across multiple browsers.
- **Alternatives Considered**: Jest (discarded due to complex ESM configuration), Cypress (discarded in favor of Playwright's better multi-tab and headless support).

### 2. Tailwind CSS v4 in Native Web Components
- **Decision**: Use **Constructable Stylesheets** and `@tailwind` directives within components while maintaining a global "base" stylesheet for layout and typography.
- **Rationale**: Tailwind v4 is highly performant and can be integrated into Web Components by injecting processed CSS into the `shadowRoot`. This provides true encapsulation while keeping the design consistent with Tailwind's utility classes.
- **Alternatives Considered**: Light DOM only (discarded to ensure component encapsulation as per Constitution), Inline styles (discarded as unmaintainable).

### 3. Firestore to IPFS-Compatible Data Modeling
- **Decision**: Implement a **Content-Addressable Mapping** using deterministic hashing (SHA-256) for data entities. Store these hashes as document IDs in Firestore where possible.
- **Rationale**: This ensures that the data structure is inherently portable to IPFS in the future. By basing IDs on content hashes, we ensure data integrity and facilitate decentralized synchronization.
- **Alternatives Considered**: Incremental numeric IDs (discarded, centralized), UUIDs (discarded, not content-addressable).

### 4. Legacy MySQL Migration Patterns
- **Decision**: Utilize the **`firebase-admin`** SDK and a Node.js `mysql2` stream to batch-migrate records.
- **Rationale**: Streaming prevents memory overflow for large datasets. Batching (500 writes per batch) is the most efficient way to interact with Firestore during migration.
- **Alternatives Considered**: Manual CSV export/import (discarded, prone to error), Individual `setDoc` calls (discarded, too slow).

## Next Steps
- Define specific data schemas in `data-model.md`.
- Establish API Singleton contracts in `contracts/`.
- Proceed with Phase 1 design.
