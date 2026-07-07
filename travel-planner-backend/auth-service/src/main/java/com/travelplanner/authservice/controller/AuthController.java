package com.travelplanner.authservice.controller;

import com.travelplanner.authservice.dto.request.LoginRequest;
import com.travelplanner.authservice.dto.request.RefreshTokenRequest;
import com.travelplanner.authservice.dto.request.RegisterRequest;
import com.travelplanner.common.dto.ApiResponse;
import com.travelplanner.authservice.dto.response.AuthResponse;
import com.travelplanner.authservice.dto.response.UserResponse;
import com.travelplanner.authservice.service.AuthService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

/**
 * Phase 4 — Auth Controller.
 * Handles registration, login, token refresh, logout, and "me" endpoint.
 *
 * All endpoints under /api/v1/auth/** are public (whitelisted in SecurityConfig).
 * The /me endpoint requires authentication but is still grouped here.
 */
@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@Slf4j
public class AuthController {

    private final AuthService authService;

    /**
     * POST /api/v1/auth/register
     * Register a new user and return JWT tokens.
     */
    @PostMapping("/register")
    public ResponseEntity<ApiResponse<AuthResponse>> register(
            @Valid @RequestBody RegisterRequest request) {

        AuthResponse authResponse = authService.register(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success(authResponse, "Registration successful"));
    }

    /**
     * POST /api/v1/auth/login
     * Authenticate user and return JWT tokens.
     */
    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(
            @Valid @RequestBody LoginRequest request) {

        AuthResponse authResponse = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success(authResponse, "Login successful"));
    }

    /**
     * POST /api/v1/auth/refresh
     * Exchange a valid refresh token for a new access token.
     */
    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<AuthResponse>> refreshToken(
            @Valid @RequestBody RefreshTokenRequest request) {

        AuthResponse authResponse = authService.refreshToken(request);
        return ResponseEntity.ok(ApiResponse.success(authResponse, "Token refreshed successfully"));
    }

    /**
     * POST /api/v1/auth/logout
     * Revoke the refresh token — mini challenge from Phase 4.
     */
    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout(
            @Valid @RequestBody RefreshTokenRequest request) {

        authService.logout(request.getRefreshToken());
        return ResponseEntity.ok(ApiResponse.success("Logged out successfully"));
    }

    /**
     * GET /api/v1/auth/me
     * Return the currently authenticated user's basic info.
     * Mini challenge from Phase 4.
     */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<String>> me(
            @AuthenticationPrincipal UserDetails userDetails) {

        return ResponseEntity.ok(
            ApiResponse.success(userDetails.getUsername(), "Currently authenticated as: " + userDetails.getUsername())
        );
    }
}
