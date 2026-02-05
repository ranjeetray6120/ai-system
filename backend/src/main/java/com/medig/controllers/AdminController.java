package com.medig.controllers;

import com.medig.models.User;
import com.medig.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')") // Ensure only Admins can access
public class AdminController {

    @Autowired
    UserRepository userRepository;

    @GetMapping("/stats")
    public ResponseEntity<?> getSystemStats() {
        long totalUsers = userRepository.count();
        // Assuming every user has an API Key initiated (or check non-null)
        long activeKeys = userRepository.findAll().stream()
                .mapToLong(u -> u.getApiKeys() != null ? u.getApiKeys().size() : 0)
                .sum();

        return ResponseEntity.ok(Map.of(
                "totalUsers", totalUsers,
                "activeKeys", activeKeys,
                "systemStatus", "OPERATIONAL"));
    }

    @GetMapping("/users")
    public ResponseEntity<?> getAllUsers() {
        List<User> users = userRepository.findAll();
        // Return simplified user view to avoid exposing passwords
        // In real app use DTOs
        List<Map<String, Object>> safeUsers = users.stream().map(u -> Map.<String, Object>of(
                "id", u.getId(),
                "username", u.getUsername(),
                "email", u.getEmail(),
                "role", u.getRole(),
                "active", u.isActive())).toList();

        return ResponseEntity.ok(safeUsers);
    }
}
