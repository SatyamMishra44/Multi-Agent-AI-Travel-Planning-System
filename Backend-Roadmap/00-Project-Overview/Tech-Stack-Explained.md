# ⚙️ Tech Stack Explained — Why Every Technology Was Chosen

> Senior engineers don't pick technologies randomly. Every choice has a reason. Here's why each tool exists in this stack.

---

## Java 21

**Why Java?**
- Statically typed → fewer runtime bugs
- Massive ecosystem (Spring, Hibernate, Kafka clients, etc.)
- Used in 90%+ of large-scale enterprise backends
- Excellent concurrency support (Virtual Threads in Java 21)
- Long-term support (LTS) release

**Why Java 21 specifically?**
- Virtual Threads (Project Loom) → handle thousands of concurrent requests efficiently
- Pattern Matching → cleaner switch expressions
- Record classes → immutable DTOs with minimal boilerplate

**Alternative**: Kotlin (on JVM), Python (Flask/FastAPI), Go — but Java + Spring is the industry standard for enterprise backends.

---

## Spring Boot 3.x

**Why Spring Boot?**
- Auto-configuration → No XML, minimal setup
- Embedded server (Tomcat/Netty) → Just run a JAR
- Production-ready → Actuator, health checks, metrics built-in
- Massive community → Every problem has a solution

**What Spring Boot actually does:**
Spring Boot = Spring Framework + Auto-configuration + Embedded Server + Starter POMs

Without Spring Boot you would need to configure 50+ beans manually. Spring Boot reads your classpath and configures 90% of things automatically.

**Alternative**: Quarkus (faster startup), Micronaut (compile-time DI), raw Spring MVC.

---

## Spring Cloud

**Why Spring Cloud?**
- Microservices need tools: service discovery, config server, gateway, circuit breakers
- Spring Cloud provides all of these out-of-the-box, pre-integrated with Spring Boot

**Components we use:**
| Component | Purpose |
|-----------|---------|
| Spring Cloud Gateway | API Gateway — single entry point |
| Netflix Eureka | Service Discovery — services find each other |
| OpenFeign | Declarative HTTP client between services |
| Spring Cloud Config | Centralized configuration (Phase 15) |

---

## PostgreSQL 15+

**Why PostgreSQL (not MySQL, not MongoDB)?**
- Our data is relational: users have trips, trips have agents, agents have recommendations
- PostgreSQL has better JSON support, better concurrency, and more advanced features than MySQL
- ACID compliant → financial/booking data needs transactions
- Open source, production-proven (used by Uber, Netflix, GitHub)

**Why not MongoDB?**
- Our domain is structured (fixed schema: users, trips, preferences)
- MongoDB is great for unstructured/document data
- Relations between entities are complex — SQL handles joins better

---

## Spring Data JPA + Hibernate

**Why JPA?**
- You work with Java objects, not SQL strings
- Hibernate (JPA implementation) handles SQL generation
- Avoids repetitive CRUD code — `JpaRepository` gives 30+ methods for free
- Easy to switch databases by changing one property

**Common Mistake:** JPA is not always better than raw SQL. For complex analytics queries, use native SQL.

---

## Spring Security 6

**Why Spring Security?**
- Authentication (who are you?) and Authorization (what can you do?) handled declaratively
- Filter chain architecture → pluggable, extensible
- Works with JWT, OAuth2, Basic Auth out-of-the-box
- Used in every Spring production application

---

## JWT (JSON Web Tokens)

**Why JWT?**
- **Stateless authentication**: the server doesn't need to store sessions
- **Scalable**: any instance can verify the token (just needs the secret key)
- **Compact**: token travels in HTTP header, no database lookup needed

**How it works:**
```
User logs in → Server creates JWT (signed with secret) → Client stores token
Client sends token in every request → Server verifies signature → Access granted
```

**When NOT to use JWT:**
- When you need instant token revocation (use sessions or Redis blocklist)
- When tokens are very large (prefer opaque tokens)

---

## Redis 7+

**Why Redis?**
- In-memory data store → microsecond reads
- AI responses from Gemini are expensive and slow → cache them
- Also used for: rate limiting, session storage, pub/sub

**How we'll use it:**
- Cache AI-generated travel plans (key: hash of user preferences, TTL: 24h)
- Cache weather data (TTL: 1h, weather doesn't change every minute)
- Rate limiting Gemini API calls (free tier has limits)

---

## Apache Kafka

**Why Kafka (not direct API calls)?**
- When trip planning finishes, we want to:
  - Send a notification email
  - Log analytics events
  - Trigger background processing
- Kafka decouples the sender from the receiver
- If the notification service is down, the message stays in Kafka — no data loss
- Asynchronous, durable, high-throughput

**Alternative**: RabbitMQ (better for task queues), direct HTTP (tight coupling, less resilient).

---

## Docker

**Why Docker?**
- "Works on my machine" problem: Docker guarantees same environment everywhere
- Each service runs in its own container
- Docker Compose orchestrates multiple containers (PostgreSQL + Redis + Services + Kafka)
- Foundation for Kubernetes (cloud deployment)

---

## Google Gemini Free API

**Why Gemini?**
- Free tier available → no upfront cost
- Multimodal (text, images) → future expansion possible
- Google Cloud integration → reliable infrastructure
- The abstraction layer we build lets us swap to OpenAI/Claude later

---

## Maven

**Why Maven (not Gradle)?**
- More widely used in enterprise Java (many companies still use Maven)
- XML-based, verbose but explicit
- Excellent dependency management
- Spring Initializr generates Maven by default

**Alternative**: Gradle (more concise, faster builds) — equally valid.

---

## Summary Table

| Technology | Category | Why It's Here |
|-----------|---------|--------------|
| Java 21 | Language | Enterprise standard, Virtual Threads |
| Spring Boot 3 | Framework | Auto-config, embedded server, production-ready |
| Spring Cloud | Microservices | Gateway, discovery, feign, config |
| PostgreSQL | Database | Relational, ACID, advanced features |
| JPA + Hibernate | ORM | Object-oriented database access |
| Spring Security | Security | Auth + Authz filter chain |
| JWT | Auth Token | Stateless, scalable authentication |
| Redis | Cache | Speed + AI response caching |
| Kafka | Messaging | Async events, decoupling |
| Docker | Container | Consistent environment, deployment |
| Gemini API | AI | Free-tier, intelligent recommendations |
| Maven | Build Tool | Dependency management |
| Git + GitHub | VCS | Version control, collaboration |
