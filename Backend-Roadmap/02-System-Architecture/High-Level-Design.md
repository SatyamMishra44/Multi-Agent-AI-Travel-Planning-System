# 🏗️ High-Level System Design

---

## System Overview Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           CLIENT LAYER                                   │
│                    React Frontend (Vite, Port 5173)                      │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ HTTPS
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                         GATEWAY LAYER                                    │
│                   API Gateway — Port 8080                                │
│                                                                          │
│  ┌──────────────────┐  ┌───────────────────┐  ┌───────────────────────┐│
│  │  JWT Auth Filter │  │  Rate Limiter      │  │   Request Logger      ││
│  │  (Global Filter) │  │  (Redis-backed)    │  │   (Correlation ID)    ││
│  └──────────────────┘  └───────────────────┘  └───────────────────────┘│
│                                                                          │
│  Routes: /auth/** → 8081 | /users/** → 8082 | /trips/** → 8083          │
│           /ai/**   → 8084 | /notify/** → 8085                           │
└───────┬────────────┬────────────┬────────────┬─────────────────────────┘
        │            │            │            │
        ▼            ▼            ▼            ▼
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────────┐
│   AUTH   │  │   USER   │  │   TRIP   │  │    AI    │  │ NOTIFICATION │
│ SERVICE  │  │ SERVICE  │  │ SERVICE  │  │ SERVICE  │  │   SERVICE    │
│  :8081   │  │  :8082   │  │  :8083   │  │  :8084   │  │    :8085     │
│          │  │          │  │          │  │          │  │              │
│ Register │  │ Profiles │  │  Trips   │  │ Agents   │  │  Email       │
│ Login    │  │ Prefs    │  │ Itinrary │  │ Orchestr.│  │  Push Notif  │
│ JWT      │  │ History  │  │ Budget   │  │ Gemini   │  │  In-App      │
└────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘  └──────┬───────┘
     │              │              │              │               │
     ▼              ▼              ▼              ▼               │
┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────────┐         │
│ auth_db │  │ user_db │  │ trip_db │  │ ai_db+Redis │         │
│ PostgreS│  │ PostgreS│  │ PostgreS│  │             │         │
└─────────┘  └─────────┘  └─────────┘  └─────────────┘         │
                                                                 │
                    ┌────────────────────────────────────────────┘
                    │
                    ▼
            ┌───────────────┐
            │  notif_db     │
            │  PostgreSQL   │
            └───────────────┘

═══════════════════════════════════════════════════════════
              INFRASTRUCTURE / EVENT LAYER
═══════════════════════════════════════════════════════════

┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│  Netflix Eureka  │   │  Apache Kafka     │   │  Redis Cache     │
│  Discovery :8761 │   │  Broker :9092     │   │  :6379           │
└──────────────────┘   └──────────────────┘   └──────────────────┘

┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
│  Prometheus      │   │  Grafana         │   │  Config Server   │
│  :9090           │   │  :3000           │   │  :8888           │
└──────────────────┘   └──────────────────┘   └──────────────────┘
```

---

## Request Flow: Generate Travel Plan

```
1. User → POST /api/v1/trips (Frontend → API Gateway)
2. Gateway → Validates JWT → Forwards to Trip Service
3. Trip Service → Creates Trip record in trip_db
4. Trip Service → POST /api/v1/ai/generate (via Feign → AI Service)
5. AI Service → Checks Redis cache (same preferences?)
6. If cache miss:
   AI Service → [Parallel] calls Gemini for each agent:
     ├── Weather Agent (Gemini call 1)
     ├── Safety Agent (Gemini call 2)
     ├── Transport Agent (Gemini call 3)
     ├── Tour Guide Agent (Gemini call 4)
     ├── Food Agent (Gemini call 5)
     └── Hotel Agent (Gemini call 6)
   AI Service → Synthesizer Agent combines all outputs (Gemini call 7)
   AI Service → Stores result in Redis (24h TTL)
7. AI Service → Returns TravelPlanResponse to Trip Service
8. Trip Service → Saves itinerary in trip_db
9. Trip Service → Publishes PlanGeneratedEvent to Kafka
10. Notification Service → Consumes event → Sends email
11. Trip Service → Returns trip ID to API Gateway
12. API Gateway → Returns trip ID to Frontend
13. Frontend → GET /api/v1/trips/{tripId} → Displays full plan
```

---

## Service Communication Map

| From | To | Method | When |
|------|-----|--------|------|
| Frontend | API Gateway | REST (HTTP) | Every user interaction |
| API Gateway | Any Service | REST (HTTP) | After JWT validation |
| Trip Service | AI Service | OpenFeign | Plan generation |
| Trip Service | User Service | OpenFeign | Validate user exists |
| Auth Service | ← | Kafka Event | Publishes UserRegisteredEvent |
| User Service | ← | Kafka Consumer | Creates user profile |
| AI Service | ← | Kafka Event | Publishes PlanGeneratedEvent |
| Notification Service | ← | Kafka Consumer | Sends email notifications |
| Any Service | Eureka | REST | Service registration, discovery |
| Any Service | Config Server | REST | Config fetch on startup |
| Gateway | Redis | Redis Protocol | Rate limiting, JWT blacklist |
| AI Service | Redis | Redis Protocol | Response caching |

---

## Non-Functional Architecture

### Resilience
- Circuit breakers on all Feign clients
- Kafka dead letter queues for failed events
- Redis fallback when AI cache misses
- Retry with exponential backoff on Gemini calls

### Scalability
- Each service scales independently
- Stateless design (JWT, no sessions)
- Redis and Kafka are horizontally scalable
- Database per service (no shared DB bottleneck)

### Security Zones
```
Public Zone:    /api/v1/auth/** (no JWT required)
Protected Zone: All other APIs (JWT required)
Admin Zone:     /api/v1/admin/** (ADMIN role required)
Internal Zone:  Service-to-service calls (JWT propagated)
```
