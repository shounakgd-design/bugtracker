
package com.tracker.bugtracker.controller;

import com.tracker.bugtracker.dto.AdminCreateUserRequest;
import com.tracker.bugtracker.dto.RegisterResponse;
import com.tracker.bugtracker.dto.ResetPasswordRequest;
import com.tracker.bugtracker.service.AdminUserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminUserController {

    private final AdminUserService adminUserService;

    @GetMapping
    public List<RegisterResponse> getAllUsers() {
        return adminUserService.getAllUsers();
    }

    @PostMapping
    public RegisterResponse createUser(
            @Valid @RequestBody AdminCreateUserRequest request) {

        return adminUserService.createUser(request);
    }

    @PutMapping("/reset-password")
    public String resetUserPassword(
            @Valid @RequestBody ResetPasswordRequest request) {

        adminUserService.resetUserPassword(
                request.getEmail(),
                request.getNewPassword()
        );

        return "User password reset successfully";
    }
}
