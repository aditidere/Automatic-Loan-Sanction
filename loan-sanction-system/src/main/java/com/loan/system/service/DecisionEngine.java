package com.loan.system.service;

import com.loan.system.model.RiskCategory;
import org.springframework.stereotype.Service;

@Service
public class DecisionEngine {
    public boolean makeDecision(RiskCategory riskCategory,
                                Double monthlyIncome,
                                Double emiAmount) {
        if (riskCategory == RiskCategory.HIGH) return false;
        if (monthlyIncome < emiAmount * 3) return false;
        return true;
    }
}