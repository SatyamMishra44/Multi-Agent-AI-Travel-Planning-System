# Phase 15 — Production Readiness

> **Duration:** 3–5 days  
> **Difficulty:** Advanced  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 14 Complete ✅

---

## Objective

Harden the system for production: centralized configuration with Spring Cloud Config Server, graceful shutdown, database migrations with Flyway, API versioning, secrets management, and performance optimization. The system should be ready for a real-world deployment.

---

## Concepts to Learn

1. **What is Spring Cloud Config Server?** Centralized, externalized configuration.
2. **What is Flyway?** Database migration tool.
3. **What is graceful shutdown?** How to drain in-flight requests.
4. **What is connection pool tuning?** HikariCP configuration for production.
5. **What is API versioning?** Different strategies.
6. **What is secrets management?** Never store secrets in code.
7. **What is OWASP Top 10?** Critical web security vulnerabilities.
8. **What is rate limiting per user?** Beyond IP-based limiting.
9. **What is a readiness vs liveness probe?** For Kubernetes.
10. **What is horizontal scaling?** Running multiple instances.

---

## Implementation Tasks

### Task 15.1 — Replace `application.properties` with Spring Cloud Config Server

Create `config-server` module. It reads configuration from a Git repository.

All services fetch their config from the Config Server at startup.

Benefits:
- Change config without redeployment
- Encrypted secrets in Git
- Environment-specific configs (dev, staging, prod)

```
config-server → reads from → GitHub repo (config-repo)
                              └── auth-service.yml
                              └── trip-service.yml
                              └── application.yml (common)
```

### Task 15.2 — Migrate from `ddl-auto=update` to Flyway
```xml
<dependency>
    <groupId>org.flywaydb</groupId>
    <artifactId>flyway-core</artifactId>
</dependency>
```

Create migration scripts:
```
src/main/resources/db/migration/
├── V1__create_users_table.sql
├── V2__create_refresh_tokens_table.sql
├── V3__add_phone_to_users.sql
└── V4__add_user_preferences_index.sql
```

**Why Flyway over ddl-auto?**
- `ddl-auto=update` is unpredictable — it doesn't drop unused columns
- Flyway gives full control: exactly what changes, when, in what order
- Supports rollback scripts
- Team collaboration: everyone gets the same schema via version-controlled SQL

### Task 15.3 — Configure Graceful Shutdown
```yaml
server:
  shutdown: graceful

spring:
  lifecycle:
    timeout-per-shutdown-phase: 30s
```

On SIGTERM, Spring Boot:
1. Stops accepting new requests
2. Waits for in-flight requests to complete (up to 30s)
3. Closes connections gracefully
4. Shuts down

Without this: in-flight requests get a connection reset error.

### Task 15.4 — Tune HikariCP for Production
```yaml
spring:
  datasource:
    hikari:
      maximum-pool-size: 20         # Max concurrent DB connections
      minimum-idle: 5               # Keep these connections always alive
      idle-timeout: 300000          # Close idle connections after 5 min
      max-lifetime: 1200000         # Recycle connections after 20 min
      connection-timeout: 30000     # Fail fast if no connection in 30s
      leak-detection-threshold: 60000  # Log if connection held > 60s
```

### Task 15.5 — Add Readiness and Liveness Probes
```yaml
management:
  endpoint:
    health:
      probes:
        enabled: true
  health:
    livenessstate:
      enabled: true
    readinessstate:
      enabled: true
```

Kubernetes uses:
- `GET /actuator/health/liveness` → Is the app alive? If not, restart it.
- `GET /actuator/health/readiness` → Is the app ready for traffic? If not, don't send requests.

### Task 15.6 — Implement Security Hardening
Add security headers to all responses:
```java
@Bean
public SecurityFilterChain securityFilterChain(HttpSecurity http) {
    http.headers(headers -> headers
        .xssProtection(xss -> xss.headerValue(XXssProtectionHeaderWriter.HeaderValue.ENABLED_MODE_BLOCK))
        .contentSecurityPolicy(csp -> csp.policyDirectives("default-src 'self'"))
        .frameOptions(frame -> frame.deny())
        .httpStrictTransportSecurity(hsts -> hsts.includeSubDomains(true).maxAgeInSeconds(31536000))
    );
}
```

### Task 15.7 — Add API Rate Limiting per User
Beyond IP-based rate limiting (Phase 7), add per-user rate limiting:
- Free users: 10 trip plans per day
- Premium users: unlimited (future feature)

Use Redis counters:
```java
String key = "rate:user:" + userId + ":" + LocalDate.now();
Long count = redisTemplate.opsForValue().increment(key);
if (count == 1) {
    redisTemplate.expire(key, 1, TimeUnit.DAYS);
}
if (count > 10) {
    throw new RateLimitExceededException("Daily plan limit reached");
}
```

### Task 15.8 — Add Comprehensive Logging Strategy
Define log levels per environment:
- **Development**: DEBUG for your packages
- **Production**: INFO for your packages, WARN for frameworks
- Never log passwords, tokens, PII (GDPR compliance)

### Task 15.9 — Write Production Checklist

---

## Production Readiness Checklist

```
Security
[ ] JWT secrets are in environment variables, not code
[ ] Passwords are hashed with BCrypt strength >= 12
[ ] CORS is configured for specific origins only
[ ] Security headers are set (CSP, HSTS, X-Frame-Options)
[ ] API rate limiting is in place
[ ] SQL injection is prevented (JPA parameterized queries)
[ ] Sensitive data is not logged

Database
[ ] Flyway migrations are in place (not ddl-auto=update)
[ ] All tables have indexes on frequently queried columns
[ ] Connection pool is tuned for expected load
[ ] Slow queries are identified and optimized

Reliability
[ ] Circuit breakers are configured for all inter-service calls
[ ] Timeouts are set on all HTTP calls
[ ] Dead letter queues are in place for Kafka
[ ] Retry logic is implemented with exponential backoff
[ ] Graceful shutdown is configured

Observability
[ ] All services have health endpoints
[ ] Custom metrics for business KPIs
[ ] Correlation IDs on all requests
[ ] Prometheus scraping configured
[ ] Grafana dashboards created for key metrics
[ ] Alerts configured for error rate > 1%

Configuration
[ ] No hardcoded values in code
[ ] Environment-specific configs externalized
[ ] Secrets in secrets manager (Vault or AWS Secrets Manager)
[ ] Config Server for centralized management

Performance
[ ] Redis caching for expensive operations
[ ] AI responses cached with appropriate TTL
[ ] Database queries use pagination
[ ] JVM heap size tuned (Xms, Xmx set in Docker)

Deployment
[ ] Docker images are optimized (multi-stage, alpine)
[ ] All services have readiness + liveness probes
[ ] Services start in correct order (discovery → config → services → gateway)
[ ] CI/CD pipeline exists (GitHub Actions / Jenkins)
```

---

## Git Commit Message

```
feat: production hardening - Config Server, Flyway, graceful shutdown, security headers

- Create config-server module for centralized configuration
- Migrate all services from ddl-auto to Flyway migrations
- Configure graceful shutdown with 30s drain period
- Tune HikariCP connection pool for production load
- Add readiness and liveness probes for Kubernetes readiness
- Add security headers (CSP, HSTS, XSS protection)
- Implement per-user rate limiting via Redis
- Document production readiness checklist
```

---

## Interview Questions

1. **What is Spring Cloud Config Server? How does it work?**
2. **What is Flyway? Why is it better than `ddl-auto=update`?**
3. **What is graceful shutdown? What problem does it solve?**
4. **What is the difference between a liveness and readiness probe?**
5. **What is HikariCP? What is `maximum-pool-size` and how do you tune it?**
6. **What is OWASP Top 10? Name 3 vulnerabilities and how Spring Boot mitigates them.**
7. **What is Content Security Policy (CSP)?**
8. **How would you handle secrets in a cloud deployment?**
9. **What is horizontal scaling? What must your application be to support it?**
10. **If your service suddenly has 10x the traffic, what would break first?**
