# 11 — Deployment

## Files in This Folder

| File | Purpose |
|------|---------|
| [CI-CD-Pipeline.md](./CI-CD-Pipeline.md) | GitHub Actions workflow for CI/CD |
| [Cloud-Deployment.md](./Cloud-Deployment.md) | Deploying to AWS/GCP/Azure |
| [Kubernetes-Intro.md](./Kubernetes-Intro.md) | What comes after Docker Compose |
| [Environment-Strategy.md](./Environment-Strategy.md) | Dev, staging, production configs |
| [Health-Checks.md](./Health-Checks.md) | Liveness and readiness probes |

---

## GitHub Actions CI/CD Pipeline

```yaml
# .github/workflows/ci.yml
name: CI Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:15
        env:
          POSTGRES_PASSWORD: test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s

    steps:
      - uses: actions/checkout@v3
      
      - name: Set up JDK 21
        uses: actions/setup-java@v3
        with:
          java-version: '21'
          distribution: 'temurin'
          cache: 'maven'
      
      - name: Build with Maven
        run: mvn clean install -DskipTests=false
        
      - name: Build Docker Images
        run: |
          docker build -t travelplanner/auth-service:${{ github.sha }} ./auth-service
          docker build -t travelplanner/trip-service:${{ github.sha }} ./trip-service
```
