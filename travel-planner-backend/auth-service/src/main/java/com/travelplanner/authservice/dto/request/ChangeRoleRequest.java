package com.travelplanner.authservice.dto.request;

import com.travelplanner.authservice.enums.Role;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * Phase 5 — Change Role Request DTO (Admin only).
 */
@Data
public class ChangeRoleRequest {

    @NotNull(message = "Role is required")
    private Role role;
}
