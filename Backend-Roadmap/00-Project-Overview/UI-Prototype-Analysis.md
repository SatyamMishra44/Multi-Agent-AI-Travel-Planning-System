# 🖥️ UI Prototype Analysis — What the Backend Must Deliver

> The frontend already exists. This document maps what each UI screen needs from the backend.

---

## Screens & Required APIs

### 1. Landing / Home Screen
- No auth required
- Backend: None (static content)

### 2. Register Screen
- **POST** `/api/auth/register`
- Body: `{ name, email, password }`
- Response: `{ userId, email, token }`

### 3. Login Screen
- **POST** `/api/auth/login`
- Body: `{ email, password }`
- Response: `{ token, refreshToken, user: { id, name, email, role } }`

### 4. Plan Wizard (PlanWizard.jsx — currently open)
This is the core screen. It collects:
- Destination
- Travel dates (start, end)
- Number of travelers
- Budget range
- Transportation mode
- Accommodation type
- Food preferences
- Travel interests

**API needed:**
- **POST** `/api/trips` → Create a new trip with preferences
- **POST** `/api/trips/{tripId}/generate` → Trigger AI agent orchestration

### 5. Results / Dashboard Screen
Displays:
- Trip summary
- Budget breakdown
- Day-wise itinerary
- Agent-specific recommendations (weather, safety, transport...)
- Packing checklist

**APIs needed:**
- **GET** `/api/trips/{tripId}` → Full trip with itinerary
- **GET** `/api/trips/{tripId}/itinerary` → Day-wise itinerary
- **GET** `/api/trips/{tripId}/budget` → Budget breakdown
- **GET** `/api/trips/{tripId}/agents` → Individual agent outputs

### 6. My Trips Screen
- **GET** `/api/trips/my` → List of user's past trips

### 7. Trip Detail / Modify Screen
- **PUT** `/api/trips/{tripId}/preferences` → Update preferences
- **POST** `/api/trips/{tripId}/regenerate` → Regenerate plan

### 8. Profile Screen
- **GET** `/api/users/me` → Current user profile
- **PUT** `/api/users/me` → Update profile

---

## Auth Flow

Every protected API call sends:
```
Authorization: Bearer <JWT_TOKEN>
```

The API Gateway validates the JWT before forwarding to any service.

---

## Response Format Expectation

All APIs should return consistent JSON:
```json
{
  "success": true,
  "data": { ... },
  "message": "Trip created successfully",
  "timestamp": "2025-01-01T10:00:00Z"
}
```

Error responses:
```json
{
  "success": false,
  "error": "VALIDATION_ERROR",
  "message": "Destination is required",
  "timestamp": "2025-01-01T10:00:00Z"
}
```

---

## CORS Requirements

The frontend runs on `http://localhost:5173` (Vite dev server).

The API Gateway must allow:
- Origin: `http://localhost:5173`
- Methods: GET, POST, PUT, DELETE, OPTIONS
- Headers: Authorization, Content-Type
