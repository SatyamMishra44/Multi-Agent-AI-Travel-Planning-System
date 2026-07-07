package com.travelplanner.trip.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.Instant;

@Entity
@Table(name = "agent_outputs")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class AgentOutput {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "trip_id", nullable = false)
    private Trip trip;

    @Column(name = "agent_type", nullable = false, length = 100)
    private String agentType;

    // The raw JSON output from the AI agent
    @Column(name = "output_json", columnDefinition = "TEXT", nullable = false)
    private String outputJson;

    @CreationTimestamp
    @Column(name = "generated_at", nullable = false, updatable = false)
    private Instant generatedAt;
}
