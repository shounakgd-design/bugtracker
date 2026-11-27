
package com.tracker.bugtracker.service;

import com.tracker.bugtracker.dto.AdminCreateUserRequest;
import com.tracker.bugtracker.dto.RegisterResponse;
import com.tracker.bugtracker.entity.User;
import com.tracker.bugtracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AdminUserService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public List<RegisterResponse> getAllUsers() {
        return userRepository.findAll()
            .stream()
            .map(user -> new RegisterResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole().name(),
                user.isActive() ? "Active" : "Inactive"
            ))
            .toList();
    }

    public RegisterResponse createUser(AdminCreateUserRequest request) {

        if (userRepository.existsByEmail(request.email())) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "Email is already registered"
            );
        }

        User user = User.builder()
            .name(request.name())
            .email(request.email())
            .password(passwordEncoder.encode(request.password()))
            .role(request.role())
            .active(true)
            .build();

        User savedUser = userRepository.save(user);

        return new RegisterResponse(
            savedUser.getId(),
            savedUser.getName(),
            savedUser.getEmail(),
            savedUser.getRole().name(),
            "User created successfully by ADMIN"
        );
    }

    public void resetUserPassword(String email, String newPassword) {

        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "User not found"
            ));

        user.setPassword(passwordEncoder.encode(newPassword));

        userRepository.save(user);
    }
}
