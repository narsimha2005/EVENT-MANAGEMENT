package com.eventflow.service;

import com.eventflow.dto.DTOs.*;
import com.eventflow.model.User;
import com.eventflow.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return new AuthResponse(null, null, null, null, "Email already registered!", false);
        }
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user.setRole((request.getRole() != null && request.getRole().equalsIgnoreCase("ADMIN")) ? "ADMIN" : "USER");
        User saved = userRepository.save(user);
        return new AuthResponse(saved.getId(), saved.getName(), saved.getEmail(), saved.getRole(),
                "Registration successful! Welcome to EventFlow!", true);
    }

    public AuthResponse login(LoginRequest request) {
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        if (userOpt.isEmpty()) {
            return new AuthResponse(null, null, null, null, "No account found with this email.", false);
        }
        User user = userOpt.get();
        if (!user.getPassword().equals(request.getPassword())) {
            return new AuthResponse(null, null, null, null, "Incorrect password. Please try again.", false);
        }
        return new AuthResponse(user.getId(), user.getName(), user.getEmail(), user.getRole(),
                "Login successful! Welcome back, " + user.getName() + "!", true);
    }
}
