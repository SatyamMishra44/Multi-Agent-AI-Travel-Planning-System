package com.travelplanner.authservice.service;

import com.travelplanner.authservice.dto.request.LoginRequest;
import com.travelplanner.authservice.dto.request.RegisterRequest;
import com.travelplanner.authservice.dto.request.RefreshTokenRequest;
import com.travelplanner.authservice.dto.response.AuthResponse;
import com.travelplanner.authservice.dto.response.UserResponse;
import com.travelplanner.authservice.entity.RefreshToken;
import com.travelplanner.authservice.entity.User;
import com.travelplanner.authservice.enums.Role;
import com.travelplanner.common.exception.DuplicateResourceException;
import com.travelplanner.common.exception.ResourceNotFoundException;
import com.travelplanner.common.exception.UnauthorizedException;
import com.travelplanner.authservice.mapper.UserMapper;
import com.travelplanner.authservice.repository.RefreshTokenRepository;
import com.travelplanner.authservice.repository.UserRepository;
import com.travelplanner.authservice.security.JwtService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;

/**
 * Phase 4 — Auth Service.
 * Handles: register, login, token refresh, logout.
 *
 * Security principles applied:
 * - BCrypt hashing before any DB write
 * - Never reveal which field caused auth failure
 * - Refresh tokens stored in DB (revocable)
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class AuthService {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final PasswordEncoder passwordEncoder;
    private final UserMapper userMapper;

    @Value("${app.jwt.refresh-expiration}")
    private long refreshTokenExpiration;

    // ── Phase 4: Register ─────────────────────────────────────────────────

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        // Check for duplicate email
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new DuplicateResourceException("User", "email", request.getEmail());
        }

        // Build user entity — password hashed with BCrypt strength 12
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phoneNumber(request.getPhoneNumber())
                .role(Role.USER)  // Default role
                .active(true)
                .build();

        User savedUser = userRepository.save(user);
        log.info("New user registered: id={}, email={}", savedUser.getId(), savedUser.getEmail());

        // Generate tokens
        UserDetails userDetails = buildUserDetails(savedUser);
        String accessToken = jwtService.generateAccessToken(userDetails);
        String refreshTokenStr = jwtService.generateRefreshToken(userDetails);

        // Persist refresh token
        saveRefreshToken(savedUser, refreshTokenStr);

        return buildAuthResponse(accessToken, refreshTokenStr, savedUser);
    }

    // ── Phase 4: Login ────────────────────────────────────────────────────

    @Transactional
    public AuthResponse login(LoginRequest request) {
        // AuthenticationManager validates credentials — throws BadCredentialsException on failure
        // This automatically triggers GlobalExceptionHandler.handleBadCredentials()
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

        log.info("User logged in: id={}", user.getId());

        // Generate tokens
        UserDetails userDetails = buildUserDetails(user);
        String accessToken = jwtService.generateAccessToken(userDetails);
        String refreshTokenStr = jwtService.generateRefreshToken(userDetails);

        // Revoke old refresh tokens, persist new one
        refreshTokenRepository.revokeAllUserTokens(user);
        saveRefreshToken(user, refreshTokenStr);

        return buildAuthResponse(accessToken, refreshTokenStr, user);
    }

    // ── Phase 4: Refresh Token ────────────────────────────────────────────

    @Transactional
    public AuthResponse refreshToken(RefreshTokenRequest request) {
        RefreshToken storedToken = refreshTokenRepository.findByToken(request.getRefreshToken())
                .orElseThrow(() -> new UnauthorizedException("Invalid refresh token"));

        if (!storedToken.isValid()) {
            throw new UnauthorizedException("Refresh token has expired or been revoked");
        }

        User user = storedToken.getUser();
        UserDetails userDetails = buildUserDetails(user);
        String newAccessToken = jwtService.generateAccessToken(userDetails);
        String newRefreshToken = jwtService.generateRefreshToken(userDetails);

        // Rotate refresh token
        storedToken.setRevoked(true);
        refreshTokenRepository.save(storedToken);
        saveRefreshToken(user, newRefreshToken);

        log.debug("Refresh token rotated for user id: {}", user.getId());
        return buildAuthResponse(newAccessToken, newRefreshToken, user);
    }

    // ── Phase 4: Logout ───────────────────────────────────────────────────

    @Transactional
    public void logout(String refreshTokenStr) {
        RefreshToken token = refreshTokenRepository.findByToken(refreshTokenStr)
                .orElseThrow(() -> new UnauthorizedException("Invalid refresh token"));
        token.setRevoked(true);
        refreshTokenRepository.save(token);
        log.info("Refresh token revoked for user id: {}", token.getUser().getId());
    }

    // ── Internal Helpers ──────────────────────────────────────────────────

    private void saveRefreshToken(User user, String tokenStr) {
        RefreshToken token = RefreshToken.builder()
                .token(tokenStr)
                .user(user)
                .expiresAt(Instant.now().plusMillis(refreshTokenExpiration))
                .revoked(false)
                .build();
        refreshTokenRepository.save(token);
    }

    private UserDetails buildUserDetails(User user) {
        return org.springframework.security.core.userdetails.User.builder()
                .username(user.getEmail())
                .password(user.getPassword())
                .roles(user.getRole().name())
                .build();
    }

    private AuthResponse buildAuthResponse(String accessToken, String refreshToken, User user) {
        UserResponse userResponse = userMapper.toResponse(user);
        return AuthResponse.builder()
                .token(accessToken)
                .refreshToken(refreshToken)
                .tokenType("Bearer")
                .expiresIn(jwtService.getAccessTokenExpiration())
                .user(userResponse)
                .build();
    }
}
