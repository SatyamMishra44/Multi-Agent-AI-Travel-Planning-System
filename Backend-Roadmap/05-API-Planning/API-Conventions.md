# API Conventions

> Every API in this system follows these rules. Consistency is critical.

---

## Base URL

```
Development: http://localhost:8080
All requests go through the API Gateway.
```

---

## Versioning

All APIs are versioned with `/api/v1/` prefix.

**Why?** When you need to make breaking changes, you can release `/api/v2/` without breaking existing clients.

```
/api/v1/auth/login     ← Current version
/api/v2/auth/login     ← Future version (different response shape)
```

---

## Standard Response Format

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "message": "Operation completed successfully",
  "timestamp": "2025-01-15T10:30:00Z"
}
```

### Error Response
```json
{
  "success": false,
  "error": "ERROR_CODE",
  "message": "Human-readable description",
  "timestamp": "2025-01-15T10:30:00Z"
}
```

### Validation Error Response (400)
```json
{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "Input validation failed",
  "fieldErrors": [
    {
      "field": "email",
      "rejectedValue": "notanemail",
      "message": "Must be a valid email address"
    },
    {
      "field": "budget",
      "rejectedValue": -1000,
      "message": "Budget must be positive"
    }
  ],
  "timestamp": "2025-01-15T10:30:00Z"
}
```

### Paginated Response
```json
{
  "success": true,
  "data": {
    "content": [ ... ],
    "page": 0,
    "size": 10,
    "totalElements": 47,
    "totalPages": 5,
    "last": false
  }
}
```

---

## HTTP Status Codes

| Code | When to Use |
|------|------------|
| 200 OK | Successful GET, PUT |
| 201 Created | Successful POST (resource created) |
| 204 No Content | Successful DELETE |
| 400 Bad Request | Validation error, malformed JSON |
| 401 Unauthorized | No/invalid JWT token |
| 403 Forbidden | Valid JWT but insufficient role |
| 404 Not Found | Resource doesn't exist |
| 409 Conflict | Duplicate resource (e.g., email already exists) |
| 429 Too Many Requests | Rate limit exceeded |
| 500 Internal Server Error | Unexpected server error |
| 503 Service Unavailable | Upstream service (Gemini) is down |

---

## Naming Conventions

| Rule | Example |
|------|---------|
| Use nouns, not verbs | `/api/v1/trips` not `/api/v1/createTrip` |
| Use plural for collections | `/api/v1/users` not `/api/v1/user` |
| Use kebab-case for multi-word | `/api/v1/trip-preferences` |
| Use path params for resource ID | `/api/v1/trips/{id}` |
| Use query params for filters | `/api/v1/trips?status=READY&page=0` |
| Use POST for actions | `/api/v1/trips/{id}/generate` |

---

## Authentication Header

```
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

---

## Error Codes Reference

| Code | HTTP Status | Meaning |
|------|------------|---------|
| `VALIDATION_ERROR` | 400 | Bean validation failed |
| `INVALID_CREDENTIALS` | 401 | Wrong email or password |
| `TOKEN_EXPIRED` | 401 | JWT has expired |
| `TOKEN_INVALID` | 401 | JWT signature invalid |
| `UNAUTHORIZED` | 403 | Authenticated but wrong role |
| `USER_NOT_FOUND` | 404 | No user with that ID |
| `TRIP_NOT_FOUND` | 404 | No trip with that ID |
| `EMAIL_ALREADY_EXISTS` | 409 | Email is already registered |
| `RATE_LIMIT_EXCEEDED` | 429 | Too many requests |
| `AI_SERVICE_UNAVAILABLE` | 503 | Gemini API is down |
| `AI_GENERATION_FAILED` | 500 | Agent orchestration failed |
