package com.loan.system.dto;

import lombok.Data;

@Data
public class LoanRequestDTO {
    private String fullName;
    private String email;
    private String password;
    private String panNumber;
    private String aadhaarNumber;
    private Double monthlyIncome;
    private String incomeSource;
    private Double loanAmount;
    private Integer tenureMonths;
}