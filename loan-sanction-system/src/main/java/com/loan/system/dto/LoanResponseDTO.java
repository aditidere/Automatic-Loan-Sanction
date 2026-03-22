package com.loan.system.dto;

import lombok.Data;

@Data
public class LoanResponseDTO {
    private String status;
    private String reason;
    private Double emiAmount;
    private Integer cibilScore;
    private String riskCategory;
    private String aiSummary;
    private String pdfPath;
}