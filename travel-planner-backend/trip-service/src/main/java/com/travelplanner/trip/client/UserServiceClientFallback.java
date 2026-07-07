package com.travelplanner.trip.client;

import com.travelplanner.common.dto.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

/**
 * Phase 9 — Fallback for user-service OpenFeign calls.
 * Used when user-service is down or CircuitBreaker is open.
 */
@Component
@Slf4j
public class UserServiceClientFallback implements UserServiceClient {

    @Override
    public ApiResponse<?> getUserById(Long userId) {
        log.warn("UserService is down! Fallback triggered for getUserById: {}", userId);
        return ApiResponse.error("FALLBACK", "User service is unavailable");
    }

    @Override
    public ApiResponse<?> getUserPreferences(Long userId) {
        log.warn("UserService is down! Fallback triggered for getUserPreferences: {}", userId);
        return ApiResponse.error("FALLBACK", "User service is unavailable");
    }
}
