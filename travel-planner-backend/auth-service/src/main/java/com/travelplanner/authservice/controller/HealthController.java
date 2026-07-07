package com.travelplanner.authservice.controller;

import com.travelplanner.common.dto.ApiResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.Map;

/**
 * Phase 1 — Health Controller.
 * Provides basic service health and info endpoints.
 * These are PUBLIC — no authentication required.
 */
@RestController
@RequestMapping("/api/v1")
@Slf4j
public class HealthController {

    @Value("${spring.application.name}")
    private String applicationName;

    @Value("${app.version}")
    private String appVersion;

    @Value("${app.description}")
    private String appDescription;

    /**
     * GET /api/v1/health
     * Returns service health status.
     */
    @GetMapping("/health")
    public ResponseEntity<ApiResponse<Map<String, Object>>> health() {
        Map<String, Object> healthData = Map.of(
            "status", "UP",
            "service", applicationName,
            "version", appVersion,
            "timestamp", Instant.now().toString()
        );
        return ResponseEntity.ok(ApiResponse.success(healthData, "Service is healthy"));
    }

    /**
     * GET /api/v1/info
     * Returns service metadata — mini challenge from Phase 1.
     */
    @GetMapping("/info")
    public ResponseEntity<ApiResponse<Map<String, String>>> info() {
        Map<String, String> infoData = Map.of(
            "service", applicationName,
            "description", appDescription,
            "version", appVersion,
            "javaVersion", System.getProperty("java.version"),
            "author", "Satyam Kumar"
        );
        return ResponseEntity.ok(ApiResponse.success(infoData, "Service info retrieved"));
    }
}
