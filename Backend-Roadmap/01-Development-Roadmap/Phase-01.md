# Phase 1 — Foundation & Project Setup

> **Duration:** 1–2 days  
> **Difficulty:** Beginner  
> **Status:** 🔲 Not Started

---

## Objective

Set up the foundational Spring Boot project that will serve as the backbone of the entire system. By the end of this phase, you will have a running Spring Boot application with a health endpoint, a clean folder structure, and your first Git commit pushed to GitHub.

This is the "Hello World" of your enterprise backend journey — but done the **right way**.

---

## Concepts to Learn

Before writing any code, understand these concepts:

1. **What is Spring Boot?** How is it different from Spring Framework?
2. **What is Maven?** How does `pom.xml` work? What are dependencies, plugins, and lifecycle?
3. **What is an embedded server?** Why does Spring Boot not need Tomcat installed separately?
4. **What is a Spring Bean?** What is the IoC Container?
5. **What is Dependency Injection?** Why do we use `@Autowired` / constructor injection?
6. **What is a REST API?** What are HTTP methods (GET, POST, PUT, DELETE)?
7. **What is a Spring Controller?** How does `@RestController` differ from `@Controller`?
8. **What is Git?** What is the difference between `git add`, `git commit`, `git push`?

**Study time:** 2–3 hours reading/watching before coding.

---

## Why This Matters

Every large company's backend starts with the same fundamentals:
- A properly structured project
- Clean, maintainable code from day one
- Version control with meaningful commits
- Health endpoints for monitoring (DevOps requires this)

If you start with bad structure, you will fight it for the rest of the project.

**Real-world context:** At companies like Google, Amazon, and Flipkart, new engineers spend their first week just understanding the project structure, build system, and Git workflow — before writing any feature code.

---

## Implementation Tasks

### Task 1.1 — Create the Project with Spring Initializr
1. Go to [start.spring.io](https://start.spring.io)
2. Configure:
   - **Project**: Maven
   - **Language**: Java
   - **Spring Boot**: 3.2.x (latest stable)
   - **Group**: `com.travelplanner`
   - **Artifact**: `auth-service`
   - **Packaging**: Jar
   - **Java**: 21
3. Add dependencies:
   - Spring Web
   - Spring Boot Actuator
   - Lombok
   - Spring Boot DevTools
4. Download and extract to: `travel-planner-backend/auth-service/`

### Task 1.2 — Understand the Generated Structure
Open every file and understand its purpose:
- `pom.xml` — What are parent, dependencies, and build sections?
- `AuthServiceApplication.java` — What does `@SpringBootApplication` do?
- `application.properties` — What can you configure here?
- `src/main/resources/` — Why do resources go here?
- `src/test/` — Why is test code separate?

### Task 1.3 — Configure `application.properties`
Add these configurations (understand each one):
```properties
# Server
server.port=8081
spring.application.name=auth-service

# Actuator
management.endpoints.web.exposure.include=health,info
management.endpoint.health.show-details=always
```

### Task 1.4 — Create the Folder Structure
Create these packages inside `com.travelplanner.authservice`:
```
controller/
service/
repository/
entity/
dto/
exception/
config/
util/
```

### Task 1.5 — Create a Health Controller
Create `HealthController.java` in the `controller` package:
- Endpoint: `GET /api/v1/health`
- Returns: `{ "status": "UP", "service": "auth-service", "timestamp": "..." }`

### Task 1.6 — Run and Test
- Run with `mvn spring-boot:run`
- Test the endpoint with Postman or curl
- Check the Actuator endpoint: `GET /actuator/health`

### Task 1.7 — Initialize Git
```bash
git init
echo "target/" > .gitignore
echo "*.class" >> .gitignore
git add .
git commit -m "feat: initialize auth-service with Spring Boot 3 and health endpoint"
git remote add origin <your-github-repo-url>
git push -u origin main
```

---

## Folder Structure After Phase 1

```
travel-planner-backend/
└── auth-service/
    ├── src/
    │   ├── main/
    │   │   ├── java/
    │   │   │   └── com/travelplanner/authservice/
    │   │   │       ├── AuthServiceApplication.java
    │   │   │       ├── controller/
    │   │   │       │   └── HealthController.java
    │   │   │       ├── service/
    │   │   │       ├── repository/
    │   │   │       ├── entity/
    │   │   │       ├── dto/
    │   │   │       ├── exception/
    │   │   │       ├── config/
    │   │   │       └── util/
    │   │   └── resources/
    │   │       └── application.properties
    │   └── test/
    │       └── java/
    │           └── com/travelplanner/authservice/
    │               └── AuthServiceApplicationTests.java
    └── pom.xml
```

---

## APIs to Build

### Health Check Endpoint

| Property | Value |
|----------|-------|
| Method | GET |
| Endpoint | `/api/v1/health` |
| Auth Required | No |
| Description | Returns service health status |

**Response (200 OK):**
```json
{
  "status": "UP",
  "service": "auth-service",
  "version": "1.0.0",
  "timestamp": "2025-01-15T10:30:00Z"
}
```

### Spring Actuator Health (Auto-configured)

| Property | Value |
|----------|-------|
| Method | GET |
| Endpoint | `/actuator/health` |
| Auth Required | No |

---

## Design Patterns Introduced

### Layered Architecture (N-Tier)
```
Controller → Service → Repository → Database
```
- **Controller**: Handles HTTP — never contains business logic
- **Service**: Contains business logic — never directly queries database
- **Repository**: Only data access — no business logic

**Why this separation?**
- Each layer has one responsibility (Single Responsibility Principle)
- Easy to test each layer independently
- You can swap the database without changing business logic

---

## Best Practices

1. **Use `@RestController`** for REST APIs (combines `@Controller` + `@ResponseBody`)
2. **Prefix all APIs with version**: `/api/v1/` — makes future versioning easy
3. **Never use `@Autowired` on fields** — use constructor injection (better testability)
4. **Use Lombok `@RequiredArgsConstructor`** for automatic constructor injection
5. **Never expose** Actuator endpoints to the public internet without security
6. **Use `.gitignore`** to never commit `target/`, `.env`, `*.class`

---

## Common Mistakes

| Mistake | Why It's Wrong | Correct Approach |
|---------|----------------|-----------------|
| Putting business logic in Controller | Violates SRP, hard to test | Move to Service layer |
| Using `@Autowired` on fields | Hides dependencies, hard to mock | Use constructor injection |
| Not using API versioning | Breaking changes affect all clients | Always use `/api/v1/` |
| Committing with message "fix" or "update" | Meaningless history | Use `feat:`, `fix:`, `refactor:` prefix (Conventional Commits) |
| Not running the app before committing | Broken code in repo | Always run `mvn spring-boot:run` before committing |

---

## Testing

### What to Test in Phase 1
1. **Manual Test**: Call `GET /api/v1/health` → verify 200 OK response
2. **Manual Test**: Call `GET /actuator/health` → verify `{"status":"UP"}`
3. **Check**: Application starts without errors in console
4. **Check**: Git log shows your first meaningful commit

### Unit Test (Write This)
Write a test for `HealthController`:
```
Given: No input
When: GET /api/v1/health is called
Then: Response status is 200
And: Body contains "status": "UP"
```
Use `@WebMvcTest` and `MockMvc`.

---

## Git Commit Message

```
feat: initialize auth-service with Spring Boot 3 foundation

- Add Spring Web, Actuator, Lombok, DevTools dependencies
- Configure server port 8081 and application name
- Create layered package structure (controller/service/repository/entity/dto)
- Add custom health endpoint GET /api/v1/health
- Configure Actuator health endpoint
```

---

## Learning Outcome

After completing this phase you will:
- Understand how Spring Boot bootstraps an application
- Know the purpose of every file and folder in a Spring Boot project
- Be able to create REST endpoints with `@RestController` and `@GetMapping`
- Understand layered architecture and why it exists
- Know how to configure a Spring Boot app via `application.properties`
- Have your first professional Git commit and GitHub push

---

## Mini Challenge

**Complete this before moving to Phase 2:**

1. Add a new endpoint: `GET /api/v1/info` that returns:
   ```json
   {
     "service": "auth-service",
     "description": "Handles authentication for the Travel Planner system",
     "author": "your-name",
     "javaVersion": "21",
     "springBootVersion": "3.x.x"
   }
   ```
2. The Java version and Spring Boot version should be read from `application.properties`, not hardcoded in the controller.
3. Write a unit test for this new endpoint.
4. Commit with a proper message.

**Hint:** Use `@Value("${property.key}")` to inject property values.

---

## Interview Questions

1. **What is the difference between Spring and Spring Boot?**
   > Spring is the framework. Spring Boot adds auto-configuration, embedded server, and starter POMs on top. You write far less configuration code.

2. **What does `@SpringBootApplication` do?**
   > It's a shortcut for three annotations: `@Configuration` (Java config class), `@EnableAutoConfiguration` (triggers auto-config), and `@ComponentScan` (scans for beans in the current package and sub-packages).

3. **What is Inversion of Control (IoC)?**
   > Instead of your code creating objects with `new`, the Spring container creates and manages objects. You just declare what you need.

4. **Why use constructor injection over field injection?**
   > Constructor injection makes dependencies explicit, supports immutability (`final` fields), and makes the class easier to unit test (no need to start Spring context).

5. **What is the difference between `@Controller` and `@RestController`?**
   > `@Controller` returns view names (for server-side rendering). `@RestController` = `@Controller` + `@ResponseBody`, so it automatically serializes return values to JSON.

6. **What is `application.properties` vs `application.yml`?**
   > Both configure Spring Boot applications. `.yml` is hierarchical (less repetition), `.properties` is flat key-value pairs. Both are valid — consistency matters more than which one you choose.

7. **What is Spring Actuator?**
   > A module that exposes operational endpoints: `/actuator/health`, `/actuator/metrics`, `/actuator/info`. Used by DevOps teams to monitor running services.

8. **What is Lombok and why is it used?**
   > Lombok generates boilerplate code (getters, setters, constructors, builders) at compile time via annotations like `@Getter`, `@Data`, `@Builder`. Reduces hundreds of lines of repetitive code.

9. **What is Maven's lifecycle? What does `mvn clean install` do?**
   > Maven has phases: validate → compile → test → package → install → deploy. `mvn clean install` cleans previous build artifacts, compiles, runs tests, and installs the JAR to local Maven repository.

10. **What is the difference between `@Component`, `@Service`, `@Repository`, and `@Controller`?**
    > All four are Spring bean annotations. `@Component` is generic. The others are specializations: `@Service` (business logic), `@Repository` (data access, adds exception translation), `@Controller` (web layer). Use the specific ones — they signal intent.
