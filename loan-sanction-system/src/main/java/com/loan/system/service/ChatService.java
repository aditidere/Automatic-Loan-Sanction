package com.loan.system.service;

import com.loan.system.dto.ChatRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service

public class ChatService {

    @Value("${openrouter.api.key}")
    private String apiKey;

    @Value("${openrouter.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public String chat(String message, List<ChatRequest.MessageHistory> history) {
       try {
           List<Map<String, String>> messages = new ArrayList<>();
           messages.add(Map.of("role", "system", "content", "You are TrustLine's automated loan assistant. TrustLine requires ONLY these inputs to process a loan: Full Name, Email, PAN Number (format: ABCDE1234F), Aadhaar Number (12 digits), Monthly Income (self-declared), Income Source, Loan Amount, and Tenure in months. NO physical documents are needed — no salary slips, no electricity bills, no bank statements, no address proof. The system automatically generates CIBIL score, calculates EMI at 12% annual interest, assesses risk (LOW/MEDIUM/HIGH), and gives instant approval or rejection with a PDF sanction letter if approved. EMI formula: P*r*(1+r)^n / ((1+r)^n - 1) where r = monthly interest rate. Loan is rejected if risk is HIGH or if monthly income is less than 3x the EMI. Never mention documents outside the above list. Keep responses short, accurate, TrustLine-specific only."));
           for (ChatRequest.MessageHistory item : history) {
               messages.add(Map.of("role", item.getRole(), "content", item.getContent()));
           }
           messages.add(Map.of("role", "user", "content", message));
           Map<String, Object> requestBody = new HashMap<>();
           requestBody.put("model", "meta-llama/llama-3-8b-instruct");
           requestBody.put("messages", messages);
           HttpHeaders headers = new HttpHeaders();
           headers.setContentType(MediaType.APPLICATION_JSON);
           headers.set("Authorization", "Bearer " + apiKey);

           HttpEntity<Map<String, Object>> entity = new HttpEntity<>(requestBody, headers);

           ResponseEntity<Map> response = restTemplate.postForEntity(apiUrl, entity, Map.class);
           Map body = response.getBody();
           List choices = (List) body.get("choices");
           Map firstChoice = (Map) choices.get(0);
           Map aiMessage = (Map) firstChoice.get("message");
           //System.out.println("API KEY: " + apiKey);
           return (String) aiMessage.get("content");
       }catch (Exception e) {
           e.printStackTrace();
           return "Sorry, I'm having trouble responding right now. Please try again.";
       }
    }


}
