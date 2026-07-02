# Phase 6 — Microservice Separation

> **Duration:** 3–5 days  
> **Difficulty:** Advanced  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 5 Complete ✅

---

## Objective

Split the monolithic auth-service into properly separated microservices. Understand domain-driven design (DDD) boundaries. Create the Trip Service and User Service as standalone Spring Boot applications, each with their own database and responsibility.

---

## Concepts to Learn

1. **What is a Monolith vs Microservices?** Tradeoffs of each.
2. **What is Domain-Driven Design (DDD)?** Bounded contexts.
3. **What is the Single Responsibility Principle at the service level?**
4. **What is database-per-service pattern?** Why each service owns its data.
5. **What is loose coupling?** Why services should not share databases.
6. **What is high cohesion?** Related things should stay together.
7. **What are the challenges of microservices?** Distributed transactions, network latency, debugging.
8. **What is a Maven multi-module project?** Organizing multiple services in one repo.
9. **What is service-to-service communication?** Synchronous vs asynchronous.

---

## Why This Matters

Microservices are used by Amazon (1000+ services), Netflix (700+ services), Uber, Google. They enable:
- **Independent deployment** — deploy Auth without touching Trip Service
- **Independent scaling** — scale AI Service 10x without scaling Auth
- **Team autonomy** — different teams own different services
- **Technology flexibility** — could use Go for one service, Java for another

**When NOT to use microservices:** Small teams, early-stage projects. Start monolith, extract services when you understand the domain. But you're building this to learn, so we'll build it right from the start.

---

## Microservices to Create

| Service | Port | Database | Responsibility |
|---------|------|---------|----------------|
| `auth-service` | 8081 | auth_db | JWT auth, registration, login |
| `user-service` | 8082 | user_db | User profiles, preferences |
| `trip-service` | 8083 | trip_db | Trips, itineraries, preferences |
| `ai-service` | 8084 | ai_db | Agent orchestration, Gemini API |
| `notification-service` | 8085 | notif_db | Emails, push notifications |

---

## Implementation Tasks

### Task 6.1 — Create Maven Parent POM
Create `travel-planner-backend/pom.xml` (parent project):
```xml
<groupId>com.travelplanner</groupId>
<artifactId>travel-planner-backend</artifactId>
<version>1.0.0-SNAPSHOT</version>
<packaging>pom</packaging>

<modules>
    <module>auth-service</module>
    <module>user-service</module>
    <module>trip-service</module>
    <module>ai-service</module>
    <module>notification-service</module>
    <module>api-gateway</module>
    <module>discovery-server</module>
    <module>common-lib</module>
</modules>
```

### Task 6.2 — Create `common-lib` Module
A shared library containing:
- `ApiResponse<T>` wrapper
- Common exception classes
- Shared DTOs used across services
- Common constants and enums

> **Important:** `common-lib` must NOT contain any business logic or Spring Security. It's a pure utility library.

### Task 6.3 — Create `user-service`
Responsibilities:
- Manage user profiles (name, phone, avatar)
- Manage travel preferences (default budget, preferred transport, interests)
- Called by other services to get user details

New entities: `UserProfile`, `UserPreferences`

### Task 6.4 — Create `trip-service`
Responsibilities:
- Create and manage trips
- Store trip preferences
- Store generated itineraries
- Request AI generation (calls ai-service)
- Manage trip history

New entities: `Trip`, `TripPreference`, `Itinerary`, `ItineraryDay`, `AgentOutput`

### Task 6.5 — Move User from `auth-service` to `user-service`
- `auth-service` keeps only: `AppUser` (email, password, role)
- `user-service` keeps: `UserProfile` (name, phone, avatar, preferences)
- When auth registers, it publishes an event or calls user-service to create a profile

### Task 6.6 — Handle Cross-Service User ID
Auth Service owns the user ID. User Service references it but doesn't have a foreign key (different databases!). Use `userId` as a simple Long field — not a JPA relationship.

### Task 6.7 — Add CORS to All Services

---

## Folder Structure After Phase 6

```
travel-planner-backend/                    ← Maven Parent
├── pom.xml                                ← Parent POM with modules
├── common-lib/                            ← Shared utilities
│   └── src/main/java/com/travelplanner/common/
│       ├── dto/
│       │   └── ApiResponse.java
│       ├── exception/
│       │   ├── ResourceNotFoundException.java
│       │   └── DuplicateResourceException.java
│       └── constant/
│           └── AppConstants.java
├── auth-service/                          ← Port 8081
│   └── src/main/java/com/travelplanner/auth/
│       ├── entity/AppUser.java
│       ├── security/
│       └── controller/AuthController.java
├── user-service/                          ← Port 8082
│   └── src/main/java/com/travelplanner/user/
│       ├── entity/UserProfile.java
│       ├── entity/UserPreferences.java
│       └── controller/UserController.java
├── trip-service/                          ← Port 8083
│   └── src/main/java/com/travelplanner/trip/
│       ├── entity/Trip.java
│       ├── entity/TripPreference.java
│       ├── entity/Itinerary.java
│       └── controller/TripController.java
├── ai-service/                            ← Port 8084 (Phase 12)
├── notification-service/                  ← Port 8085 (Phase 13)
├── api-gateway/                           ← Port 8080 (Phase 7)
└── discovery-server/                      ← Port 8761 (Phase 8)
```

---

## Database Changes

### auth_db
| Table | Columns |
|-------|---------|
| `app_users` | id, email, password, role, active, created_at |
| `refresh_tokens` | id, token, user_id, expires_at, revoked |

### user_db
| Table | Columns |
|-------|---------|
| `user_profiles` | id, auth_user_id (FK to auth_db user), name, phone, avatar_url, created_at |
| `user_preferences` | id, user_id, default_budget, preferred_transport, food_pref, interests |

### trip_db
| Table | Columns |
|-------|---------|
| `trips` | id, user_id (no FK!), title, status, created_at |
| `trip_preferences` | id, trip_id, destination, start_date, end_date, budget, travelers, transport_mode, accommodation_type |
| `itineraries` | id, trip_id, generated_at, total_cost_estimate |
| `itinerary_days` | id, itinerary_id, day_number, date, activities (JSON) |
| `agent_outputs` | id, trip_id, agent_type, output (JSON), generated_at |

---

## Design Patterns Introduced

### Bounded Context (DDD)
Each service is a bounded context — a clear boundary within which a domain model is defined and applicable. "User" in Auth Service = credentials. "User" in User Service = profile. They're different models serving different purposes.

### Database-per-Service Pattern
Each service has its own database. No shared databases. This ensures:
- Independent deployment (schema changes don't break other services)
- Service autonomy
- Polyglot persistence (different services can use different databases)

### Anti-corruption Layer
When one service calls another, translate the response into your own domain model. Don't let another service's model leak into yours.

---

## Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| Sharing a database between services | Tight coupling, defeats the purpose | Database-per-service |
| Having JPA @ManyToOne across services | Impossible — no shared DB | Use userId as plain Long |
| Putting all entities in common-lib | Creates a shared data model (coupling) | Keep entities in their own services |
| Making services call each other synchronously for everything | Cascading failures | Use async events where possible |

---

## Git Commit Message

```
refactor: split monolith into microservices (auth, user, trip services)

- Create Maven parent POM with multi-module structure
- Extract common-lib with shared ApiResponse, exceptions, constants
- Create user-service with UserProfile and UserPreferences entities
- Create trip-service with Trip, TripPreference, Itinerary entities
- Implement database-per-service: auth_db, user_db, trip_db
- Add scaffold for api-gateway and discovery-server modules
```

---

## Interview Questions

1. **What is the difference between a monolith and microservices?**
2. **What is a bounded context in DDD?**
3. **Why should each microservice have its own database?**
4. **How do you handle data consistency across microservices without shared databases?**
5. **What is the difference between tight coupling and loose coupling?**
6. **How do you share code between microservices without creating tight coupling?**
7. **What is a Maven multi-module project and when would you use it?**
8. **What are the main challenges of microservices compared to a monolith?**
9. **When would you choose a monolith over microservices?**
10. **How would you migrate a monolith to microservices? What pattern would you use?**
