package com.travelplanner.trip.repository;

import com.travelplanner.trip.entity.TripPreference;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface TripPreferenceRepository extends JpaRepository<TripPreference, Long> {
    Optional<TripPreference> findByTripId(Long tripId);
}
