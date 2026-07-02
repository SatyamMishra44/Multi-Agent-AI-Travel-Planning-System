# 14 — Interview Preparation

## Files in This Folder

| File | Purpose |
|------|---------|
| [Phase-1-5-Questions.md](./Phase-1-5-Questions.md) | Spring Boot, JPA, Auth (Beginner-Intermediate) |
| [Phase-6-10-Questions.md](./Phase-6-10-Questions.md) | Microservices, Gateway, Redis (Intermediate-Advanced) |
| [Phase-11-15-Questions.md](./Phase-11-15-Questions.md) | Docker, Kafka, Monitoring, Production (Advanced) |
| [System-Design-Questions.md](./System-Design-Questions.md) | Design your own system-level questions |
| [Coding-Challenges.md](./Coding-Challenges.md) | Java coding problems relevant to backend |
| [HR-Behavioral-Questions.md](./HR-Behavioral-Questions.md) | How to talk about this project in interviews |

---

# 📝 Complete Interview Question Bank

---

## Spring Boot & Core Java (Phase 1–2)

1. What is Spring Boot? How does it differ from Spring Framework?
2. What does `@SpringBootApplication` do internally?
3. Explain IoC and Dependency Injection with an example.
4. What is the difference between `@Component`, `@Service`, `@Repository`, and `@Controller`?
5. What is constructor injection vs field injection? Which is preferred and why?
6. What is Spring Boot auto-configuration? How does it know what to configure?
7. What is `application.properties` vs `application.yml`? When would you choose each?
8. What is Spring Actuator? Name 5 endpoints it provides.
9. What is Lombok? Name 5 annotations and their purpose.
10. What is Maven? Explain the build lifecycle. What does `mvn clean install` do?
11. What is the difference between `@Bean` and `@Component`?
12. What is the Spring Application Context?
13. What is a `BeanFactory` vs `ApplicationContext`?
14. How do you read configuration values in Spring Boot?
15. What is `@Value` vs `@ConfigurationProperties`?

---

## JPA & Database (Phase 2)

1. What is JPA? What is Hibernate? How are they related?
2. What is `spring.jpa.hibernate.ddl-auto`? What are the options and when do you use each?
3. What is the N+1 problem? Give a concrete example. How do you fix it?
4. What is `@Transactional`? What happens without it in a multi-step operation?
5. What is HikariCP? Why is connection pooling important?
6. What is the difference between `save()` and `saveAndFlush()`?
7. What is `Optional<T>`? Why use it instead of returning null?
8. What is soft delete? When and why would you use it?
9. What is Bean Validation (JSR-303)? Name 5 common annotations.
10. What is the difference between `@Column(nullable = false)` and `@NotNull`?
11. What is the difference between `FetchType.LAZY` and `FetchType.EAGER`?
12. What is `@EntityGraph`? When would you use it?
13. What is a JPQL query? How is it different from SQL?
14. What is pagination in Spring Data JPA? How do you implement it?
15. Explain `@OneToMany`, `@ManyToOne`, and `@ManyToMany` relationships.

---

## DTOs, Clean Code & Exceptions (Phase 3)

1. What is a DTO and why is it needed?
2. What is MapStruct? How does it work? How is it different from ModelMapper?
3. What is `@RestControllerAdvice`? How does it work?
4. What is `@ExceptionHandler`?
5. What is the Builder pattern? When would you use it?
6. What is RFC 7807 (Problem Details)?
7. What is the Single Responsibility Principle?
8. What is the difference between a checked and unchecked exception in Java?
9. What HTTP status code should validation errors return?
10. Should stack traces be returned in API error responses? Why or why not?

---

## Spring Security & JWT (Phase 4–5)

1. What is the difference between Authentication and Authorization?
2. How does Spring Security's filter chain work?
3. What is JWT? Describe its three parts.
4. How does JWT verification work? What is HMAC-SHA256?
5. Why is JWT stateless? What is the tradeoff?
6. What is BCrypt? What is a salt?
7. What is `SecurityFilterChain` in Spring Security 6?
8. What is `OncePerRequestFilter`?
9. What is `SecurityContextHolder`?
10. How do you revoke a JWT before it expires?
11. What is RBAC? Give a real-world example.
12. What is `@PreAuthorize`? What is SpEL?
13. What is the difference between `hasRole()` and `hasAuthority()`?
14. What is `@EnableMethodSecurity`?
15. What is the difference between access token and refresh token?

---

## Microservices, Gateway & Discovery (Phase 6–8)

1. What is the difference between a monolith and microservices?
2. What is a Bounded Context in Domain-Driven Design?
3. Why should each microservice have its own database?
4. What is the API Gateway pattern and why is it used?
5. What is Spring Cloud Gateway? How does it differ from Zuul?
6. What is Service Discovery? What problem does it solve?
7. What is Netflix Eureka? How do services register?
8. What is client-side vs server-side load balancing?
9. How do containers in the same Docker Compose communicate?
10. What is loose coupling in microservices?

---

## OpenFeign, Resilience4j & Redis (Phase 9–10)

1. What is OpenFeign? How is it different from RestTemplate?
2. What is a Circuit Breaker? Describe its three states.
3. What is Resilience4j? What patterns does it implement?
4. What is a Fallback? When would you use cached data vs a default response?
5. What is Redis? How is it different from a traditional database?
6. What is the cache-aside pattern?
7. What is TTL in Redis? Why must you always set it?
8. What is cache invalidation? Why is it hard?
9. What is a cache stampede? How do you prevent it?
10. What is the difference between `@Cacheable`, `@CachePut`, and `@CacheEvict`?

---

## Docker & Kafka (Phase 11 & 13)

1. What is the difference between a Docker image and container?
2. What is a multi-stage Docker build?
3. What is Docker Compose? How do containers communicate?
4. What is Apache Kafka? What are Topics, Partitions, and Offsets?
5. What is a Consumer Group?
6. What is at-least-once delivery in Kafka?
7. What is a Dead Letter Queue?
8. When would you use Kafka vs a synchronous REST call?
9. What happens if the Kafka broker goes down?
10. What is message ordering in Kafka?

---

## System Design Questions (Project-Based)

1. **Design the authentication service for this travel planning system.** What tables, endpoints, and security measures would you include?

2. **How would you design the AI agent orchestration so that failure of one agent doesn't fail the entire plan generation?**

3. **The system needs to handle 1000 concurrent trip plan generations. What bottlenecks would you identify and how would you address them?**

4. **How would you implement rate limiting so users on the free tier can only generate 10 plans per day?**

5. **The Gemini API goes down. How does the system behave? What fallbacks do you have?**

6. **A user wants to see their trip plan generated 3 months ago. Where is that data and how quickly can you serve it?**

7. **How would you add a new "Local Events Agent" to the system without modifying existing agents?**

8. **Design the notification system. What happens after a trip plan is generated?**

9. **How do you ensure a user can only see their own trips and not other users' trips?**

10. **If this system needs to be deployed globally (India, US, Europe), what changes would you make?**

---

## How to Talk About This Project in Interviews

### "Tell me about a project you've built."

**Template:**
> "I built a Multi-Agent AI Travel Planning System — a production-grade microservices backend in Java 21 and Spring Boot. The system coordinates 7 AI agents using Google Gemini API to generate personalized travel plans, including weather analysis, safety advisories, transport planning, accommodation, and dining recommendations, synthesized into a day-wise itinerary.

> The backend consists of 5 microservices — Auth, User, Trip, AI, and Notification — each with its own database, deployed via Docker Compose. I implemented JWT authentication with Spring Security, Redis caching for AI responses (reducing response time from 10s to under 100ms on cache hits), Kafka for async event streaming, and API Gateway with rate limiting.

> The biggest technical challenge was the AI agent orchestration — running 6 agents in parallel using CompletableFuture, then synthesizing their outputs, all within a 30-second SLA. I learned a lot about managing external API rate limits, prompt engineering for structured JSON output, and designing fallback behavior for agent failures."

### Key Technical Wins to Mention
- Parallel AI agent execution with CompletableFuture
- Redis caching reducing response time 100x
- Circuit breaker preventing cascading failures
- JWT stateless authentication for scalable deployment
- Kafka decoupling plan generation from notifications
- Docker Compose for reproducible full-stack environment
