package com.eventflow.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class DTOs {

    // ----- AUTH -----
    @Data @NoArgsConstructor @AllArgsConstructor
    public static class RegisterRequest {
        private String name;
        private String email;
        private String password;
        private String role;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class AuthResponse {
        private Long id;
        private String name;
        private String email;
        private String role;
        private String message;
        private boolean success;
    }

    // ----- EVENT -----
    @Data @NoArgsConstructor @AllArgsConstructor
    public static class EventRequest {
        private String title;
        private String description;
        private String location;
        private LocalDateTime eventDate;
        private BigDecimal price;
        private Integer capacity;
        private String category;
        private String imageUrl;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class EventResponse {
        private Long id;
        private String title;
        private String description;
        private String location;
        private LocalDateTime eventDate;
        private BigDecimal price;
        private Integer capacity;
        private Integer availableSeats;
        private String category;
        private String imageUrl;
        private LocalDateTime createdAt;
    }

    // ----- BOOKING -----
    @Data @NoArgsConstructor @AllArgsConstructor
    public static class BookingRequest {
        private Long userId;
        private Long eventId;
        private Integer ticketCount;
    }

    @Data @NoArgsConstructor @AllArgsConstructor
    public static class BookingResponse {
        private Long id;
        private String bookingReference;
        private Long userId;
        private String userName;
        private String userEmail;
        private Long eventId;
        private String eventTitle;
        private String eventLocation;
        private LocalDateTime eventDate;
        private Integer ticketCount;
        private BigDecimal totalPrice;
        private String status;
        private LocalDateTime bookedAt;
    }

    // ----- GENERIC -----
    @Data @NoArgsConstructor @AllArgsConstructor
    public static class ApiResponse {
        private boolean success;
        private String message;
        private Object data;
    }
}
