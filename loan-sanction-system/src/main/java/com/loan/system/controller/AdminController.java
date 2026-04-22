package com.loan.system.controller;

import com.loan.system.model.LoanApplication;
import com.loan.system.model.LoanStatus;
import com.loan.system.model.User;
import com.loan.system.repository.LoanApplicationRepository;
import com.loan.system.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final LoanApplicationRepository loanApplicationRepository;
    private final UserRepository userRepository;

    public AdminController(LoanApplicationRepository loanApplicationRepository,
                           UserRepository userRepository) {
        this.loanApplicationRepository = loanApplicationRepository;
        this.userRepository = userRepository;
    }

    // GET all applications
    @GetMapping("/applications")
    public ResponseEntity<List<LoanApplication>> getAllApplications() {
        return ResponseEntity.ok(loanApplicationRepository.findAll());
    }

    // GET single application by id
    @GetMapping("/applications/{id}")
    public ResponseEntity<?> getApplicationById(@PathVariable Long id) {
        return loanApplicationRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // PUT override status manually
    @PutMapping("/applications/{id}/status")
    public ResponseEntity<?> overrideStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        return loanApplicationRepository.findById(id)
                .map(app -> {
                    try {
                        app.setStatus(LoanStatus.valueOf(status.toUpperCase()));
                        loanApplicationRepository.save(app);
                        return ResponseEntity.ok("Status updated to " + status);
                    } catch (IllegalArgumentException e) {
                        return ResponseEntity.badRequest()
                                .body("Invalid status. Use APPROVED or REJECTED");
                    }
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // GET all users
    @GetMapping("/users")
    public ResponseEntity<List<User>> getAllUsers() {
        return ResponseEntity.ok(userRepository.findAll());
    }

    // GET dashboard stats
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        List<LoanApplication> all = loanApplicationRepository.findAll();

        long total = all.size();
        long approved = all.stream()
                .filter(a -> a.getStatus() == LoanStatus.APPROVED)
                .count();
        long rejected = all.stream()
                .filter(a -> a.getStatus() == LoanStatus.REJECTED)
                .count();
        long pending = all.stream()
                .filter(a -> a.getStatus() == LoanStatus.PENDING)
                .count();
        double totalAmount = all.stream()
                .filter(a -> a.getStatus() == LoanStatus.APPROVED)
                .mapToDouble(LoanApplication::getLoanAmount)
                .sum();

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalApplications", total);
        stats.put("approved", approved);
        stats.put("rejected", rejected);
        stats.put("pending", pending);
        stats.put("totalAmountSanctioned", totalAmount);

        return ResponseEntity.ok(stats);
    }
}