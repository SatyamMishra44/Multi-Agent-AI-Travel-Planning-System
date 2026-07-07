package com.travelplanner.trip.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

/**
 * Phase 9 — OpenFeign client for ai-service.
 * (Will be fully used in Phase 12)
 */
@FeignClient(name = "ai-service")
public interface AiServiceClient {

    @PostMapping("/api/v1/ai/generate")
    Object generatePlan(@RequestBody Object request);
}
