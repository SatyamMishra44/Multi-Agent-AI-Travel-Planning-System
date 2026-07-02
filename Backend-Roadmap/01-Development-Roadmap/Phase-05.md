# Phase 5 — Authorization: Roles, RBAC & Method Security

> **Duration:** 1–2 days  
> **Difficulty:** Intermediate  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 4 Complete ✅

---

## Objective

Add role-based access control (RBAC) to the system. Define USER and ADMIN roles. Protect specific endpoints so only the right roles can access them. Implement both URL-level and method-level security.

---

## Concepts to Learn

1. **What is Authorization?** Different from authentication.
2. **What is RBAC?** Role-Based Access Control.
3. **What is `GrantedAuthority` in Spring Security?**
4. **What is `@PreAuthorize`?** Method-level security.
5. **What is `@Secured`?** Alternative to `@PreAuthorize`.
6. **What is SpEL?** Spring Expression Language used in `@PreAuthorize`.
7. **What is the difference between URL-based and method-based security?**
8. **What is `@EnableMethodSecurity`?**
9. **What is the principle of least privilege?**

---

## Why This Matters

Authentication says *who* you are. Authorization says *what* you can do. Without proper authorization:
- Any logged-in user can delete other users
- Regular users can access admin dashboards
- Users can see each other's travel plans

**Real-world context:** RBAC is the standard for enterprise systems. Hospital systems restrict doctors from accessing patient billing. E-commerce admins can refund orders; customers cannot. This is role-based access control.

---

## Implementation Tasks

### Task 5.1 — Define Roles as Enum
Create `Role.java` in `entity/` or `enums/`:
```java
public enum Role {
    USER,
    ADMIN,
    MODERATOR
}
```

### Task 5.2 — Update User Entity
Change `role` field from `String` to `Role` enum.
Use `@Enumerated(EnumType.STRING)` to store "USER" string in DB.

### Task 5.3 — Update UserDetailsService
Include role in authorities:
```java
return org.springframework.security.core.userdetails.User.builder()
    .username(user.getEmail())
    .password(user.getPassword())
    .roles(user.getRole().name())  // Creates "ROLE_USER" or "ROLE_ADMIN"
    .build();
```

### Task 5.4 — Add Role Claim to JWT
Include role in JWT payload during token generation:
```java
claims.put("role", userDetails.getAuthorities()...);
```

### Task 5.5 — Configure URL-Level Authorization
In `SecurityConfig`, add role restrictions:
```java
.requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
.requestMatchers(HttpMethod.DELETE, "/api/v1/users/**").hasRole("ADMIN")
.requestMatchers("/api/v1/users/me").hasAnyRole("USER", "ADMIN")
```

### Task 5.6 — Enable Method Security
Add `@EnableMethodSecurity` to `SecurityConfig`.

### Task 5.7 — Protect Service Methods
Use `@PreAuthorize` on service or controller methods:
```java
@PreAuthorize("hasRole('ADMIN')")
public List<UserResponse> getAllUsers() { ... }

@PreAuthorize("hasRole('ADMIN') or #id == authentication.principal.id")
public UserResponse getUserById(Long id) { ... }
```

### Task 5.8 — Create Admin Seeder
Create a `DataInitializer.java` (`@Component` implementing `CommandLineRunner`) that creates an admin user on startup if none exists.

### Task 5.9 — Test Role Boundaries
- USER token → `GET /api/v1/users` → 403 Forbidden
- ADMIN token → `GET /api/v1/users` → 200 OK
- USER token → `DELETE /api/v1/users/2` → 403 Forbidden
- ADMIN token → `DELETE /api/v1/users/2` → 204 No Content

---

## APIs to Add / Modify

### Admin: Get All Users
| Property | Value |
|----------|-------|
| Method | GET |
| Endpoint | `/api/v1/admin/users` |
| Auth | ADMIN role required |

### Admin: Delete User
| Property | Value |
|----------|-------|
| Method | DELETE |
| Endpoint | `/api/v1/admin/users/{id}` |
| Auth | ADMIN role required |

### Admin: Change User Role
| Property | Value |
|----------|-------|
| Method | PUT |
| Endpoint | `/api/v1/admin/users/{id}/role` |
| Auth | ADMIN role required |

**Request:** `{ "role": "MODERATOR" }`

---

## Design Patterns Introduced

### Strategy Pattern (Authorization)
Spring Security uses different authorization strategies: URL-based (`requestMatchers`), method-based (`@PreAuthorize`), object-based (ACL). You choose which strategy fits each protection requirement.

### Principle of Least Privilege
Every user should have the minimum access needed. Never give USER role admin privileges "just in case." Default to restricted access, then open up.

---

## Best Practices

1. **Prefer method-level security** (`@PreAuthorize`) over URL patterns — more precise.
2. **Use `ROLE_` prefix** in `GrantedAuthority` by convention (Spring adds it automatically with `.roles()`).
3. **Store role in JWT claims** — avoid a DB lookup on every request just to check roles.
4. **Use enum for roles**, not Strings — prevents typos.
5. **Seed admin user via `CommandLineRunner`** — don't rely on manual DB inserts.

---

## Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| Storing roles as plain strings | Typos, no IDE support | Use enum |
| Checking roles in business logic with if-else | Scattered, error-prone | Use `@PreAuthorize` |
| Giving every user ADMIN by default | Massive security hole | Default to USER role |
| Using `hasAuthority("ADMIN")` vs `hasRole("ADMIN")` | Common confusion | `hasRole("ADMIN")` auto-prepends `ROLE_` prefix |

---

## Git Commit Message

```
feat: add role-based authorization (RBAC) with method security

- Add Role enum (USER, ADMIN, MODERATOR)
- Update User entity to use Role enum with @Enumerated
- Add role claim to JWT token payload
- Configure URL-level authorization in SecurityConfig
- Enable @EnableMethodSecurity for method-level protection
- Add @PreAuthorize annotations to admin endpoints
- Add DataInitializer to seed admin user on startup
- Add AdminController for user management operations
```

---

## Learning Outcome

After Phase 5 you will:
- Implement RBAC in a Spring Security application
- Use both URL-level and method-level authorization
- Use SpEL expressions in `@PreAuthorize`
- Understand the Principle of Least Privilege
- Design admin vs user access boundaries

---

## Mini Challenge

1. Add a `MODERATOR` role that can read all users but cannot delete them.
2. Implement `@PostAuthorize("returnObject.email == authentication.name")` on `getUserById()` so a USER can only get their own profile, and an ADMIN can get anyone's.
3. Write tests for all three roles against the `getAllUsers()` endpoint.

---

## Interview Questions

1. **What is the difference between authentication and authorization?**
2. **What is RBAC? Give a real-world example.**
3. **What is `@PreAuthorize`? What is SpEL?**
4. **What is the difference between `hasRole()` and `hasAuthority()`?**
5. **What is `@EnableMethodSecurity`? What does it replace?**
6. **How do you restrict a user to only access their own data (not others)?**
7. **What is the Principle of Least Privilege?**
8. **What is `@Secured` vs `@PreAuthorize`?**
9. **How do you test Spring Security authorization in unit tests?**
10. **What would you do if a user's role needs to change and they're already logged in with a JWT?**
