package com.travelplanner.user.dto;

import lombok.Data;

@Data
public class UpdatePreferencesRequest {
    private Long defaultBudgetMin;
    private Long defaultBudgetMax;
    private String preferredTransport;
    private String accommodationType;
    private String foodPreference;
    private String interests;
    private Integer defaultTravelers;
}
