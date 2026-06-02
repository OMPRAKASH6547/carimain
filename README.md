# CariMan Enterprise Platform Blueprint

This repository is a production-oriented starter blueprint for building CariMan at enterprise scale.

## Included

- `@cariman/shared` package (logger, errors, validation, cache, kafka, HTTP bootstrap)
- Clean Architecture in `auth-service` and `booking-service` (domain/application/infrastructure/interfaces)
- Microservices-friendly monorepo skeleton for core domains
- Cloud-native infrastructure baseline (Kubernetes + Docker)
- Event-driven architecture references (Kafka/RabbitMQ ready)
- Observability starter config (Prometheus)
- CI/CD baseline with GitHub Actions
- Security, reliability, and scale design guidance

## Services

- `services/auth-service`
- `services/user-service`
- `services/carpenter-service`
- `services/booking-service`
- `services/payment-service`
- `services/notification-service`
- `services/location-service`
- `services/chat-service`
- `services/review-service`
- `services/admin-service`
- `services/analytics-service`

## Core Infrastructure

- Kubernetes manifests: `infrastructure/k8s`
- Shared Docker patterns: `infrastructure/docker`
- Monitoring setup: `infrastructure/observability`
- Architecture documentation: `docs/architecture.md`

## Local Development

1. Install dependencies:
   - `npm install`
2. Build all services:
   - `npm run build`
3. Start all services in watch mode:
   - `npm run dev`
4. Start local infrastructure:
   - `docker compose -f docker-compose.infra.yml up -d`
5. Try APIs:
   - See `docs/api-examples.md`

### Default service ports

- auth: `3001`
- user: `3002`
- carpenter: `3003`
- booking: `3004`
- payment: `3005`
- notification: `3006`
- location: `3007`
- chat: `3008`
- review: `3009`
- admin: `3010`
- analytics: `3011`

## Production Targets

- 10M+ users, 100K+ concurrent users, 50K+ simultaneous bookings
- 100K+ websocket connections
- 99.99% uptime target with Multi-AZ and failover

