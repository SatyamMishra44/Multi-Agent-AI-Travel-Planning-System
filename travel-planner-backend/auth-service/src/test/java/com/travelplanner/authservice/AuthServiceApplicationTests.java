package com.travelplanner.authservice;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

/**
 * Context load test — verifies the Spring application context
 * boots without errors. This is the minimum viable test for Phase 1.
 */
@SpringBootTest
@ActiveProfiles("test")
class AuthServiceApplicationTests {

    @Test
    void contextLoads() {
        // If the context loads without exception, the test passes.
    }
}
