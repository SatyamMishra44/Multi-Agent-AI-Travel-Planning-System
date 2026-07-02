# 📖 Domain Glossary

> Terms you will encounter throughout this project. Know these before writing code.

---

## Core Backend Terms

| Term | Definition |
|------|-----------|
| **Microservice** | A small, independently deployable service that owns one domain (e.g., Auth Service) |
| **API Gateway** | A single entry point that routes requests to the correct microservice |
| **Service Discovery** | A mechanism where services find each other by name, not hardcoded IP |
| **Load Balancer** | Distributes incoming requests across multiple instances of a service |
| **Circuit Breaker** | Stops calling a failing service to prevent cascading failures |
| **DTO** | Data Transfer Object — a simple class for transferring data between layers |
| **Entity** | A JPA class that maps to a database table |
| **Repository** | The data access layer — queries the database |
| **Service Layer** | Business logic layer — sits between controller and repository |
| **Controller** | Handles HTTP requests and returns responses |
| **JWT** | JSON Web Token — a signed token proving who you are |
| **RBAC** | Role-Based Access Control — permissions based on roles (ADMIN, USER) |
| **Idempotency** | Calling the same API multiple times has the same effect as calling once |
| **Eventual Consistency** | Data across services will be consistent eventually, not immediately |

---

## Spring-Specific Terms

| Term | Definition |
|------|-----------|
| **Bean** | An object managed by the Spring IoC container |
| **IoC Container** | Inversion of Control — Spring creates and manages your objects |
| **Dependency Injection** | Spring injects dependencies instead of you creating them with `new` |
| **Auto-configuration** | Spring Boot automatically configures beans based on your classpath |
| **Starter POM** | A Maven dependency that pulls in everything needed for a feature (e.g., `spring-boot-starter-web`) |
| **Application Context** | The Spring IoC container that holds all beans |
| **Filter Chain** | Spring Security's sequence of filters that process every HTTP request |
| **JPA Repository** | Interface that provides CRUD methods without writing SQL |

---

## AI & Agent Terms

| Term | Definition |
|------|-----------|
| **Agent** | An AI component with a specific role and prompt (e.g., Weather Agent) |
| **Orchestrator** | The controller that coordinates multiple agents |
| **Prompt Engineering** | Crafting AI input messages to get reliable, structured outputs |
| **Token** | A unit of text processed by an AI model (roughly 0.75 words) |
| **Context Window** | Maximum tokens an AI model can process in one request |
| **Prompt Template** | A reusable prompt with placeholders (e.g., `Analyze weather for {destination} on {dates}`) |
| **Hallucination** | When AI generates confident but incorrect information |
| **Temperature** | Controls randomness in AI output (0 = deterministic, 1 = creative) |
| **Grounding** | Providing real data to AI so it generates factual responses |

---

## Database Terms

| Term | Definition |
|------|-----------|
| **Schema** | The structure of your database (tables, columns, types) |
| **Migration** | A versioned script that changes the database schema |
| **Foreign Key** | A column that references a primary key in another table |
| **Index** | A data structure that speeds up queries |
| **Constraint** | A rule applied to database columns (NOT NULL, UNIQUE, CHECK) |
| **Transaction** | A group of operations that either all succeed or all fail |
| **ACID** | Atomicity, Consistency, Isolation, Durability — properties of reliable transactions |
| **N+1 Problem** | A JPA performance issue where 1 query turns into N+1 queries due to lazy loading |

---

## Travel Domain Terms

| Term | Definition |
|------|-----------|
| **Itinerary** | A day-by-day travel plan |
| **Trip** | The overall travel event (includes preferences, itinerary, recommendations) |
| **Preference** | User input about their travel style (budget, interests, mode of travel) |
| **Agent Output** | The recommendation produced by one AI agent (e.g., hotel list, weather report) |
| **Synthesized Plan** | The final itinerary produced by combining all agent outputs |
| **Budget Allocation** | How the total budget is split across transport, food, hotel, activities |
| **Packing List** | AI-generated list of items to bring based on weather + activities |

---

## HTTP & REST Terms

| Term | Definition |
|------|-----------|
| **Endpoint** | A URL path that handles a specific action (e.g., `POST /api/trips`) |
| **Resource** | The entity exposed by an API (User, Trip, Itinerary) |
| **Status Code** | HTTP response code (200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error) |
| **Header** | Key-value metadata in an HTTP request/response |
| **Request Body** | JSON payload sent in POST/PUT requests |
| **Response Body** | JSON payload returned by the server |
| **CORS** | Cross-Origin Resource Sharing — allows frontend (React) to call backend API |
| **Pagination** | Splitting large result sets into pages |

---

## DevOps Terms

| Term | Definition |
|------|-----------|
| **Container** | A lightweight, portable environment running a service |
| **Docker Image** | A blueprint for a container |
| **Docker Compose** | Tool to run multiple containers together |
| **Environment Variable** | Runtime configuration injected into a container/process |
| **Health Check** | An endpoint that reports if a service is running correctly |
| **CI/CD** | Continuous Integration / Continuous Delivery — automated build, test, deploy pipeline |
