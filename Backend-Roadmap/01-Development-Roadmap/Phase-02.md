# Phase 2 — Database Layer: JPA, Entities & CRUD APIs

> **Duration:** 2–3 days  
> **Difficulty:** Beginner-Intermediate  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 1 Complete ✅

---

## Objective

Connect the auth-service to PostgreSQL. Design and implement the `User` entity. Build full CRUD APIs for user management. Learn how Spring Data JPA eliminates 90% of database boilerplate code.

---

## Concepts to Learn

1. **What is JDBC?** The low-level Java database connectivity API.
2. **What is ORM (Object-Relational Mapping)?** Mapping Java classes to database tables.
3. **What is JPA?** The Java Persistence API specification.
4. **What is Hibernate?** The JPA implementation Spring Boot uses by default.
5. **What is a JPA Entity?** A Java class that maps to a database table.
6. **What is a JPA Repository?** An interface with built-in CRUD methods.
7. **What is Spring Data JPA?** Spring's abstraction on top of JPA/Hibernate.
8. **What is Connection Pooling?** Why we use HikariCP.
9. **What is a database Transaction?** When and why to use `@Transactional`.
10. **What is the N+1 problem in JPA?** The most common JPA performance trap.
11. **What is database Validation?** `NOT NULL`, `UNIQUE`, `CHECK` constraints.
12. **What is Bean Validation?** `@NotNull`, `@Email`, `@Size` on DTOs.

---

## Why This Matters

Every enterprise application needs persistent data storage. Understanding JPA properly means:
- You never write SQL for basic operations
- You can model complex relationships (OneToMany, ManyToOne)
- You catch the N+1 problem before it kills performance in production
- You understand transactions, which are critical for financial applications

**Real-world context:** At every Java company, the database layer is where most performance bugs originate. Knowing JPA deeply is what separates junior from mid-level engineers.

---

## Implementation Tasks

### Task 2.1 — Set Up PostgreSQL
- Install PostgreSQL (or use Docker)
- Create database: `auth_db`
- Create user: `travelplanner` with password

### Task 2.2 — Add Dependencies to pom.xml
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-jpa</artifactId>
</dependency>
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>
```

### Task 2.3 — Configure Database Connection
```properties
# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/auth_db
spring.datasource.username=travelplanner
spring.datasource.password=your_password
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect

# Connection Pool (HikariCP)
spring.datasource.hikari.maximum-pool-size=10
spring.datasource.hikari.minimum-idle=5
spring.datasource.hikari.connection-timeout=30000
```

### Task 2.4 — Create the User Entity
Create `User.java` in `entity/` package. Study each annotation:
```
@Entity         → This class maps to a table
@Table          → Specify table name and constraints
@Id             → Primary key
@GeneratedValue → Auto-generate IDs
@Column         → Column configuration
@CreationTimestamp → Auto-set creation time
@UpdateTimestamp   → Auto-set update time
```

Fields to include: `id`, `name`, `email`, `password`, `role`, `active`, `createdAt`, `updatedAt`

### Task 2.5 — Create the User Repository
Create `UserRepository.java` in `repository/` package.
- Extend `JpaRepository<User, Long>`
- Add custom finder: `Optional<User> findByEmail(String email)`
- Add custom finder: `boolean existsByEmail(String email)`

### Task 2.6 — Create a User Service
Create `UserService.java` in `service/` package.
- `createUser(User user)` — saves to database
- `getUserById(Long id)` — returns user or throws exception
- `getAllUsers()` — returns list of all users
- `updateUser(Long id, User user)` — updates user
- `deleteUser(Long id)` — soft delete (set `active = false`)

### Task 2.7 — Create User REST Controller
Create `UserController.java` in `controller/` package.
- Wire to UserService via constructor injection
- Build all CRUD endpoints (see APIs section below)

### Task 2.8 — Add Validation
Add `@Valid` to controller method parameters.
Annotate entity fields with validation constraints.

### Task 2.9 — Test All Endpoints with Postman
Test each endpoint. Verify database changes using a DB viewer (DBeaver or pgAdmin).

---

## Folder Structure After Phase 2

```
auth-service/
└── src/main/java/com/travelplanner/authservice/
    ├── AuthServiceApplication.java
    ├── controller/
    │   ├── HealthController.java
    │   └── UserController.java           ← NEW
    ├── service/
    │   └── UserService.java              ← NEW
    ├── repository/
    │   └── UserRepository.java           ← NEW
    ├── entity/
    │   └── User.java                     ← NEW
    ├── dto/
    ├── exception/
    ├── config/
    └── util/
```

---

## APIs to Build

### Create User

| Property | Value |
|----------|-------|
| Method | POST |
| Endpoint | `/api/v1/users` |
| Auth Required | No (Phase 4 will add auth) |

**Request Body:**
```json
{
  "name": "Satyam Kumar",
  "email": "satyam@example.com",
  "password": "securePassword123"
}
```

**Response (201 Created):**
```json
{
  "id": 1,
  "name": "Satyam Kumar",
  "email": "satyam@example.com",
  "role": "USER",
  "active": true,
  "createdAt": "2025-01-15T10:30:00Z"
}
```

**Validation:**
- `name`: Not blank, 2–100 characters
- `email`: Valid email format, must be unique
- `password`: Not blank, minimum 8 characters

**Status Codes:**
- `201 Created` — User created
- `400 Bad Request` — Validation failed
- `409 Conflict` — Email already exists

---

### Get User by ID

| Property | Value |
|----------|-------|
| Method | GET |
| Endpoint | `/api/v1/users/{id}` |

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Satyam Kumar",
  "email": "satyam@example.com",
  "role": "USER",
  "active": true,
  "createdAt": "2025-01-15T10:30:00Z"
}
```

**Status Codes:**
- `200 OK` — User found
- `404 Not Found` — No user with that ID

---

### Get All Users

| Property | Value |
|----------|-------|
| Method | GET |
| Endpoint | `/api/v1/users` |

**Response (200 OK):**
```json
[
  { "id": 1, "name": "Satyam Kumar", ... },
  { "id": 2, "name": "Riya Sharma", ... }
]
```

---

### Update User

| Property | Value |
|----------|-------|
| Method | PUT |
| Endpoint | `/api/v1/users/{id}` |

**Request Body:**
```json
{
  "name": "Satyam K",
  "email": "satyam.k@example.com"
}
```

---

### Delete User (Soft Delete)

| Property | Value |
|----------|-------|
| Method | DELETE |
| Endpoint | `/api/v1/users/{id}` |

**Response (204 No Content)**

> **Note:** Never hard-delete users. Set `active = false` (soft delete). This is standard in production systems.

---

## Database Changes

### Table: `users`

| Column | Type | Constraints |
|--------|------|-------------|
| `id` | BIGSERIAL | PRIMARY KEY |
| `name` | VARCHAR(100) | NOT NULL |
| `email` | VARCHAR(255) | NOT NULL, UNIQUE |
| `password` | VARCHAR(255) | NOT NULL |
| `role` | VARCHAR(50) | NOT NULL, DEFAULT 'USER' |
| `active` | BOOLEAN | NOT NULL, DEFAULT true |
| `created_at` | TIMESTAMP | NOT NULL |
| `updated_at` | TIMESTAMP | NOT NULL |

**Index:** `CREATE INDEX idx_users_email ON users(email);`

---

## Design Patterns Introduced

### Repository Pattern
Hides database access behind an interface. The service layer doesn't know whether data comes from PostgreSQL, MySQL, or MongoDB. You could swap the database by changing just the repository implementation.

### Active Record vs Repository
- **Active Record**: Entity knows how to save itself (`user.save()`)
- **Repository Pattern**: Separate class handles persistence (`userRepository.save(user)`)
- Spring Data JPA uses Repository Pattern.

### Soft Delete Pattern
Never delete important records. Set a boolean flag (`active = false`). This:
- Preserves data for auditing
- Enables recovery
- Prevents foreign key violations
- Standard in financial, healthcare, and e-commerce systems

---

## Best Practices

1. **Never store plain-text passwords** — Phase 4 adds BCrypt. But design for it now: keep `password` as VARCHAR(255) to fit the BCrypt hash.
2. **Use `Optional<User>`** for findById — never return null.
3. **Add `@Transactional` on service write methods** — ensures DB operations are atomic.
4. **Use `ddl-auto=update` only in development** — In production, use Flyway migrations.
5. **Always add indexes on columns you query by** — `email` will be queried constantly.
6. **Don't return the password field in responses** — even hashed. This is a security principle.

---

## Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| Returning Entity directly from Controller | Exposes internal fields (password hash!) | Use DTOs (Phase 3) |
| Using `ddl-auto=create-drop` | Wipes database on every restart | Use `update` in dev, migrations in prod |
| Not using `Optional` for queries | NullPointerException in production | Always `findById()` returns `Optional<T>` |
| Calling `findAll()` without pagination | Returns millions of records | Add `Pageable` parameter |
| Forgetting `@Transactional` on multi-step operations | Partial DB updates on failure | Mark service methods as `@Transactional` |
| N+1 problem with lazy loading | Thousands of queries instead of one | Use `JOIN FETCH` or `@EntityGraph` |

---

## Testing

### What to Test
1. **Repository Test** (`@DataJpaTest`)
   - `findByEmail` returns correct user
   - `existsByEmail` returns true for existing email
   - Duplicate email throws exception

2. **Service Test** (Mockito unit test)
   - `createUser` calls `userRepository.save()`
   - `getUserById` throws exception for unknown ID
   - `deleteUser` sets `active = false`

3. **Controller Test** (`@WebMvcTest`)
   - POST with valid data returns 201
   - POST with missing email returns 400
   - GET unknown ID returns 404

---

## Git Commit Message

```
feat: add user entity, repository, service, and CRUD endpoints

- Add PostgreSQL + JPA + Validation dependencies
- Create User entity with auditing fields (createdAt, updatedAt)
- Create UserRepository with custom finders
- Create UserService with soft delete support
- Add UserController with full CRUD endpoints
- Add Bean Validation on request inputs
- Configure HikariCP connection pool
```

---

## Learning Outcome

After Phase 2 you will:
- Understand JPA entities and how they map to database tables
- Know how to use Spring Data JPA repositories
- Be able to write CRUD APIs connected to a real database
- Understand soft delete and why it matters in production
- Know the Repository pattern and its benefits
- Understand database connection pooling

---

## Mini Challenge

1. Add a `phoneNumber` field to the `User` entity (optional field, must be 10 digits if provided)
2. Add `GET /api/v1/users?active=true` — returns only active users
3. Add `GET /api/v1/users?page=0&size=10` — paginated response using Spring's `Pageable`
4. Write a test that verifies paginated results have a maximum of 10 users
5. Commit with a proper message

---

## Interview Questions

1. **What is the difference between JPA and Hibernate?**
   > JPA is a specification (interface). Hibernate is the most popular implementation. Spring Boot uses Hibernate by default.

2. **What is `spring.jpa.hibernate.ddl-auto`? What are the options?**
   > Controls schema generation. Options: `none` (do nothing), `validate` (verify schema matches entities), `update` (add missing columns), `create` (drop and recreate), `create-drop` (drop on shutdown). Use `none` + Flyway in production.

3. **What is the N+1 problem in JPA?**
   > If you have 100 Users each with a collection of Trips, and you call `user.getTrips()` for each user, JPA fires 1 query to get users + 100 queries to get trips = 101 queries. Fix: use `JOIN FETCH` or `@EntityGraph`.

4. **What is `@Transactional`? Why is it important?**
   > Wraps a method in a database transaction. If any step fails, all DB changes are rolled back. Without it, you can have partial updates (some records saved, some not) which corrupts data.

5. **What is the difference between `save()` and `saveAndFlush()`?**
   > `save()` stages the change and writes to DB at transaction commit or when Hibernate decides to flush. `saveAndFlush()` immediately writes to DB. Use `save()` for normal operations; `saveAndFlush()` when you need the record in DB immediately (e.g., for a sub-query in the same transaction).

6. **What is HikariCP? Why do we need a connection pool?**
   > HikariCP is a database connection pool. Creating a DB connection is expensive (100ms+). A connection pool keeps a set of open connections ready, reducing latency from 100ms to <1ms per query. Spring Boot uses HikariCP by default.

7. **What is `Optional<T>` and why is it better than returning null?**
   > `Optional<T>` is a container that may or may not contain a value. Forces the caller to handle the "not found" case explicitly. Eliminates NullPointerExceptions — one of the most common production bugs in Java.

8. **What is soft delete? When would you use it?**
   > Instead of physically removing a record, you mark it as deleted (e.g., `active = false`, `deleted_at = now()`). Used when you need audit trails, data recovery, or have foreign key dependencies. Standard in financial systems, e-commerce, and healthcare.

9. **What is Bean Validation? Name 5 common annotations.**
   > A standard (JSR-303) for validating object fields. Common annotations: `@NotNull`, `@NotBlank`, `@Email`, `@Size(min=2, max=100)`, `@Min`, `@Max`, `@Pattern`. Triggered in controllers with `@Valid`.

10. **What is the difference between `@Column(nullable = false)` and `@NotNull`?**
    > `@Column(nullable = false)` is a database constraint (DDL level — Hibernate adds `NOT NULL` to the SQL). `@NotNull` is a Bean Validation constraint (application level — throws exception before hitting the DB). Use both for defense in depth.
