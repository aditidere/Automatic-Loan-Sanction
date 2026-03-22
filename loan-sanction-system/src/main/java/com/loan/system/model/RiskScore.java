package com.loan.system.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "risk_scores")
public class RiskScore {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "application_id", nullable = false)
    private LoanApplication application;

    @Column(nullable = false)
    private Integer cibilscore;

    @Column(nullable = false)
    private Double existingDebt;

    @Column(nullable = false)
    private Double dtiRatio;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private RiskCategory riskCategory;
}