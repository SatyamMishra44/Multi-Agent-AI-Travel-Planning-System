package com.travelplanner.authservice.controller;

import com.travelplanner.authservice.dto.request.ChangeRoleRequest;
import com.travelplanner.common.dto.ApiResponse;
import com.travelplanner.authservice.dto.response.UserResponse;
import com.travelplanner.authservice.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Phase 5 — Admin Controller.
 * All endpoints require ADMIN role (enforced at URL level in SecurityConfig
 * + method level via @PreAuthorize in UserService).
 *
 * Endpoints:
 *   GET  /api/v1/admin/users          — Get all users (paginated)
 *   DELETE /api/v1/admin/users/{id}   — Soft-delete user
 *   PUT  /api/v1/admin/users/{id}/role — Change user role
 */
@RestController
@RequestMapping("/api/v1/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")  // Class-level: all methods require ADMIN
public class AdminController {

    private final UserService userService;

    /**
     * GET /api/v1/admin/users
     * Get all users with pagination. ADMIN and MODERATOR roles.
     * Default page size: 10. Example: ?page=0&size=20&sort=createdAt,desc
     */
    @GetMapping("/users")
    @PreAuthorize("hasRole('ADMIN') or hasRole('MODERATOR')")
    public ResponseEntity<ApiResponse<List<UserResponse>>> getAllUsers() {
        List<UserResponse> users = userService.getAllUsers();
        return ResponseEntity.ok(ApiResponse.success(users, "Users retrieved successfully"));
    }

    /**
     * DELETE /api/v1/admin/users/{id}
     * Soft-delete a user (set active=false). ADMIN only.
     */
    @DeleteMapping("/users/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteUser(@PathVariable Long id) {
        userService.deleteUser(id);
        return ResponseEntity.ok(ApiResponse.success("User deactivated successfully"));
    }

    /**
     * PUT /api/v1/admin/users/{id}/role
     * Change a user's role. ADMIN only.
     */
    @PutMapping("/users/{id}/role")
    public ResponseEntity<ApiResponse<UserResponse>> changeRole(
            @PathVariable Long id,
            @Valid @RequestBody ChangeRoleRequest request) {

        UserResponse updated = userService.changeRole(id, request.getRole());
        return ResponseEntity.ok(ApiResponse.success(updated, "User role updated to " + request.getRole()));
    }
}
