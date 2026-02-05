package com.medig.controllers;

import com.medig.models.ApiKey;
import com.medig.models.User;
import com.medig.repositories.ApiKeyRepository;
import com.medig.repositories.UserRepository;
import com.medig.security.JwtUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserRepository userRepository;

    @Autowired
    ApiKeyRepository apiKeyRepository;

    @Autowired
    PasswordEncoder passwordEncoder;

    @Autowired
    JwtUtils jwtUtils;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody Map<String, String> payload) {
        String username = payload.get("username");
        String password = payload.get("password");

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(username, password));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication.getName());

        User user = userRepository.findByUsername(username).orElseThrow();

        // Find first available key or null
        // (Simplify for login response, UI will fetch list later)
        String firstKey = apiKeyRepository.findByUser(user).stream()
                .findFirst()
                .map(ApiKey::getKeyValue)
                .orElse(null);

        return ResponseEntity.ok(Map.of(
                "token", jwt,
                "username", username,
                "apiKey", firstKey != null ? firstKey : "" // Backward compat for UI
        ));
    }

    @GetMapping("/health")
    public ResponseEntity<?> healthCheck() {
        return ResponseEntity.ok(Map.of("status", "UP", "message", "Backend is reachable"));
    }

    @PostMapping("/register")
    public ResponseEntity<?> registerUser(@RequestBody Map<String, String> payload) {
        if (userRepository.existsByUsername(payload.get("username"))) {
            return ResponseEntity.badRequest().body("Error: Username is already taken!");
        }

        User user = new User();
        user.setUsername(payload.get("username"));
        user.setEmail(payload.get("email"));
        user.setPassword(passwordEncoder.encode(payload.get("password")));

        User savedUser = userRepository.save(user); // Save User first to get ID

        // Generate Default API Key
        ApiKey defaultKey = new ApiKey();
        defaultKey.setName("Default Key");
        defaultKey.setKeyValue(UUID.randomUUID().toString());
        defaultKey.setUser(savedUser);
        apiKeyRepository.save(defaultKey);

        return ResponseEntity.ok("User registered successfully! Default API Key generated.");
    }
}
