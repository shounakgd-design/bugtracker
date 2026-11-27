package com.tracker.bugtracker.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

// Development testing utility.
// Disabled to prevent exposing testing endpoints.
// @RestController
public class TestController {
    @GetMapping("/api/me")
    public String me(Authentication authentication) {
        return "Logged in as " + authentication.getName()
                + " with " + authentication.getAuthorities();
    }

    @GetMapping("/api/admin/ping")
    @PreAuthorize("hasRole('ADMIN')")
    public String adminPing() {
        return "Hello, Admin!";
    }
}