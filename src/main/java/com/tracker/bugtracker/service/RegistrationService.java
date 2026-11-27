
package com.tracker.bugtracker.service;

import com.tracker.bugtracker.dto.RegisterRequest;
import com.tracker.bugtracker.dto.RegisterResponse;
import com.tracker.bugtracker.entity.User;
import com.tracker.bugtracker.entity.Role;
import com.tracker.bugtracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class RegistrationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public RegisterResponse register(RegisterRequest request) {

        // Only MANAGER and DEVELOPER can register publicly
        if (request.role() != Role.MANAGER
                && request.role() != Role.DEVELOPER) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Only MANAGER and DEVELOPER roles are allowed"
            );
        }

        // Check whether the email is already registered
        if (userRepository.existsByEmail(request.email())) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT,
                    "Email is already registered"
            );
        }

        // Create a new user
        User user = User.builder()
                .name(request.name())
                .email(request.email())
                .password(passwordEncoder.encode(request.password()))
                .role(request.role())
                .active(true)
                .build();

        // Save user in database
        User savedUser = userRepository.save(user);

        // Return registration response
        return new RegisterResponse(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getRole().name(),
                "Registration successful"
        );
    }
}
