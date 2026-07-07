package com.travelplanner.user.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.Instant;
import java.util.List;

/**
 * Phase 6 — UserPreferences entity.
 * Stores travel preferences for a user. One-to-one with UserProfile.
 * Table: user_preferences
 */
@Entity
@Table(
    name = "user_preferences",
    indexes = {
        @Index(name = "idx_user_prefs_profile", columnList = "profile_id", unique = true)
    }
)
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class UserPreferences {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "profile_id", nullable = false, unique = true)
    private UserProfile profile;

    // Budget range in INR
    @Column(name = "default_budget_min")
    @Builder.Default
    private Long defaultBudgetMin = 10000L;

    @Column(name = "default_budget_max")
    @Builder.Default
    private Long defaultBudgetMax = 50000L;

    @Column(name = "preferred_transport", length = 50)
    @Builder.Default
    private String preferredTransport = "TRAIN";

    @Column(name = "accommodation_type", length = 50)
    @Builder.Default
    private String accommodationType = "HOTEL";

    @Column(name = "food_preference", length = 50)
    @Builder.Default
    private String foodPreference = "VEGETARIAN";

    // JSON-stored list of interests: ["adventure", "cultural", "religious"]
    @Column(name = "interests", columnDefinition = "TEXT")
    private String interests;

    @Column(name = "default_travelers")
    @Builder.Default
    private Integer defaultTravelers = 2;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private Instant updatedAt;
}
