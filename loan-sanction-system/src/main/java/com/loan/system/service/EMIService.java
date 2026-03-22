package com.loan.system.service;

import org.springframework.stereotype.Service;

@Service
public class EMIService {
    public Double calculateEMI(Double principal,
                               Integer tenureMonths,
                               Double annualInterestRate) {
        double r = annualInterestRate / 12 / 100;
        double power = Math.pow(1 + r, tenureMonths);
        double emi = principal * r * power / (power - 1);
        return Math.round(emi * 100.0) / 100.0;
    }
}