# Phase 11 — Docker & Containerization

> **Duration:** 3 days  
> **Difficulty:** Intermediate  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 10 Complete ✅

---

## Objective

Containerize every microservice using Docker. Orchestrate all services using Docker Compose. Run the entire system — services, databases, Redis, Kafka — with a single command.

---

## Concepts to Learn

1. **What is Docker?** Containers vs Virtual Machines.
2. **What is a Docker Image?** vs a Docker Container.
3. **What is a Dockerfile?** Layer-by-layer image build.
4. **What is Docker Compose?** Multi-container orchestration.
5. **What are Docker networks?** How containers talk to each other.
6. **What are Docker volumes?** Persistent data for containers.
7. **What is a multi-stage build?** Reducing image size.
8. **What are environment variables in Docker?** Injecting config.
9. **What is health check in Docker?** Dependency management.
10. **What is the difference between `CMD` and `ENTRYPOINT`?**

---

## Why This Matters

Docker solves "works on my machine":
- Same environment everywhere (dev, staging, production)
- Each service is isolated
- Scale any service independently
- Foundation for Kubernetes deployment

**Real-world context:** Every company deploys via Docker/Kubernetes. DevOps engineers manage Docker. But backend engineers must know enough Docker to write Dockerfiles and troubleshoot container issues.

---

## Implementation Tasks

### Task 11.1 — Write Dockerfile for Each Service

Create a **multi-stage Dockerfile** for each Spring Boot service:
```dockerfile
# Stage 1: Build
FROM eclipse-temurin:21-jdk-alpine AS builder
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN ./mvnw clean package -DskipTests

# Stage 2: Runtime (smaller image)
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
```

**Why multi-stage?** The JDK (build tools) is not needed at runtime. Multi-stage builds reduce image size from 700MB to ~200MB.

### Task 11.2 — Create `.dockerignore`
```
target/
*.class
.git/
.gitignore
*.md
node_modules/
```

### Task 11.3 — Build Images Locally
```bash
docker build -t travelplanner/auth-service:1.0 ./auth-service
docker build -t travelplanner/user-service:1.0 ./user-service
# ... repeat for each service
```

### Task 11.4 — Create `docker-compose.yml` at Root Level

```yaml
version: '3.8'

services:
  
  # Infrastructure
  postgres:
    image: postgres:15-alpine
    environment:
      POSTGRES_USER: travelplanner
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./init-db.sql:/docker-entrypoint-initdb.d/init.sql
    ports:
      - "5432:5432"
    networks:
      - travel-network
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U travelplanner"]
      interval: 10s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    networks:
      - travel-network
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]

  # Services
  discovery-server:
    image: travelplanner/discovery-server:1.0
    ports:
      - "8761:8761"
    networks:
      - travel-network
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:8761/actuator/health"]

  auth-service:
    image: travelplanner/auth-service:1.0
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/auth_db
      SPRING_DATASOURCE_USERNAME: travelplanner
      SPRING_DATASOURCE_PASSWORD: password
      EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://discovery-server:8761/eureka
      APP_JWT_SECRET: ${JWT_SECRET}
    depends_on:
      postgres:
        condition: service_healthy
      discovery-server:
        condition: service_healthy
    networks:
      - travel-network

  user-service:
    image: travelplanner/user-service:1.0
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/user_db
      SPRING_DATA_REDIS_HOST: redis
      EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://discovery-server:8761/eureka
    depends_on:
      - postgres
      - redis
      - discovery-server
    networks:
      - travel-network

  trip-service:
    image: travelplanner/trip-service:1.0
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://postgres:5432/trip_db
      EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://discovery-server:8761/eureka
    networks:
      - travel-network

  api-gateway:
    image: travelplanner/api-gateway:1.0
    ports:
      - "8080:8080"
    environment:
      EUREKA_CLIENT_SERVICEURL_DEFAULTZONE: http://discovery-server:8761/eureka
      APP_JWT_SECRET: ${JWT_SECRET}
      SPRING_DATA_REDIS_HOST: redis
    depends_on:
      - discovery-server
      - redis
    networks:
      - travel-network

networks:
  travel-network:
    driver: bridge

volumes:
  postgres_data:
```

### Task 11.5 — Create Database Initialization Script
`init-db.sql` creates all databases:
```sql
CREATE DATABASE auth_db;
CREATE DATABASE user_db;
CREATE DATABASE trip_db;
CREATE DATABASE ai_db;
CREATE DATABASE notif_db;
```

### Task 11.6 — Create `.env` File
```
JWT_SECRET=your-256-bit-secret-here
GEMINI_API_KEY=your-gemini-key
POSTGRES_PASSWORD=your-strong-password
```

Add `.env` to `.gitignore` immediately.

### Task 11.7 — Run Everything
```bash
docker-compose up -d
docker-compose ps          # Check all containers are running
docker-compose logs -f auth-service   # Follow logs
```

### Task 11.8 — Test End-to-End
1. Register a user via API Gateway (`POST localhost:8080/api/v1/auth/register`)
2. Login and get a JWT token
3. Create a trip (`POST localhost:8080/api/v1/trips`)
4. All services are talking through Docker network

---

## Common Mistakes

| Mistake | Problem | Fix |
|---------|---------|-----|
| Using `localhost` in service URLs inside Docker | Containers can't reach each other | Use service names (e.g., `postgres`, `redis`) |
| Not setting healthchecks | Service starts before DB is ready | Add `healthcheck` + `depends_on: condition: service_healthy` |
| Hardcoding credentials in Dockerfile | Security breach in image | Use environment variables or Docker secrets |
| Single-stage Docker build | Huge image with JDK included | Use multi-stage builds |
| Not using volumes for PostgreSQL | Data lost on container restart | Mount `postgres_data` volume |

---

## Git Commit Message

```
feat: containerize all services with Docker and Docker Compose

- Add multi-stage Dockerfiles for all Spring Boot services
- Create docker-compose.yml with all services and infrastructure
- Add PostgreSQL with health check and database initialization
- Add Redis with health check
- Configure service dependencies with condition: service_healthy
- Add .env for secrets, add to .gitignore
- Add init-db.sql to create all databases on startup
```

---

## Interview Questions

1. **What is the difference between a Docker image and a container?**
2. **What is a multi-stage Docker build and why is it used?**
3. **How do containers in the same Docker Compose communicate?**
4. **What is a Docker volume? Why is it needed for PostgreSQL?**
5. **What is a Docker healthcheck? How does `depends_on: condition: service_healthy` work?**
6. **How do you pass environment variables to a Docker container?**
7. **What is the difference between `CMD` and `ENTRYPOINT`?**
8. **What is the difference between Docker Compose and Kubernetes?**
9. **How do you reduce the size of a Spring Boot Docker image?**
10. **What would you do if a service fails to start in Docker Compose?**
