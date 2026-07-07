package com.travelplanner.authservice.dto.request;

import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * Phase 3 — Update User Request DTO.
 * All fields optional — only provided fields are updated.
 */
@Data
public class UpdateUserRequest {

    @Size(min = 2, max = 100, message = "Name must be between 2 and 100 characters")
    private String name;

    @Size(max = 15, message = "Phone number must not exceed 15 characters")
    private String phoneNumber;
}
