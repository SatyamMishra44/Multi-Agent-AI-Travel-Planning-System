# Phase 8 — Service Discovery with Eureka

> **Duration:** 1–2 days  
> **Difficulty:** Intermediate  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 7 Complete ✅

---

## Objective

Set up Netflix Eureka as a service registry so services discover each other by name instead of hardcoded URLs. Update the API Gateway to use service names for routing. Enable client-side load balancing.

---

## Concepts to Learn

1. **What is Service Discovery?** Why hardcoded IPs fail in dynamic environments.
2. **What is Netflix Eureka?** Server-side vs client-side discovery.
3. **What is a Service Registry?** How services register and heartbeat.
4. **What is Client-Side Load Balancing?** How Spring Cloud LoadBalancer works.
5. **What is `@EnableEurekaServer`?**
6. **What is `@EnableDiscoveryClient`?**
7. **What is a heartbeat?** How Eureka detects dead services.
8. **What is self-preservation mode in Eureka?**

---

## Why This Matters

In Kubernetes or Docker Swarm, services get dynamic IPs. You can't hardcode `http://localhost:8082` in production. Service discovery solves this:
- Services register with a registry: "I'm user-service at 192.168.1.42:8082"
- Other services ask the registry: "Where is user-service?"
- Registry responds: "192.168.1.42:8082"

**Real-world context:** Netflix invented Eureka. Every major microservices deployment uses some form of service discovery (Eureka, Consul, Kubernetes DNS).

---

## Implementation Tasks

### Task 8.1 — Create Discovery Server Module
Add dependency:
```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-netflix-eureka-server</artifactId>
</dependency>
```

Configure `application.yml`:
```yaml
server:
  port: 8761
spring:
  application:
    name: discovery-server
eureka:
  client:
    register-with-eureka: false   # Don't register itself
    fetch-registry: false
  server:
    enable-self-preservation: false  # Disable for development
```

Annotate main class with `@EnableEurekaServer`.

### Task 8.2 — Register All Services with Eureka
Add Eureka client dependency to each service:
```xml
<dependency>
    <groupId>org.springframework.cloud</groupId>
    <artifactId>spring-cloud-starter-netflix-eureka-client</artifactId>
</dependency>
```

Configure:
```yaml
eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka
  instance:
    prefer-ip-address: true
```

### Task 8.3 — Update Gateway to Use Service Names
Replace hardcoded URLs in gateway config:
```yaml
# Before:
uri: http://localhost:8081

# After:
uri: lb://auth-service   # lb:// = load-balanced via Eureka
```

Add Spring Cloud LoadBalancer dependency to gateway.

### Task 8.4 — Verify Discovery Dashboard
Open `http://localhost:8761` — you should see all registered services listed.

### Task 8.5 — Test Resilience
- Start 2 instances of user-service on different ports
- Gateway should load balance between them (round-robin by default)

---

## Folder Structure Addition

```
travel-planner-backend/
└── discovery-server/                      ← NEW
    └── src/main/java/com/travelplanner/discovery/
        └── DiscoveryServerApplication.java
    └── src/main/resources/
        └── application.yml
```

---

## Design Patterns Introduced

### Service Registry Pattern
A central directory where services register themselves and others look them up. Decouples service-to-service communication from static IPs.

### Client-Side Load Balancing
The caller (client) decides which instance to call. Contrast with server-side load balancing (nginx deciding). Spring Cloud LoadBalancer implements client-side.

---

## Git Commit Message

```
feat: add Eureka service discovery and client-side load balancing

- Create discovery-server module with Netflix Eureka Server
- Register all services (auth, user, trip, ai, gateway) as Eureka clients
- Update gateway routes to use lb:// for load-balanced URIs
- Add Spring Cloud LoadBalancer to api-gateway
- Verify Eureka dashboard shows all registered services
```

---

## Interview Questions

1. **What is service discovery and why is it needed in microservices?**
2. **What is the difference between client-side and server-side load balancing?**
3. **How does Eureka work? What is a heartbeat?**
4. **What is self-preservation mode in Eureka?**
5. **What is the difference between `lb://service-name` and `http://localhost:port`?**
6. **What is Consul? How is it different from Eureka?**
7. **In Kubernetes, do you still need Eureka? Why or why not?**
8. **What happens if the Eureka server goes down?**
9. **What is `@EnableDiscoveryClient`? Is it still needed in Spring Cloud 2022+?**
10. **How does Spring Cloud LoadBalancer decide which instance to call?**
