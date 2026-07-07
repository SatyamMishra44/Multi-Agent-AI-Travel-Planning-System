package com.travelplanner.trip.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "trip_preferences")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TripPreference {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne
    @JoinColumn(name = "trip_id", nullable = false)
    private Trip trip;

    @Column(nullable = false, length = 200)
    private String destination;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    private Long budget;

    private Integer travelers;

    @Column(name = "transport_mode", length = 50)
    private String transportMode;

    @Column(name = "accommodation_type", length = 50)
    private String accommodationType;
}
