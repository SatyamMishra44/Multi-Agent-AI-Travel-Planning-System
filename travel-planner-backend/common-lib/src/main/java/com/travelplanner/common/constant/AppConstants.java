package com.travelplanner.common.constant;

/**
 * Shared application constants across all microservices.
 */
public final class AppConstants {

    private AppConstants() {}

    // HTTP Headers passed by gateway downstream
    public static final String HEADER_USER_ID   = "X-User-Id";
    public static final String HEADER_USER_ROLE = "X-User-Role";
    public static final String HEADER_USER_EMAIL = "X-User-Email";

    // Cache names (Phase 10)
    public static final String CACHE_TRAVEL_PLANS  = "travel-plans";
    public static final String CACHE_WEATHER        = "weather";
    public static final String CACHE_USER_PROFILES  = "user-profiles";
    public static final String CACHE_SAFETY         = "safety-advisories";

    // Redis key prefixes
    public static final String REDIS_JWT_BLACKLIST  = "blacklist:";
    public static final String REDIS_SESSION_PREFIX = "session:";

    // Default pagination
    public static final int DEFAULT_PAGE_SIZE = 10;
    public static final int MAX_PAGE_SIZE     = 100;
}
