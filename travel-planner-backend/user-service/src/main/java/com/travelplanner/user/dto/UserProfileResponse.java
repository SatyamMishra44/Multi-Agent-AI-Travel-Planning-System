package com.travelplanner.user.dto;

import com.travelplanner.user.entity.UserPreferences;
import com.travelplanner.user.entity.UserProfile;
import lombok.Builder;
import lombok.Getter;

import java.io.Serializable;
import java.time.Instant;

/**
 * Phase 6+10 — UserProfileResponse DTO.
 * Implements Serializable for Redis caching.
 */
@Getter
@Builder
public class UserProfileResponse implements Serializable {
    private Long id;
    private Long authUserId;
    private String name;
    private String email;
    private String phoneNumber;
    private String avatarUrl;
    private String bio;
    private Boolean active;
    private Instant createdAt;

    public static UserProfileResponse from(UserProfile p) {
        return UserProfileResponse.builder()
                .id(p.getId())
                .authUserId(p.getAuthUserId())
                .name(p.getName())
                .email(p.getEmail())
                .phoneNumber(p.getPhoneNumber())
                .avatarUrl(p.getAvatarUrl())
                .bio(p.getBio())
                .active(p.getActive())
                .createdAt(p.getCreatedAt())
                .build();
    }
}
