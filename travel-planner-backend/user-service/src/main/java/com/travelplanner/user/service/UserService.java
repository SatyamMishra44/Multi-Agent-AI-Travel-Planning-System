package com.travelplanner.user.service;

import com.travelplanner.common.constant.AppConstants;
import com.travelplanner.common.exception.DuplicateResourceException;
import com.travelplanner.common.exception.ResourceNotFoundException;
import com.travelplanner.user.dto.CreateProfileRequest;
import com.travelplanner.user.dto.UpdatePreferencesRequest;
import com.travelplanner.user.dto.UpdateProfileRequest;
import com.travelplanner.user.dto.UserPreferencesResponse;
import com.travelplanner.user.dto.UserProfileResponse;
import com.travelplanner.user.entity.UserPreferences;
import com.travelplanner.user.entity.UserProfile;
import com.travelplanner.user.mapper.UserMapper;
import com.travelplanner.user.repository.UserPreferencesRepository;
import com.travelplanner.user.repository.UserProfileRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.CachePut;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

    private final UserProfileRepository profileRepository;
    private final UserPreferencesRepository preferencesRepository;
    private final UserMapper userMapper;

    /**
     * Creates a profile and default preferences.
     * Called when a user registers in auth-service.
     */
    @Transactional
    public UserProfileResponse createProfile(CreateProfileRequest request) {
        if (profileRepository.existsByAuthUserId(request.getAuthUserId())) {
            throw new DuplicateResourceException("UserProfile", "authUserId", request.getAuthUserId());
        }
        if (profileRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("UserProfile", "email", request.getEmail());
        }

        UserProfile profile = userMapper.toProfileEntity(request);
        profile = profileRepository.save(profile);

        UserPreferences preferences = UserPreferences.builder()
                .profile(profile)
                .build();
        preferencesRepository.save(preferences);

        log.info("Created user profile and defaults for authUserId: {}", request.getAuthUserId());
        return userMapper.toProfileResponse(profile);
    }

    /**
     * Phase 10: Cache-aside pattern.
     * Caches profile response using authUserId as the key.
     */
    @Cacheable(value = AppConstants.CACHE_USER_PROFILES, key = "#authUserId")
    @Transactional(readOnly = true)
    public UserProfileResponse getProfile(Long authUserId) {
        log.debug("Fetching profile for authUserId: {} (Cache Miss)", authUserId);
        return userMapper.toProfileResponse(findProfileByAuthUserIdOrThrow(authUserId));
    }

    /**
     * Phase 10: Cache update.
     * Updates the cache with the new value after DB update.
     */
    @CachePut(value = AppConstants.CACHE_USER_PROFILES, key = "#authUserId")
    @Transactional
    public UserProfileResponse updateProfile(Long authUserId, UpdateProfileRequest request) {
        log.info("Updating profile for authUserId: {}", authUserId);
        UserProfile profile = findProfileByAuthUserIdOrThrow(authUserId);
        userMapper.updateProfileFromRequest(request, profile);
        return userMapper.toProfileResponse(profileRepository.save(profile));
    }

    @Transactional(readOnly = true)
    public UserPreferencesResponse getPreferences(Long authUserId) {
        UserPreferences preferences = preferencesRepository.findByProfileAuthUserId(authUserId)
                .orElseThrow(() -> new ResourceNotFoundException("UserPreferences", "authUserId", authUserId));
        return userMapper.toPreferencesResponse(preferences);
    }

    @Transactional
    public UserPreferencesResponse updatePreferences(Long authUserId, UpdatePreferencesRequest request) {
        log.info("Updating preferences for authUserId: {}", authUserId);
        UserPreferences preferences = preferencesRepository.findByProfileAuthUserId(authUserId)
                .orElseThrow(() -> new ResourceNotFoundException("UserPreferences", "authUserId", authUserId));
        
        userMapper.updatePreferencesFromRequest(request, preferences);
        return userMapper.toPreferencesResponse(preferencesRepository.save(preferences));
    }

    private UserProfile findProfileByAuthUserIdOrThrow(Long authUserId) {
        return profileRepository.findByAuthUserId(authUserId)
                .orElseThrow(() -> new ResourceNotFoundException("UserProfile", "authUserId", authUserId));
    }
}
