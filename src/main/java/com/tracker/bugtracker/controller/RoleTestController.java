
package com.tracker.bugtracker.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

// Development testing utility.
// Disabled to prevent exposing testing endpoints.
// @RestController
// @RequestMapping("/api/test")
public class RoleTestController {
    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public String adminTest() {
        return "ADMIN access granted!";
    }

    @GetMapping("/manager")
    @PreAuthorize("hasRole('MANAGER')")
    public String managerTest() {
        return "MANAGER access granted!";
    }

    @GetMapping("/developer")
    @PreAuthorize("hasRole('DEVELOPER')")
    public String developerTest() {
        return "DEVELOPER access granted!";
    }
}
