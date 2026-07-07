package com.travelplanner.authservice.dto.response;

import com.travelplanner.authservice.enums.Role;
import lombok.Builder;
import lombok.Getter;

import java.time.Instant;

/**
 * Phase 3 — User Response DTO.
 * NEVER includes password. Safe to return in API responses.
 */
@Getter
@Builder
public class UserResponse {

    private Long id;
    private String name;
    private String email;
    private Role role;
    private String phoneNumber;
    private Boolean active;
    private Instant createdAt;
    private Instant updatedAt;
}
