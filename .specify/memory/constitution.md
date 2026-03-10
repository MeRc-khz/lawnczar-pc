<!--
Sync Impact Report
- Version change: [Initial] → 1.0.0
- List of modified principles: All placeholders replaced with concrete principles.
- Added sections: Clean Code, Simple UX, Responsive Design, Minimal Dependencies, Tech Stack & Architecture, Decentralized Hosting, Open Source.
- Templates requiring updates: 
    - ✅ .specify/templates/plan-template.md
    - ✅ .specify/templates/spec-template.md
    - ✅ .specify/templates/tasks-template.md
- Follow-up TODOs: None.
-->

# Lawn Czar Constitution

## Core Principles

### I. Clean Code
Code MUST be declarative, testable, and free of vague language. All requirements and implementation 
details must use "MUST" or "SHOULD" with explicit rationale. Logic should be encapsulated in 
clean abstractions, prioritizing readability and long-term maintainability over cleverness.

### II. Simple UX
The application MUST prioritize visual impact and usability. Interfaces should feel "alive," 
polished, and modern through consistent spacing, interactive feedback, and platform-appropriate 
design. User journeys should be intuitive and minimize friction.

### III. Responsive Design
All user interfaces MUST be fully responsive. The application must provide a seamless experience 
across all device types, including mobile, tablet, and desktop, utilizing flexible layouts and 
media queries.

### IV. Minimal Dependencies
Avoid unnecessary third-party libraries and frameworks. The project prioritizes platform-native 
primitives and Vanilla CSS for maximum flexibility and performance. External dependencies must 
be justified and verified for established usage within the project before adoption.

### V. Tech Stack & Architecture
The project MUST use plain HTML and JavaScript. Features MUST be implemented using Native Web 
Components for encapsulation and reusability. Services that interface with external APIs MUST 
be implemented as JavaScript Singletons to maintain state and consistency across the application.

### VI. Decentralized & Open Source
Lawn Czar is an open-source project designed for decentralization. The application MUST be 
compatible with hosting on an IPFS node. All asset paths MUST be relative, and the system 
must avoid reliance on centralized authority or proprietary lock-in.

### VII. Testing & Validation
No change is complete without verification. Every feature and bug fix MUST be accompanied by 
automated tests and empirical reproduction. Validation includes behavioral correctness, 
structural integrity, and adherence to stylistic standards.

## Technical Constraints

### Platform Requirements
- **Frontend**: Plain HTML, Vanilla CSS, Native Web Components.
- **Backend**: Transitioning to Node.js/Express; legacy PHP support where necessary.
- **Hosting**: IPFS-compatible (relative paths, decentralized architecture).
- **Communication**: JavaScript Singletons for API services.

## Development Workflow

### Research, Strategy, Execution
Every task follows the Research -> Strategy -> Execution lifecycle. 
- **Research**: Map codebase, validate assumptions, and reproduce issues.
- **Strategy**: Formulate a grounded plan and obtain alignment.
- **Execution**: Plan -> Act -> Validate iterative cycle for each sub-task.

## Governance

### Amendment Procedure
The Constitution is the foundational mandate for the project. Any amendments require a formal 
review, a version bump (Semantic Versioning), and a Sync Impact Report documenting the changes 
and their propagation across project templates.

**Version**: 1.0.0 | **Ratified**: 2026-03-10 | **Last Amended**: 2026-03-10
