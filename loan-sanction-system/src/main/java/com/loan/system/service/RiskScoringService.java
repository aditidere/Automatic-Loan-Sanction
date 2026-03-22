package com.loan.system.service;

import com.loan.system.model.RiskCategory;
import org.springframework.stereotype.Service;

@Service
public class RiskScoringService {
    private final MockCIBILService mockCIBILService;

    public RiskScoringService(MockCIBILService mockCIBILService) {
        this.mockCIBILService = mockCIBILService;
    }

    public Double calculateDTI(Double existingDebt, Double monthlyIncome) {
        return (existingDebt / monthlyIncome) * 100;
    }

    public RiskCategory assessRisk(String pan,
                                   Double existingDebt,
                                   Double monthlyIncome) {
        Integer cibilScore = mockCIBILService.generateCIBILScore(pan);
        Double dti = calculateDTI(existingDebt, monthlyIncome);

        if (cibilScore > 700 && dti < 40) {
            return RiskCategory.LOW;
        } else if (cibilScore >= 500 && dti <= 60) {
            return RiskCategory.MEDIUM;
        } else {
            return RiskCategory.HIGH;
        }
    }
}