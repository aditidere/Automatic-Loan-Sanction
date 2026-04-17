package com.loan.system.controller;

import com.loan.system.config.SecurityConfig;
import com.loan.system.dto.LoanRequestDTO;
import com.loan.system.dto.LoanResponseDTO;
import com.loan.system.model.*;
import com.loan.system.repository.*;
import com.loan.system.service.*;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import java.io.File;
import java.io.IOException;
@RestController
@RequestMapping("/api/loan")
@CrossOrigin(origins = "*")
public class LoanController {

    private final ValidationService validationService;
    private final MockCIBILService mockCIBILService;
    private final EMIService emiService;
    private final RiskScoringService riskScoringService;
    private final DecisionEngine decisionEngine;
    private final PDFGeneratorService pdfGeneratorService;
    private final GeminiAIService geminiAIService;
    private final UserRepository userRepository;
    private final LoanApplicationRepository loanApplicationRepository;
    private final RiskScoreRepository riskScoreRepository;
    private final DecisionRepository decisionRepository;
    private final SanctionLetterRepository sanctionLetterRepository;
    private final PasswordEncoder passwordEncoder;

    public LoanController(ValidationService validationService,
                          MockCIBILService mockCIBILService,
                          EMIService emiService,
                          RiskScoringService riskScoringService,
                          DecisionEngine decisionEngine,
                          PDFGeneratorService pdfGeneratorService,
                          GeminiAIService geminiAIService,
                          UserRepository userRepository,
                          LoanApplicationRepository loanApplicationRepository,
                          RiskScoreRepository riskScoreRepository,
                          DecisionRepository decisionRepository,
                          SanctionLetterRepository sanctionLetterRepository, SecurityConfig securityConfig, PasswordEncoder passwordEncoder) {
        this.validationService = validationService;
        this.mockCIBILService = mockCIBILService;
        this.emiService = emiService;
        this.riskScoringService = riskScoringService;
        this.decisionEngine = decisionEngine;
        this.pdfGeneratorService = pdfGeneratorService;
        this.geminiAIService = geminiAIService;
        this.userRepository = userRepository;
        this.loanApplicationRepository = loanApplicationRepository;
        this.riskScoreRepository = riskScoreRepository;
        this.decisionRepository = decisionRepository;
        this.sanctionLetterRepository = sanctionLetterRepository;
        this.passwordEncoder = passwordEncoder;

    }

    @PostMapping("/apply")
    public ResponseEntity<LoanResponseDTO> applyLoan(
            @RequestBody LoanRequestDTO request) {

        LoanResponseDTO response = new LoanResponseDTO();

        // Step 1: Validate PAN and Aadhaar
        if (!validationService.validateAll(request.getPanNumber(),
                request.getAadhaarNumber())) {
            response.setStatus("REJECTED");
            response.setReason("Invalid PAN or Aadhaar format");
            return ResponseEntity.badRequest().body(response);
        }

        // Step 2: Save or get existing user
        User user = userRepository.findByEmail(request.getEmail())
                .orElseGet(() -> {
                    User newUser = new User();
                    newUser.setFullname(request.getFullName());
                    newUser.setEmail(request.getEmail());
                    //newUser.setPassword(request.getPassword());
                    newUser.setPassword(passwordEncoder.encode(request.getPassword()));
                    newUser.setPanNumber(request.getPanNumber());
                    newUser.setAadharNumber(request.getAadhaarNumber());
                    newUser.setMontlyIncome(request.getMonthlyIncome());
                    newUser.setIncomeSource(request.getIncomeSource());
                    return userRepository.save(newUser);
                });

        // Step 3: Save Loan Application
        LoanApplication application = new LoanApplication();
        application.setUser(user);
        application.setLoanAmount(request.getLoanAmount());
        application.setTenureMonths(request.getTenureMonths());
        loanApplicationRepository.save(application);

        // Step 4: Generate CIBIL Score
        Integer cibilScore = mockCIBILService
                .generateCIBILScore(request.getPanNumber());

        // Step 5: Calculate EMI
        Double emi = emiService.calculateEMI(
                request.getLoanAmount(),
                request.getTenureMonths(),
                12.0);

        // Step 6: Assess Risk
        RiskCategory riskCategory = riskScoringService.assessRisk(
                request.getPanNumber(),
                0.0,
                request.getMonthlyIncome());

        // Step 7: Save Risk Score
        RiskScore riskScore = new RiskScore();
        riskScore.setApplication(application);
        riskScore.setCibilscore(cibilScore);
        riskScore.setExistingDebt(0.0);
        riskScore.setDtiRatio(0.0);
        riskScore.setRiskCategory(riskCategory);
        riskScoreRepository.save(riskScore);

        // Step 8: Make Decision
        boolean approved = decisionEngine.makeDecision(
                riskCategory,
                request.getMonthlyIncome(),
                emi);

        // Step 9: Save Decision
        Decision decision = new Decision();
        decision.setApplication(application);
        decision.setIsApproved(approved);
        decision.setReason(approved ?
                "All criteria met" :
                "Risk too high or insufficient income");
        decisionRepository.save(decision);

        // Step 10: Update application status
        application.setStatus(
                approved ? LoanStatus.APPROVED : LoanStatus.REJECTED);
        loanApplicationRepository.save(application);

        // Step 10.5: Generate PDF if approved
        if (approved) {
            try {
                String pdfPath = pdfGeneratorService.generateSanctionLetter(
                        request.getFullName(),
                        request.getEmail(),
                        request.getPanNumber(),
                        request.getLoanAmount(),
                        emi,
                        request.getTenureMonths(),
                        cibilScore,
                        riskCategory);

                SanctionLetter letter = new SanctionLetter();
                letter.setApplication(application);
                letter.setEmi(emi);
                letter.setPdfPath(pdfPath);
                sanctionLetterRepository.save(letter);

                response.setPdfPath(pdfPath);

            } catch (Exception e) {
                System.out.println("PDF generation failed: "
                        + e.getMessage());
            }
        }

        // Step 11: AI Summary
        String aiSummary = geminiAIService.generateSummary(
                request.getFullName(),
                request.getLoanAmount(),
                emi,
                request.getTenureMonths(),
                cibilScore,
                riskCategory.name(),
                approved ? "APPROVED" : "REJECTED");

        // Step 12: Build response
        response.setStatus(approved ? "APPROVED" : "REJECTED");
        response.setReason(decision.getReason());
        response.setEmiAmount(emi);
        response.setCibilScore(cibilScore);
        response.setRiskCategory(riskCategory.name());
        response.setAiSummary(aiSummary);

        return ResponseEntity.ok(response);
    }
    @GetMapping("/download")
    public ResponseEntity<Resource> downloadPDF(
            @RequestParam String path) throws IOException {

        File file = new File(path);

        if (!file.exists()) {
            return ResponseEntity.notFound().build();
        }

        Resource resource = new FileSystemResource(file);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"sanction_letter.pdf\"")
                .contentType(MediaType.APPLICATION_PDF)
                .body(resource);
    }
}