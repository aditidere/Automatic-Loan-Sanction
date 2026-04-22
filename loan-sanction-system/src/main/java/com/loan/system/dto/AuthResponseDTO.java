package com.loan.system.dto;

import lombok.Data;

@Data
public class AuthResponseDTO {
    private String token;
    private String email;
    private String fullName;
    private String message;
    private String role;
}