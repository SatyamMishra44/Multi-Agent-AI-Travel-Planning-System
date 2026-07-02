# 🏛️ System Architecture

## Overview

The system is built on a **microservices architecture** with the following layers:

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React/Vite)                    │
└─────────────────────────────┬───────────────────────────────────┘
                              │ HTTP Requests
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API GATEWAY (Port 8080)                       │
│          Spring Cloud Gateway — Route + Auth Filter              │
└───────┬──────────┬──────────┬───────────────┬───────────────────┘
        │          │          │               │
        ▼          ▼          ▼               ▼
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────┐
│   AUTH   │ │  USER    │ │  TRIP    │ │      AI      │
│ SERVICE  │ │ SERVICE  │ │ SERVICE  │ │   SERVICE    │
│ :8081    │ │ :8082    │ │ :8083    │ │    :8084     │
└──────────┘ └──────────┘ └──────────┘ └──────┬───────┘
                                               │
                              ┌────────────────▼──────────────┐
                              │      AGENT ORCHESTRATOR        │
                              │  [Weather] [Safety] [Transport]│
                              │  [Food] [Hotel] [Tour] [Synth] │
                              └────────────────┬──────────────┘
                                               │
                              ┌────────────────▼──────────────┐
                              │         GEMINI FREE API        │
                              └───────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                     INFRASTRUCTURE LAYER                         │
│   PostgreSQL    │    Redis Cache    │    Kafka (Events)          │
│    (Data)       │  (AI Response $)  │  (Notifications/Analytics) │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                   SERVICE REGISTRY (Eureka :8761)               │
└─────────────────────────────────────────────────────────────────┘
```

---

## Service Port Map

| Service | Port | Database |
|---------|------|---------|
| API Gateway | 8080 | None |
| Auth Service | 8081 | PostgreSQL (auth_db) |
| User Service | 8082 | PostgreSQL (user_db) |
| Trip Service | 8083 | PostgreSQL (trip_db) |
| AI Service | 8084 | PostgreSQL (ai_db) + Redis |
| Notification Service | 8085 | PostgreSQL (notif_db) |
| Eureka Server | 8761 | None |
| Redis | 6379 | — |
| PostgreSQL | 5432 | — |
| Kafka | 9092 | — |
