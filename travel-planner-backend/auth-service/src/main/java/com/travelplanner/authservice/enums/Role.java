package com.travelplanner.authservice.enums;

/**
 * Phase 5 — Role Enum for RBAC (Role-Based Access Control).
 * Stored as String in DB via @Enumerated(EnumType.STRING).
 */
public enum Role {
    USER,
    ADMIN,
    MODERATOR
}
