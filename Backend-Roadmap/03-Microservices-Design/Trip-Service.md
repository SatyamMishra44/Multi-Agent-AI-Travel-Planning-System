# Trip Service — Complete Specification

## Responsibility
Owns the core travel planning domain. Manages trips from creation through plan generation to storage. Coordinates with the AI Service for itinerary generation.

## Port
`8083`

## Database
`trip_db` — PostgreSQL

## What It Owns
- Trips (metadata, status, preferences)
- Trip preferences (destination, dates, budget, travelers, interests)
- Itineraries (day-by-day plans)
- Agent outputs (raw data from each AI agent)
- Budget calculations

---

## Entities

### Trip
```
id              BIGSERIAL PRIMARY KEY
user_id         BIGINT       NOT NULL    ← Reference to auth user (no FK, different DB)
title           VARCHAR(255)
status          VARCHAR(50)  NOT NULL    ← DRAFT | GENERATING | READY | FAILED
created_at      TIMESTAMP    NOT NULL
updated_at      TIMESTAMP    NOT NULL
```

**Status Flow:**
```
DRAFT → GENERATING → READY
                  → FAILED
```

### TripPreference
```
id                  BIGSERIAL PRIMARY KEY
trip_id             BIGINT       NOT NULL FK → trips
destination         VARCHAR(255) NOT NULL
start_date          DATE         NOT NULL
end_date            DATE         NOT NULL
budget              DECIMAL(12,2) NOT NULL
num_travelers       INTEGER      NOT NULL DEFAULT 1
transport_mode      VARCHAR(50)             ← FLIGHT, TRAIN, BUS, CAR
accommodation_type  VARCHAR(50)             ← HOTEL, HOSTEL, HOMESTAY, CAMPING
food_preference     VARCHAR(100)            ← VEG, NON_VEG, VEGAN
interests           TEXT[]                  ← JSON array: [ADVENTURE, CULTURE, RELIGIOUS]
created_at          TIMESTAMP    NOT NULL
```

### Itinerary
```
id                  BIGSERIAL PRIMARY KEY
trip_id             BIGINT       NOT NULL FK → trips
total_cost_estimate DECIMAL(12,2)
currency            VARCHAR(10)  DEFAULT 'INR'
generated_at        TIMESTAMP    NOT NULL
```

### ItineraryDay
```
id              BIGSERIAL PRIMARY KEY
itinerary_id    BIGINT       NOT NULL FK → itineraries
day_number      INTEGER      NOT NULL
date            DATE         NOT NULL
morning_plan    TEXT
afternoon_plan  TEXT
evening_plan    TEXT
accommodation   JSONB
meals           JSONB
transport       JSONB
estimated_cost  DECIMAL(10,2)
```

### AgentOutput
```
id              BIGSERIAL PRIMARY KEY
trip_id         BIGINT       NOT NULL FK → trips
agent_type      VARCHAR(50)  NOT NULL    ← WEATHER, SAFETY, TRANSPORT, TOUR, FOOD, HOTEL, SYNTHESIZER
output_json     JSONB        NOT NULL
generated_at    TIMESTAMP    NOT NULL
```

---

## Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/v1/trips` | JWT | Create new trip |
| GET | `/api/v1/trips/my` | JWT | Get current user's trips |
| GET | `/api/v1/trips/{id}` | JWT | Get trip details |
| PUT | `/api/v1/trips/{id}/preferences` | JWT | Update trip preferences |
| POST | `/api/v1/trips/{id}/generate` | JWT | Trigger AI plan generation |
| POST | `/api/v1/trips/{id}/regenerate` | JWT | Regenerate plan |
| GET | `/api/v1/trips/{id}/itinerary` | JWT | Get day-wise itinerary |
| GET | `/api/v1/trips/{id}/agents` | JWT | Get all agent outputs |
| GET | `/api/v1/trips/{id}/budget` | JWT | Get budget breakdown |
| DELETE | `/api/v1/trips/{id}` | JWT | Delete (soft delete) a trip |

---

## Events Published

| Event | Topic | When |
|-------|-------|------|
| `TripCreatedEvent` | `trip-created` | After trip is created |
| `PlanReadyEvent` | `plan-ready` | After plan is generated |

## Events Consumed
None (uses Feign to call AI Service synchronously).

---

## Feign Clients Used

| Client | Service | Purpose |
|--------|---------|---------|
| `AiServiceClient` | ai-service | Trigger plan generation |
| `UserServiceClient` | user-service | Validate user, get preferences |

---

## Business Rules

1. A user can have up to 50 active trips.
2. Plan generation is idempotent — if status is READY, return existing plan.
3. Regeneration invalidates the Redis cache for this trip's preferences.
4. `num_travelers` must be between 1 and 20.
5. `start_date` must be at least 3 days in the future.
6. `budget` minimum is ₹5,000 per traveler.
