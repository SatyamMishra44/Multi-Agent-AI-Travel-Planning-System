package com.travelplanner.trip.dto;

import lombok.Builder;
import lombok.Getter;
import java.time.Instant;
import java.time.LocalDate;

@Getter
@Builder
public class TripResponse {
    private Long id;
    private Long authUserId;
    private String title;
    private String status;
    private Instant createdAt;

    // Preferences summary
    private String destination;
    private LocalDate startDate;
    private LocalDate endDate;
    private Long budget;
    private Integer travelers;
}
