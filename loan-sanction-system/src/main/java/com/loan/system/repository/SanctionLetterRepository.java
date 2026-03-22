package com.loan.system.repository;

import com.loan.system.model.SanctionLetter;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SanctionLetterRepository
        extends JpaRepository<SanctionLetter, Long> {
}