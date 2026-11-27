package com.tracker.bugtracker.dto;

public record LoginResponse(
        String token,
        String name,
        String email,
        String role) {
}