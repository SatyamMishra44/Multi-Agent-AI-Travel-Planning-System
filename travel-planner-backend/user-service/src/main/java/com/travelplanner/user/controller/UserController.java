package com.travelplanner.user.controller;

import com.travelplanner.common.constant.AppConstants;
import com.travelplanner.common.dto.ApiResponse;
import com.travelplanner.user.dto.CreateProfileRequest;
import com.travelplanner.user.dto.UpdatePreferencesRequest;
import com.travelplanner.user.dto.UpdateProfileRequest;
import com.travelplanner.user.dto.UserPreferencesResponse;
import com.travelplanner.user.dto.UserProfileResponse;
import com.travelplanner.user.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    /**
     * Internal endpoint called by auth-service after registration.
     */
    @PostMapping("/profile")
    public ResponseEntity<ApiResponse<UserProfileResponse>> createProfile(
            @Valid @RequestBody CreateProfileRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(userService.createProfile(request), "Profile created"));
    }

    /**
     * Get profile for the authenticated user.
     * The Gateway injects the X-User-Id header after verifying the JWT.
     */
    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserProfileResponse>> getMyProfile(
            @RequestHeader(AppConstants.HEADER_USER_ID) Long authUserId) {
        return ResponseEntity.ok(ApiResponse.success(userService.getProfile(authUserId), "Profile retrieved"));
    }

    /**
     * Update profile for the authenticated user.
     */
    @PutMapping("/me")
    public ResponseEntity<ApiResponse<UserProfileResponse>> updateMyProfile(
            @RequestHeader(AppConstants.HEADER_USER_ID) Long authUserId,
            @Valid @RequestBody UpdateProfileRequest request) {
        return ResponseEntity.ok(ApiResponse.success(userService.updateProfile(authUserId, request), "Profile updated"));
    }

    /**
     * Get preferences for the authenticated user.
     */
    @GetMapping("/me/preferences")
    public ResponseEntity<ApiResponse<UserPreferencesResponse>> getMyPreferences(
            @RequestHeader(AppConstants.HEADER_USER_ID) Long authUserId) {
        return ResponseEntity.ok(ApiResponse.success(userService.getPreferences(authUserId), "Preferences retrieved"));
    }

    /**
     * Update preferences for the authenticated user.
     */
    @PutMapping("/me/preferences")
    public ResponseEntity<ApiResponse<UserPreferencesResponse>> updateMyPreferences(
            @RequestHeader(AppConstants.HEADER_USER_ID) Long authUserId,
            @Valid @RequestBody UpdatePreferencesRequest request) {
        return ResponseEntity.ok(ApiResponse.success(userService.updatePreferences(authUserId, request), "Preferences updated"));
    }

    /**
     * Cross-service endpoint called by Trip Service via OpenFeign (Phase 9).
     * Trip Service passes the user's authUserId.
     */
    @GetMapping("/{authUserId}")
    public ResponseEntity<ApiResponse<UserProfileResponse>> getUserProfileById(
            @PathVariable Long authUserId) {
        return ResponseEntity.ok(ApiResponse.success(userService.getProfile(authUserId), "Profile retrieved"));
    }

    @GetMapping("/{authUserId}/preferences")
    public ResponseEntity<ApiResponse<UserPreferencesResponse>> getUserPreferencesById(
            @PathVariable Long authUserId) {
        return ResponseEntity.ok(ApiResponse.success(userService.getPreferences(authUserId), "Preferences retrieved"));
    }
}
