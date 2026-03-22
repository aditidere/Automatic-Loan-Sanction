package com.loan.system.service;

import org.springframework.stereotype.Service;

@Service
public class MockCIBILService {
    public Integer generateCIBILScore(String pan) {
        int hash = Math.abs(pan.hashCode());
        return 300 + (hash % 600);
    }
}