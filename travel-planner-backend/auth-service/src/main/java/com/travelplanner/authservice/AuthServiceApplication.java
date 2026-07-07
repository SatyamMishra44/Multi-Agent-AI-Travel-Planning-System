package com.travelplanner.authservice;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Auth Service — Entry Point
 * Handles all authentication and authorization for the
 * Multi-Agent AI Travel Planning System.
 *
 * Phases implemented:
 *   Phase 1 — Foundation & Project Setup
 *   Phase 2 — Database Layer: JPA, Entities & CRUD APIs
 *   Phase 3 — Clean Code: DTOs, Mappers & Exception Handling
 *   Phase 4 — Authentication: JWT + Spring Security
 *   Phase 5 — Authorization: Roles, RBAC & Method Security
 */
@SpringBootApplication
@org.springframework.context.annotation.ComponentScan(basePackages = {"com.travelplanner"})
public class AuthServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
    }
}
