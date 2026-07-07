package com.travelplanner.authservice.config;

import com.travelplanner.authservice.entity.User;
import com.travelplanner.authservice.enums.Role;
import com.travelplanner.authservice.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * Phase 5 — Data Initializer.
 * Seeds a default ADMIN user on startup if none exists.
 * This follows the CommandLineRunner pattern — runs once after context loads.
 *
 * IMPORTANT: Change the admin password before deploying to production!
 */
@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    private static final String ADMIN_EMAIL = "admin@travelplanner.com";
    private static final String ADMIN_DEFAULT_PASSWORD = "Admin@12345";

    @Override
    public void run(String... args) {
        seedAdminUser();
    }

    private void seedAdminUser() {
        if (userRepository.existsByEmail(ADMIN_EMAIL)) {
            log.debug("Admin user already exists — skipping seed");
            return;
        }

        User admin = User.builder()
                .name("System Administrator")
                .email(ADMIN_EMAIL)
                .password(passwordEncoder.encode(ADMIN_DEFAULT_PASSWORD))
                .role(Role.ADMIN)
                .active(true)
                .build();

        userRepository.save(admin);

        log.info("════════════════════════════════════════════════");
        log.info("  Admin user created successfully");
        log.info("  Email   : {}", ADMIN_EMAIL);
        log.info("  Password: {} (CHANGE THIS IN PRODUCTION!)", ADMIN_DEFAULT_PASSWORD);
        log.info("════════════════════════════════════════════════");
    }
}
