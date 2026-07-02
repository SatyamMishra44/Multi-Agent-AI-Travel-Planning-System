# Phase 10 — Redis Caching

> **Duration:** 2 days  
> **Difficulty:** Intermediate  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 9 Complete ✅

---

## Objective

Integrate Redis as a caching layer to store AI-generated travel plans, weather data, and session information. Reduce response time from 5–10 seconds (fresh Gemini call) to under 100ms (cache hit). Learn cache-aside pattern, TTL management, and cache invalidation.

---

## Concepts to Learn

1. **What is Redis?** In-memory data store, data structures.
2. **What is caching?** Cache-aside, write-through, write-behind patterns.
3. **What is TTL (Time To Live)?** Automatic expiration.
4. **What is cache eviction?** LRU, LFU policies.
5. **What is Spring Cache abstraction?** `@Cacheable`, `@CacheEvict`, `@CachePut`.
6. **What is cache invalidation?** The hardest problem in computer science.
7. **What is cache stampede?** And how to prevent it.
8. **What is a cache key?** How to design effective cache keys.
9. **What is Redis Pub/Sub?** (For future use in Phase 13)
10. **What is serialization?** How Java objects are stored in Redis.

---

## Why This Matters

Gemini API calls:
- Take 3–10 seconds
- Are expensive (even on free tier, rate limited)
- Return the same result for the same inputs

Caching AI responses:
- Reduces response time 50–100x
- Reduces API calls (stay within free limits)
- Improves user experience dramatically

**Real-world context:** Every production AI application caches responses. Companies like Spotify cache audio recommendations, Netflix caches personalized content, Google caches search results. Caching is a fundamental backend optimization skill.

---

## What We Cache (and Why)

| Data | TTL | Why Cache? |
|------|-----|-----------|
| Gemini AI travel plan | 24 hours | Expensive API call, same inputs = same output |
| Weather data | 1 hour | External API, weather changes slowly |
| Safety advisories | 6 hours | Rarely changes |
| User profile | 5 minutes | Frequently read, rarely changed |
| JWT token blacklist | Until expiry | Fast revocation check |

---

## Implementation Tasks

### Task 10.1 — Set Up Redis
Install Redis (or use Docker):
```bash
docker run -d --name redis -p 6379:6379 redis:7-alpine
```

### Task 10.2 — Add Redis Dependency to `ai-service` and `user-service`
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-redis</artifactId>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-cache</artifactId>
</dependency>
```

### Task 10.3 — Configure Redis in Application Properties
```yaml
spring:
  data:
    redis:
      host: localhost
      port: 6379
      timeout: 2000ms
  cache:
    type: redis
    redis:
      time-to-live: 86400000  # 24 hours default
```

### Task 10.4 — Create Redis Configuration Class
```java
@Configuration
@EnableCaching
public class RedisConfig {
    
    @Bean
    public RedisCacheConfiguration cacheConfiguration() {
        return RedisCacheConfiguration.defaultCacheConfig()
            .entryTtl(Duration.ofHours(24))
            .serializeKeysWith(...)
            .serializeValuesWith(...)  // Use Jackson JSON serialization
            .disableCachingNullValues();
    }
    
    // Configure different TTLs per cache
    @Bean
    public RedisCacheManagerBuilderCustomizer redisCacheManagerBuilderCustomizer() {
        return builder -> builder
            .withCacheConfiguration("weather", 
                RedisCacheConfiguration.defaultCacheConfig().entryTtl(Duration.ofHours(1)))
            .withCacheConfiguration("travel-plans",
                RedisCacheConfiguration.defaultCacheConfig().entryTtl(Duration.ofHours(24)))
            .withCacheConfiguration("user-profiles",
                RedisCacheConfiguration.defaultCacheConfig().entryTtl(Duration.ofMinutes(5)));
    }
}
```

### Task 10.5 — Add Caching Annotations to AI Service

```java
@Service
public class TravelPlanService {
    
    // Cache key = destination + dates + budget + travelers (hash of preferences)
    @Cacheable(value = "travel-plans", key = "#request.cacheKey()")
    public TravelPlanResponse generatePlan(TravelPlanRequest request) {
        // This only runs on cache miss
        return geminiService.generateTravelPlan(request);
    }
    
    @CacheEvict(value = "travel-plans", key = "#tripId")
    public void invalidatePlan(Long tripId) {
        // Clears cache when user regenerates a plan
    }
}
```

### Task 10.6 — Implement Cache Key Strategy
Create a method on `TravelPlanRequest` that generates a stable cache key from preferences:
```java
public String cacheKey() {
    return DigestUtils.md5Hex(
        destination + startDate + endDate + budget + travelers + String.join(",", interests)
    );
}
```

### Task 10.7 — Add Redis to API Gateway for Rate Limiting
Use Redis-backed rate limiter in the gateway (connects to Phase 7 rate limiting task).

### Task 10.8 — Add JWT Blacklist in Redis
In auth-service:
```java
public void blacklistToken(String token, long expirationMs) {
    redisTemplate.opsForValue().set(
        "blacklist:" + token, 
        "revoked", 
        expirationMs, 
        TimeUnit.MILLISECONDS
    );
}
```

Update JWT filter to check Redis blacklist before proceeding.

### Task 10.9 — Monitor Cache Hit/Miss Rates
Add Spring Actuator + Micrometer metrics for cache hit rate.

---

## Design Patterns Introduced

### Cache-Aside Pattern (Lazy Loading)
1. Check cache first
2. If cache miss → call database/API → store result in cache → return result
3. If cache hit → return from cache immediately

`@Cacheable` implements this pattern automatically.

### Write-Through vs Write-Behind
- **Write-Through**: Update cache and DB simultaneously (`@CachePut`)
- **Write-Behind**: Update DB async after cache write (advanced, for high-throughput systems)

### Cache Warming
Pre-populate cache with popular data before the first user request. Important for avoiding cold-start latency spikes.

---

## Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| Caching with poor keys | Different inputs get same cache | Use all discriminating fields in key |
| Not setting TTL | Cache grows forever, stale data | Always set appropriate TTL |
| Caching mutable data | Users see stale user profiles | Use `@CacheEvict` on update methods |
| Storing large objects | Redis memory exhaustion | Only cache what's needed, use JSON serialization |
| Serializing entities | Circular refs, Hibernate proxies | Cache DTOs, not entities |
| Cache stampede | Many requests hit DB simultaneously on cache expiry | Add jitter to TTL, use locks |

---

## Git Commit Message

```
feat: add Redis caching for AI responses, weather data, and JWT blacklist

- Add Redis dependency to ai-service and user-service
- Configure Redis cache with per-cache TTL settings
- Add @Cacheable on travel plan generation (24h TTL)
- Add @Cacheable on weather data fetching (1h TTL)
- Add @CacheEvict when user regenerates a plan
- Implement JWT blacklist in Redis for token revocation
- Create stable cache key generation from travel preferences
- Add cache hit/miss metrics via Micrometer
```

---

## Interview Questions

1. **What is Redis? How is it different from a traditional database?**
2. **What is the cache-aside pattern? How does `@Cacheable` implement it?**
3. **What is TTL? Why is it important to always set it?**
4. **What is cache invalidation? Why is it called the hardest problem?**
5. **What is a cache stampede? How do you prevent it?**
6. **What is the difference between `@Cacheable`, `@CachePut`, and `@CacheEvict`?**
7. **How would you design a cache key for a travel plan search?**
8. **What are the tradeoffs between a short and a long TTL?**
9. **What is Redis eviction policy? What is LRU?**
10. **When should you NOT use caching?**
