package com.travelplanner.authservice.repository;

import com.travelplanner.authservice.entity.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

/**
 * Phase 2 — User Repository.
 * Spring Data JPA eliminates boilerplate CRUD code.
 * Custom finders use method naming conventions.
 */
@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    Page<User> findByActive(boolean active, Pageable pageable);

    long countByActive(boolean active);
}
