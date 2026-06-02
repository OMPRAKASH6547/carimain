# Service Implementation Standards

## Reference implementations

- `auth-service` — JWT login/refresh, Argon2, OTP cache store, auth middleware
- `booking-service` — create/get booking, Kafka event publish (`booking.requested`)

## Shared package

Use `@cariman/shared` for logger, errors, validation, HTTP app bootstrap, cache, and Kafka publisher stubs.

Every service should follow the same internal layering:

- `src/domain`: entities, value objects, domain services
- `src/application`: use-cases and orchestrators
- `src/infrastructure`: DB, cache, queue, third-party adapters
- `src/interfaces`: REST/gRPC/websocket handlers

## Non-negotiable standards

- Clean Architecture and SOLID
- Input validation at API boundary
- Repository pattern for data access
- Idempotent command handlers for distributed workflows
- Outbox pattern for reliable event publishing
- Structured logs with correlation IDs
- Unit + integration tests with CI enforcement

## Event naming guideline

- Use domain-scoped names: `<domain>.<entity>.<action>`
- Example: `booking.requested`, `booking.assigned`, `payment.captured`

