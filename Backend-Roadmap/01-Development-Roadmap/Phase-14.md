# Phase 14 — Monitoring & Observability

> **Duration:** 2 days  
> **Difficulty:** Intermediate  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 13 Complete ✅

---

## Objective

Add production-grade observability to the system: structured logging, metrics, health checks, and distributed tracing. Set up Prometheus + Grafana dashboards to visualize system health.

---

## Concepts to Learn

1. **What are the three pillars of observability?** Logs, Metrics, Traces.
2. **What is Spring Boot Actuator?** What endpoints does it expose?
3. **What is Micrometer?** Metrics abstraction layer.
4. **What is Prometheus?** Time-series metrics database.
5. **What is Grafana?** Metrics visualization.
6. **What is structured logging?** JSON logs vs plain text.
7. **What is distributed tracing?** Tracking a request across microservices.
8. **What is a Correlation ID / Trace ID?** Connecting logs across services.
9. **What is a custom metric?** Counters, gauges, histograms.
10. **What is an alert?** Proactive monitoring vs reactive logging.

---

## Why This Matters

In production, you can't log in to each service and `tail -f` logs. You need:
- **Logs**: What happened?
- **Metrics**: How is the system performing? (CPU, memory, request count, error rate)
- **Traces**: Why is this specific request slow?

**Real-world context:** SRE (Site Reliability Engineering) teams at Google, Netflix, Amazon monitor via dashboards. Engineers are on-call and respond to alerts. A backend engineer must understand how their service is monitored.

---

## Implementation Tasks

### Task 14.1 — Enable Actuator Endpoints
Each service `application.yml`:
```yaml
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics,prometheus
  endpoint:
    health:
      show-details: always
  metrics:
    export:
      prometheus:
        enabled: true
```

### Task 14.2 — Add Micrometer Prometheus Registry
```xml
<dependency>
    <groupId>io.micrometer</groupId>
    <artifactId>micrometer-registry-prometheus</artifactId>
</dependency>
```

### Task 14.3 — Add Custom Metrics in AI Service
```java
@Service
public class TravelPlanService {
    
    private final Counter planGenerationTotal;
    private final Counter planGenerationErrors;
    private final Timer planGenerationDuration;
    
    public TravelPlanService(MeterRegistry registry) {
        this.planGenerationTotal = Counter.builder("ai.plan.generation.total")
            .description("Total travel plan generations")
            .register(registry);
        
        this.planGenerationErrors = Counter.builder("ai.plan.generation.errors")
            .description("Failed plan generations")
            .register(registry);
        
        this.planGenerationDuration = Timer.builder("ai.plan.generation.duration")
            .description("Time to generate a travel plan")
            .register(registry);
    }
    
    public TravelPlanResponse generatePlan(TravelPlanRequest request) {
        return planGenerationDuration.record(() -> {
            planGenerationTotal.increment();
            try {
                return agentOrchestrator.orchestrate(request);
            } catch (Exception e) {
                planGenerationErrors.increment();
                throw e;
            }
        });
    }
}
```

### Task 14.4 — Add Prometheus and Grafana to Docker Compose
```yaml
prometheus:
  image: prom/prometheus:latest
  volumes:
    - ./monitoring/prometheus.yml:/etc/prometheus/prometheus.yml
  ports:
    - "9090:9090"

grafana:
  image: grafana/grafana:latest
  ports:
    - "3000:3000"
  environment:
    GF_SECURITY_ADMIN_PASSWORD: admin
  volumes:
    - grafana_data:/var/lib/grafana
```

### Task 14.5 — Configure Prometheus Scraping
`monitoring/prometheus.yml`:
```yaml
scrape_configs:
  - job_name: 'auth-service'
    metrics_path: '/actuator/prometheus'
    static_configs:
      - targets: ['auth-service:8081']
  - job_name: 'trip-service'
    metrics_path: '/actuator/prometheus'
    static_configs:
      - targets: ['trip-service:8083']
  - job_name: 'ai-service'
    metrics_path: '/actuator/prometheus'
    static_configs:
      - targets: ['ai-service:8084']
```

### Task 14.6 — Set Up Grafana Dashboard
1. Open Grafana at `http://localhost:3000`
2. Add Prometheus as a data source
3. Import Spring Boot dashboard (ID: 11378 from grafana.com)
4. Create custom panel: "AI Plan Generation Rate"
5. Create custom panel: "Error Rate by Service"

### Task 14.7 — Add Structured Logging
Add Logback configuration for JSON logging:
```xml
<!-- logback-spring.xml -->
<appender name="JSON" class="ch.qos.logback.core.ConsoleAppender">
    <encoder class="net.logstash.logback.encoder.LogstashEncoder"/>
</appender>
```

### Task 14.8 — Add Correlation ID
Create a filter that adds a correlation ID to every request:
```java
@Component
public class CorrelationIdFilter extends OncePerRequestFilter {
    
    public static final String CORRELATION_ID_HEADER = "X-Correlation-ID";
    
    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                     HttpServletResponse response, 
                                     FilterChain chain) {
        String correlationId = Optional
            .ofNullable(request.getHeader(CORRELATION_ID_HEADER))
            .orElse(UUID.randomUUID().toString());
        
        MDC.put("correlationId", correlationId);
        response.setHeader(CORRELATION_ID_HEADER, correlationId);
        
        try {
            chain.doFilter(request, response);
        } finally {
            MDC.clear();
        }
    }
}
```

---

## Key Metrics to Monitor

| Metric | What It Tells You |
|--------|------------------|
| `http_server_requests_seconds` | Request count and duration by endpoint |
| `jvm_memory_used_bytes` | Memory usage |
| `hikaricp_connections_active` | DB connection pool usage |
| `ai.plan.generation.total` | Custom: plan generation volume |
| `ai.plan.generation.errors` | Custom: plan failure rate |
| `cache.gets[result=hit]` | Cache hit rate |
| `kafka_consumer_lag` | Kafka consumer falling behind |

---

## Git Commit Message

```
feat: add observability with Prometheus, Grafana, and custom metrics

- Expose Actuator endpoints: health, metrics, prometheus
- Add Micrometer Prometheus registry to all services
- Create custom metrics for AI plan generation (counter, timer, errors)
- Add Prometheus and Grafana to Docker Compose
- Configure Prometheus scraping for all services
- Add correlation ID filter for request tracing across services
- Configure JSON structured logging with Logback
```

---

## Interview Questions

1. **What are the three pillars of observability? Define each.**
2. **What is Micrometer? How does it relate to Prometheus?**
3. **What is the difference between a Counter, Gauge, and Timer in Micrometer?**
4. **What is a Correlation ID and why is it important in microservices?**
5. **What is the difference between logging and monitoring?**
6. **What metrics would you monitor to know if an API is healthy?**
7. **What is MDC (Mapped Diagnostic Context) in logging?**
8. **What is distributed tracing? How is it different from logging?**
9. **What is an SLI, SLO, and SLA?**
10. **What would cause a memory leak in a Spring Boot application? How would you detect it?**
