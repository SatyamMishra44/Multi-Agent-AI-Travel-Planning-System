# AI Service — Complete Specification

## Responsibility
The brain of the system. Orchestrates multiple AI agents using the Gemini API to generate comprehensive travel plans. Manages rate limiting, caching, and error handling for AI calls.

## Port
`8084`

## Database
`ai_db` — PostgreSQL (for agent execution history and failed requests)

## Cache
Redis — AI responses cached by preference hash

---

## Agents

| Agent | Role | Gemini Calls | Output |
|-------|------|-------------|--------|
| WeatherAgent | Analyze destination weather | 1 | WeatherReport JSON |
| SafetyAgent | Check travel advisories | 1 | SafetyReport JSON |
| TransportAgent | Plan optimal routes | 1 | TransportPlan JSON |
| TourGuideAgent | Recommend attractions | 1 | List<Attraction> JSON |
| FoodAgent | Suggest dining options | 1 | List<Restaurant> JSON |
| HotelAgent | Find accommodation | 1 | List<Accommodation> JSON |
| BudgetValidator | Validate & adjust costs | 0 | BudgetSummary (computed) |
| ItinerarySynthesizer | Combine all agent outputs | 1 | Full Itinerary JSON |

**Total Gemini calls per plan generation: 7**
(Parallel execution of agents 1–6, then synthesizer)

---

## Endpoints

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| POST | `/api/v1/ai/generate` | JWT (Internal) | Generate full travel plan |
| POST | `/api/v1/ai/agents/weather` | JWT | Run only weather agent |
| POST | `/api/v1/ai/agents/safety` | JWT | Run only safety agent |
| POST | `/api/v1/ai/agents/transport` | JWT | Run only transport agent |
| POST | `/api/v1/ai/agents/food` | JWT | Run only food agent |
| POST | `/api/v1/ai/agents/hotel` | JWT | Run only hotel agent |
| GET | `/api/v1/ai/cache/status` | ADMIN | Cache hit/miss stats |
| DELETE | `/api/v1/ai/cache/{cacheKey}` | ADMIN | Clear specific cache entry |

---

## Request Payload: TravelPlanRequest

```json
{
  "tripId": 1,
  "userId": 42,
  "destination": "Manali, Himachal Pradesh",
  "startDate": "2025-06-01",
  "endDate": "2025-06-07",
  "budget": 25000.00,
  "numTravelers": 2,
  "transportMode": "BUS",
  "accommodationType": "HOTEL",
  "foodPreference": "VEG",
  "interests": ["ADVENTURE", "NATURE", "PHOTOGRAPHY"]
}
```

## Response Payload: TravelPlanResponse

```json
{
  "tripId": 1,
  "destination": "Manali",
  "weather": { "summary": "Cold and clear", "packingList": [...] },
  "safety": { "level": "LOW", "advisories": [...] },
  "transport": { "recommended": "Volvo Bus from Delhi", "cost": 3000 },
  "itinerary": [
    {
      "day": 1,
      "date": "2025-06-01",
      "morning": "Arrive Manali, check in",
      "afternoon": "Solang Valley",
      "evening": "Mall Road dinner",
      "cost": 2500
    }
  ],
  "budget": {
    "total": 25000,
    "transport": 3000,
    "accommodation": 8000,
    "food": 5000,
    "activities": 4000,
    "contingency": 5000
  },
  "generatedAt": "2025-01-15T10:30:00Z",
  "cached": false
}
```

---

## Rate Limiting Strategy

| Limit | Redis Key | Reset |
|-------|----------|-------|
| 15 calls per minute (Gemini free tier) | `gemini:rpm:{minute}` | Every minute |
| 1500 calls per day | `gemini:rpd:{date}` | Midnight |
| 10 plans per user per day | `plan:user:{userId}:{date}` | Midnight |

---

## Caching Strategy

Cache key = MD5(destination + startDate + endDate + budget_range + interests_sorted)

Budget range: `5000-10000`, `10000-25000`, `25000-50000`, `50000+` — similar budgets share cache.

TTL per data type:
- Full plan: 24 hours
- Weather only: 1 hour
- Safety advisory: 6 hours

---

## Error Handling

| Scenario | Response |
|----------|---------|
| Gemini API down | Return 503, retry 3 times, use cached if available |
| Rate limit exceeded | Return 429 with retry-after header |
| Invalid JSON from Gemini | Retry once, then return fallback response |
| Agent timeout (>30s) | Return partial plan with warning |
