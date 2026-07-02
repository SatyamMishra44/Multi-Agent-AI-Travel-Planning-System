# Phase 12 — AI Integration: Gemini API & Agent Orchestration

> **Duration:** 5–7 days  
> **Difficulty:** Advanced  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 11 Complete ✅

---

## Objective

Build the AI Service that orchestrates multiple specialized agents using the Google Gemini Free API. Each agent has a specific role and prompt. The orchestrator coordinates their execution and the synthesizer combines their outputs into a complete travel itinerary.

---

## Concepts to Learn

1. **What is the Gemini API?** Models, endpoints, request/response format.
2. **What is prompt engineering?** Crafting prompts that return structured, reliable output.
3. **What is an AI agent?** A system with a specific role, instructions, and tools.
4. **What is agent orchestration?** Coordinating multiple agents in sequence or parallel.
5. **What is a system prompt?** How to give an AI its role and constraints.
6. **What are tokens?** Managing token limits on the free tier.
7. **What is structured output?** Making AI return parseable JSON.
8. **What is retry logic?** Handling Gemini API failures gracefully.
9. **What is rate limiting?** Free tier restrictions and how to respect them.
10. **What is an abstraction layer?** Designing for future AI provider changes.

---

## Why This Matters

AI integration is one of the most valuable skills for a Java backend engineer right now. Understanding how to:
- Build an abstraction layer (swap Gemini for OpenAI)
- Engineer prompts for structured output
- Cache AI responses (Phase 10)
- Handle API failures gracefully
- Rate limit and manage token budgets

...makes you highly valuable at any AI-integrated product company.

---

## Gemini Free API Limits

| Limit | Value |
|-------|-------|
| Requests per minute | 15 |
| Requests per day | 1,500 |
| Input tokens per minute | 1,000,000 |
| Output tokens per minute | 32,000 |
| Model | gemini-1.5-flash (free) |

**Strategy:** Cache aggressively (Phase 10). Rate limit via Redis. Queue requests. Implement retries with exponential backoff.

---

## Agent Architecture

```
POST /api/v1/ai/generate
         │
         ▼
  [Orchestrator]
   ├── [Weather Agent] ──────────────┐
   ├── [Safety Agent] ───────────────┤
   ├── [Transport Agent] ────────────┤  All run in parallel (CompletableFuture)
   ├── [Tour Guide Agent] ───────────┤
   ├── [Food Agent] ─────────────────┤
   └── [Hotel Agent] ────────────────┘
                                     │
                              [Budget Validator]
                                     │
                            [Synthesizer Agent]
                                     │
                          Complete Itinerary JSON
```

---

## Implementation Tasks

### Task 12.1 — Get Gemini API Key
1. Go to [ai.google.dev](https://ai.google.dev)
2. Create API key (free)
3. Store in `.env`: `GEMINI_API_KEY=your-key`

### Task 12.2 — Add HTTP Client Dependency
```xml
<dependency>
    <groupId>com.google.code.gson</groupId>
    <artifactId>gson</artifactId>
</dependency>
<!-- Use Spring's WebClient (reactive) or RestClient (Spring 6.1+) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-webflux</artifactId>
</dependency>
```

### Task 12.3 — Create the AI Abstraction Layer
Design an interface so the AI provider can be swapped:
```java
public interface AiProvider {
    String generateText(String prompt, String systemInstruction);
    <T> T generateStructuredOutput(String prompt, String systemInstruction, Class<T> responseType);
}

@Service
@Primary
public class GeminiAiProvider implements AiProvider {
    // Calls Gemini API
}

// Future (Phase 15 or later):
// public class OpenAiProvider implements AiProvider { ... }
```

### Task 12.4 — Create `GeminiClient` (HTTP Client)
```java
@Service
public class GeminiClient {
    private static final String GEMINI_URL = 
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent";
    
    public String callGemini(String prompt, String systemInstruction) {
        // Build request body
        // Make POST request with WebClient
        // Parse response
        // Handle errors
        // Return text content
    }
}
```

### Task 12.5 — Create Each Agent as a Service Class

**WeatherAgent:**
```java
@Service
public class WeatherAgent {
    
    private static final String SYSTEM_PROMPT = """
        You are a travel weather expert. Analyze weather conditions for the given destination 
        and dates. Return ONLY valid JSON in the following format:
        {
          "weatherSummary": "...",
          "temperature": { "min": 0, "max": 0, "unit": "Celsius" },
          "conditions": ["sunny", "mild"],
          "packingRecommendations": ["light jacket", "umbrella"],
          "travelAdvice": "..."
        }
        Do not add any text outside the JSON.
        """;
    
    public WeatherReport analyze(String destination, LocalDate startDate, LocalDate endDate) {
        String prompt = String.format(
            "Analyze travel weather for %s from %s to %s", 
            destination, startDate, endDate
        );
        return aiProvider.generateStructuredOutput(prompt, SYSTEM_PROMPT, WeatherReport.class);
    }
}
```

Create similar agents for:
- `SafetyAgent` → safety advisories, permits, restrictions
- `TransportAgent` → routes, costs, recommended transport modes
- `TourGuideAgent` → attractions, schedules, categories
- `FoodAgent` → restaurants, cuisines, meal plans
- `HotelAgent` → accommodation options, cost estimates
- `BudgetValidator` → validates total cost against user's budget
- `ItinerarySynthesizer` → combines all outputs into day-wise plan

### Task 12.6 — Create the Orchestrator
```java
@Service
public class AgentOrchestrator {
    
    public TravelPlanResponse orchestrate(TravelPlanRequest request) {
        // Run independent agents in parallel
        CompletableFuture<WeatherReport> weatherFuture = 
            CompletableFuture.supplyAsync(() -> weatherAgent.analyze(
                request.getDestination(), request.getStartDate(), request.getEndDate()
            ));
        
        CompletableFuture<SafetyReport> safetyFuture = 
            CompletableFuture.supplyAsync(() -> safetyAgent.analyze(request.getDestination()));
        
        CompletableFuture<TransportPlan> transportFuture =
            CompletableFuture.supplyAsync(() -> transportAgent.plan(request));
        
        CompletableFuture<List<Attraction>> attractionsFuture =
            CompletableFuture.supplyAsync(() -> tourGuideAgent.recommend(request));
        
        CompletableFuture<List<Restaurant>> foodFuture =
            CompletableFuture.supplyAsync(() -> foodAgent.recommend(request));
        
        CompletableFuture<List<Accommodation>> hotelFuture =
            CompletableFuture.supplyAsync(() -> hotelAgent.recommend(request));
        
        // Wait for all agents to complete
        CompletableFuture.allOf(
            weatherFuture, safetyFuture, transportFuture, 
            attractionsFuture, foodFuture, hotelFuture
        ).join();
        
        // Collect results
        AgentOutputs outputs = AgentOutputs.builder()
            .weather(weatherFuture.join())
            .safety(safetyFuture.join())
            .transport(transportFuture.join())
            .attractions(attractionsFuture.join())
            .food(foodFuture.join())
            .hotels(hotelFuture.join())
            .build();
        
        // Validate budget
        budgetValidator.validate(outputs, request.getBudget());
        
        // Synthesize into day-wise itinerary
        return itinerarySynthesizer.synthesize(request, outputs);
    }
}
```

### Task 12.7 — Implement Rate Limiting
Use Redis to enforce Gemini rate limits:
```java
@Service
public class GeminiRateLimiter {
    
    public boolean isAllowed() {
        Long count = redisTemplate.opsForValue()
            .increment("gemini:rpm:" + getCurrentMinute());
        if (count == 1) {
            redisTemplate.expire("gemini:rpm:" + getCurrentMinute(), 60, TimeUnit.SECONDS);
        }
        return count <= 15;  // 15 RPM free limit
    }
}
```

### Task 12.8 — Implement Retry with Exponential Backoff
```java
@Retryable(
    retryFor = {GeminiApiException.class},
    maxAttempts = 3,
    backoff = @Backoff(delay = 1000, multiplier = 2)  // 1s, 2s, 4s
)
public String callGemini(String prompt, String systemInstruction) { ... }
```

### Task 12.9 — Create AI Controller
```java
@RestController
@RequestMapping("/api/v1/ai")
public class AiController {
    
    @PostMapping("/generate")
    public TravelPlanResponse generatePlan(@Valid @RequestBody TravelPlanRequest request) {
        return agentOrchestrator.orchestrate(request);
    }
    
    @PostMapping("/agents/{agentType}/analyze")
    public Object runSingleAgent(@PathVariable String agentType, 
                                  @RequestBody AgentRequest request) {
        // Run individual agent for testing/preview
    }
}
```

### Task 12.10 — Store Agent Outputs in Database
Each agent's output gets stored in the `agent_outputs` table as JSON. This allows:
- Re-displaying results without re-calling Gemini
- Comparing outputs across plan generations
- Debugging agent behavior

---

## Prompt Engineering Best Practices

### 1. Always Specify Output Format
Bad: `"Tell me about weather in Paris"`
Good: `"Analyze weather in Paris from Jan 1–7. Return ONLY JSON: { "summary": "...", "temperature": {...} }"`

### 2. Use System Prompts for Role
The system prompt defines the agent's persona:
`"You are a professional travel safety expert. Be factual, concise, and actionable. Never mention unverified information."`

### 3. Add Constraints
`"Maximum 200 words. Do not repeat destination name. Only include validated information."`

### 4. Request Structured JSON
Tell the AI exactly what JSON schema to return. Validate the parsed response.

### 5. Handle Hallucinations
Always parse AI output defensively. If parsing fails (invalid JSON), use a fallback or retry.

---

## Folder Structure After Phase 12

```
ai-service/
└── src/main/java/com/travelplanner/ai/
    ├── controller/
    │   └── AiController.java
    ├── orchestrator/
    │   └── AgentOrchestrator.java
    ├── agent/
    │   ├── WeatherAgent.java
    │   ├── SafetyAgent.java
    │   ├── TransportAgent.java
    │   ├── TourGuideAgent.java
    │   ├── FoodAgent.java
    │   ├── HotelAgent.java
    │   ├── BudgetValidator.java
    │   └── ItinerarySynthesizer.java
    ├── client/
    │   └── GeminiClient.java
    ├── provider/
    │   ├── AiProvider.java               ← Interface
    │   └── GeminiAiProvider.java         ← Implementation
    ├── ratelimit/
    │   └── GeminiRateLimiter.java
    ├── dto/
    │   ├── request/TravelPlanRequest.java
    │   └── response/TravelPlanResponse.java
    └── model/
        ├── WeatherReport.java
        ├── SafetyReport.java
        ├── TransportPlan.java
        ├── Attraction.java
        ├── Restaurant.java
        └── Accommodation.java
```

---

## Git Commit Message

```
feat: implement AI service with multi-agent orchestration via Gemini API

- Create AI abstraction layer (AiProvider interface + GeminiAiProvider)
- Implement 7 specialized agents (Weather, Safety, Transport, Tour, Food, Hotel, Synthesizer)
- Create AgentOrchestrator with parallel execution using CompletableFuture
- Add GeminiRateLimiter to enforce 15 RPM free tier limit
- Add retry with exponential backoff for Gemini API failures
- Store all agent outputs as JSON in agent_outputs table
- Add structured output parsing with fallback handling
```

---

## Interview Questions

1. **How would you design an AI abstraction layer to support multiple providers?**
2. **What is prompt engineering? What makes a good prompt?**
3. **How do you prevent AI hallucinations in a production system?**
4. **How do you run multiple independent tasks in parallel in Java?**
5. **What is `CompletableFuture.allOf()`? When would you use `anyOf()` instead?**
6. **What is exponential backoff? Why is it better than a fixed retry delay?**
7. **How would you handle a Gemini API rate limit error in production?**
8. **What is structured output? How do you make an AI return parseable JSON?**
9. **How does caching AI responses reduce costs and improve performance?**
10. **If you needed to switch from Gemini to OpenAI, what would change in your code?**
