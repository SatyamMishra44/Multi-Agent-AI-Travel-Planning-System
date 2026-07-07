package com.travelplanner.user.dto;

import lombok.Data;
import jakarta.validation.constraints.Size;

@Data
public class UpdateProfileRequest {
    @Size(min = 2, max = 100)
    private String name;
    @Size(max = 15)
    private String phoneNumber;
    @Size(max = 500)
    private String avatarUrl;
    @Size(max = 500)
    private String bio;
}
