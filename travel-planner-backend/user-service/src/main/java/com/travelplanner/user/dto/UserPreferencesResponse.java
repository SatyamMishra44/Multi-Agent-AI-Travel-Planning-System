package com.travelplanner.user.dto;

import lombok.Builder;
import lombok.Getter;
import java.io.Serializable;
import java.time.Instant;

@Getter
@Builder
public class UserPreferencesResponse implements Serializable {
    private Long id;
    private Long authUserId;
    private Long defaultBudgetMin;
    private Long defaultBudgetMax;
    private String preferredTransport;
    private String accommodationType;
    private String foodPreference;
    private String interests;
    private Integer defaultTravelers;
    private Instant updatedAt;
}
