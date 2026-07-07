package com.travelplanner.trip.controller;

import com.travelplanner.common.constant.AppConstants;
import com.travelplanner.common.dto.ApiResponse;
import com.travelplanner.trip.dto.CreateTripRequest;
import com.travelplanner.trip.dto.TripResponse;
import com.travelplanner.trip.service.TripService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/trips")
@RequiredArgsConstructor
public class TripController {

    private final TripService tripService;

    @PostMapping
    public ResponseEntity<ApiResponse<TripResponse>> createTrip(
            @RequestHeader(AppConstants.HEADER_USER_ID) Long authUserId,
            @RequestBody CreateTripRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success(tripService.createTrip(authUserId, request), "Trip created successfully"));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<TripResponse>>> getUserTrips(
            @RequestHeader(AppConstants.HEADER_USER_ID) Long authUserId) {
        return ResponseEntity.ok(ApiResponse.success(tripService.getUserTrips(authUserId), "Trips retrieved"));
    }

    @GetMapping("/{tripId}")
    public ResponseEntity<ApiResponse<TripResponse>> getTripById(
            @RequestHeader(AppConstants.HEADER_USER_ID) Long authUserId,
            @PathVariable Long tripId) {
        return ResponseEntity.ok(ApiResponse.success(tripService.getTripById(authUserId, tripId), "Trip retrieved"));
    }
}
