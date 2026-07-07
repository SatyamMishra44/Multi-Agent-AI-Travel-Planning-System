package com.travelplanner.trip.client;

import com.travelplanner.common.dto.ApiResponse;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

/**
 * Phase 9 — OpenFeign client for user-service.
 * Configured with Resilience4j circuit breaker fallback.
 */
@FeignClient(name = "user-service", fallback = UserServiceClientFallback.class)
public interface UserServiceClient {

    @GetMapping("/api/v1/users/{userId}")
    ApiResponse<?> getUserById(@PathVariable("userId") Long userId);

    @GetMapping("/api/v1/users/{userId}/preferences")
    ApiResponse<?> getUserPreferences(@PathVariable("userId") Long userId);
}
