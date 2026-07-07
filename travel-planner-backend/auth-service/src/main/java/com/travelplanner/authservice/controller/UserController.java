package com.travelplanner.authservice.controller;

import com.travelplanner.authservice.dto.request.UpdateUserRequest;
import com.travelplanner.common.dto.ApiResponse;
import com.travelplanner.authservice.dto.response.UserResponse;
import com.travelplanner.authservice.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * Phase 2+3 — User Controller (self-service endpoints).
 * Users can read/update their own profiles.
 * Delete and admin operations are in AdminController.
 *
 * All endpoints require authentication (JWT).
 * Method-level @PreAuthorize in UserService handles ownership checks.
 */
@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    /**
     * GET /api/v1/users/{id}
     * Get user by ID.
     * Phase 5: Users can only get their own; ADMIN can get anyone.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<UserResponse>> getUserById(@PathVariable Long id) {
        UserResponse user = userService.getUserById(id);
        return ResponseEntity.ok(ApiResponse.success(user, "User retrieved successfully"));
    }

    /**
     * PUT /api/v1/users/{id}
     * Update user name and phone number.
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<UserResponse>> updateUser(
            @PathVariable Long id,
            @Valid @RequestBody UpdateUserRequest request) {

        UserResponse updated = userService.updateUser(id, request);
        return ResponseEntity.ok(ApiResponse.success(updated, "User updated successfully"));
    }
}
