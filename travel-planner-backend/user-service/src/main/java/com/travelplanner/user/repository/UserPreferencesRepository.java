package com.travelplanner.user.repository;

import com.travelplanner.user.entity.UserPreferences;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserPreferencesRepository extends JpaRepository<UserPreferences, Long> {
    Optional<UserPreferences> findByProfileId(Long profileId);
    Optional<UserPreferences> findByProfileAuthUserId(Long authUserId);
}
