package com.travelplanner.trip.service;

import com.travelplanner.common.dto.ApiResponse;
import com.travelplanner.common.exception.ResourceNotFoundException;
import com.travelplanner.trip.client.UserServiceClient;
import com.travelplanner.trip.dto.CreateTripRequest;
import com.travelplanner.trip.dto.TripResponse;
import com.travelplanner.trip.entity.Trip;
import com.travelplanner.trip.entity.TripPreference;
import com.travelplanner.trip.repository.TripPreferenceRepository;
import com.travelplanner.trip.repository.TripRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class TripService {

    private final TripRepository tripRepository;
    private final TripPreferenceRepository tripPreferenceRepository;
    private final UserServiceClient userServiceClient;

    /**
     * Phase 9: Calls user-service via OpenFeign to validate user existence before creating trip.
     */
    @Transactional
    public TripResponse createTrip(Long authUserId, CreateTripRequest request) {
        log.info("Creating trip for authUserId: {}", authUserId);

        // 1. Cross-service validation using OpenFeign
        ApiResponse<?> userRes = userServiceClient.getUserById(authUserId);
        if (!userRes.isSuccess()) {
            // User service might be down (fallback triggered) or user doesn't exist
            throw new ResourceNotFoundException("User could not be validated for authUserId: " + authUserId);
        }

        // 2. Create Trip
        Trip trip = Trip.builder()
                .authUserId(authUserId)
                .title(request.getTitle() != null ? request.getTitle() : "Trip to " + request.getDestination())
                .status("PLANNING")
                .build();
        trip = tripRepository.save(trip);

        // 3. Create Trip Preferences
        TripPreference pref = TripPreference.builder()
                .trip(trip)
                .destination(request.getDestination())
                .startDate(request.getStartDate())
                .endDate(request.getEndDate())
                .budget(request.getBudget())
                .travelers(request.getTravelers())
                .transportMode(request.getTransportMode())
                .accommodationType(request.getAccommodationType())
                .build();
        tripPreferenceRepository.save(pref);

        return mapToResponse(trip, pref);
    }

    @Transactional(readOnly = true)
    public List<TripResponse> getUserTrips(Long authUserId) {
        return tripRepository.findByAuthUserId(authUserId).stream()
                .map(trip -> {
                    TripPreference pref = tripPreferenceRepository.findByTripId(trip.getId()).orElse(null);
                    return mapToResponse(trip, pref);
                })
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public TripResponse getTripById(Long authUserId, Long tripId) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new ResourceNotFoundException("Trip", "id", tripId));

        if (!trip.getAuthUserId().equals(authUserId)) {
            throw new com.travelplanner.common.exception.UnauthorizedException("Unauthorized access to trip");
        }

        TripPreference pref = tripPreferenceRepository.findByTripId(tripId)
                .orElseThrow(() -> new ResourceNotFoundException("TripPreference", "tripId", tripId));

        return mapToResponse(trip, pref);
    }

    private TripResponse mapToResponse(Trip trip, TripPreference pref) {
        return TripResponse.builder()
                .id(trip.getId())
                .authUserId(trip.getAuthUserId())
                .title(trip.getTitle())
                .status(trip.getStatus())
                .createdAt(trip.getCreatedAt())
                .destination(pref != null ? pref.getDestination() : null)
                .startDate(pref != null ? pref.getStartDate() : null)
                .endDate(pref != null ? pref.getEndDate() : null)
                .budget(pref != null ? pref.getBudget() : null)
                .travelers(pref != null ? pref.getTravelers() : null)
                .build();
    }
}
