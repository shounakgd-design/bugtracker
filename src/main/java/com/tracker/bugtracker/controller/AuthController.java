
package com.tracker.bugtracker.controller;

import com.tracker.bugtracker.dto.LoginRequest;
import com.tracker.bugtracker.dto.LoginResponse;
import com.tracker.bugtracker.dto.RegisterRequest;
import com.tracker.bugtracker.dto.RegisterResponse;
import com.tracker.bugtracker.service.AuthService;
import com.tracker.bugtracker.service.RegistrationService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;
    private final RegistrationService registrationService;

    // Login API
    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    // Registration API
    @PostMapping("/register")
    public RegisterResponse register(
        @Valid @RequestBody RegisterRequest request) {

    System.out.println("REGISTER CONTROLLER REACHED");

    return registrationService.register(request);
}
}
