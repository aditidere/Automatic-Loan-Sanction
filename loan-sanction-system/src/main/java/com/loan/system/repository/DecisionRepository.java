package com.loan.system.repository;

import com.loan.system.model.Decision;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DecisionRepository
        extends JpaRepository<Decision, Long> {
}