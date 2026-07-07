package com.travelplanner.authservice.mapper;

import com.travelplanner.authservice.dto.request.RegisterRequest;
import com.travelplanner.authservice.dto.response.UserResponse;
import com.travelplanner.authservice.entity.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.NullValuePropertyMappingStrategy;

import java.util.List;

/**
 * Phase 3 — MapStruct User Mapper.
 * Generates compile-time type-safe mapping code.
 * Much faster than ModelMapper (no reflection at runtime).
 *
 * componentModel = "spring" → Spring manages it as a bean.
 * nullValuePropertyMappingStrategy = IGNORE → skip null fields on update.
 */
@Mapper(
    componentModel = "spring",
    nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE
)
public interface UserMapper {

    /**
     * Map User entity → UserResponse DTO (safe for API exposure).
     * Password is NOT in UserResponse, so it's automatically excluded.
     */
    UserResponse toResponse(User user);

    /**
     * Map RegisterRequest DTO → User entity.
     * Password is mapped but will be BCrypt-hashed by AuthService before saving.
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "role", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    User toEntity(RegisterRequest request);

    /**
     * Map a list of User entities → list of UserResponse DTOs.
     */
    List<UserResponse> toResponseList(List<User> users);

    /**
     * Update existing User entity with UpdateUserRequest fields (non-null only).
     * Uses @MappingTarget to update in-place.
     */
    @Mapping(target = "id", ignore = true)
    @Mapping(target = "email", ignore = true)
    @Mapping(target = "password", ignore = true)
    @Mapping(target = "role", ignore = true)
    @Mapping(target = "active", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    void updateUserFromRequest(
        com.travelplanner.authservice.dto.request.UpdateUserRequest request,
        @MappingTarget User user
    );
}
