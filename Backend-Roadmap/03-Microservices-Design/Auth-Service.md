# Auth Service — Complete Specification

## Responsibility
Handles all authentication and authorization concerns. Issues and validates JWT tokens. Manages refresh token lifecycle.

## Port
`8081`

## Database
`auth_db` — PostgreSQL

## What It Owns
- User credentials (email, hashed password)
- Roles (USER, ADMIN, MODERATOR)
- Refresh tokens (with revocation)
- Token blacklist (via Redis)

## What It Does NOT Own
- User profiles (name, phone) → User Service
- Travel history → Trip Service
- Preferences → User Service

---

## Entities

### AppUser
```
id          BIGSERIAL PRIMARY KEY
email       VARCHAR(255) NOT NULL UNIQUE
password    VARCHAR(255) NOT NULL        ← BCrypt hash
role        VARCHAR(50)  NOT NULL DEFAULT 'USER'
active      BOOLEAN      NOT NULL DEFAULT true
created_at  TIMESTAMP    NOT NULL
updated_at  TIMESTAMP    NOT NULL
```

### RefreshToken
```
id          BIGSERIAL PRIMARY KEY
token       TEXT         NOT NULL UNIQUE
user_id     BIGINT       NOT NULL        ← FK to app_users
expires_at  TIMESTAMP    NOT NULL
revoked     BOOLEAN      NOT NULL DEFAULT false
created_at  TIMESTAMP    NOT NULL
```

---

## Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/v1/auth/register` | Public | Register new user |
| POST | `/api/v1/auth/login` | Public | Login and get tokens |
| POST | `/api/v1/auth/refresh` | Public | Get new access token |
| POST | `/api/v1/auth/logout` | JWT | Revoke refresh token |
| GET | `/api/v1/auth/me` | JWT | Current user info |
| POST | `/api/v1/auth/validate` | Internal | Validate token (called by Gateway) |

---

## Events Published

| Event | Topic | When |
|-------|-------|------|
| `UserRegisteredEvent` | `user-registered` | After successful registration |

## Events Consumed
None.

---

## Dependencies
- PostgreSQL (auth_db)
- Redis (token blacklist)
- Eureka (service discovery)
- Config Server (configuration)

---

## Technology
- Spring Boot 3.2
- Spring Security 6
- JJWT 0.12.3
- Spring Data JPA
- PostgreSQL Driver
- Spring Data Redis

---

## Scalability Notes
- Stateless (JWT) → can run multiple instances
- Redis blacklist is shared across instances
- Refresh tokens in DB are shared across instances
