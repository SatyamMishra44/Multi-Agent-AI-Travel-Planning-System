package com.travelplanner.authservice.service;

import com.travelplanner.authservice.dto.request.UpdateUserRequest;
import com.travelplanner.authservice.dto.response.UserResponse;
import com.travelplanner.authservice.entity.User;
import com.travelplanner.authservice.enums.Role;
import com.travelplanner.common.exception.ResourceNotFoundException;
import com.travelplanner.authservice.mapper.UserMapper;
import com.travelplanner.authservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Phase 2 — User Service: CRUD operations.
 * Phase 3 — Uses DTOs and UserMapper.
 * Phase 5 — @PreAuthorize for method-level security (RBAC).
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    // ── Phase 5: Admin-only — get all users ──────────────────────────────
    @PreAuthorize("hasRole('ADMIN') or hasRole('MODERATOR')")
    @Transactional(readOnly = true)
    public List<UserResponse> getAllUsers() {
        log.debug("Fetching all users");
        return userMapper.toResponseList(userRepository.findAll());
    }

    // ── Phase 5: Admin-only — get paginated users ─────────────────────────
    @PreAuthorize("hasRole('ADMIN') or hasRole('MODERATOR')")
    @Transactional(readOnly = true)
    public Page<UserResponse> getAllUsersPaginated(Pageable pageable) {
        return userRepository.findAll(pageable).map(userMapper::toResponse);
    }

    // ── Phase 5: User can only get their own; Admin can get anyone ────────
    @PreAuthorize("hasRole('ADMIN') or hasRole('MODERATOR') or #id == authentication.principal.id")
    @Transactional(readOnly = true)
    public UserResponse getUserById(Long id) {
        log.debug("Fetching user by id: {}", id);
        User user = findUserByIdOrThrow(id);
        return userMapper.toResponse(user);
    }

    // ── Phase 2+3: Update user — only name + phone ────────────────────────
    @PreAuthorize("hasRole('ADMIN') or #id == authentication.principal.id")
    @Transactional
    public UserResponse updateUser(Long id, UpdateUserRequest request) {
        log.info("Updating user id: {}", id);
        User user = findUserByIdOrThrow(id);
        userMapper.updateUserFromRequest(request, user);
        User saved = userRepository.save(user);
        return userMapper.toResponse(saved);
    }

    // ── Phase 2: Soft delete — admin only ─────────────────────────────────
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public void deleteUser(Long id) {
        log.info("Soft-deleting user id: {}", id);
        User user = findUserByIdOrThrow(id);
        user.setActive(false);
        userRepository.save(user);
    }

    // ── Phase 5: Change role — admin only ─────────────────────────────────
    @PreAuthorize("hasRole('ADMIN')")
    @Transactional
    public UserResponse changeRole(Long id, Role newRole) {
        log.info("Changing role for user id: {} to {}", id, newRole);
        User user = findUserByIdOrThrow(id);
        user.setRole(newRole);
        return userMapper.toResponse(userRepository.save(user));
    }

    // ── Internal helpers ──────────────────────────────────────────────────

    private User findUserByIdOrThrow(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", id));
    }

    /**
     * Internal: used by AuthService to save new users.
     * No access control (called after registration validation).
     */
    @Transactional
    public User saveUser(User user) {
        return userRepository.save(user);
    }
}
