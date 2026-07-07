package com.travelplanner.trip.dto;

import lombok.Data;
import java.time.LocalDate;

@Data
public class CreateTripRequest {
    private String title;
    private String destination;
    private LocalDate startDate;
    private LocalDate endDate;
    private Long budget;
    private Integer travelers;
    private String transportMode;
    private String accommodationType;
}
