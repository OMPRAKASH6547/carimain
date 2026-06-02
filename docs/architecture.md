# CariMan Enterprise Architecture

## 1. Architectural Style

- Domain-driven microservices with clean architecture boundaries
- Event-driven communication for all non-immediate workflows
- CQRS-ready design (separate read optimization and write workflows)
- Stateless compute nodes with horizontal scaling

## 2. Service Boundaries

Each service owns its domain model and storage schema.

- Auth Service: JWT, refresh token rotation, OAuth, MFA, sessions, device history
- User Service: profile, KYC pointers, preferences
- Carpenter Service: provider onboarding, skills, availability, geofence
- Booking Service: booking lifecycle, assignment orchestration, status transitions
- Payment Service: payment intents, capture/refund, webhook validation, reconciliation
- Notification Service: push/SMS/email/WhatsApp fan-out and tracking
- Location Service: live coordinates, geospatial queries, ETA support
- Chat Service: Socket.IO messaging and delivery status
- Review Service: ratings, abuse checks, moderation workflow
- Admin Service: operational controls, disputes, fraud review
- Analytics Service: event ingestion and aggregated insights

## 3. Runtime Stack

- Orchestration: AWS EKS (or ECS Fargate)
- Ingress: NGINX Ingress Controller
- CDN: CloudFront
- Storage: S3
- Database: RDS PostgreSQL Multi-AZ + read replicas
- Cache: Redis Cluster
- Event Bus: Kafka (RabbitMQ optional for task queues)
- Search: Elasticsearch/OpenSearch
- Monitoring: Prometheus, Grafana, Loki, Sentry

## 4. Data & Scale Strategy

- Postgres partitioning for `bookings`, `location_history`, `notifications`, `events`
- Index policy: PK/FK, composite indexes on high-cardinality filters, partial indexes for soft deletes
- Soft delete standard: `deleted_at TIMESTAMP NULL` with filtered queries
- Connection pooling with PgBouncer
- Read replicas for read-heavy APIs
- Shard key readiness: `city_id` for booking/location heavy workloads

## 5. Caching Strategy (Redis)

- Session cache: auth tokens and active devices
- OTP cache: strict TTL + one-time consumption
- Nearby search cache: geohash/radius query snapshots
- Booking status cache: short TTL for realtime app refresh
- Profile cache: frequently accessed provider/user profiles
- Invalidation: event-driven + TTL fallback

## 6. Real-Time & Async Processing

- Socket.IO + Redis adapter for horizontal websocket scaling
- Core realtime channels:
  - `booking:{bookingId}`
  - `provider:{providerId}`
  - `user:{userId}`
- Kafka topics:
  - `notifications.send`
  - `payments.process`
  - `payments.webhook`
  - `analytics.events`
  - `reports.generate`
  - `kyc.verify`
- Mandatory async patterns:
  - idempotency key per command
  - exponential retry
  - dead-letter queue/topic
  - poison-message quarantine

## 7. Security Baseline

- Argon2id for password hashing
- AES-256 at rest (KMS-managed keys)
- TLS everywhere in transit
- Field-level encryption for PII columns
- API schema validation + input sanitization
- Global and per-actor rate limits
- OAuth (Google/Apple), MFA, brute-force lockout, device fingerprinting
- PCI-DSS aligned payment handling and webhook signature validation

## 8. Reliability & DR

- Multi-AZ database and service deployment
- PITR backups with periodic restore drill
- Rolling/canary deployment and rollback
- Circuit breaker, timeout, retry, and backpressure controls
- SLO dashboards with alerting for p95/p99, error rate, queue lag

## 9. Testing & Delivery Standards

- Unit, integration, API, E2E, load, and security tests
- Minimum 80% coverage target
- Contract testing across service boundaries
- CI gates: lint, test, security scan, image build, deploy, smoke checks

