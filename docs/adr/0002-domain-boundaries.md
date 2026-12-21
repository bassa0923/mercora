# ADR-0002 — Define domain boundaries and data ownership

**Status** — Accepted
**Date** — 2026-12-21

## Context

Mercora will support several business capabilities that
operate on related information but have different
responsibilities and business rules.

For example, product information is relevant to catalog
management, inventory management and order processing.
Each capability requires its own representation of
that information.

Clear ownership of business rules and data will help
limit coupling between modules and make changes easier
to manage as the application evolves.

## Decision

We will apply strategic Domain-Driven Design principles
to establish bounded contexts around Mercora's business
capabilities.

The initial bounded contexts will be represented by
NestJS modules with the following responsibilities.

| Module    | Responsibility                         |
| --------- | -------------------------------------- |
| Identity  | Authentication and identity management |
| Customers | Customer profiles and addresses        |
| Catalog   | Product information and classification |
| Pricing   | Prices and pricing rules               |
| Inventory | Stock availability and reservations    |
| Orders    | Order creation, history and lifecycle  |
| Payments  | Payment processing and payment status  |

Each module will own its business rules and data.

Modules will communicate through explicitly defined
public interfaces. They must not directly access
another module's internal repositories or modify
its data.

Each bounded context may define its own representation
of business concepts according to its responsibilities.

## Consequences

- Business rules and data have clearly defined owners.
- Modules can evolve with fewer dependencies on
  unrelated implementation details.
- Related information may be represented differently
  across bounded contexts.
- Workflows involving multiple modules require
  explicit coordination.
- Maintaining module boundaries requires consistent
  implementation and code review.
