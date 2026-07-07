package com.travelplanner.authservice.dto.response;

import lombok.Builder;
import lombok.Getter;

/**
 * Phase 4 — Auth Response DTO.
 * Returned on successful register/login with JWT tokens.
 */
@Getter
@Builder
public class AuthResponse {

    private String token;
    private String refreshToken;

    @Builder.Default
    private String tokenType = "Bearer";

    private Long expiresIn;

    private UserResponse user;
}
