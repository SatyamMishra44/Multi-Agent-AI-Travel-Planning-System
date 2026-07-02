# 📊 Database Schema Overview

---

## Database-per-Service Summary

| Service | Database | Tables |
|---------|---------|--------|
| auth-service | auth_db | app_users, refresh_tokens |
| user-service | user_db | user_profiles, user_preferences |
| trip-service | trip_db | trips, trip_preferences, itineraries, itinerary_days, agent_outputs |
| ai-service | ai_db | ai_requests, agent_executions |
| notification-service | notif_db | notifications, notification_templates |

---

## Cross-Service ID References

Since each service has its own database, **JPA relationships across services are impossible**. Instead, services reference each other by raw ID:

```
auth_db.app_users.id = 42
                        │
                        ├── user_db.user_profiles.auth_user_id = 42
                        ├── trip_db.trips.user_id = 42
                        └── notif_db.notifications.user_id = 42
```

These are **application-level references**, not database foreign keys. The application code handles consistency.

---

## auth_db Schema

```sql
CREATE TABLE app_users (
    id          BIGSERIAL PRIMARY KEY,
    email       VARCHAR(255) NOT NULL UNIQUE,
    password    VARCHAR(255) NOT NULL,
    role        VARCHAR(50)  NOT NULL DEFAULT 'USER',
    active      BOOLEAN      NOT NULL DEFAULT true,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE refresh_tokens (
    id          BIGSERIAL PRIMARY KEY,
    token       TEXT         NOT NULL UNIQUE,
    user_id     BIGINT       NOT NULL REFERENCES app_users(id),
    expires_at  TIMESTAMP    NOT NULL,
    revoked     BOOLEAN      NOT NULL DEFAULT false,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_app_users_email ON app_users(email);
CREATE INDEX idx_refresh_tokens_token ON refresh_tokens(token);
CREATE INDEX idx_refresh_tokens_user_id ON refresh_tokens(user_id);
```

---

## user_db Schema

```sql
CREATE TABLE user_profiles (
    id              BIGSERIAL PRIMARY KEY,
    auth_user_id    BIGINT       NOT NULL UNIQUE,  -- References auth_db user
    name            VARCHAR(100) NOT NULL,
    phone           VARCHAR(15),
    avatar_url      TEXT,
    created_at      TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE user_preferences (
    id                  BIGSERIAL PRIMARY KEY,
    user_id             BIGINT       NOT NULL UNIQUE REFERENCES user_profiles(id),
    default_budget      DECIMAL(12,2),
    preferred_transport VARCHAR(50),         -- FLIGHT, TRAIN, BUS, CAR
    food_preference     VARCHAR(50),         -- VEG, NON_VEG, VEGAN
    interests           TEXT[],              -- Array: ['ADVENTURE', 'CULTURE']
    default_travelers   INTEGER  DEFAULT 1,
    currency            VARCHAR(10) DEFAULT 'INR',
    updated_at          TIMESTAMP    NOT NULL DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_user_profiles_auth_user_id ON user_profiles(auth_user_id);
```

---

## trip_db Schema

```sql
CREATE TABLE trips (
    id          BIGSERIAL PRIMARY KEY,
    user_id     BIGINT       NOT NULL,  -- No FK (different DB)
    title       VARCHAR(255),
    status      VARCHAR(50)  NOT NULL DEFAULT 'DRAFT',
    deleted     BOOLEAN      NOT NULL DEFAULT false,
    created_at  TIMESTAMP    NOT NULL DEFAULT NOW(),
    updated_at  TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE trip_preferences (
    id                  BIGSERIAL PRIMARY KEY,
    trip_id             BIGINT       NOT NULL UNIQUE REFERENCES trips(id),
    destination         VARCHAR(255) NOT NULL,
    start_date          DATE         NOT NULL,
    end_date            DATE         NOT NULL,
    budget              DECIMAL(12,2) NOT NULL,
    num_travelers       INTEGER      NOT NULL DEFAULT 1,
    transport_mode      VARCHAR(50),
    accommodation_type  VARCHAR(50),
    food_preference     VARCHAR(50),
    interests           TEXT[],
    created_at          TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE itineraries (
    id                  BIGSERIAL PRIMARY KEY,
    trip_id             BIGINT       NOT NULL UNIQUE REFERENCES trips(id),
    total_cost_estimate DECIMAL(12,2),
    currency            VARCHAR(10)  DEFAULT 'INR',
    summary             TEXT,
    generated_at        TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE itinerary_days (
    id              BIGSERIAL PRIMARY KEY,
    itinerary_id    BIGINT       NOT NULL REFERENCES itineraries(id),
    day_number      INTEGER      NOT NULL,
    date            DATE         NOT NULL,
    morning_plan    TEXT,
    afternoon_plan  TEXT,
    evening_plan    TEXT,
    accommodation   JSONB,
    meals           JSONB,
    transport       JSONB,
    estimated_cost  DECIMAL(10,2),
    UNIQUE(itinerary_id, day_number)
);

CREATE TABLE agent_outputs (
    id              BIGSERIAL PRIMARY KEY,
    trip_id         BIGINT       NOT NULL REFERENCES trips(id),
    agent_type      VARCHAR(50)  NOT NULL,
    output_json     JSONB        NOT NULL,
    generated_at    TIMESTAMP    NOT NULL DEFAULT NOW(),
    UNIQUE(trip_id, agent_type)
);

-- Indexes
CREATE INDEX idx_trips_user_id ON trips(user_id);
CREATE INDEX idx_trips_status ON trips(status);
CREATE INDEX idx_trips_created_at ON trips(created_at DESC);
CREATE INDEX idx_itinerary_days_itinerary_id ON itinerary_days(itinerary_id);
CREATE INDEX idx_agent_outputs_trip_id ON agent_outputs(trip_id);
```

---

## Indexing Strategy Summary

| Index | Reason |
|-------|--------|
| `app_users(email)` | Login query: `WHERE email = ?` |
| `refresh_tokens(token)` | Token validation on every refresh |
| `trips(user_id)` | List user's trips: `WHERE user_id = ?` |
| `trips(status)` | Admin dashboard: `WHERE status = 'GENERATING'` |
| `trips(created_at DESC)` | Recent trips first |
| `itinerary_days(itinerary_id)` | Get all days for an itinerary |

---

## Design Decisions

### Why JSONB for `agent_outputs.output_json`?
Each agent returns a different structure (WeatherReport vs HotelList). Instead of creating 7 separate tables, JSONB allows flexible storage while still being queryable.

### Why `TEXT[]` for interests?
PostgreSQL native array type. Simple and efficient for a small list of strings. Alternative: a separate `trip_interests` table (overkill for this scale).

### Why no FK from `trips.user_id` to any users table?
Different databases cannot have PostgreSQL foreign keys. Consistency is maintained at the application level. If a user is deleted, a scheduled job cleans up their trips.
