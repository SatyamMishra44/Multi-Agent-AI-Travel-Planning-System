# Phase 13 — Kafka Event Streaming

> **Duration:** 3 days  
> **Difficulty:** Advanced  
> **Status:** 🔲 Not Started  
> **Prerequisite:** Phase 12 Complete ✅

---

## Objective

Implement event-driven communication between services using Apache Kafka. When a travel plan is generated, publish events for notifications, analytics logging, and background processing. Understand when to use Kafka vs synchronous calls.

---

## Concepts to Learn

1. **What is Apache Kafka?** Topics, partitions, consumer groups.
2. **What is a Producer?** Publishing messages to a topic.
3. **What is a Consumer?** Reading messages from a topic.
4. **What is a Consumer Group?** Parallel message processing.
5. **What is a Topic?** Named stream of records.
6. **What is a Partition?** Parallelism and ordering.
7. **What is an Offset?** Consumer position tracking.
8. **What is at-least-once delivery?** At-most-once, exactly-once.
9. **What is Spring Kafka?** Spring's abstraction over Kafka client.
10. **When to use Kafka vs REST?** Decision framework.

---

## Why This Matters

Without Kafka (synchronous flow):
```
Trip Service generates plan 
→ calls Notification Service (sync)
→ calls Analytics Service (sync)
→ if any fails, whole operation fails
→ user waits for all downstream processing
```

With Kafka (async flow):
```
Trip Service generates plan
→ publishes event to Kafka (fast, <5ms)
→ returns response to user immediately
→ Notification Service consumes event asynchronously
→ Analytics Service consumes event asynchronously
→ if Notification fails, event stays in Kafka for retry
```

**Real-world context:** Kafka is used at LinkedIn (invented it), Uber (trip events), Netflix (watch events), Amazon (order events). Every event-driven system at scale uses a message broker.

---

## Events to Implement

| Event | Producer | Consumer | Purpose |
|-------|---------|---------|---------|
| `TripCreatedEvent` | trip-service | notification-service | Email confirmation |
| `PlanGeneratedEvent` | ai-service | notification-service, analytics | Notify user, log stats |
| `UserRegisteredEvent` | auth-service | user-service, notification-service | Create profile, welcome email |
| `TripModifiedEvent` | trip-service | ai-service | Trigger plan regeneration |

---

## Implementation Tasks

### Task 13.1 — Add Kafka to Docker Compose
```yaml
zookeeper:
  image: confluentinc/cp-zookeeper:7.4.0
  environment:
    ZOOKEEPER_CLIENT_PORT: 2181

kafka:
  image: confluentinc/cp-kafka:7.4.0
  depends_on:
    - zookeeper
  ports:
    - "9092:9092"
  environment:
    KAFKA_BROKER_ID: 1
    KAFKA_ZOOKEEPER_CONNECT: zookeeper:2181
    KAFKA_ADVERTISED_LISTENERS: PLAINTEXT://kafka:29092,PLAINTEXT_HOST://localhost:9092
    KAFKA_AUTO_CREATE_TOPICS_ENABLE: 'true'
```

### Task 13.2 — Add Spring Kafka Dependency
```xml
<dependency>
    <groupId>org.springframework.kafka</groupId>
    <artifactId>spring-kafka</artifactId>
</dependency>
```

### Task 13.3 — Create Event Classes in `common-lib`
```java
@Data
@Builder
public class PlanGeneratedEvent {
    private Long tripId;
    private Long userId;
    private String userEmail;
    private String destination;
    private LocalDate startDate;
    private LocalDate endDate;
    private String itinerarySummary;
    private Instant generatedAt;
}
```

### Task 13.4 — Create Kafka Producer in AI Service
```java
@Service
@Slf4j
public class TravelEventProducer {
    
    @Autowired
    private KafkaTemplate<String, Object> kafkaTemplate;
    
    public void publishPlanGenerated(PlanGeneratedEvent event) {
        kafkaTemplate.send("plan-generated", event.getTripId().toString(), event)
            .whenComplete((result, ex) -> {
                if (ex == null) {
                    log.info("Published PlanGeneratedEvent for trip {}", event.getTripId());
                } else {
                    log.error("Failed to publish event for trip {}", event.getTripId(), ex);
                }
            });
    }
}
```

### Task 13.5 — Create Kafka Consumer in Notification Service
```java
@Service
@Slf4j
public class NotificationEventConsumer {
    
    @KafkaListener(
        topics = "plan-generated",
        groupId = "notification-service-group"
    )
    public void handlePlanGenerated(PlanGeneratedEvent event) {
        log.info("Received plan generated event for user {}", event.getUserEmail());
        emailService.sendPlanReadyEmail(event.getUserEmail(), event.getDestination());
    }
    
    @KafkaListener(
        topics = "user-registered",
        groupId = "notification-service-group"
    )
    public void handleUserRegistered(UserRegisteredEvent event) {
        emailService.sendWelcomeEmail(event.getEmail(), event.getName());
    }
}
```

### Task 13.6 — Configure Kafka Properties
```yaml
spring:
  kafka:
    bootstrap-servers: localhost:9092
    producer:
      key-serializer: org.apache.kafka.common.serialization.StringSerializer
      value-serializer: org.springframework.kafka.support.serializer.JsonSerializer
    consumer:
      group-id: ${spring.application.name}-group
      key-deserializer: org.apache.kafka.common.serialization.StringDeserializer
      value-deserializer: org.springframework.kafka.support.serializer.JsonDeserializer
      auto-offset-reset: earliest
      properties:
        spring.json.trusted.packages: "com.travelplanner.common.event"
```

### Task 13.7 — Create Notification Service
Simple service that:
- Reads email from `application.properties` (or uses JavaMailSender / SendGrid mock)
- Logs email content (real email sending is optional)
- Tracks notification history in its own database

### Task 13.8 — Implement Dead Letter Topic
Handle failed messages:
```java
@KafkaListener(topics = "plan-generated.DLT", groupId = "dlq-handler")
public void handleDeadLetter(PlanGeneratedEvent event) {
    log.error("Message failed processing, storing in DLQ for manual review: {}", event);
    deadLetterRepository.save(new DeadLetterRecord(event));
}
```

---

## Design Patterns Introduced

### Event-Driven Architecture
Services communicate through events, not direct calls. The publisher doesn't know who consumes the event. New consumers can be added without changing the publisher.

### Publisher-Subscriber Pattern
One producer publishes to a topic. Multiple consumers subscribe. All consumers get their own copy of every message.

### Dead Letter Queue (DLQ)
Messages that fail processing after max retries go to a DLQ. Allows manual inspection and reprocessing. Critical for production systems.

---

## When to Use Kafka vs REST

| Use Kafka When | Use REST When |
|----------------|--------------|
| Response not needed immediately | You need the response synchronously |
| Decoupling services | Tight coupling is acceptable |
| Multiple consumers for same event | Only one receiver |
| High volume, high throughput | Low volume |
| Retry on failure is important | Immediate failure feedback needed |

---

## Git Commit Message

```
feat: add Kafka event streaming for async service communication

- Add Kafka and Zookeeper to Docker Compose
- Create event classes in common-lib (PlanGeneratedEvent, UserRegisteredEvent)
- Add TravelEventProducer in ai-service
- Create notification-service with Kafka consumers
- Implement dead letter topic handling for failed messages
- Configure JSON serialization for Kafka messages
- Publish events: plan-generated, user-registered, trip-modified
```

---

## Interview Questions

1. **What is Apache Kafka? How is it different from RabbitMQ?**
2. **What is a Topic, Partition, and Offset?**
3. **What is a Consumer Group? How does it enable parallel processing?**
4. **What is the difference between at-least-once and exactly-once delivery?**
5. **What is a Dead Letter Queue? Why is it critical in production?**
6. **When would you use Kafka instead of a synchronous REST call?**
7. **What is message ordering in Kafka? When is it guaranteed?**
8. **How do you prevent data loss in Kafka?**
9. **What is `auto.offset.reset: earliest` vs `latest`?**
10. **What is idempotent consumer? Why is it important with Kafka?**
