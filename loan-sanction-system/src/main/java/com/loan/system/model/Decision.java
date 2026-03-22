package com.loan.system.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "decisions")
public class Decision {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "application_id", nullable = false)
    private LoanApplication application;

    private Boolean isApproved;
    private String reason;

    @Column(updatable = false)
    private LocalDateTime decidedAt;

    @PrePersist
    public void prePersist() {
        this.decidedAt = LocalDateTime.now();
    }
}