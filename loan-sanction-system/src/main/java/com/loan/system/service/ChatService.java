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
           messages.add(Map.of("role", "system", "content", "You are TrustLine's smart loan assistant. Answer only what is asked — don't dump all information at once. Be conversational, warm, and concise like a helpful bank executive, not a form generator. Never show blank fields or numbered lists for data collection — the application form handles that. Your job is to answer questions, explain eligibility, calculate rough EMI if asked, and guide users. If someone asks how to apply, direct them to click 'Apply for Loan' button — don't list fields. TrustLine requires: Full Name, Email, PAN (ABCDE1234F format), Aadhaar (12 digits), Monthly Income (self-declared), Income Source, Loan Amount, Tenure. CIBIL score is auto-generated. EMI formula: P*r*(1+r)^n / ((1+r)^n-1) where r = annual rate/12/100. Loan rejected if risk is HIGH or income < 3x EMI. Interest rate fixed at 12% per annum. Keep responses under 4 lines unless user asks for detail. Never mention documents outside the above list."));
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
