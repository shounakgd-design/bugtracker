
package com.tracker.bugtracker.config;

import com.tracker.bugtracker.entity.Role;
import com.tracker.bugtracker.entity.User;
import com.tracker.bugtracker.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.email}")
    private String adminEmail;

    @Value("${app.admin.password}")
    private String adminPassword;

    @Bean
    public CommandLineRunner initializeAdmin() {
        return args -> {

            if (!userRepository.existsByEmail(adminEmail)) {

                User admin = User.builder()
                        .name("System Administrator")
                        .email(adminEmail)
                        .password(passwordEncoder.encode(adminPassword))
                        .role(Role.ADMIN)
                        .active(true)
                        .build();

                userRepository.save(admin);

                System.out.println("Default Admin account created!");

            } else {
                System.out.println("Admin account already exists. No changes made.");
            }
        };
    }
}
