# 09 — Testing

## Files in This Folder

| File | Purpose |
|------|---------|
| [Testing-Strategy.md](./Testing-Strategy.md) | What to test, testing pyramid, philosophy |
| [Unit-Testing.md](./Unit-Testing.md) | JUnit 5, Mockito, @WebMvcTest, @DataJpaTest |
| [Integration-Testing.md](./Integration-Testing.md) | TestContainers, full-stack tests |
| [API-Testing.md](./API-Testing.md) | Postman, REST-assured, contract testing |
| [Security-Testing.md](./Security-Testing.md) | Testing auth, roles, and JWT |
| [Test-Coverage.md](./Test-Coverage.md) | JaCoCo coverage reports |

---

## Testing Pyramid

```
                 ┌──────┐
                 │  E2E  │  ← Few (slow, expensive, fragile)
                 └──┬───┘
              ┌─────┴─────┐
              │ Integration │  ← Some (test layers together)
              └─────┬──────┘
         ┌──────────┴──────────┐
         │      Unit Tests      │  ← Many (fast, isolated, cheap)
         └────────────────────┘
```

## What to Test at Each Layer

### Unit Tests (70%)
- Service layer business logic
- Mapper conversions (DTO ↔ Entity)
- Utility classes (JwtService, CacheKeyGenerator)
- Custom validators

### Integration Tests (25%)
- Controller → Service → Repository (with real DB via TestContainers)
- JWT filter (valid token, expired token, missing token)
- Kafka producer/consumer round-trip

### E2E Tests (5%)
- Full user journey: Register → Login → Create Trip → Generate Plan

---

## Key Testing Annotations

| Annotation | Purpose |
|-----------|---------|
| `@SpringBootTest` | Full application context (integration) |
| `@WebMvcTest` | Controller layer only (no service or DB) |
| `@DataJpaTest` | JPA layer with H2 or TestContainers |
| `@MockBean` | Replace a Spring bean with a Mockito mock |
| `@ExtendWith(MockitoExtension.class)` | Enable Mockito without Spring |
| `@Testcontainers` | Use real Docker containers for tests |
| `@WithMockUser(roles="ADMIN")` | Test with Spring Security context |

---

## Test Coverage Goals

| Service | Minimum Coverage |
|---------|----------------|
| auth-service | 80% |
| user-service | 75% |
| trip-service | 80% |
| ai-service | 70% |
| common-lib | 90% |
