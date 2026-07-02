# Phase 4 — Authentication: JWT + Spring Security

> **Duration:** 3–4 days  
> **Difficulty:** Intermediate-Advanced  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 3 Complete ✅

---

## Objective

Implement production-grade authentication using Spring Security 6 and JSON Web Tokens (JWT). Users should be able to register, log in, and receive a token that authenticates future requests.

This is the most critical phase. Authentication is the front door of your entire system.

---

## Concepts to Learn

1. **What is Authentication vs Authorization?** The crucial difference.
2. **What is Spring Security?** How does it work under the hood?
3. **What is the Security Filter Chain?** How does Spring Security intercept requests?
4. **What is a JWT?** Three parts: Header, Payload, Signature.
5. **How does JWT verification work?** Public key vs secret key (HMAC).
6. **What is BCrypt?** Why do we hash passwords? What is a salt?
7. **What is UserDetailsService?** Spring Security's way of loading users.
8. **What is `OncePerRequestFilter`?** How to write a JWT filter.
9. **What is `SecurityContext`?** How Spring stores the current user.
10. **What is a Refresh Token?** Why is it needed?
11. **What is the difference between stateful and stateless authentication?**

---

## Why This Matters

Authentication is the #1 attack surface for web applications. A flawed auth implementation can:
- Allow attackers to impersonate any user
- Expose all user data
- Bypass admin controls

**Real-world context:** Spring Security is used in banking applications (HDFC, ICICI), e-commerce (Flipkart), and government systems. JWT is the standard for stateless microservice authentication. Every Java backend job requires strong Spring Security knowledge.

---

## How JWT Works (Understand This Deeply)

```
1. User sends: POST /auth/login { email, password }
   
2. Server:
   - Finds user in DB by email
   - Verifies password with BCrypt
   - Creates JWT: header.payload.signature
     - Header: { "alg": "HS256", "typ": "JWT" }
     - Payload: { "sub": "user@email.com", "id": 1, "role": "USER", "exp": 1700000000 }
     - Signature: HMAC_SHA256(header + payload, secretKey)
   
3. Server returns: { "token": "eyJ...", "refreshToken": "..." }
   
4. Client stores token (localStorage or HttpOnly cookie)
   
5. Client sends every request with:
   Authorization: Bearer eyJ...
   
6. Server JWT Filter:
   - Extracts token from header
   - Verifies signature using secretKey
   - Checks expiry
   - Loads user from DB
   - Sets authentication in SecurityContext
   
7. Controller executes (user is authenticated)
```

---

## Implementation Tasks

### Task 4.1 — Add Security Dependencies
```xml
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-security</artifactId>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.12.3</version>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-impl</artifactId>
    <version>0.12.3</version>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-jackson</artifactId>
    <version>0.12.3</version>
    <scope>runtime</scope>
</dependency>
```

### Task 4.2 — Configure JWT Properties
```properties
# JWT
app.jwt.secret=your-256-bit-secret-key-must-be-very-long-and-random
app.jwt.expiration=86400000
app.jwt.refresh-expiration=604800000
```

> **Never** hardcode the secret. Always use environment variables or application properties (moved to a secret manager in Phase 15).

### Task 4.3 — Create JwtService (Utility Class)
In `util/` or `security/`:
- `generateToken(UserDetails userDetails)` → creates JWT
- `generateRefreshToken(UserDetails userDetails)` → creates refresh JWT
- `extractUsername(String token)` → gets subject from JWT
- `isTokenValid(String token, UserDetails userDetails)` → validates
- `isTokenExpired(String token)` → checks expiry

### Task 4.4 — Implement UserDetailsService
Create `CustomUserDetailsService.java`:
- Implements Spring's `UserDetailsService`
- `loadUserByUsername(String email)` → loads user from DB by email
- Returns Spring's `UserDetails` object

### Task 4.5 — Create Security Configuration
Create `SecurityConfig.java` annotated with `@Configuration` and `@EnableWebSecurity`:
- Configure `SecurityFilterChain` bean
- Set session management to `STATELESS` (no sessions — JWT is stateless)
- Disable CSRF (not needed for stateless APIs)
- Whitelist public endpoints: `/api/v1/auth/**`, `/actuator/**`
- Protect all other endpoints
- Add `JwtAuthenticationFilter` before `UsernamePasswordAuthenticationFilter`

### Task 4.6 — Create JWT Authentication Filter
Create `JwtAuthenticationFilter.java` extending `OncePerRequestFilter`:
- Extract JWT from `Authorization: Bearer <token>` header
- Validate token
- Load user from DB
- Set `UsernamePasswordAuthenticationToken` in `SecurityContextHolder`

### Task 4.7 — Create Auth Service
Create `AuthService.java`:
- `register(RegisterRequest)` → creates user, returns JWT
- `login(LoginRequest)` → validates credentials, returns JWT + refresh token
- `refreshToken(String refreshToken)` → validates refresh token, returns new access token

### Task 4.8 — Create Auth Controller
Create `AuthController.java`:
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `POST /api/v1/auth/refresh`

### Task 4.9 — Hash Passwords
In `AuthService.register()`, hash the password with BCrypt before saving:
```java
user.setPassword(passwordEncoder.encode(request.getPassword()));
```

### Task 4.10 — Protect Existing User Endpoints
Verify that `GET /api/v1/users` now returns 403 without a valid token.

---

## Folder Structure After Phase 4

```
auth-service/
└── src/main/java/com/travelplanner/authservice/
    ├── controller/
    │   ├── AuthController.java            ← NEW
    │   └── UserController.java
    ├── service/
    │   ├── AuthService.java               ← NEW
    │   └── UserService.java
    ├── repository/
    │   └── UserRepository.java
    ├── entity/
    │   └── User.java
    ├── dto/
    │   ├── request/
    │   │   ├── RegisterRequest.java
    │   │   ├── LoginRequest.java          ← NEW
    │   │   └── RefreshTokenRequest.java   ← NEW
    │   └── response/
    │       ├── AuthResponse.java          ← NEW
    │       ├── UserResponse.java
    │       └── ApiResponse.java
    ├── exception/
    │   ├── GlobalExceptionHandler.java
    │   └── ...
    ├── security/
    │   ├── JwtService.java                ← NEW
    │   ├── JwtAuthenticationFilter.java   ← NEW
    │   ├── CustomUserDetailsService.java  ← NEW
    │   └── SecurityConfig.java            ← NEW
    ├── mapper/
    │   └── UserMapper.java
    └── util/
```

---

## APIs to Build

### Register

| Property | Value |
|----------|-------|
| Method | POST |
| Endpoint | `/api/v1/auth/register` |
| Auth | Not required |

**Request:**
```json
{
  "name": "Satyam Kumar",
  "email": "satyam@example.com",
  "password": "SecurePass@123"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiJ9...",
    "tokenType": "Bearer",
    "expiresIn": 86400000,
    "user": {
      "id": 1,
      "name": "Satyam Kumar",
      "email": "satyam@example.com",
      "role": "USER"
    }
  },
  "message": "Registration successful"
}
```

---

### Login

| Property | Value |
|----------|-------|
| Method | POST |
| Endpoint | `/api/v1/auth/login` |
| Auth | Not required |

**Request:**
```json
{
  "email": "satyam@example.com",
  "password": "SecurePass@123"
}
```

**Response (200 OK):** — Same shape as register response.

**Error Cases:**
- Invalid email → `404 Not Found`
- Wrong password → `401 Unauthorized` (say "invalid credentials", never reveal which field is wrong)

---

### Refresh Token

| Property | Value |
|----------|-------|
| Method | POST |
| Endpoint | `/api/v1/auth/refresh` |

**Request:**
```json
{ "refreshToken": "eyJ..." }
```

**Response:** New access token.

---

## Database Changes

### Add `refresh_tokens` table

| Column | Type | Constraints |
|--------|------|-------------|
| `id` | BIGSERIAL | PRIMARY KEY |
| `token` | TEXT | NOT NULL |
| `user_id` | BIGINT | FK → users.id |
| `expires_at` | TIMESTAMP | NOT NULL |
| `revoked` | BOOLEAN | DEFAULT false |
| `created_at` | TIMESTAMP | NOT NULL |

---

## Design Patterns Introduced

### Filter Chain Pattern
Spring Security uses a chain of filters. Each filter does one thing: CORS, CSRF, JWT validation, etc. Your custom JWT filter plugs into this chain.

### Strategy Pattern
`UserDetailsService` is a strategy interface. You provide the implementation (`CustomUserDetailsService`). Spring Security calls it when it needs to load a user. You can swap implementations without changing the Security config.

### Template Method (via `OncePerRequestFilter`)
`OncePerRequestFilter` provides a template: it guarantees `doFilterInternal()` is called exactly once per request. You implement the specific logic.

---

## Best Practices

1. **Never log JWT tokens** — they are credentials.
2. **Use short access token expiry** (15–60 minutes) + long refresh token (7–30 days).
3. **Never reveal which field caused auth failure** — always say "invalid credentials".
4. **Use `HMAC-SHA256` for JWTs** — not `none`, not `RS256` unless you need public key verification.
5. **Store refresh tokens in the database** — so you can revoke them.
6. **Use `@Value` to inject JWT secret** — never hardcode it.
7. **Hash passwords with BCrypt (strength 12)** — never MD5, never SHA-1, never plain text.
8. **Set `STATELESS` session** — confirms no server-side session is created.

---

## Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| Storing JWT in localStorage | XSS attacks can steal it | Use HttpOnly cookies or short-lived tokens |
| Not validating token expiry | Expired tokens still work | Always check `exp` claim |
| Hardcoding JWT secret | Version control exposes it | Use env variables or secrets manager |
| Using MD5 for password hashing | Easily reversible | Use BCrypt (strength >= 12) |
| Returning "wrong password" error | Username enumeration attack | Always say "invalid credentials" |
| Not handling token revocation | Stolen tokens work until expiry | Maintain token blacklist in Redis |

---

## Testing

### What to Test
1. **Unit: JwtService** — generate token, extract username, verify validity, verify expiry.
2. **Integration: AuthController**
   - Register → 201 with token
   - Register with duplicate email → 409
   - Login with wrong password → 401
   - Access protected endpoint without token → 403
   - Access protected endpoint with valid token → 200

---

## Git Commit Message

```
feat: implement JWT authentication with Spring Security 6

- Add Spring Security 6 and JJWT 0.12.3 dependencies
- Create JwtService for token generation and validation
- Create CustomUserDetailsService to load users from DB
- Create JwtAuthenticationFilter extending OncePerRequestFilter
- Configure SecurityFilterChain: stateless session, public routes
- Add AuthController with register, login, and refresh endpoints
- Hash passwords with BCrypt before storing
- Store refresh tokens in DB with revocation support
```

---

## Learning Outcome

After Phase 4 you will:
- Understand JWT structure and verification deeply
- Know how Spring Security's filter chain works
- Implement stateless authentication for REST APIs
- Hash passwords correctly with BCrypt
- Handle authentication errors securely

---

## Mini Challenge

1. Add a `POST /api/v1/auth/logout` endpoint that:
   - Takes the refresh token
   - Marks it as `revoked = true` in the database
   - Returns 200 OK
2. Modify the JWT filter to check if the token is in a Redis blacklist (for future token revocation).
3. Add a `GET /api/v1/auth/me` endpoint that returns the currently authenticated user's profile (uses the JWT to identify them).

---

## Interview Questions

1. **What is the difference between Authentication and Authorization?**
   > Authentication: Verifying who you are (login). Authorization: Verifying what you're allowed to do (roles/permissions). Spring Security handles both.

2. **How does JWT work? What are its three parts?**
   > Header (algorithm + type), Payload (claims: subject, expiry, roles), Signature (HMAC of header + payload using secret key). The signature verifies the token wasn't tampered with.

3. **Why is JWT stateless? What are the tradeoffs?**
   > Stateless = server doesn't store session. Any server instance can validate the token. Tradeoff: can't instantly revoke a token without a blacklist. Good for scalability, bad for instant revocation.

4. **What is BCrypt? What is a salt?**
   > BCrypt is an adaptive hashing algorithm for passwords. A salt is random data added before hashing — ensures two identical passwords produce different hashes. BCrypt automatically generates and embeds the salt.

5. **What is `SecurityFilterChain` in Spring Security 6?**
   > A bean that defines the security rules: which endpoints are public, which require auth, session management, CSRF, and the filter chain. Replaced `WebSecurityConfigurerAdapter` (deprecated in Spring Security 6).

6. **Why do we use `OncePerRequestFilter` for the JWT filter?**
   > Guarantees the filter runs exactly once per request, even with request dispatching (forwards/includes). Prevents duplicate processing.

7. **What is `SecurityContextHolder`? How does it work?**
   > A thread-local storage for the current user's authentication object. Once set by the JWT filter, Spring Security uses it throughout the request to know who is calling.

8. **What is `UserDetailsService`?**
   > An interface with one method: `loadUserByUsername(String username)`. Spring Security calls it during authentication to load user details from your data source (DB, LDAP, etc.).

9. **What is the difference between access token and refresh token?**
   > Access token: short-lived (15min–1h), sent with every API request. Refresh token: long-lived (7–30 days), only sent to `/auth/refresh` to get a new access token. Limits exposure if access token is stolen.

10. **How would you invalidate a JWT before its expiry?**
    > Options: (1) Token blacklist in Redis — check blacklist on every request. (2) Token versioning — store a `tokenVersion` in DB, increment on logout, validate version in JWT claim. (3) Short expiry + refresh tokens.
