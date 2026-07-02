# 13 — Performance

## Files in This Folder

| File | Purpose |
|------|---------|
| [Performance-Overview.md](./Performance-Overview.md) | What to optimize and when |
| [Database-Optimization.md](./Database-Optimization.md) | Indexes, query optimization, connection pools |
| [Caching-Strategies.md](./Caching-Strategies.md) | Cache-aside, TTL design, Redis tuning |
| [JVM-Tuning.md](./JVM-Tuning.md) | Heap size, GC settings for Spring Boot |
| [Connection-Pool-Tuning.md](./Connection-Pool-Tuning.md) | HikariCP for production |
| [Async-Processing.md](./Async-Processing.md) | @Async, CompletableFuture, Virtual Threads |
| [Load-Testing.md](./Load-Testing.md) | Using Gatling or k6 to stress test |
| [Profiling.md](./Profiling.md) | Finding bottlenecks with JProfiler/async-profiler |

---

## Performance Targets

| Metric | Target |
|--------|--------|
| Auth API response time | < 200ms (P99) |
| Trip creation | < 500ms |
| AI plan generation (cache hit) | < 100ms |
| AI plan generation (cache miss) | < 30 seconds |
| System throughput | 100 concurrent users |

---

## Performance Optimization Checklist

```
Database
[ ] Every frequently queried column has an index
[ ] N+1 queries identified and fixed (use JOIN FETCH)
[ ] HikariCP pool size tuned (formula: (core_count * 2) + effective_spindle_count)
[ ] Slow query log enabled in PostgreSQL
[ ] Pagination on all list endpoints

Caching
[ ] AI responses cached (24h TTL)
[ ] Weather data cached (1h TTL)
[ ] User profiles cached (5min TTL)
[ ] Cache hit rate > 80% for AI responses

Application
[ ] Virtual Threads enabled (Java 21)
[ ] Async agent execution (CompletableFuture)
[ ] No blocking calls in reactive code (if using WebFlux)
[ ] JSON serialization optimized (Jackson configuration)

JVM
[ ] -Xms and -Xmx set (prevent heap resizing)
[ ] GC: G1GC for Java 21 (default)
[ ] Spring Boot startup time monitored
```
