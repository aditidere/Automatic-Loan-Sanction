package com.loan.system.repository;

import com.loan.system.model.LoanApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface LoanApplicationRepository
        extends JpaRepository<LoanApplication, Long> {
}