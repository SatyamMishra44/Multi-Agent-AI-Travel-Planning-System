package com.travelplanner.user.mapper;

import com.travelplanner.common.constant.AppConstants;
import com.travelplanner.user.dto.CreateProfileRequest;
import com.travelplanner.user.dto.UpdatePreferencesRequest;
import com.travelplanner.user.dto.UpdateProfileRequest;
import com.travelplanner.user.dto.UserPreferencesResponse;
import com.travelplanner.user.dto.UserProfileResponse;
import com.travelplanner.user.entity.UserPreferences;
import com.travelplanner.user.entity.UserProfile;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

@Mapper(
    componentModel = "spring",
    nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface UserMapper {

    UserProfileResponse toProfileResponse(UserProfile profile);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "avatarUrl", ignore = true)
    @Mapping(target = "bio", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    UserProfile toProfileEntity(CreateProfileRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "authUserId", ignore = true)
    @Mapping(target = "email", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateProfileFromRequest(UpdateProfileRequest request, @MappingTarget UserProfile profile);

    @Mapping(target = "authUserId", source = "profile.authUserId")
    UserPreferencesResponse toPreferencesResponse(UserPreferences preferences);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "profile", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updatePreferencesFromRequest(UpdatePreferencesRequest request, @MappingTarget UserPreferences preferences);
}
