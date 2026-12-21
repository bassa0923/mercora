# ADR-0001 — Adopt a modular monolith for Mercora

**Status** — Accepted  
**Date** — 2026-12-21

## Context

Mercora is an e-commerce application that will support
product catalog, pricing, inventory, orders, payments
and customer management.

Placing an order will require several of these domains
to coordinate while enforcing their business rules
and keeping data consistent.

A single developer will build and maintain the initial
release. We want to keep development and deployment
simple, limit infrastructure costs and make it clear
which part of the application owns each business rule.

Expected traffic is unknown. We have no current
requirement to deploy or scale individual domains
independently.

## Decision

We will build Mercora’s backend as one deployable
NestJS application. We will organize modules around
business responsibilities and expose a public
interface for each module.

Grouping related rules in one module gives them a
clear owner. Keeping the modules in one application
lets us build and test workflows such as order placement
without running a separate service for each domain.

## Consequences

- We can develop, test and release changes across
  modules together.
- Modules share a release cycle. If one module needs
  more capacity, we may have to scale the entire
  application.
- Modules run in the same process. We will need to
  enforce boundaries through code review and
  automated checks.
