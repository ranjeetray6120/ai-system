package com.medig.configs;

import com.medig.models.ApiKey;
import com.medig.models.Role;
import com.medig.models.User;
import com.medig.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class AdminInitializer implements CommandLineRunner {

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        String adminUsername = "admin";

        if (!userRepository.existsByUsername(adminUsername)) {
            User admin = new User();
            admin.setUsername(adminUsername);
            admin.setPassword(passwordEncoder.encode("admin123")); // Default password
            admin.setEmail("admin@medig.com");
            admin.setRole(Role.ADMIN);
            ApiKey apiKey = new ApiKey();
            apiKey.setKeyValue(UUID.randomUUID().toString());
            apiKey.setName("Admin Default Key");
            apiKey.setUser(admin);
            admin.setApiKeys(java.util.List.of(apiKey));

            userRepository.save(admin);
            System.out.println("########## ADMIN USER CREATED ##########");
            System.out.println("Username: " + adminUsername);
            System.out.println("Password: admin123");
            System.out.println("API Key: " + admin.getApiKeys().get(0).getKeyValue());
            System.out.println("########################################");
        } else {
            System.out.println("########## ADMIN INITIALIZER ##########");
            System.out.println("Admin user already exists. Skipping creation.");
            System.out.println("#######################################");
        }
    }
}
