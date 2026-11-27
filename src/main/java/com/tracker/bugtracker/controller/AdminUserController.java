
package com.tracker.bugtracker.controller;

import com.tracker.bugtracker.dto.AdminCreateUserRequest;
import com.tracker.bugtracker.dto.RegisterResponse;
import com.tracker.bugtracker.dto.ResetPasswordRequest;
import com.tracker.bugtracker.service.AdminUserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
public class AdminUserController {

    private final AdminUserService adminUserService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public RegisterResponse createUser(
            @Valid @RequestBody AdminCreateUserRequest request) {

        return adminUserService.createUser(request);
    }

    @PutMapping("/reset-password")
    @PreAuthorize("hasRole('ADMIN')")
    public String resetUserPassword(
            @Valid @RequestBody ResetPasswordRequest request) {

        adminUserService.resetUserPassword(
                request.getEmail(),
                request.getNewPassword()
        );

        return "User password reset successfully";
    }
}
