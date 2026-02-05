package com.medig.controllers;

import com.medig.models.ApiKey;
import com.medig.models.User;
import com.medig.repositories.ApiKeyRepository;
import com.medig.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/user")
public class UserController {

        @Autowired
        UserRepository userRepository;

        @Autowired
        ApiKeyRepository apiKeyRepository;

        private User getAuthenticatedUser() {
                Authentication auth = SecurityContextHolder.getContext().getAuthentication();
                return userRepository.findByUsername(auth.getName())
                                .orElseThrow(() -> new RuntimeException("User not found"));
        }

        @GetMapping("/me")
        public ResponseEntity<?> getCurrentUser() {
                User user = getAuthenticatedUser();
                return ResponseEntity.ok(Map.of(
                                "username", user.getUsername(),
                                "email", user.getEmail(),
                                "role", user.getRole(),
                                "generatedImages", user.getGeneratedImages(),
                                "generatedAudios", user.getGeneratedAudios(),
                                "generatedVideos", user.getGeneratedVideos()));
        }

        @GetMapping("/keys")
        public ResponseEntity<?> getApiKeys() {
                User user = getAuthenticatedUser();
                List<ApiKey> keys = apiKeyRepository.findByUser(user);

                List<Map<String, Object>> response = keys.stream().map(k -> Map.<String, Object>of(
                                "id", k.getId(),
                                "name", k.getName(),
                                "key", k.getKeyValue(), // In real app, might mask this
                                "createdAt", k.getCreatedAt())).collect(Collectors.toList());

                return ResponseEntity.ok(response);
        }

        @PostMapping("/keys")
        public ResponseEntity<?> createApiKey(@RequestBody Map<String, String> payload) {
                User user = getAuthenticatedUser();
                String name = payload.getOrDefault("name", "Unnamed Key");

                ApiKey newKey = new ApiKey();
                newKey.setName(name);
                newKey.setKeyValue(UUID.randomUUID().toString());
                newKey.setUser(user);

                apiKeyRepository.save(newKey);

                return ResponseEntity.ok(Map.of(
                                "message", "API Key created successfully",
                                "id", newKey.getId(),
                                "name", newKey.getName(),
                                "key", newKey.getKeyValue()));
        }

        @DeleteMapping("/keys/{id}")
        public ResponseEntity<?> deleteApiKey(@PathVariable Long id) {
                User user = getAuthenticatedUser();
                ApiKey key = apiKeyRepository.findById(id).orElseThrow(() -> new RuntimeException("Key not found"));

                if (!key.getUser().getId().equals(user.getId())) {
                        return ResponseEntity.status(403).body("Not authorized to delete this key");
                }

                apiKeyRepository.delete(key);
                return ResponseEntity.ok(Map.of("message", "API Key deleted"));
        }
}
