package com.loan.system.controller;

import com.loan.system.dto.AuthRequestDTO;
import com.loan.system.dto.AuthResponseDTO;
import com.loan.system.dto.LoanRequestDTO;
import com.loan.system.model.User;
import com.loan.system.repository.UserRepository;
import com.loan.system.service.JwtService;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;
    private final JwtService jwtService;
    private final PasswordEncoder passwordEncoder;

    public AuthController(UserRepository userRepository,
                          JwtService jwtService,
                          PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.passwordEncoder = passwordEncoder;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(
            @RequestBody AuthRequestDTO request) {

        AuthResponseDTO response = new AuthResponseDTO();

        User user = userRepository.findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            response.setMessage("User not found");
            return ResponseEntity.badRequest().body(response);
        }

        if (!passwordEncoder.matches(
                request.getPassword(), user.getPassword())) {
            response.setMessage("Invalid password");
            return ResponseEntity.badRequest().body(response);
        }

        String token = jwtService.generateToken(user.getEmail(), user.getRole());
        response.setToken(token);
        response.setEmail(user.getEmail());
        response.setFullName(user.getFullname());
        response.setMessage("Login successful");
        response.setRole(user.getRole());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponseDTO> register(
            @RequestBody LoanRequestDTO request) {

        AuthResponseDTO response = new AuthResponseDTO();

        // Check email
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            response.setMessage("Email already registered");
            return ResponseEntity.badRequest().body(response);
        }

        // Create user
        User user = new User();
        user.setFullname(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setPanNumber(request.getPanNumber());
        user.setAadharNumber(request.getAadhaarNumber());
        user.setMontlyIncome(request.getMonthlyIncome());
        user.setIncomeSource(request.getIncomeSource());

        // Save with duplicate check
        try {
            userRepository.save(user);
        } catch (DataIntegrityViolationException e) {
            response.setMessage(
                    "PAN or Aadhaar already registered. " +
                            "Please use different credentials or login.");
            return ResponseEntity.status(409).body(response);
        }

        response.setMessage("Registration successful");
        return ResponseEntity.ok(response);
    }
}