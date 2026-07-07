package com.travelplanner.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * Request DTO for creating a user profile.
 * Called by auth-service after registration.
 */
@Data
public class CreateProfileRequest {

    @NotNull(message = "authUserId is required")
    private Long authUserId;

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100)
    private String name;

    @NotBlank(message = "Email is required")
    @Email
    private String email;

    @Size(max = 15)
    private String phoneNumber;
}
