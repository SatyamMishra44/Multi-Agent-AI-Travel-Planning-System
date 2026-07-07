package com.travelplanner.user;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

/**
 * User Service — Port 8082
 * Manages user profiles and travel preferences.
 * Phase 6: Microservice separation
 * Phase 8: Eureka discovery client
 * Phase 10: Redis caching
 */
@SpringBootApplication
@EnableDiscoveryClient
@EnableCaching
@org.springframework.context.annotation.ComponentScan(basePackages = {"com.travelplanner"})
public class UserServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(UserServiceApplication.class, args);
    }
}
