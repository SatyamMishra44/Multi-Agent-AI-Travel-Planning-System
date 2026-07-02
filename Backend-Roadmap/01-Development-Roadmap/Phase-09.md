# Phase 9 — OpenFeign: Service-to-Service Communication

> **Duration:** 2 days  
> **Difficulty:** Intermediate  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 8 Complete ✅

---

## Objective

Enable services to call each other using OpenFeign — a declarative REST client. The Trip Service will call the User Service to validate user existence. The AI Service will be called by the Trip Service to trigger plan generation. Implement fallbacks with Resilience4j.

---

## Concepts to Learn

1. **What is OpenFeign?** Declarative HTTP client.
2. **What is `@FeignClient`?** Annotation-based service client.
3. **What is a Fallback?** Handling when a service is unavailable.
4. **What is Resilience4j?** Circuit breaker, retry, rate limiter.
5. **What is a Circuit Breaker?** Open, Closed, Half-Open states.
6. **What is the difference between synchronous and asynchronous communication?**
7. **What is a timeout? Why is it critical to set one?**
8. **What is propagating headers via Feign?** Forwarding JWT tokens.

---

## Why This Matters

Without Feign, you'd use `RestTemplate` or `WebClient` with hardcoded URLs, error handling boilerplate, and manual load balancing. Feign gives you:
- Interface-based clients (no implementation needed)
- Automatic integration with Eureka (service discovery)
- Declarative error handling
- Built-in metrics and circuit breakers

**Real-world context:** Feign was invented at Netflix. It's the standard for synchronous service-to-service calls in Spring Cloud. Understanding circuit breakers is an interview essential.

---

## Implementation Tasks

### Task 9.1 — Add OpenFeign + Resilience4j Dependencies
```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-openfeign</artifactId>
</dependency>
<dependency>
    <groupId>io.github.resilience4j</groupId>
    <artifactId>resilience4j-spring-boot3</artifactId>
</dependency>
```

### Task 9.2 — Enable Feign in Trip Service
Add `@EnableFeignClients` to `TripServiceApplication.java`.

### Task 9.3 — Create UserServiceClient in Trip Service
```java
@FeignClient(name = "user-service", fallback = UserServiceClientFallback.class)
public interface UserServiceClient {
    
    @GetMapping("/api/v1/users/{userId}")
    UserResponse getUserById(@PathVariable Long userId);
    
    @GetMapping("/api/v1/users/{userId}/preferences")
    UserPreferencesResponse getUserPreferences(@PathVariable Long userId);
}
```

### Task 9.4 — Create Fallback Implementation
```java
@Component
public class UserServiceClientFallback implements UserServiceClient {
    
    @Override
    public UserResponse getUserById(Long userId) {
        // Return a default/cached response instead of failing
        return UserResponse.builder()
            .id(userId)
            .name("Unknown User")
            .build();
    }
}
```

### Task 9.5 — Create AiServiceClient in Trip Service
```java
@FeignClient(name = "ai-service")
public interface AiServiceClient {
    
    @PostMapping("/api/v1/ai/generate")
    TravelPlanResponse generatePlan(@RequestBody TravelPlanRequest request);
}
```

### Task 9.6 — Propagate JWT Token via Feign Request Interceptor
Create `FeignClientInterceptor.java`:
```java
@Component
public class FeignClientInterceptor implements RequestInterceptor {
    
    @Override
    public void apply(RequestTemplate template) {
        ServletRequestAttributes attributes = 
            (ServletRequestAttributes) RequestContextHolder.getRequestAttributes();
        if (attributes != null) {
            String authHeader = attributes.getRequest().getHeader("Authorization");
            if (authHeader != null) {
                template.header("Authorization", authHeader);
            }
        }
    }
}
```

### Task 9.7 — Configure Circuit Breaker
```yaml
resilience4j:
  circuitbreaker:
    instances:
      user-service:
        slidingWindowSize: 10
        failureRateThreshold: 50
        waitDurationInOpenState: 10s
        permittedNumberOfCallsInHalfOpenState: 3
  timeout:
    instances:
      user-service:
        timeoutDuration: 3s
```

### Task 9.8 — Test Circuit Breaker
Stop user-service. Call trip-service endpoint that uses user-service.
Verify fallback response is returned instead of error.

---

## Design Patterns Introduced

### Circuit Breaker Pattern
States:
- **Closed**: Normal operation, all calls pass through
- **Open**: Service is failing, calls are short-circuited, fallback is returned
- **Half-Open**: Testing if service has recovered

Prevents cascading failures: if user-service is down, trip-service shouldn't also go down.

### Fallback Pattern
When a remote call fails, return a sensible default instead of propagating the error. Examples:
- Return cached data
- Return empty list
- Return a generic default object

---

## Best Practices

1. **Always set timeouts** on Feign clients — never let a slow service block yours forever.
2. **Always implement fallbacks** for non-critical dependencies.
3. **Propagate correlation IDs** (trace IDs) across service calls for debugging.
4. **Don't use Feign for async operations** — use Kafka instead.
5. **Log circuit breaker events** so you know when services are failing.

---

## Git Commit Message

```
feat: add OpenFeign clients with Resilience4j circuit breakers

- Add OpenFeign and Resilience4j dependencies to trip-service
- Create UserServiceClient with fallback for user data retrieval
- Create AiServiceClient for plan generation calls
- Add FeignClientInterceptor to propagate JWT headers
- Configure circuit breaker with 50% failure threshold, 10s wait
- Configure 3s timeout for all Feign calls
```

---

## Interview Questions

1. **What is OpenFeign? How is it different from RestTemplate?**
2. **What is a Circuit Breaker? Describe its three states.**
3. **What is Resilience4j? What patterns does it implement?**
4. **What is a fallback? When would you use cached data vs a generic response?**
5. **Why is it important to set timeouts on service calls?**
6. **What happens if a circuit breaker is permanently open? How would you fix it?**
7. **How do you propagate authorization headers across Feign calls?**
8. **What is the difference between a timeout and a circuit breaker?**
9. **What is Bulkhead pattern in Resilience4j?**
10. **When would you choose Kafka (async) over Feign (sync) for service communication?**
