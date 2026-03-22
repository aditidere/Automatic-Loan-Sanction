package com.loan.system.repository;

import com.loan.system.model.RiskScore;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RiskScoreRepository
        extends JpaRepository<RiskScore, Long> {
}