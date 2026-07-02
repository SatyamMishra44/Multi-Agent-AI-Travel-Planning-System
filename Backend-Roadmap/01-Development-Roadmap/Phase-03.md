# Phase 3 — Clean Code Layer: DTOs, Mappers & Exception Handling

> **Duration:** 2 days  
> **Difficulty:** Intermediate  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 2 Complete ✅

---

## Objective

Transform the raw Phase 2 code into clean, production-grade code by introducing:
- **DTOs** (Data Transfer Objects) — separate API contract from database layer
- **MapStruct Mappers** — automatic, compile-time mapping between entities and DTOs
- **Global Exception Handler** — consistent, structured error responses across all APIs
- **Standard API Response Wrapper** — every response follows the same shape

This phase is about code quality, not features. It's what separates beginner code from production code.

---

## Concepts to Learn

1. **What is a DTO?** Why is returning an Entity directly from an API dangerous?
2. **What is the API Contract?** Why should your database schema not define your API shape?
3. **What is MapStruct?** How does compile-time mapping work?
4. **What is a Global Exception Handler?** How does `@ControllerAdvice` work?
5. **What is `@ExceptionHandler`?** How to map exceptions to HTTP status codes?
6. **What is a Custom Exception?** When to create your own exception classes?
7. **What is RFC 7807?** The standard for API error response format.
8. **What is Jackson?** How Spring Boot serializes Java objects to JSON?

---

## Why This Matters

**Without DTOs:** You return a `User` entity. The entity has a `password` field. It gets serialized to JSON. You just exposed password hashes in your API. This is a real security breach.

**Without Exception Handler:** Each controller throws different exceptions in different formats. The frontend never knows what shape an error will be. Debugging becomes a nightmare.

**Real-world context:** Every enterprise Java codebase uses DTOs and centralized exception handling. Not doing this is the #1 sign of a junior developer. Senior engineers enforce these patterns in code reviews.

---

## Implementation Tasks

### Task 3.1 — Add MapStruct Dependency
```xml
<dependency>
    <groupId>org.mapstruct</groupId>
    <artifactId>mapstruct</artifactId>
    <version>1.5.5.Final</version>
</dependency>
<annotationProcessorPaths>
    <path>
        <groupId>org.mapstruct</groupId>
        <artifactId>mapstruct-processor</artifactId>
        <version>1.5.5.Final</version>
    </path>
    <path>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok</artifactId>
    </path>
    <path>
        <groupId>org.projectlombok</groupId>
        <artifactId>lombok-mapstruct-binding</artifactId>
        <version>0.2.0</version>
    </path>
</annotationProcessorPaths>
```

### Task 3.2 — Create Request DTOs
Create in `dto/request/`:
- `RegisterRequest.java` — name, email, password (with validation annotations)
- `UpdateUserRequest.java` — name, phoneNumber (optional fields)

### Task 3.3 — Create Response DTOs
Create in `dto/response/`:
- `UserResponse.java` — id, name, email, role, active, createdAt (NO password)
- `ApiResponse<T>` — generic wrapper for all API responses

### Task 3.4 — Create the Standard API Response Wrapper
Every response must look like:
```json
// Success
{
  "success": true,
  "data": { ... },
  "message": "User created successfully",
  "timestamp": "2025-01-15T10:30:00Z"
}

// Error
{
  "success": false,
  "error": "USER_NOT_FOUND",
  "message": "No user found with ID: 99",
  "timestamp": "2025-01-15T10:30:00Z"
}
```

### Task 3.5 — Create Custom Exceptions
In `exception/` package:
- `ResourceNotFoundException` (extends `RuntimeException`) — 404
- `DuplicateResourceException` (extends `RuntimeException`) — 409
- `ValidationException` (extends `RuntimeException`) — 400
- `UnauthorizedException` (extends `RuntimeException`) — 401

### Task 3.6 — Create Global Exception Handler
Create `GlobalExceptionHandler.java` annotated with `@RestControllerAdvice`.
Map each exception to a proper HTTP response.

### Task 3.7 — Create UserMapper Interface
Using MapStruct:
```java
@Mapper(componentModel = "spring")
public interface UserMapper {
    UserResponse toResponse(User user);
    User toEntity(RegisterRequest request);
    List<UserResponse> toResponseList(List<User> users);
}
```

### Task 3.8 — Update UserController to Use DTOs
Replace all `User` parameters/returns with `RegisterRequest` / `UserResponse`.
Inject and use `UserMapper`.

### Task 3.9 — Update UserService
Change method signatures to accept DTOs where appropriate.

---

## Folder Structure After Phase 3

```
auth-service/
└── src/main/java/com/travelplanner/authservice/
    ├── controller/
    │   ├── HealthController.java
    │   └── UserController.java            ← UPDATED
    ├── service/
    │   └── UserService.java               ← UPDATED
    ├── repository/
    │   └── UserRepository.java
    ├── entity/
    │   └── User.java
    ├── dto/
    │   ├── request/
    │   │   ├── RegisterRequest.java        ← NEW
    │   │   └── UpdateUserRequest.java      ← NEW
    │   └── response/
    │       ├── UserResponse.java           ← NEW
    │       └── ApiResponse.java            ← NEW
    ├── exception/
    │   ├── ResourceNotFoundException.java  ← NEW
    │   ├── DuplicateResourceException.java ← NEW
    │   ├── ValidationException.java        ← NEW
    │   └── GlobalExceptionHandler.java     ← NEW
    ├── mapper/
    │   └── UserMapper.java                 ← NEW
    ├── config/
    └── util/
```

---

## Design Patterns Introduced

### DTO Pattern (Data Transfer Object)
Separate the API layer from the domain layer. DTOs represent what goes over the wire. Entities represent what's in the database. Never let them be the same class.

**Benefits:**
- Control exactly what's exposed in the API
- Add validation on incoming data without polluting entities
- Change DB schema without changing API (and vice versa)

### Builder Pattern
Use `@Builder` from Lombok on DTOs and response objects. Makes construction readable:
```java
ApiResponse.<UserResponse>builder()
    .success(true)
    .data(userResponse)
    .message("User created")
    .timestamp(Instant.now())
    .build();
```

### Chain of Responsibility (Exception Handler)
`@RestControllerAdvice` implements a chain where each `@ExceptionHandler` method handles a specific exception type. Spring walks down the chain until it finds a matching handler.

---

## Best Practices

1. **Use `@RestControllerAdvice`**, not `@ControllerAdvice`, for REST APIs.
2. **Always include a timestamp** in error responses — makes debugging much easier.
3. **Use error codes** (e.g., `USER_NOT_FOUND`) — frontend can use these to show localized messages.
4. **Never expose stack traces** in production error responses — use them only in logs.
5. **Make `ApiResponse<T>` generic** — reuse it across all services.
6. **Use records for DTOs** where immutability makes sense (Java 16+).
7. **Validate at the controller layer**, not the service layer — fail fast.

---

## Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| Returning Entity from Controller | Exposes passwords, internal fields | Always use DTOs |
| No global exception handler | Inconsistent error format | Add `@RestControllerAdvice` |
| Throwing raw `RuntimeException` | No meaningful error type | Create custom exception classes |
| Writing mapper methods by hand | Error-prone, lots of boilerplate | Use MapStruct |
| Exposing stack traces in response | Security risk, leaks implementation | Log the trace, return only message |
| One generic exception for everything | Loses HTTP semantic (404 vs 409) | Map exceptions to specific status codes |

---

## Testing

### What to Test
1. **Mapper Test**: `toResponse(user)` correctly maps all fields, password is NOT mapped.
2. **Exception Handler Test** (`@WebMvcTest`): When `ResourceNotFoundException` is thrown, verify 404 status and correct JSON structure.
3. **Validation Test**: POST with blank name returns 400 with validation error details.

---

## Git Commit Message

```
refactor: introduce DTOs, mappers, and global exception handling

- Add RegisterRequest and UpdateUserRequest DTOs with validation
- Add UserResponse DTO (excludes password field)
- Add generic ApiResponse<T> wrapper for consistent API responses
- Add MapStruct UserMapper for compile-time object mapping
- Add custom exception classes (ResourceNotFoundException, DuplicateResourceException)
- Add GlobalExceptionHandler with @RestControllerAdvice
- Update UserController and UserService to use DTOs
```

---

## Learning Outcome

After Phase 3 you will:
- Understand why DTOs are non-negotiable in production code
- Know how to use MapStruct for type-safe, compile-time mapping
- Be able to create a global exception handler
- Return consistent API responses across all endpoints
- Handle validation errors gracefully

---

## Mini Challenge

1. Add a validation annotation `@PhoneNumber` that validates 10-digit Indian mobile numbers using a custom `ConstraintValidator`.
2. Add a `fieldErrors` list to your error response for validation errors:
   ```json
   {
     "success": false,
     "error": "VALIDATION_ERROR",
     "message": "Input validation failed",
     "fieldErrors": [
       { "field": "email", "message": "Must be a valid email address" },
       { "field": "name", "message": "Name must be at least 2 characters" }
     ]
   }
   ```
3. Write a test that verifies the `fieldErrors` list is returned correctly.

---

## Interview Questions

1. **What is the purpose of a DTO? Why not return JPA entities directly?**
   > DTOs give you control over what's sent over the wire. Entities may have sensitive fields (passwords), lazy-loaded collections (N+1), bidirectional relationships (infinite loops during JSON serialization), and internal auditing fields. DTOs expose exactly what the API contract defines.

2. **What is MapStruct? How is it different from ModelMapper?**
   > MapStruct generates mapping code at compile time (via annotation processing). ModelMapper uses reflection at runtime. MapStruct is faster, type-safe (compile errors if mapping fails), and works better with Lombok. MapStruct is the industry standard.

3. **What is `@ControllerAdvice`?**
   > A specialization of `@Component` that applies `@ExceptionHandler`, `@ModelAttribute`, and `@InitBinder` globally across all controllers. Allows centralized exception handling instead of repeating try-catch in every controller.

4. **What HTTP status code should a validation error return?**
   > `400 Bad Request`. The client sent invalid data. The server understood the request but couldn't process it because of bad input.

5. **What is the difference between `@RestControllerAdvice` and `@ControllerAdvice`?**
   > `@RestControllerAdvice` = `@ControllerAdvice` + `@ResponseBody`. The response is automatically serialized to JSON. Use `@RestControllerAdvice` for REST APIs.

6. **When should you create a custom exception class?**
   > When you need to: (1) map a specific business condition to a specific HTTP status, (2) carry additional context (field name, resource ID), (3) make exception handling explicit and readable.

7. **What is Jackson? How does Spring Boot use it?**
   > Jackson is a JSON serialization library. Spring Boot auto-configures an `ObjectMapper` bean that serializes Java objects to JSON for response bodies and deserializes JSON to Java objects for request bodies.

8. **What is RFC 7807 (Problem Details)?**
   > A standard for HTTP API error responses, defining fields: `type` (URI), `title`, `status`, `detail`, `instance`. Spring 6 has built-in support via `ProblemDetail` class. Good to know for interviews.

9. **What is a Builder Pattern? Why use it for response objects?**
   > The Builder pattern creates complex objects step-by-step. For DTOs with many fields, `builder()` is more readable than a constructor with 10 parameters. Lombok's `@Builder` generates it automatically.

10. **What is the difference between `@Valid` and `@Validated`?**
    > `@Valid` is standard JSR-303 and validates the annotated object. `@Validated` is Spring-specific and additionally supports group validation and can be placed on the class (for method-level validation). Start with `@Valid`; use `@Validated` when you need validation groups.
