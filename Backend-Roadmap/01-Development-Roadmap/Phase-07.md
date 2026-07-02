# Phase 7 — API Gateway

> **Duration:** 2 days  
> **Difficulty:** Intermediate  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 6 Complete ✅

---

## Objective

Implement a Spring Cloud Gateway that serves as the single entry point for all client requests. Route requests to the correct microservice, validate JWTs at the gateway level, and configure CORS centrally.

---

## Concepts to Learn

1. **What is an API Gateway?** The single front door for a microservices system.
2. **What is reverse proxying?**
3. **What is Spring Cloud Gateway?** How does it differ from Netflix Zuul?
4. **What is reactive programming?** Spring Cloud Gateway uses Project Reactor.
5. **What is a Route?** How does the gateway decide where to forward a request?
6. **What is a Predicate?** Matching conditions for routes (path, method, header).
7. **What is a Filter?** Pre/post processing for requests/responses.
8. **What is a Global Filter?** Applied to all routes.
9. **What is rate limiting?** Protecting services from abuse.
10. **What is circuit breaking at the gateway level?**

---

## Why This Matters

Without a gateway:
- Frontend must know all service URLs and ports
- CORS must be configured in every service
- JWT validation must happen in every service
- Adding logging, rate limiting, auth → change every service

With a gateway:
- Frontend calls one URL only
- Security, logging, CORS handled once
- Services focus purely on business logic

**Real-world context:** Every major API platform uses a gateway (AWS API Gateway, Kong, nginx, Netflix Zuul). Spring Cloud Gateway is the standard for Spring microservices.

---

## Implementation Tasks

### Task 7.1 — Create `api-gateway` Module
Add dependencies:
```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-gateway</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-actuator</artifactId>
</dependency>
```

> **Note:** Do NOT add `spring-boot-starter-web`. Gateway uses Netty (reactive), not Tomcat.

### Task 7.2 — Configure Routes in `application.yml`
```yaml
spring:
  application:
    name: api-gateway
  cloud:
    gateway:
      routes:
        - id: auth-service
          uri: http://localhost:8081
          predicates:
            - Path=/api/v1/auth/**
          filters:
            - StripPrefix=0

        - id: user-service
          uri: http://localhost:8082
          predicates:
            - Path=/api/v1/users/**

        - id: trip-service
          uri: http://localhost:8083
          predicates:
            - Path=/api/v1/trips/**

        - id: ai-service
          uri: http://localhost:8084
          predicates:
            - Path=/api/v1/ai/**

server:
  port: 8080
```

### Task 7.3 — Create JWT Authentication Filter (Global)
Create `JwtAuthenticationFilter.java` implementing `GlobalFilter`:
- Whitelist: `/api/v1/auth/**`, `/actuator/**`
- For all other routes: extract JWT from `Authorization` header
- Verify JWT using the same secret key as auth-service
- Add `X-User-Id` and `X-User-Role` headers before forwarding
- Return 401 if token is missing or invalid

### Task 7.4 — Configure CORS Globally
```yaml
spring:
  cloud:
    gateway:
      globalcors:
        cors-configurations:
          '[/**]':
            allowedOrigins: "http://localhost:5173"
            allowedMethods:
              - GET
              - POST
              - PUT
              - DELETE
              - OPTIONS
            allowedHeaders: "*"
            allowCredentials: true
```

### Task 7.5 — Add Rate Limiting (Using Redis)
Add `spring-boot-starter-data-redis-reactive` dependency.
Configure rate limiting on auth endpoints:
```yaml
filters:
  - name: RequestRateLimiter
    args:
      redis-rate-limiter.replenishRate: 10
      redis-rate-limiter.burstCapacity: 20
      key-resolver: "#{@ipKeyResolver}"
```

### Task 7.6 — Add Request Logging Filter
Log every request: method, path, status, duration.

### Task 7.7 — Test Gateway Routing
- `curl http://localhost:8080/api/v1/auth/login` → forwards to 8081
- `curl http://localhost:8080/api/v1/trips` → requires JWT, forwards to 8083

---

## APIs After Gateway (Client Perspective)

All APIs are now accessed via `http://localhost:8080`. The gateway handles routing:

| Path | Forwards To |
|------|------------|
| `/api/v1/auth/**` | auth-service:8081 |
| `/api/v1/users/**` | user-service:8082 |
| `/api/v1/trips/**` | trip-service:8083 |
| `/api/v1/ai/**` | ai-service:8084 |

---

## Design Patterns Introduced

### API Gateway Pattern
Single entry point for all clients. Aggregates cross-cutting concerns (auth, logging, rate limiting, CORS).

### Filter Chain Pattern
Gateway processes each request through a chain of filters (both global and route-specific). Order matters.

---

## Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| Adding `spring-boot-starter-web` to gateway | Conflict with reactive Netty | Only use Gateway + Webflux |
| Validating JWT in every service | Redundant, coupling | Validate once at gateway, propagate user via header |
| Not handling OPTIONS preflight | Browser CORS preflight fails | Configure CORS in gateway |

---

## Git Commit Message

```
feat: add Spring Cloud Gateway with JWT validation and routing

- Create api-gateway module with Spring Cloud Gateway
- Configure routes for auth, user, trip, and ai services
- Implement global JWT authentication filter
- Configure CORS globally for frontend origin
- Add rate limiting on auth endpoints using Redis
- Add request logging global filter
```

---

## Interview Questions

1. **What is an API Gateway and why is it used?**
2. **What is the difference between Spring Cloud Gateway and Netflix Zuul?**
3. **What is reactive programming? Why does Gateway use it?**
4. **What is a predicate in Spring Cloud Gateway?**
5. **What is a global filter vs a gateway filter?**
6. **How would you implement rate limiting in the gateway?**
7. **Should JWT validation happen in the gateway or in each service?**
8. **What is CORS and why do we configure it in the gateway?**
9. **How do you pass user identity from the gateway to downstream services?**
10. **What is the circuit breaker filter in Spring Cloud Gateway?**
