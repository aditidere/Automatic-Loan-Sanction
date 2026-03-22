package com.loan.system.service;

import org.springframework.stereotype.Service;

@Service
public class ValidationService {
    private static final String PAN_REGEX = "[A-Z]{5}[0-9]{4}[A-Z]{1}";
    private static final String AADHAAR_REGEX = "[0-9]{12}";

    public boolean validatePAN(String pan) {
        if (pan == null) return false;
        return pan.matches(PAN_REGEX);
    }

    public boolean validateAadhaar(String aadhaar) {
        if (aadhaar == null) return false;
        return aadhaar.matches(AADHAAR_REGEX);
    }

    public boolean validateAll(String pan, String aadhaar) {
        return validatePAN(pan) && validateAadhaar(aadhaar);
    }
}